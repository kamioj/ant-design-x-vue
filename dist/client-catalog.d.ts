import { CatalogApi, ComponentApi, DataContext } from '@a2ui/web_core';
import { Component } from 'vue';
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
export type ClientFunction = (args: Record<string, unknown>, context: ClientFunctionContext) => unknown;
export interface ClientCatalog {
    /** A2UI 1.0 catalog_definition document; must carry its `catalogId`. */
    definition: Record<string, unknown>;
    /** Vue components by catalog component name. */
    components?: Record<string, Component>;
    /** Function implementations by catalog function name. */
    functions?: Record<string, ClientFunction>;
}
/** Marks a client catalog for `XCard.Box`'s `catalogs` prop. */
export declare function defineClientCatalog(catalog: ClientCatalog): ClientCatalog;
export declare function isClientCatalog(value: unknown): value is ClientCatalog;
export declare function clientCatalogId(catalog: ClientCatalog): string;
export interface BuiltClientCatalog {
    catalog: CatalogApi;
    /** Every component API of the catalog, with its Vue component if the host gave one */
    components: Map<ComponentApi, Component | undefined>;
}
/** Builds the web_core catalog of a client catalog; throws on an invalid definition. */
export declare function buildClientCatalog(entry: ClientCatalog): BuiltClientCatalog;
