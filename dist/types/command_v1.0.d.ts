export interface DataBinding_v1_0 {
    '@path': string;
}
export interface FunctionCall_v1_0 {
    '@call': string;
    catalogId?: string;
    args?: Record<string, unknown>;
}
export interface BaseComponent_v1_0 {
    /** UAX #31 identifier, unique in the surface */
    id: string;
    component: string;
    '@catalogId'?: string;
    '@accessibility'?: {
        label?: unknown;
        description?: unknown;
    };
    '@checks'?: {
        condition: DataBinding_v1_0 | FunctionCall_v1_0;
        message?: string;
    }[];
    [key: string]: any;
}
interface CreateSurface_v1_0 {
    version: '1.0';
    createSurface: {
        surfaceId: string;
        catalogId: string;
        sendDataModel?: boolean;
        [key: string]: unknown;
    };
}
interface UpdateComponents_v1_0 {
    version: '1.0';
    updateComponents: {
        surfaceId: string;
        components: BaseComponent_v1_0[];
    };
}
interface UpdateDataModel_v1_0 {
    version: '1.0';
    updateDataModel: {
        surfaceId: string;
        path?: string;
        value?: unknown;
    };
}
interface DeleteSurface_v1_0 {
    version: '1.0';
    deleteSurface: {
        surfaceId: string;
    };
}
interface CallRendererFunction_v1_0 {
    version: '1.0';
    callRendererFunction: {
        surfaceId?: string;
        functionCallId: string;
        callFunction: FunctionCall_v1_0;
    };
}
interface AgentFunctionResponse_v1_0 {
    version: '1.0';
    agentFunctionResponse: {
        functionCallId: string;
        value?: unknown;
        error?: {
            code: string;
            message: string;
        };
    };
}
export type XAgentCommand_v1_0 = CreateSurface_v1_0 | UpdateComponents_v1_0 | UpdateDataModel_v1_0 | DeleteSurface_v1_0 | CallRendererFunction_v1_0 | AgentFunctionResponse_v1_0;
export {};
