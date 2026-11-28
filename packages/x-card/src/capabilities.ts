import { MessageProcessor, type RendererCapabilities } from '@a2ui/web_core';
import { createBasicCatalogs, toCatalog, type HostCatalog } from './catalogs';

/**
 * The `renderer_capabilities` an agent needs to know what this renderer
 * speaks: the basic catalogs plus the host's own catalogs.
 *
 * @param catalogs Extra catalogs, as passed to `XCard.Box`.
 * @param versions Protocol versions to describe; defaults to v1.0 only.
 */
export function getRendererCapabilities(
  catalogs: HostCatalog[] = [],
  versions: ('v0.9' | '1.0')[] = ['1.0'],
): RendererCapabilities {
  const host = catalogs.map(toCatalog);
  const known = new Set(host.map((catalog) => catalog.id));
  const processor = new MessageProcessor([
    ...host,
    ...createBasicCatalogs().filter((catalog) => !known.has(catalog.id)),
  ] as never);
  try {
    return processor.getRendererCapabilities({ versions });
  } finally {
    processor.dispose();
  }
}
