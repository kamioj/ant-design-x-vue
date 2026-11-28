/**
 * Client catalogs: a catalog the host app brings to the conversation (A2UI 1.0
 * `inlineCatalogs`). One registration holds the three parts of a catalog:
 *
 * - `definition`: the catalog_definition document, sent to the agent inline;
 * - `components`: the Vue implementation of its components, by name;
 * - `functions`: the implementation of its functions, by name. A function the
 *   definition declares without an implementation here is answered by the
 *   agent (`callAgentFunction`), like any other schema-only function.
 *
 * The catalog joins web_core as a regular catalog, so surfaces may use it as
 * their catalog, components may name it in `@catalogId`, function calls may name
 * it in `catalogId`, and the agent may call its agent-callable functions with
 * `callRendererFunction`.
 */
import {
  Catalog,
  createFunctionImplementation,
  type CatalogApi,
  type ComponentApi,
  type DataContext,
  type FunctionApi,
} from '@a2ui/web_core';
import type { Component } from 'vue';

/** What a client function gets besides its arguments. */
export interface ClientFunctionContext {
  /** The surface the call runs in; absent for a call the agent made without one. */
  surfaceId?: string;
  /** web_core's data context of the call, for reading or writing the data model. */
  dataContext: DataContext;
  /** Aborted when the call is cancelled. */
  abortSignal?: AbortSignal;
}

/** Runs a client function; may return a promise. Throw to answer with an error. */
export type ClientFunction = (
  args: Record<string, unknown>,
  context: ClientFunctionContext,
) => unknown;

export interface ClientCatalog {
  /** A2UI 1.0 catalog_definition document; must carry its `catalogId`. */
  definition: Record<string, unknown>;
  /** Vue components by catalog component name. */
  components?: Record<string, Component>;
  /** Function implementations by catalog function name. */
  functions?: Record<string, ClientFunction>;
}

const CLIENT = Symbol('x-card client catalog');

/** Marks a client catalog for `XCard.Box`'s `catalogs` prop. */
export function defineClientCatalog(catalog: ClientCatalog): ClientCatalog {
  return Object.assign({}, catalog, { [CLIENT]: true });
}

export function isClientCatalog(value: unknown): value is ClientCatalog {
  return (
    !!value &&
    typeof value === 'object' &&
    ((value as Record<symbol, unknown>)[CLIENT] === true ||
      ('definition' in value &&
        !!(value as ClientCatalog).definition &&
        typeof (value as ClientCatalog).definition === 'object'))
  );
}

export function clientCatalogId(catalog: ClientCatalog): string {
  const id = catalog.definition.catalogId ?? catalog.definition.$id;
  if (typeof id !== 'string' || !id)
    throw new Error('A client catalog definition must have a catalogId');
  return id;
}

export interface BuiltClientCatalog {
  catalog: CatalogApi;
  /** Every component API of the catalog, with its Vue component if the host gave one */
  components: Map<ComponentApi, Component | undefined>;
}

/** Builds the web_core catalog of a client catalog; throws on an invalid definition. */
export function buildClientCatalog(entry: ClientCatalog): BuiltClientCatalog {
  const id = clientCatalogId(entry);
  const version = String(entry.definition.protocolVersion ?? '1.0');
  const base = Catalog.fromJson(entry.definition, version, id);
  const functions = [...base.functions.values()].map((api: FunctionApi) => {
    const run = entry.functions?.[api.name];
    if (!run) return api;
    return createFunctionImplementation(
      {
        name: api.name,
        returnType: api.returnType,
        schema: api.schema,
        allowedCallers: api.allowedCallers,
        requiresUserActivation: api.requiresUserActivation,
        description: api.description,
      },
      (args, dataContext, abortSignal) =>
        run(args as Record<string, unknown>, {
          surfaceId: dataContext.surface?.id,
          dataContext,
          abortSignal,
        }) as never,
    );
  });
  const componentApis = [...base.components.values()];
  const catalog = base.withEntries(componentApis, functions) as CatalogApi;
  const components = new Map<ComponentApi, Component | undefined>();
  for (const api of catalog.components.values()) {
    components.set(api, entry.components?.[api.name]);
  }
  return { catalog, components };
}
