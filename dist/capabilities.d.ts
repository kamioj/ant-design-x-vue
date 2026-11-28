import { RendererCapabilities } from '@a2ui/web_core';
import { HostCatalog } from './catalogs';
import { ClientCatalog } from './client-catalog';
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
export declare function getRendererCapabilities(catalogs?: (HostCatalog | ClientCatalog)[], options?: RendererCapabilitiesOptions | ('v0.9' | '1.0')[]): RendererCapabilities;
