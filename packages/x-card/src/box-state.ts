/**
 * The protocol core of one `XCard.Box`: a `@a2ui/web_core` MessageProcessor fed
 * with the Box's commands. It owns surfaces, data models, data binding,
 * expressions, checks and function calls; the Vue side only renders the nodes
 * web_core resolves.
 */
import {
  MessageProcessor,
  type CatalogApi,
  type ComponentApi,
  type SurfaceModel,
} from '@a2ui/web_core';
import { shallowRef, triggerRef, type Component, type ShallowRef } from 'vue';
import {
  createBasicCatalogs,
  createLooseCatalog,
  isBasicCatalogId,
  messageVersion,
  toCatalog,
  type HostCatalog,
  type ProtocolVersionName,
} from './catalogs';
import {
  buildClientCatalog,
  isClientCatalog,
  type ClientCatalog,
} from './client-catalog';
import type {
  ActionPayload,
  AgentFunctionHandler,
  RendererMessage,
} from './types/box';

export interface BoxStateOptions {
  componentNames: () => string[];
  catalogs: () => (HostCatalog | ClientCatalog)[] | undefined;
  onAction: () => ((payload: ActionPayload) => void) | undefined;
  onAgentFunction: () => AgentFunctionHandler | undefined;
  onMessage: () => ((message: RendererMessage) => void) | undefined;
  disabled: () => boolean;
}

type Plain = Record<string, any>;
const isPlain = (value: unknown): value is Plain =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const COMPAT_CATALOG_ID = 'x-card:compat';

/** surfaceId a command addresses, whatever its version */
export function commandSurfaceId(cmd: Plain): string | undefined {
  for (const key of [
    'createSurface',
    'updateComponents',
    'updateDataModel',
    'deleteSurface',
    'surfaceUpdate',
    'dataModelUpdate',
    'beginRendering',
    'callRendererFunction',
  ]) {
    if (isPlain(cmd[key]) && typeof cmd[key].surfaceId === 'string')
      return cmd[key].surfaceId;
  }
  return undefined;
}

export interface BoxState {
  /** bumps whenever a surface is created or deleted */
  readonly surfaces: ShallowRef<number>;
  /** Vue components of the client catalogs, by component API */
  readonly clientComponents: ShallowRef<
    Map<ComponentApi, Component | undefined>
  >;
  /**
   * Runs an agent's `callRendererFunction` message and resolves with the
   * `rendererFunctionResponse` messages, without sending them anywhere.
   */
  callRendererFunction(
    message: Record<string, unknown>,
  ): Promise<RendererMessage[]>;
  getSurface(id: string): SurfaceModel | undefined;
  process(commands: Plain[]): void;
  reset(): void;
  dispose(): void;
  getDataModel(
    version: ProtocolVersionName,
  ): Record<string, unknown> | undefined;
  /** Context a 2.x component passes to `onAction(name, context)`; merged into its next action. */
  addActionContext(
    surfaceId: string,
    componentId: string,
    context: Record<string, unknown>,
  ): void;
}

