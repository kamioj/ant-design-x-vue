import { PropType } from 'vue';
export declare const A2uiButton: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    variant: {
        type: StringConstructor;
        default: string;
    };
    action: {
        type: PropType<() => unknown>;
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
    variant: {
        type: StringConstructor;
        default: string;
    };
    action: {
        type: PropType<() => unknown>;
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
export declare const A2uiTextField: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: (StringConstructor | NumberConstructor)[];
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string) => void>;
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
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: (StringConstructor | NumberConstructor)[];
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string) => void>;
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
export declare const A2uiCheckBox: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: BooleanConstructor;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: boolean) => void>;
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
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: BooleanConstructor;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: boolean) => void>;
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
export declare const A2uiChoicePicker: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
        type: PropType<{
            label?: unknown;
            value: string;
        }[]>;
        default: () => never[];
    };
    value: {
        type: PropType<string[]>;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string[]) => void>;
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
        type: PropType<{
            label?: unknown;
            value: string;
        }[]>;
        default: () => never[];
    };
    value: {
        type: PropType<string[]>;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string[]) => void>;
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
export declare const A2uiSlider: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
        type: PropType<(value: number) => void>;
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
        type: PropType<(value: number) => void>;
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
export declare const A2uiDateTimeInput: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: StringConstructor;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string) => void>;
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
    label: {
        type: StringConstructor;
        default: string;
    };
    value: {
        type: StringConstructor;
        default: undefined;
    };
    setValue: {
        type: PropType<(value: string) => void>;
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
