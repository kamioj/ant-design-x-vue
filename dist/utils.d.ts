/**
 * Card shared utility functions
 * Utility functions shared by v0.8 and v0.9 versions
 */
/** Get value from nested object by path, path format like /booking/date */
export declare function getValueByPath(obj: Record<string, any>, path: string): any;
/** Write value to nested object by path (immutable), path format like /booking/selectedCoffee */
export declare function setValueByPath(obj: Record<string, any>, path: string, value: any): Record<string, any>;
/** Check if string is a data binding path (starts with /) */
export declare function isPathValue(val: any): val is string;
/** Check if a value is a path object in { path: string } format */
export declare function isPathObject(val: any): val is {
    path: string;
};
/**
 * Validate if component conforms to catalog definition
 * @param catalog catalog definition
 * @param componentName component name
 * @param componentProps component properties
 * @returns { valid: boolean, errors: string[] }
 */
export declare function validateComponentAgainstCatalog(catalog: any, componentName: string, componentProps: Record<string, any>): {
    valid: boolean;
    errors: string[];
};
