import { PropType, VNode } from 'vue';
export type Plain = Record<string, unknown>;
/** Props every basic component accepts from the node view. */
export declare const commonProps: {
    weight: {
        type: NumberConstructor;
        default: undefined;
    };
    accessibility: {
        type: PropType<{
            label?: string;
            description?: string;
        }>;
        default: undefined;
    };
    isValid: {
        type: BooleanConstructor;
        default: undefined;
    };
    validationErrors: {
        type: PropType<string[]>;
        default: undefined;
    };
};
export interface CommonProps {
    weight?: number;
    accessibility?: {
        label?: string;
        description?: string;
    };
    isValid?: boolean;
    validationErrors?: string[];
}
/** Style and aria attributes of a component's root element. */
export declare function rootAttrs(props: CommonProps, style?: Record<string, unknown>): {
    style: {
        flex?: string | undefined;
        minWidth: number;
    };
    'aria-label': string | undefined;
    'aria-description': string | undefined;
};
/** Check messages show once the user has changed the field, not on a fresh card. */
export declare function useTouched(): {
    touched: import('vue').Ref<boolean, boolean>;
    touch: () => void;
};
/** Whether the card is read-only. */
export declare function useDisabled(): import('vue').ComputedRef<boolean>;
/** Only http(s) and same-origin paths; javascript:, data:, blob: and protocol-relative URLs are dropped. */
export declare function safeUrl(raw: unknown): string;
/** Labelled field with its check messages underneath. */
export declare function field(props: CommonProps & {
    label?: unknown;
}, control: VNode | VNode[], showErrors?: boolean): VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>;
export declare const ALIGN: Record<string, string>;
export declare const JUSTIFY: Record<string, string>;