export function createBoxState(options: BoxStateOptions): BoxState {
  const surfaces = shallowRef(0);
  const clientComponents = shallowRef(
    new Map<ComponentApi, Component | undefined>(),
  );
  let processor: MessageProcessor;
  let subscriptions: { unsubscribe(): void }[] = [];
  const extraContext = new Map<string, Record<string, unknown>>();

  const emitMessage = (message: RendererMessage) =>
    options.onMessage()?.(message);

  async function callAgent(message: Plain) {
    const call = message.callAgentFunction as Plain;
    const handler = options.onAgentFunction();
    const target = processor;
    const respond = (response: Plain) => {
      if (target !== processor) return;
      target.processMessages({
        version: '1.0',
        agentFunctionResponse: {
          functionCallId: call.functionCallId,
          ...response,
        },
      } as never);
    };
    if (!handler) {
      respond({
        error: { code: 'NOT_ALLOWED', message: 'No agent function handler' },
      });
      return;
    }
    try {
      const result = await handler(
        call.surfaceId,
        call.callFunction,
        call.functionCallId,
      );
      if (target !== processor) return;
      if (Array.isArray(result)) {
        for (const item of result) processOne(item);
      } else if (isPlain(result) && isPlain(result.agentFunctionResponse)) {
        processOne(result);
      } else if (isPlain(result) && ('value' in result || 'error' in result)) {
        respond(result);
      } else {
        respond({ value: result ?? null });
      }
    } catch (error) {
      respond({
        error: {
          code: 'EXECUTION_ERROR',
          message: error instanceof Error ? error.message : String(error),
        },
      });
    }
  }

  function onOutbound(message: Plain) {
    if (isPlain(message.action)) {
      if (options.disabled()) return;
      const action = message.action as Plain;
      const key = `${action.surfaceId}|${action.sourceComponentId}`;
      const extra = extraContext.get(key);
      if (extra) {
        extraContext.delete(key);
        action.context = { ...(action.context ?? {}), ...extra };
      }
      const version = messageVersion(message);
      const surface = processor.getSurface(action.surfaceId);
      const payload: ActionPayload = {
        name: action.name,
        surfaceId: action.surfaceId,
        context: action.context ?? {},
        sourceComponentId: action.sourceComponentId,
        timestamp: action.timestamp,
        userMessage: action.userMessage,
        version,
        message: message as ActionPayload['message'],
        dataModel: surface?.sendDataModel ? getDataModel(version) : undefined,
      };
      options.onAction()?.(payload);
      return;
    }
    if (isPlain(message.callAgentFunction)) {
      void callAgent(message);
      return;
    }
    emitMessage(message as RendererMessage);
  }

  function create() {
    const views = new Map<ComponentApi, Component | undefined>();
    const host = (options.catalogs() ?? []).flatMap((entry) => {
      try {
        if (isClientCatalog(entry)) {
          const built = buildClientCatalog(entry);
          built.components.forEach((view, api) => views.set(api, view));
          return [built.catalog];
        }
        return [toCatalog(entry)];
      } catch (error) {
        console.error('[x-card] invalid catalog', error);
        return [];
      }
    });
    clientComponents.value = views;
    const known = new Set(host.map((catalog) => catalog.id));
    const catalogs: CatalogApi[] = [
      ...host,
      ...createBasicCatalogs().filter((catalog) => !known.has(catalog.id)),
    ];
    processor = new MessageProcessor(catalogs as never, undefined, {
      outboundListener: (message) => onOutbound(message as Plain),
      unifiedOutbound: true,
      reportErrorsOnly: true,
      errorHandler: () => {
        /* errors reach the host through the outbound listener */
      },
    });
    subscriptions = [
      processor.onSurfaceCreated(() => triggerRef(surfaces)),
      processor.onSurfaceDeleted(() => triggerRef(surfaces)),
    ];
    surfaces.value += 1;
  }

  function ensureCatalog(catalogId: string, version: ProtocolVersionName) {
    if (processor.catalogs.some((catalog) => catalog.id === catalogId)) return;
    if (isBasicCatalogId(catalogId)) return;
    processor.addCatalog(
      createLooseCatalog(catalogId, version, options.componentNames()) as never,
    );
  }

  /** x-card 2.x rendered updates for a surface nobody created; keep that working. */
  function ensureSurface(cmd: Plain, version: ProtocolVersionName) {
    if (version === 'v0.8') return;
    if (!isPlain(cmd.updateComponents) && !isPlain(cmd.updateDataModel)) return;
    const surfaceId = commandSurfaceId(cmd);
    if (!surfaceId || processor.getSurface(surfaceId)) return;
    const catalogId = `${COMPAT_CATALOG_ID}:${version}`;
    ensureCatalog(catalogId, version);
    processor.processMessages({
      version: version === '1.0' ? '1.0' : 'v0.9',
      createSurface: { surfaceId, catalogId },
    } as never);
  }

  /** v0.8 lets surfaceUpdate / dataModelUpdate come before beginRendering; web_core wants the surface first. */
  const pendingV08 = new Map<string, Plain[]>();
  function holdV08(cmd: Plain): boolean {
    const surfaceId = commandSurfaceId(cmd);
    if (
      !surfaceId ||
      isPlain(cmd.beginRendering) ||
      processor.getSurface(surfaceId)
    )
      return false;
    pendingV08.set(surfaceId, [...(pendingV08.get(surfaceId) ?? []), cmd]);
    return true;
  }

  function processOne(cmd: unknown) {
    if (!isPlain(cmd)) return;
    const version = messageVersion(cmd);
    if (version === 'v0.8' && holdV08(cmd)) return;
    if (
      isPlain(cmd.createSurface) &&
      typeof cmd.createSurface.catalogId === 'string'
    ) {
      ensureCatalog(cmd.createSurface.catalogId, version);
    }
    if (
      version === 'v0.8' &&
      isPlain(cmd.beginRendering) &&
      cmd.beginRendering.catalogId
    ) {
      ensureCatalog(String(cmd.beginRendering.catalogId), version);
    }
    ensureSurface(cmd, version);
    if (isPlain(cmd.callRendererFunction)) {
      void processor.processMessagesAsync(cmd as never).then((responses) => {
        for (const response of responses)
          emitMessage(response as RendererMessage);
      });
      return;
    }
    processor.processMessages(cmd as never);
    const surfaceId = isPlain(cmd.beginRendering)
      ? commandSurfaceId(cmd)
      : undefined;
    const held = surfaceId ? pendingV08.get(surfaceId) : undefined;
    if (surfaceId && held) {
      pendingV08.delete(surfaceId);
      for (const item of held) processOne(item);
    }
  }

  function getDataModel(version: ProtocolVersionName) {
    try {
      return processor.getRendererDataModel(
        version === 'v0.8' ? 'v0.8' : version,
      );
    } catch {
      return undefined;
    }
  }

  create();

  async function callRendererFunction(message: Record<string, unknown>) {
    const responses = await processor.processMessagesAsync(message as never);
    return responses as unknown as RendererMessage[];
  }

  return {
    surfaces,
    clientComponents,
    callRendererFunction,
    getSurface: (id) => processor.getSurface(id) as SurfaceModel | undefined,
    process(commands) {
      for (const cmd of commands) processOne(cmd);
    },
    reset() {
      subscriptions.forEach((sub) => sub.unsubscribe());
      processor.dispose();
      create();
    },
    dispose() {
      subscriptions.forEach((sub) => sub.unsubscribe());
      processor.dispose();
    },
    getDataModel,
    addActionContext(surfaceId, componentId, context) {
      extraContext.set(`${surfaceId}|${componentId}`, context);
    },
  };
}
