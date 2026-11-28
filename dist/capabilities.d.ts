import { RendererCapabilities } from '@a2ui/web_core';
import { HostCatalog } from './catalogs';
/**
 * The `renderer_capabilities` an agent needs to know what this renderer
 * speaks: the basic catalogs plus the host's own catalogs.
 *
 * @param catalogs Extra catalogs, as passed to `XCard.Box`.
 * @param versions Protocol versions to describe; defaults to v1.0 only.
 */
export declare function getRendererCapabilities(catalogs?: HostCatalog[], versions?: ('v0.9' | '1.0')[]): RendererCapabilities;
