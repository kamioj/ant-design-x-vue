import Box from './Box.vue';
import Card from './Card';

export {
  getRendererCapabilities,
  type RendererCapabilitiesOptions,
} from './capabilities';
export {
  clearCatalogCache,
  createCatalogRegistry,
  loadCatalog,
  registerCatalog,
  validateComponent,
} from './catalog';
export type {
  Catalog,
  CatalogComponent,
  CatalogFetchOptions,
  CatalogRegistry,
} from './catalog';
export {
  BASIC_CATALOG_V0_8_ID,
  BASIC_CATALOG_V0_9_ID,
  BASIC_CATALOG_V1_0_ID,
  type HostCatalog,
  type ProtocolVersionName,
} from './catalogs';
export {
  defineClientCatalog,
  isClientCatalog,
  type ClientCatalog,
  type ClientFunction,
  type ClientFunctionContext,
} from './client-catalog';
export type { ChildRef, NodeContextValue } from './context';
export { runRendererFunction } from './renderer-functions';
export type {
  ActionEnvelope,
  ActionPayload,
  AgentFunctionCall,
  AgentFunctionHandler,
  AgentFunctionResult,
  BoxProps,
  MarkdownRenderer,
  RendererMessage,
  XCardCommand,
} from './types/box';
export type { XAgentCommand_v0_8 } from './types/command_v0.8';
export type { XAgentCommand_v0_9 } from './types/command_v0.9';
export type {
  BaseComponent_v1_0,
  XAgentCommand_v1_0,
} from './types/command_v1.0';

const XCard = { Card, Box };

export default XCard;
