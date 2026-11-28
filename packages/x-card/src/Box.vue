<script setup lang="ts">
import {
  computed,
  markRaw,
  onBeforeUnmount,
  provide,
  watch,
  type Component,
} from 'vue';
import { createBoxState } from './box-state';
import type { HostCatalog } from './catalogs';
import { isClientCatalog, type ClientCatalog } from './client-catalog';
import type { CatalogFetchOptions } from './catalog';
import { boxContextKey } from './context';
import type {
  ActionPayload,
  AgentFunctionHandler,
  MarkdownRenderer,
  RendererMessage,
  XCardCommand,
} from './types/box';

defineOptions({ name: 'AXCardBox' });

const props = defineProps<{
  commands?: XCardCommand[];
  components?: Record<string, any>;
  onAction?: (payload: ActionPayload) => void;
  onAgentFunction?: AgentFunctionHandler;
  onMessage?: (message: RendererMessage) => void;
  catalogs?: (HostCatalog | ClientCatalog)[];
  /** Renders a component no Vue component was given for (e.g. a placeholder); otherwise it is skipped. */
  fallbackComponent?: Component;
  disabled?: boolean;
  markdown?: MarkdownRenderer;
  catalogOptions?: CatalogFetchOptions;
}>();

const rawComponents = computed(() => {
  const next: Record<string, Component> = {};
  for (const [name, comp] of Object.entries(props.components || {})) {
    next[name] = markRaw(comp as Component);
  }
  return next;
});

const state = createBoxState({
  componentNames: () => Object.keys(props.components || {}),
  catalogs: () => props.catalogs,
  onAction: () => props.onAction,
  onAgentFunction: () => props.onAgentFunction,
  onMessage: () => props.onMessage,
  disabled: () => !!props.disabled,
});

let processed = 0;
let processedList: unknown[] | undefined;

function sync(commands: XCardCommand[] | undefined) {
  const list = commands ?? [];
  // a different or shorter list means a new conversation of commands: start over
  const restart =
    list.length < processed ||
    (processedList !== undefined &&
      processed > 0 &&
      list[0] !== processedList[0]);
  if (restart) {
    state.reset();
    processed = 0;
  }
  if (list.length > processed) state.process(list.slice(processed) as never);
  processed = list.length;
  processedList = list;
}

watch(() => props.commands, sync, { immediate: true, deep: false });
// catalogs are compared by content, so an inline array does not restart the cards
const catalogKey = (list: (HostCatalog | ClientCatalog)[] | undefined) =>
  (list ?? [])
    .map((entry) => {
      if (isClientCatalog(entry)) {
        return JSON.stringify([
          entry.definition,
          Object.keys(entry.components ?? {}),
          Object.keys(entry.functions ?? {}),
        ]);
      }
      return typeof (entry as { id?: unknown }).id === 'string' &&
        'components' in entry
        ? `catalog:${(entry as { id: string }).id}`
        : JSON.stringify(entry);
    })
    .join('|');

watch(
  () => catalogKey(props.catalogs),
  () => {
    state.reset();
    processed = 0;
    sync(props.commands);
  },
);

onBeforeUnmount(() => state.dispose());

provide(
  boxContextKey,
  computed(() => ({
    state,
    components: rawComponents.value,
    clientComponents: state.clientComponents.value,
    fallback: props.fallbackComponent
      ? markRaw(props.fallbackComponent)
      : undefined,
    disabled: !!props.disabled,
    markdown: props.markdown,
  })),
);

defineExpose({
  /** Whether one of this Box's surfaces has the id. */
  hasSurface: (surfaceId: string) => !!state.getSurface(surfaceId),
  /**
   * Runs an agent's `callRendererFunction` against this Box's surfaces and
   * catalogs; resolves with the `rendererFunctionResponse` messages.
   */
  callRendererFunction: (message: Record<string, unknown>) =>
    state.callRendererFunction(message),
});
</script>

<template>
  <div class="ant-x-card-box">
    <slot />
  </div>
</template>
