/**
 * Renders one resolved web_core `ComponentNode` with the host's Vue component
 * of the same type. Mirrors `@a2ui/react`'s node view:
 *
 * - the node's `props` signal is followed with a web_core `effect`;
 * - a `ResolvedBinding` becomes its value plus a `setXxx` setter (a no-op when
 *   the binding is not writable);
 * - a child node becomes a child reference (its id, or `{ id, basePath }` for
 *   a template item), rendered with `buildChild`;
 * - actions arrive as functions; calling one dispatches the event or runs the
 *   function call, with every binding resolved by web_core.
 *
 * The component also gets, for x-card 2.x components, `onAction()` (runs the
 * node's action) and `onDataChange(path, value)` (writes the data model), and
 * its default slot renders `child` / `children`.
 */
import {
  ResolvedBinding,
  effect,
  getValue,
  isComponentNode,
  isWritable,
  peekValue,
  type ComponentNode,
  type NodeProps,
} from '@a2ui/web_core';
import {
  computed,
  defineComponent,
  h,
  inject,
  markRaw,
  onBeforeUnmount,
  provide,
  shallowRef,
  toRaw,
  type PropType,
  type VNode,
} from 'vue';
import { boxContextKey, nodeContextKey, type ChildRef } from './context';

/** Guard against agent-provided trees that are deeper than any real UI. */
const MAX_RENDER_DEPTH = 100;

type Plain = Record<string, unknown>;

