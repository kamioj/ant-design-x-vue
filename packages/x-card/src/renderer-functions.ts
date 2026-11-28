import { MessageProcessor, type CatalogApi } from '@a2ui/web_core';
import { createBasicCatalogs, toCatalog, type HostCatalog } from './catalogs';
import {
  buildClientCatalog,
  isClientCatalog,
  type ClientCatalog,
} from './client-catalog';
import type { RendererMessage } from './types/box';

/**
 * Runs an agent's `callRendererFunction` that no rendered surface owns (it
 * names no surface, or the surface is not on screen) against the given
 * catalogs, and resolves with the `rendererFunctionResponse` messages.
 * A call naming a surface runs in an isolated surface here; to run it against
 * a rendered surface use the Box's `callRendererFunction`.
 */
export async function runRendererFunction(
  catalogs: (HostCatalog | ClientCatalog)[],
  message: Record<string, unknown>,
): Promise<RendererMessage[]> {
  const built: CatalogApi[] = catalogs.map((entry) =>
    isClientCatalog(entry)
      ? buildClientCatalog(entry).catalog
      : toCatalog(entry as HostCatalog),
  );
  const known = new Set(built.map((catalog) => catalog.id));
  const processor = new MessageProcessor([
    ...built,
    ...createBasicCatalogs().filter((catalog) => !known.has(catalog.id)),
  ] as never);
  const call = (message.callRendererFunction ?? {}) as Record<string, unknown>;
  // a surface that is not here: run the call without one
  const { surfaceId: _surface, ...rest } = call;
  try {
    const responses = await processor.processMessagesAsync({
      ...message,
      callRendererFunction: rest,
    } as never);
    return responses as unknown as RendererMessage[];
  } finally {
    processor.dispose();
  }
}
