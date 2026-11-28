import { A2uiAudioPlayer, A2uiCard, A2uiColumn, A2uiDivider, A2uiIcon, A2uiImage, A2uiList, A2uiModal, A2uiRow, A2uiTabs, A2uiText, A2uiVideo } from './display';
import { A2uiButton, A2uiCheckBox, A2uiChoicePicker, A2uiDateTimeInput, A2uiSlider, A2uiTextField } from './inputs';
export { safeUrl } from './shared';
/** For `XCard.Box`'s `fallbackComponent`: shows a component no Vue component was given for. */
export declare const placeholderComponent: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const basicComponents: {
    Text: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Image: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Icon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        name: {
            type: import('vue').PropType<string | import('./shared').Plain>;
            default: string;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }> | null, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        name: {
            type: import('vue').PropType<string | import('./shared').Plain>;
            default: string;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        name: string | import('./shared').Plain;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    Video: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    AudioPlayer: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Row: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Column: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    List: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Card: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Tabs: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        tabs: {
            type: import('vue').PropType<{
                title?: unknown;
                child?: import('..').ChildRef;
            }[]>;
            default: () => never[];
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        tabs: {
            type: import('vue').PropType<{
                title?: unknown;
                child?: import('..').ChildRef;
            }[]>;
            default: () => never[];
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            child?: import('..').ChildRef;
        }[];
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    Modal: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        trigger: {
            type: import('vue').PropType<import('..').ChildRef>;
            default: undefined;
        };
        content: {
            type: import('vue').PropType<import('..').ChildRef>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        trigger: {
            type: import('vue').PropType<import('..').ChildRef>;
            default: undefined;
        };
        content: {
            type: import('vue').PropType<import('..').ChildRef>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
        content: import('..').ChildRef;
        trigger: import('..').ChildRef;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    Divider: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        axis: {
            type: StringConstructor;
            default: string;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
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
    Button: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        variant: {
            type: StringConstructor;
            default: string;
        };
        action: {
            type: import('vue').PropType<() => unknown>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        variant: {
            type: StringConstructor;
            default: string;
        };
        action: {
            type: import('vue').PropType<() => unknown>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        action: () => unknown;
        variant: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    TextField: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: (StringConstructor | NumberConstructor)[];
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string) => void>;
            default: undefined;
        };
        placeholder: {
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: (StringConstructor | NumberConstructor)[];
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string) => void>;
            default: undefined;
        };
        placeholder: {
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
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        value: string | number;
        label: string;
        variant: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
        placeholder: string;
        setValue: (value: string) => void;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    CheckBox: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: BooleanConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: boolean) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: BooleanConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: boolean) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        value: boolean;
        label: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
        setValue: (value: boolean) => void;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    ChoicePicker: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        variant: {
            type: StringConstructor;
            default: string;
        };
        displayStyle: {
            type: StringConstructor;
            default: string;
        };
        filterable: {
            type: BooleanConstructor;
            default: boolean;
        };
        options: {
            type: import('vue').PropType<{
                label?: unknown;
                value: string;
            }[]>;
            default: () => never[];
        };
        value: {
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string[]) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        variant: {
            type: StringConstructor;
            default: string;
        };
        displayStyle: {
            type: StringConstructor;
            default: string;
        };
        filterable: {
            type: BooleanConstructor;
            default: boolean;
        };
        options: {
            type: import('vue').PropType<{
                label?: unknown;
                value: string;
            }[]>;
            default: () => never[];
        };
        value: {
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string[]) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        value: string[];
        options: {
            label?: unknown;
            value: string;
        }[];
        label: string;
        variant: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
        setValue: (value: string[]) => void;
        displayStyle: string;
        filterable: boolean;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    Slider: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        min: {
            type: NumberConstructor;
            default: number;
        };
        max: {
            type: NumberConstructor;
            default: number;
        };
        steps: {
            type: NumberConstructor;
            default: undefined;
        };
        value: {
            type: NumberConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: number) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        min: {
            type: NumberConstructor;
            default: number;
        };
        max: {
            type: NumberConstructor;
            default: number;
        };
        steps: {
            type: NumberConstructor;
            default: undefined;
        };
        value: {
            type: NumberConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: number) => void>;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        value: number;
        label: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
        setValue: (value: number) => void;
        min: number;
        max: number;
        steps: number;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    DateTimeInput: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: StringConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string) => void>;
            default: undefined;
        };
        enableDate: {
            type: BooleanConstructor;
            default: boolean;
        };
        enableTime: {
            type: BooleanConstructor;
            default: boolean;
        };
        min: {
            type: StringConstructor;
            default: undefined;
        };
        max: {
            type: StringConstructor;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
        [key: string]: any;
    }>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: StringConstructor;
            default: string;
        };
        value: {
            type: StringConstructor;
            default: undefined;
        };
        setValue: {
            type: import('vue').PropType<(value: string) => void>;
            default: undefined;
        };
        enableDate: {
            type: BooleanConstructor;
            default: boolean;
        };
        enableTime: {
            type: BooleanConstructor;
            default: boolean;
        };
        min: {
            type: StringConstructor;
            default: undefined;
        };
        max: {
            type: StringConstructor;
            default: undefined;
        };
        weight: {
            type: NumberConstructor;
            default: undefined;
        };
        accessibility: {
            type: import('vue').PropType<{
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
            type: import('vue').PropType<string[]>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        value: string;
        label: string;
        weight: number;
        accessibility: {
            label?: string;
            description?: string;
        };
        isValid: boolean;
        validationErrors: string[];
        setValue: (value: string) => void;
        min: string;
        max: string;
        enableDate: boolean;
        enableTime: boolean;
    }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
};
export { A2uiAudioPlayer, A2uiButton, A2uiCard, A2uiCheckBox, A2uiChoicePicker, A2uiColumn, A2uiDateTimeInput, A2uiDivider, A2uiIcon, A2uiImage, A2uiList, A2uiModal, A2uiRow, A2uiSlider, A2uiTabs, A2uiText, A2uiTextField, A2uiVideo, };
