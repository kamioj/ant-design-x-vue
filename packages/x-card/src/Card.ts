import {
  NodeResolver,
  effect,
  getValue,
  type ComponentNode,
} from '@a2ui/web_core';
import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  shallowRef,
  watch,
  type VNode,
} from 'vue';
import { boxContextKey } from './context';
import { NodeView } from './node-view';

export interface CardProps {
  id: string;
}

/** One A2UI surface of the enclosing `XCard.Box`, rendered from web_core's resolved node tree. */
const Card = defineComponent({
  name: 'AXCard',
  props: {
    id: { type: String, required: true },
  },
  setup(props) {
    const box = inject(boxContextKey, null);
    const surface = computed(() => {
      const ctx = box?.value;
      if (!ctx) return undefined;
      void ctx.state.surfaces.value;
      return ctx.state.getSurface(props.id);
    });

    const root = shallowRef<ComponentNode | undefined>();
    let teardown: (() => void) | undefined;

    watch(
      surface,
      (current) => {
        teardown?.();
        teardown = undefined;
        root.value = undefined;
        if (!current) return;
        const resolver = new NodeResolver(current, current.defaultCatalog);
        const stop = effect(() => {
          root.value = getValue(resolver.rootNode);
        });
        teardown = () => {
          stop();
          resolver.dispose();
        };
      },
      { immediate: true },
    );

    onBeforeUnmount(() => teardown?.());

    return () => {
      const node = root.value;
      if (!node) return null as unknown as VNode;
      return h(NodeView, { node, key: node.instanceId });
    };
  },
});

export default Card;
