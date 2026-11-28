/**
 * Catalog 管理模块
 * 用于加载和管理远程/本地组件定义
 */
/** Catalog 组件定义 */
export interface CatalogComponent {
    type: 'object';
    allOf?: any[];
    properties?: Record<string, any>;
    required?: string[];
    [key: string]: any;
}
/** Catalog 定义 */
export interface Catalog {
    $schema?: string;
    $id?: string;
    title?: string;
    description?: string;
    catalogId?: string;
    components?: Record<string, CatalogComponent>;
    functions?: Record<string, any>;
    $defs?: Record<string, any>;
}
/**
 * A catalog store scoped to one Box/app. Remote catalogs fetched through a
 * scoped registry never leak into another Box or SSR request.
 */
export interface CatalogRegistry {
    register(catalog: Catalog): string | undefined;
    get(catalogId: string): Catalog | undefined;
    has(catalogId: string): boolean;
    set(catalogId: string, catalog: Catalog): void;
    clear(): void;
}
export declare function createCatalogRegistry(): CatalogRegistry;
export interface CatalogFetchOptions {
    /** Registry used for lookup and caching. Defaults to the module-level one. */
    registry?: CatalogRegistry;
    /**
     * Custom fetch / transport. When provided, it is responsible for DNS
     * rebinding and redirect protections; the built-in Node transport pins the
     * validated address instead.
     */
    fetch?: typeof fetch;
    /** Explicitly allow loopback/private/internal hosts. Defaults to false. */
    allowInternalHosts?: boolean;
    /**
     * Hostnames or origins that bypass the internal-host checks, e.g.
     * `catalog.example.com`, `*.example.com` or `https://catalog.example.com`.
     */
    allowedHosts?: string[];
    /** Request timeout for the built-in Node transport. Defaults to 30s. */
    requestTimeoutMs?: number;
    /** Maximum response size for the built-in Node transport. Defaults to 5 MiB. */
    maxResponseBytes?: number;
}
/**
 * 注册本地 catalog
 * @param catalog catalog 定义
 */
export declare function registerCatalog(catalog: Catalog): void;
/**
 * @internal Build Node request options with the validated address pinned, while
 * preserving the original hostname for HTTP Host and TLS SNI.
 */
export declare function createPinnedRequestOptions(url: URL, address?: string, family?: number): Record<string, unknown>;
/**
 * 加载 catalog（支持远程 URL 或本地注册的 schema）
 * @param catalogId catalog 的 URL 或本地 ID
 * @param options scoped registry and URL access policy
 * @returns catalog 定义
 */
export declare function loadCatalog(catalogId: string, options?: CatalogFetchOptions): Promise<Catalog>;
/**
 * 验证组件是否符合 catalog 定义
 * @param catalog catalog 定义
 * @param componentName 组件名称
 * @param componentProps 组件属性
 * @returns 是否有效
 */
export declare function validateComponent(catalog: Catalog, componentName: string, componentProps: Record<string, any>): boolean;
/**
 * 获取组件的属性定义
 * @param catalog catalog 定义
 * @param componentName 组件名称
 * @returns 属性定义
 */
export declare function getComponentPropsSchema(catalog: Catalog, componentName: string): Record<string, any> | undefined;
/**
 * 清除默认 catalog 缓存与全局注册表。Scoped registries created by Box can be
 * cleared through `registry.clear()`.
 */
export declare function clearCatalogCache(): void;
