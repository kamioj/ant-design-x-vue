import { ComponentApi, SurfaceModel } from '@a2ui/web_core';
import { Component, ShallowRef } from 'vue';
import { HostCatalog, ProtocolVersionName } from './catalogs';
import { ClientCatalog } from './client-catalog';
import { ActionPayload, AgentFunctionHandler, RendererMessage } from './types/box';
export interface BoxStateOptions {
    componentNames: () => string[];
    catalogs: () => (HostCatalog | ClientCatalog)[] | undefined;
    onAction: () => ((payload: ActionPayload) => void) | undefined;
    onAgentFunction: () => AgentFunctionHandler | undefined;
    onMessage: () => ((message: RendererMessage) => void) | undefined;
    disabled: () => boolean;
}
type Plain = Record<string, any>;
/** surfaceId a command addresses, whatever its version */
export declare function commandSurfaceId(cmd: Plain): string | undefined;
export interface BoxState {
    /** bumps whenever a surface is created or deleted */
    readonly surfaces: ShallowRef<number>;
    /** Vue components of the client catalogs, by component API */
    readonly clientComponents: ShallowRef<Map<ComponentApi, Component | undefined>>;
    /**
     * Runs an agent's `callRendererFunction` message and resolves with the
     * `rendererFunctionResponse` messages, without sending them anywhere.
     */
    callRendererFunction(message: Record<string, unknown>): Promise<RendererMessage[]>;
    getSurface(id: string): SurfaceModel | undefined;
    process(commands: Plain[]): void;
    reset(): void;
    dispose(): void;
    getDataModel(version: ProtocolVersionName): Record<string, unknown> | undefined;
    /** Context a 2.x component passes to `onAction(name, context)`; merged into its next action. */
    addActionContext(surfaceId: string, componentId: string, context: Record<string, unknown>): void;
}
export declare function createBoxState(options: BoxStateOptions): BoxState;
export {};
