import { MessageProcessor, type RendererCapabilities } from '@a2ui/web_core';
import {
  BASIC_CATALOG_V1_0_ID,
  createBasicCatalogs,
  toCatalog,
  type HostCatalog,
} from './catalogs';
import {
  clientCatalogId,
  isClientCatalog,
  type ClientCatalog,
} from './client-catalog';

export interface RendererCapabilitiesOptions {
  /**
   * Send the client catalogs' definitions inline (`inlineCatalogs`). Only do so
   * when the agent accepts inline catalogs (`acceptsInlineCatalogs`).
   */
  inlineCatalogs?: boolean;
}

/**
 * The v1.0 `renderer_capabilities` an agent needs to know what this renderer
 * speaks: the v1.0 basic catalog, the host's catalogs (e.g. an agent's
 * function catalog) and the client catalogs, whose definitions go inline when
 * `inlineCatalogs` is set.
 *
 * Passing protocol versions instead of options keeps the 2.x behaviour: web_core
 * describes every catalog for those versions.
 */
export function getRendererCapabilities(
  catalogs: (HostCatalog | ClientCatalog)[] = [],
  options: RendererCapabilitiesOptions | ('v0.9' | '1.0')[] = {},
): RendererCapabilities {
  if (Array.isArray(options)) {
    const host = catalogs
      .filter((c) => !isClientCatalog(c))
      .map((c) => toCatalog(c as HostCatalog));
    const known = new Set(host.map((catalog) => catalog.id));
    const processor = new MessageProcessor([
      ...host,
      ...createBasicCatalogs().filter((catalog) => !known.has(catalog.id)),
    ] as never);
    try {
      return processor.getRendererCapabilities({ versions: options });
    } finally {
      processor.dispose();
    }
  }
  const ids = [BASIC_CATALOG_V1_0_ID];
  const inline: Record<string, unknown>[] = [];
  for (const entry of catalogs) {
    const id = isClientCatalog(entry)
      ? clientCatalogId(entry)
      : String(
          (entry as { id?: unknown }).id ??
            (entry as Record<string, unknown>).catalogId ??
            (entry as Record<string, unknown>).$id ??
            '',
        );
    if (id && !ids.includes(id)) ids.push(id);
    if (options.inlineCatalogs && isClientCatalog(entry))
      inline.push(entry.definition);
  }
  const v1: Record<string, unknown> = { supportedCatalogIds: ids };
  if (inline.length) v1.inlineCatalogs = inline;
  return { '1.0': v1 } as RendererCapabilities;
}
