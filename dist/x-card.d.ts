export { getRendererCapabilities, type RendererCapabilitiesOptions, } from './capabilities';
export { clearCatalogCache, createCatalogRegistry, loadCatalog, registerCatalog, validateComponent, } from './catalog';
export type { Catalog, CatalogComponent, CatalogFetchOptions, CatalogRegistry, } from './catalog';
export { BASIC_CATALOG_V0_8_ID, BASIC_CATALOG_V0_9_ID, BASIC_CATALOG_V1_0_ID, type HostCatalog, type ProtocolVersionName, } from './catalogs';
export { defineClientCatalog, isClientCatalog, type ClientCatalog, type ClientFunction, type ClientFunctionContext, } from './client-catalog';
export type { ChildRef, NodeContextValue } from './context';
export { runRendererFunction } from './renderer-functions';
export type { ActionEnvelope, ActionPayload, AgentFunctionCall, AgentFunctionHandler, AgentFunctionResult, BoxProps, MarkdownRenderer, RendererMessage, XCardCommand, } from './types/box';
export type { XAgentCommand_v0_8 } from './types/command_v0.8';
export type { XAgentCommand_v0_9 } from './types/command_v0.9';
export type { BaseComponent_v1_0, XAgentCommand_v1_0, } from './types/command_v1.0';
declare const XCard: {
    Card: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        id: {
            type: StringConstructor;
            required: true;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        id: {
            type: StringConstructor;
            required: true;
        };
    }>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    Box: {
        new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
            commands?: import('./x-card').XCardCommand[];
            components?: Record<string, any>;
            onAction?: (payload: import('./x-card').ActionPayload) => void;
            onAgentFunction?: import('./x-card').AgentFunctionHandler;
            onMessage?: (message: import('./x-card').RendererMessage) => void;
            catalogs?: (import('./catalogs').HostCatalog | import('./client-catalog').ClientCatalog)[];
            fallbackComponent?: import('vue').Component;
            disabled?: boolean;
            markdown?: import('./x-card').MarkdownRenderer;
            catalogOptions?: import('./catalog').CatalogFetchOptions;
        }> & Readonly<{}>, {
            hasSurface: (surfaceId: string) => boolean;
            callRendererFunction: (message: Record<string, unknown>) => Promise<import('./x-card').RendererMessage[]>;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, HTMLDivElement, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            commands?: import('./x-card').XCardCommand[];
            components?: Record<string, any>;
            onAction?: (payload: import('./x-card').ActionPayload) => void;
            onAgentFunction?: import('./x-card').AgentFunctionHandler;
            onMessage?: (message: import('./x-card').RendererMessage) => void;
            catalogs?: (import('./catalogs').HostCatalog | import('./client-catalog').ClientCatalog)[];
            fallbackComponent?: import('vue').Component;
            disabled?: boolean;
            markdown?: import('./x-card').MarkdownRenderer;
            catalogOptions?: import('./catalog').CatalogFetchOptions;
        }> & Readonly<{}>, {
            hasSurface: (surfaceId: string) => boolean;
            callRendererFunction: (message: Record<string, unknown>) => Promise<import('./x-card').RendererMessage[]>;
        }, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import('vue').ComponentOptionsBase<Readonly<{
        commands?: import('./x-card').XCardCommand[];
        components?: Record<string, any>;
        onAction?: (payload: import('./x-card').ActionPayload) => void;
        onAgentFunction?: import('./x-card').AgentFunctionHandler;
        onMessage?: (message: import('./x-card').RendererMessage) => void;
        catalogs?: (import('./catalogs').HostCatalog | import('./client-catalog').ClientCatalog)[];
        fallbackComponent?: import('vue').Component;
        disabled?: boolean;
        markdown?: import('./x-card').MarkdownRenderer;
        catalogOptions?: import('./catalog').CatalogFetchOptions;
    }> & Readonly<{}>, {
        hasSurface: (surfaceId: string) => boolean;
        callRendererFunction: (message: Record<string, unknown>) => Promise<import('./x-card').RendererMessage[]>;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
        $slots: {
            default?(_: {}): any;
        };
    });
};
export default XCard;
