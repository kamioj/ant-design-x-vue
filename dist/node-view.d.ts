import { ComponentNode, NodeProps } from '@a2ui/web_core';
import { PropType, VNode } from 'vue';
type Plain = Record<string, unknown>;
/** Node props → the props a view component receives. */
export declare function toViewProps(parent: ComponentNode, props: NodeProps, index: Map<string, ComponentNode>): Plain;
export declare const NodeView: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    node: {
        type: PropType<ComponentNode>;
        required: true;
    };
    depth: {
        type: NumberConstructor;
        default: number;
    };
}>, () => VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    node: {
        type: PropType<ComponentNode>;
        required: true;
    };
    depth: {
        type: NumberConstructor;
        default: number;
    };
}>> & Readonly<{}>, {
    depth: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export {};
