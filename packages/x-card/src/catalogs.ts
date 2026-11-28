/**
 * Catalogs the card loader hands to `@a2ui/web_core`.
 *
 * - The basic catalogs of v0.8, v0.9 and v1.0 come from web_core (component
 *   schemas and the renderer-side functions). Their components are rendered by
 *   the Vue components the host passes to `XCard.Box` under the same names.
 * - Any other catalog id a surface names is served by a permissive catalog
 *   built from the host's component names: children, child and action are
 *   structural, every other property may be a literal, a data binding or a
 *   function call. This keeps the loose behaviour of x-card 2.x for custom
 *   component sets that never shipped a real catalog document.
 * - Hosts may pass their own catalogs (web_core `Catalog` instances or v1.0
 *   catalog definition documents), e.g. a catalog of agent functions.
 */
import { Catalog, type CatalogApi, type ComponentApi } from '@a2ui/web_core';
// The basic catalogs' schemas and functions come from web_core's own source
// files (alias in vite.config.mts): its public entry points also re-export the
// Lit implementation of the basic catalog, which bundlers fail to drop.
import * as basicV1 from '@a2ui-web-core-src/catalogs/basic/v1/components/basic_components.js';
import { BASIC_FUNCTIONS as V1_FUNCTIONS } from '@a2ui-web-core-src/catalogs/basic/v1/functions/basic_functions.js';
import { BASIC_COMPONENTS as V08_COMPONENTS } from '@a2ui-web-core-src/v0_8/basic_catalog/components/basic_components.js';
import * as basicV09 from '@a2ui-web-core-src/v0_9/basic_catalog/components/basic_components.js';
import { BASIC_FUNCTIONS as V09_FUNCTIONS } from '@a2ui-web-core-src/v0_9/basic_catalog/functions/basic_functions.js';
import * as schemaV09 from '@a2ui-web-core-src/v0_9/schema/common-types.js';
import * as schemaV1 from '@a2ui-web-core-src/v1_0/schema/common-types.js';
import { z } from 'zod';

export const BASIC_CATALOG_V1_0_ID =
  'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json';
export const BASIC_CATALOG_V0_9_ID =
  'https://a2ui.org/specification/v0_9/catalogs/basic/catalog.json';
export const BASIC_CATALOG_V0_8_ID =
  'https://a2ui.org/specification/v0_8/standard_catalog_definition.json';

export type ProtocolVersionName = 'v0.8' | 'v0.9' | '1.0';

/** A catalog the host adds: a web_core catalog or a v1.0 catalog definition document. */
export type HostCatalog =
  | CatalogApi
  | Catalog<ComponentApi, any>
  | Record<string, unknown>;

const V1_COMPONENTS: ComponentApi[] = [
  basicV1.TextApi,
  basicV1.ImageApi,
  basicV1.IconApi,
  basicV1.VideoApi,
  basicV1.AudioPlayerApi,
  basicV1.RowApi,
  basicV1.ColumnApi,
  basicV1.ListApi,
  basicV1.CardApi,
  basicV1.TabsApi,
  basicV1.ModalApi,
  basicV1.DividerApi,
  basicV1.ButtonApi,
  basicV1.TextFieldApi,
  basicV1.CheckBoxApi,
  basicV1.ChoicePickerApi,
  basicV1.SliderApi,
  basicV1.DateTimeInputApi,
];

const V09_COMPONENTS: ComponentApi[] = [
  basicV09.TextApi,
  basicV09.ImageApi,
  basicV09.IconApi,
  basicV09.VideoApi,
  basicV09.AudioPlayerApi,
  basicV09.RowApi,
  basicV09.ColumnApi,
  basicV09.ListApi,
  basicV09.CardApi,
  basicV09.TabsApi,
  basicV09.ModalApi,
  basicV09.DividerApi,
  basicV09.ButtonApi,
  basicV09.TextFieldApi,
  basicV09.CheckBoxApi,
  basicV09.ChoicePickerApi,
  basicV09.SliderApi,
  basicV09.DateTimeInputApi,
];

/** The basic catalogs of every protocol version web_core speaks. */
export function createBasicCatalogs(): CatalogApi[] {
  return [
    new Catalog(BASIC_CATALOG_V1_0_ID, '1.0', V1_COMPONENTS, V1_FUNCTIONS),
    new Catalog(BASIC_CATALOG_V0_9_ID, 'v0.9', V09_COMPONENTS, V09_FUNCTIONS),
    new Catalog(BASIC_CATALOG_V0_8_ID, '0.8', V08_COMPONENTS, []),
  ] as CatalogApi[];
}

export function isBasicCatalogId(id: string): boolean {
  return (
    id === BASIC_CATALOG_V1_0_ID ||
    id === BASIC_CATALOG_V0_9_ID ||
    id === BASIC_CATALOG_V0_8_ID
  );
}

function looseSchema(version: ProtocolVersionName): z.ZodTypeAny {
  const s = version === '1.0' ? schemaV1 : schemaV09;
  return z
    .object({
      child: s.ComponentIdSchema.optional(),
      children: s.ChildListSchema.optional(),
      action: s.ActionSchema.optional(),
    })
    .catchall(z.union([s.DynamicValueSchema, z.any()]));
}

/** A permissive catalog for a catalog id no real definition was given for. */
export function createLooseCatalog(
  catalogId: string,
  version: ProtocolVersionName,
  componentNames: string[],
): CatalogApi {
  const schema = looseSchema(version === 'v0.8' ? 'v0.9' : version);
  const apis = componentNames.map((name) => ({ name, schema }));
  return new Catalog(
    catalogId,
    version === 'v0.8' ? '0.8' : version,
    apis,
    version === '1.0' ? V1_FUNCTIONS : V09_FUNCTIONS,
  ) as CatalogApi;
}

/** Turns what the host passed into a web_core catalog; throws on an invalid document. */
export function toCatalog(entry: HostCatalog): CatalogApi {
  // x-card bundles its own web_core, so a host's Catalog is recognised by shape
  const maybe = entry as { id?: unknown; components?: unknown };
  if (
    entry instanceof Catalog ||
    (typeof maybe.id === 'string' && maybe.components instanceof Map)
  ) {
    return entry as CatalogApi;
  }
  const doc = entry as Record<string, any>;
  const id = String(doc.catalogId ?? doc.$id ?? '');
  if (!id) throw new Error('A catalog definition must have a catalogId');
  const version = String(doc.protocolVersion ?? '1.0');
  return Catalog.fromJson(doc, version, id);
}

/** Message protocol version of an agent-to-renderer message. */
export function messageVersion(
  message: Record<string, unknown>,
): ProtocolVersionName {
  const v = message.version;
  if (v === '1.0' || (typeof v === 'string' && v.startsWith('1.')))
    return '1.0';
  if (v === 'v0.9' || v === '0.9' || v === 'v0.9.1') return 'v0.9';
  if (
    'surfaceUpdate' in message ||
    'beginRendering' in message ||
    'dataModelUpdate' in message
  )
    return 'v0.8';
  return 'v0.9';
}
