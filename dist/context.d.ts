import { ComponentApi, ComponentNode, SurfaceModel } from '@a2ui/web_core';
import { Component, ComputedRef, InjectionKey, VNode } from 'vue';
import { BoxState } from './box-state';
import { MarkdownRenderer } from './types/box';
export interface BoxContextValue {
    state: BoxState;
    components: Record<string, Component>;
    /** Vue components of client catalog component APIs */
    clientComponents: Map<ComponentApi, Component | undefined>;
    /** Component for a node no Vue component was given for */
    fallback?: Component;
    disabled: boolean;
    markdown?: MarkdownRenderer;
}
export declare const boxContextKey: InjectionKey<ComputedRef<BoxContextValue>>;
/** A child reference in a component's props: a node id, or an id with the data path of a template item. */
export type ChildRef = string | {
    id: string;
    basePath: string;
};
export interface NodeContextValue {
    node: ComponentNode;
    surface: SurfaceModel | undefined;
    /** Renders a child the node's props refer to. */
    buildChild: (ref: ChildRef | undefined | null) => VNode | null;
    /** The Box is read-only. */
    disabled: ComputedRef<boolean>;
    /** The Box's Markdown renderer, if any. */
    markdown: ComputedRef<MarkdownRenderer | undefined>;
}
export declare const nodeContextKey: InjectionKey<NodeContextValue>;
