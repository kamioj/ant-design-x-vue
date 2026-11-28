import { PropType } from 'vue';
import { ChildRef } from '../context';
import { Plain } from './shared';
export declare const A2uiText: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    text: {
        type: (StringConstructor | NumberConstructor | BooleanConstructor)[];
        default: string;
    };
    variant: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    text: {
        type: (StringConstructor | NumberConstructor | BooleanConstructor)[];
        default: string;
    };
    variant: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    text: string | number | boolean;
    variant: string;
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiImage: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    description: {
        type: StringConstructor;
        default: string;
    };
    fit: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    description: {
        type: StringConstructor;
        default: string;
    };
    fit: {
        type: StringConstructor;
        default: string;
    };
    variant: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    url: string;
    description: string;
    variant: string;
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    fit: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiIcon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    name: {
        type: PropType<string | Plain>;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    name: {
        type: PropType<string | Plain>;
        default: string;
    };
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
}>> & Readonly<{}>, {
    name: string | Plain;
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiVideo: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    posterUrl: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    posterUrl: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    url: string;
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    posterUrl: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiAudioPlayer: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    description: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    url: {
        type: StringConstructor;
        default: string;
    };
    description: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    url: string;
    description: string;
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiRow: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    direction: string;
    align: string;
    justify: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiColumn: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    direction: string;
    align: string;
    justify: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiList: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    align: {
        type: StringConstructor;
        default: string;
    };
    justify: {
        type: StringConstructor;
        default: string;
    };
    direction: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    direction: string;
    align: string;
    justify: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiCard: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiDivider: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    axis: {
        type: StringConstructor;
        default: string;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    axis: {
        type: StringConstructor;
        default: string;
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    axis: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const A2uiTabs: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    tabs: {
        type: PropType<{
            title?: unknown;
            child?: ChildRef;
        }[]>;
        default: () => never[];
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    tabs: {
        type: PropType<{
            title?: unknown;
            child?: ChildRef;
        }[]>;
        default: () => never[];
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    tabs: {
        title?: unknown;
        child?: ChildRef;
    }[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
/** Modal: the trigger opens it (read-only cards can still open it; their controls stay disabled). */
export declare const A2uiModal: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    trigger: {
        type: PropType<ChildRef>;
        default: undefined;
    };
    content: {
        type: PropType<ChildRef>;
        default: undefined;
    };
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
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    trigger: {
        type: PropType<ChildRef>;
        default: undefined;
    };
    content: {
        type: PropType<ChildRef>;
        default: undefined;
    };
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
}>> & Readonly<{}>, {
    weight: number;
    accessibility: {
        label?: string;
        description?: string;
    };
    isValid: boolean;
    validationErrors: string[];
    content: ChildRef;
    trigger: ChildRef;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
/**
 * Stands in for a component no Vue component was given for (`XCard.Box`'s
 * `fallbackComponent`): shows the component name and its resolved props, and
 * renders its children. Useful while trying out a client catalog.
 */
export declare const A2uiPlaceholder: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
