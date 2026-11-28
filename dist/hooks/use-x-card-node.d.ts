import { NodeContextValue } from '../context';
/**
 * The node a card component renders: its web_core `ComponentNode`, surface,
 * `buildChild` for child references in props (`tabs[].child`, `trigger`, …),
 * and the Box's read-only flag and Markdown renderer.
 */
export declare function useXCardNode(): NodeContextValue | undefined;
