import { Component } from 'vue';
import { CatalogFetchOptions } from '../catalog';
import { HostCatalog, ProtocolVersionName } from '../catalogs';
import { XAgentCommand_v0_8 } from './command_v0.8';
import { A2UICommand_v0_9 } from './command_v0.9';
import { XAgentCommand_v1_0 } from './command_v1.0';
type ComponentName = `${Uppercase<string>}${string}`;
/** Any agent-to-renderer message the Box accepts. */
export type XCardCommand = A2UICommand_v0_9 | XAgentCommand_v0_8 | XAgentCommand_v1_0;
/** The spec `action` envelope (renderer → agent) for the surface's protocol version. */
export interface ActionEnvelope {
    version: 'v0.9' | '1.0' | (string & {});
    action: {
        name: string;
        surfaceId: string;
        sourceComponentId: string;
        timestamp: string;
        context: Record<string, unknown>;
        userMessage?: string;
    };
}
export interface ActionPayload {
    name: string;
    surfaceId: string;
    /** Action context with every binding resolved to its value. */
    context: Record<string, any>;
    sourceComponentId?: string;
    timestamp?: string;
    /** v1.0 `event.userMessage`, resolved. */
    userMessage?: string;
    /** Protocol version of the surface the action came from. */
    version?: ProtocolVersionName;
    /** The ready-to-send spec envelope. */
    message?: ActionEnvelope;
    /** `renderer_data_model` of the surfaces that set `sendDataModel`. */
    dataModel?: Record<string, unknown>;
}
/** A v1.0 `callAgentFunction.callFunction`. */
export interface AgentFunctionCall {
    '@call': string;
    catalogId: string;
    args: Record<string, unknown>;
}
/** The body of an `agentFunctionResponse`, without its functionCallId. */
export type AgentFunctionResult = {
    value: unknown;
} | {
    error: {
        code: string;
        message: string;
    };
};
/**
 * Runs a function the card calls on the agent. Resolve with the response body
 * (`{ value }` / `{ error }`), a whole `agentFunctionResponse` message, or a
 * list of agent-to-renderer messages; a rejection becomes `EXECUTION_ERROR`.
 */
export type AgentFunctionHandler = (surfaceId: string, callFunction: AgentFunctionCall, functionCallId: string) => Promise<AgentFunctionResult | Record<string, unknown> | Record<string, unknown>[] | unknown>;
/** Renderer-to-agent messages other than actions and agent function calls. */
export type RendererMessage = {
    version: string;
    error: Record<string, unknown>;
} | {
    version: string;
    rendererFunctionResponse: Record<string, unknown>;
};
/** Turns `Text` Markdown into sanitized HTML. */
export type MarkdownRenderer = (markdown: string) => string;
export interface BoxProps {
    components?: Record<ComponentName, Component>;
    commands?: XCardCommand[];
    onAction?: (payload: ActionPayload) => void;
    /** Answers the card's `callAgentFunction`; the response is fed back to the card. */
    onAgentFunction?: AgentFunctionHandler;
    /** Error and renderer-function-response messages meant for the agent. */
    onMessage?: (message: RendererMessage) => void;
    /** Extra catalogs (web_core `Catalog`s or v1.0 catalog definitions), e.g. agent functions. */
    catalogs?: HostCatalog[];
    /** Read-only cards: inputs and buttons are disabled and actions are dropped. */
    disabled?: boolean;
    /** Markdown renderer for basic `Text`. Without one, Markdown shows as plain text. */
    markdown?: MarkdownRenderer;
    /** Kept for compatibility; catalogs are no longer fetched by the Box. */
    catalogOptions?: CatalogFetchOptions;
}
export {};
