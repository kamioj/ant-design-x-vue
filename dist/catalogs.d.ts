import { Catalog, CatalogApi, ComponentApi } from '@a2ui/web_core';
export declare const BASIC_CATALOG_V1_0_ID = "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json";
export declare const BASIC_CATALOG_V0_9_ID = "https://a2ui.org/specification/v0_9/catalogs/basic/catalog.json";
export declare const BASIC_CATALOG_V0_8_ID = "https://a2ui.org/specification/v0_8/standard_catalog_definition.json";
export type ProtocolVersionName = 'v0.8' | 'v0.9' | '1.0';
/** A catalog the host adds: a web_core catalog or a v1.0 catalog definition document. */
export type HostCatalog = CatalogApi | Catalog<ComponentApi, any> | Record<string, unknown>;
/** The basic catalogs of every protocol version web_core speaks. */
export declare function createBasicCatalogs(): CatalogApi[];
export declare function isBasicCatalogId(id: string): boolean;
/** A permissive catalog for a catalog id no real definition was given for. */
export declare function createLooseCatalog(catalogId: string, version: ProtocolVersionName, componentNames: string[]): CatalogApi;
/** Turns what the host passed into a web_core catalog; throws on an invalid document. */
export declare function toCatalog(entry: HostCatalog): CatalogApi;
/** Message protocol version of an agent-to-renderer message. */
export declare function messageVersion(message: Record<string, unknown>): ProtocolVersionName;
