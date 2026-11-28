import { HostCatalog } from './catalogs';
import { ClientCatalog } from './client-catalog';
import { RendererMessage } from './types/box';
/**
 * Runs an agent's `callRendererFunction` that no rendered surface owns (it
 * names no surface, or the surface is not on screen) against the given
 * catalogs, and resolves with the `rendererFunctionResponse` messages.
 * A call naming a surface runs in an isolated surface here; to run it against
 * a rendered surface use the Box's `callRendererFunction`.
 */
export declare function runRendererFunction(catalogs: (HostCatalog | ClientCatalog)[], message: Record<string, unknown>): Promise<RendererMessage[]>;
