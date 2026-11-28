export interface XCardFieldRule {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp | string;
    message?: string;
    validator?: (value: unknown) => string | undefined;
}
/** Validate a single field value against sequential rules; returns the first error message. */
export declare function validateFieldValue(value: unknown, rules?: XCardFieldRule[]): string | undefined;
/**
 * Lightweight form-field helper for custom A2UI components.
 * Writes back through Card-injected `onDataChange(path, value)` after each set.
 */
export declare function useXCardField(options: {
    path: string;
    onDataChange?: (path: string, value: unknown) => void;
    rules?: XCardFieldRule[];
    initialValue?: unknown;
}): {
    value: import('vue').Ref<{}, {}>;
    error: import('vue').Ref<string | undefined, string | undefined>;
    setValue: (next: unknown) => void;
    validate: () => boolean;
    valid: import('vue').ComputedRef<boolean>;
};