function isPlainObject(value: unknown): value is Plain {
  if (!value || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function toViewValue(
  parent: ComponentNode,
  value: unknown,
  index: Map<string, ComponentNode>,
): unknown {
  if (isComponentNode(value)) {
    index.set(value.id, value);
    return value.dataPath !== parent.dataPath
      ? { id: value.id, basePath: value.dataPath }
      : value.id;
  }
  if (value instanceof ResolvedBinding)
    return toViewValue(parent, value.value, index);
  if (Array.isArray(value))
    return value.map((item) => toViewValue(parent, item, index));
  if (isPlainObject(value)) return toViewProps(parent, value, index);
  return value;
}

/** Node props → the props a view component receives. */
export function toViewProps(
  parent: ComponentNode,
  props: NodeProps,
  index: Map<string, ComponentNode>,
): Plain {
  const result: Plain = {};
  for (const [key, inner] of Object.entries(props)) {
    if (inner instanceof ResolvedBinding) {
      result[key] = toViewValue(parent, inner.value, index);
      result[`set${key.charAt(0).toUpperCase()}${key.slice(1)}`] = isWritable(
        inner,
      )
        ? inner.set
        : () => {};
    } else {
      result[key] = toViewValue(parent, inner, index);
    }
  }
  return result;
}

function childNodes(props: NodeProps): ComponentNode[] {
  const out: ComponentNode[] = [];
  const children = props.children;
  if (Array.isArray(children))
    for (const child of children) if (isComponentNode(child)) out.push(child);
  if (isComponentNode(props.child)) out.push(props.child);
  return out;
}

const V08_LITERALS = [
  'literalString',
  'literalNumber',
  'literalBoolean',
  'literalArray',
];

/**
 * web_core's node layer leaves v0.8 values (`{ path }`, `{ literalString }`, …)
 * as they are; resolve them here, reading the data model through signals so
 * the enclosing effect re-runs when the bound value changes.
 */
function resolveV08(
  value: unknown,
  model: { getSignal(path: string): unknown } | undefined,
): unknown {
  if (
    isComponentNode(value) ||
    value instanceof ResolvedBinding ||
    typeof value === 'function'
  )
    return value;
  if (Array.isArray(value)) return value.map((item) => resolveV08(item, model));
  if (!isPlainObject(value)) return value;
  const keys = Object.keys(value);
  const literal = keys.find((key) => V08_LITERALS.includes(key));
  if (
    literal &&
    (keys.length === 1 || (keys.length === 2 && 'path' in value))
  ) {
    if ('path' in value && model) {
      const bound = getValue(model.getSignal(String(value.path)) as never);
      if (bound !== undefined) return bound;
    }
    return value[literal];
  }
  if (keys.length === 1 && typeof value.path === 'string') {
    return model ? getValue(model.getSignal(value.path) as never) : undefined;
  }
  const out: Plain = {};
  for (const [key, inner] of Object.entries(value))
    out[key] = resolveV08(inner, model);
  return out;
}

function declaresProp(component: unknown, key: string): boolean {
  const declared = (component as { props?: unknown } | null)?.props;
  if (Array.isArray(declared)) return declared.includes(key);
  return !!declared && typeof declared === 'object' && key in declared;
}

export const NodeView = defineComponent({
  name: 'AXCardNode',
  props: {
    node: { type: Object as PropType<ComponentNode>, required: true },
    depth: { type: Number, default: 0 },
  },
  setup(props) {
    const box = inject(boxContextKey, null);
    const node = props.node;
    const raw = shallowRef<NodeProps>(peekValue(node.props) ?? {});
    const surfaceOf = () => node.context?.dataContext.surface;
    const v08 =
      String(surfaceOf()?.protocolVersion ?? '').replace(/^v/, '') === '0.8';
    const stop = effect(() => {
      const next = getValue(node.props) ?? {};
      raw.value = v08
        ? (resolveV08(next, surfaceOf()?.dataModel) as NodeProps)
        : next;
    });
    onBeforeUnmount(() => stop());

    let index = new Map<string, ComponentNode>();
    const view = computed(() => {
      const next = new Map<string, ComponentNode>();
      const result = toViewProps(node, raw.value, next);
      index = next;
      return result;
    });

    const render = (child: ComponentNode): VNode =>
      h(NodeView, {
        node: child,
        depth: props.depth + 1,
        key: child.instanceId,
      });

    function buildChild(ref: ChildRef | undefined | null): VNode | null {
      if (!ref) return null;
      void view.value;
      const id = typeof ref === 'string' ? ref : ref.id;
      const found = index.get(id);
      if (found) return render(found);
      // a plain component id: the instance at the requested data path
      const path = typeof ref === 'string' ? node.dataPath : ref.basePath;
      for (const child of index.values()) {
        if (child.componentId === id && child.dataPath === path)
          return render(child);
      }
      return null;
    }

    provide(nodeContextKey, {
      node,
      surface: node.context?.dataContext.surface as never,
      buildChild,
      disabled: computed(() => !!box?.value.disabled),
      markdown: computed(() => box?.value.markdown),
    });

    const onAction = (_name?: string, context?: Record<string, unknown>) => {
      const action = raw.value.action;
      const surfaceId = node.context?.dataContext.surface?.id;
      if (context && Object.keys(context).length && surfaceId && box) {
        box.value.state.addActionContext(surfaceId, node.componentId, context);
      }
      return typeof action === 'function'
        ? (action as () => unknown)()
        : undefined;
    };
    const onDataChange = (path: string, value: unknown) => {
      node.context?.dataContext.set(path, value);
    };

    return () => {
      if (props.depth > MAX_RENDER_DEPTH) return null;
      if (node.state !== 'resolved') return null;
      const components = box?.value.components ?? {};
      const client = box?.value.clientComponents;
      // a client catalog component uses its own view; it never borrows a basic component of the same name
      const own =
        node.impl && client?.has(node.impl)
          ? client.get(node.impl)
          : Object.prototype.hasOwnProperty.call(components, node.type)
          ? components[node.type]
          : undefined;
      const raw_ = own ?? box?.value.fallback;
      if (!raw_) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(
            `Component "${node.type}" is not registered. It will not be rendered.`,
          );
        }
        return null;
      }
      const viewProps = { ...view.value };
      // child references only go to components that declare them; the slot renders them otherwise
      for (const key of ['child', 'children']) {
        if (key in viewProps && !declaresProp(raw_, key)) delete viewProps[key];
      }
      const children = childNodes(raw.value);
      const Component = markRaw(toRaw(raw_));
      return h(
        Component,
        { ...viewProps, onAction, onDataChange },
        { default: () => children.map(render) },
      );
    };
  },
});
