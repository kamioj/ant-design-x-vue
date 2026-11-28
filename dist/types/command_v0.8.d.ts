/** 数据绑定路径对象 */
export interface PathValue {
    path: string;
}
/** 字面字符串值对象（v0.8 特有） */
export interface LiteralStringValue {
    literalString: string;
}
/** v0.8 children 字段格式，支持数组或 explicitList 对象 */
export interface ExplicitList {
    explicitList: string[];
}
export interface ComponentWrapper_v0_8 {
    id: string;
    component: {
        [componentType: string]: {
            child?: string;
            children?: string[] | ExplicitList;
            [key: string]: any;
        };
    };
}
interface SurfaceUpdateCommand {
    surfaceUpdate: {
        surfaceId: string;
        components: ComponentWrapper_v0_8[];
    };
}
interface DataModelUpdateCommand {
    dataModelUpdate: {
        surfaceId: string;
        contents: Array<{
            key: string;
            valueString?: string;
            valueMap?: Array<{
                key: string;
                valueString: string;
            }>;
        }>;
    };
}
interface BeginRenderingCommand {
    beginRendering: {
        surfaceId: string;
        root: string;
    };
}
interface DeleteSurfaceCommand {
    deleteSurface: {
        surfaceId: string;
    };
}
export type A2UICommand_v0_8 = SurfaceUpdateCommand | DataModelUpdateCommand | BeginRenderingCommand | DeleteSurfaceCommand;
export type XAgentCommand_v0_8 = A2UICommand_v0_8;
export {};
