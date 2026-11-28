# @ant-design-x-vue/x-card

Vue renderer for [A2UI](https://a2ui.org) v0.8, v0.9 and v1.0 (port of `@ant-design/x-card`).

Since 2.11 the protocol work is done by Google's official [`@a2ui/web_core`](https://www.npmjs.com/package/@a2ui/web_core)
(MessageProcessor, data binding, expressions, checks, agent function calls), the same core `@a2ui/react` uses. x-card
renders the node tree web_core resolves with your Vue components.

```vue
<script setup lang="ts">
import { XCard, type ActionPayload, type AgentFunctionHandler } from '@ant-design-x-vue/x-card';
import { basicComponents } from '@ant-design-x-vue/x-card/basic'; // needs ant-design-vue 4

const onAction = (payload: ActionPayload) => send(payload.message); // spec `action` envelope
const onAgentFunction: AgentFunctionHandler = (surfaceId, callFunction, functionCallId) =>
  api.callAgentFunction({ surfaceId, callFunction, functionCallId }); // → { value } | { error }
</script>

<template>
  <XCard.Box
    :commands="messages"
    :components="basicComponents"
    :catalogs="[agentFunctionCatalog]"
    :on-action="onAction"
    :on-agent-function="onAgentFunction"
  >
    <XCard.Card id="booking" />
  </XCard.Box>
</template>
```

- `commands`: agent-to-renderer messages of any supported version, appended as they arrive.
- `components`: Vue components by catalog component name. They receive the resolved props, a `setXxx` setter for each
  bound prop, actions as functions, `isValid` / `validationErrors` for checks, and render `child` / `children` in the
  default slot. `useXCardNode()` gives `buildChild` for other child references (`tabs[].child`, `trigger`, `content`).
  2.x components that call `onAction(name, context)` and `onDataChange(path, value)` keep working.
- `catalogs`: extra web_core catalogs or v1.0 catalog definition documents. A function a catalog declares without an
  implementation is called on the agent through `onAgentFunction`, and the answer is fed back to the card.
- `onMessage`: `error` and `rendererFunctionResponse` messages meant for the agent.
- `disabled`: read-only cards. `markdown`: renders basic `Text` Markdown (return sanitized HTML).
- `getRendererCapabilities(catalogs)`: the `renderer_capabilities` to send with each request.

Surfaces naming a catalog id x-card has no definition for get a permissive catalog built from `components`, as in 2.x.
`registerCatalog` / `loadCatalog` are still exported; the Box no longer fetches catalogs.

## Client catalogs (inline catalogs) and agent calls to renderer functions

A host app can bring its own catalog: the catalog_definition document, the Vue components and the function
implementations, registered together.

```ts
import { defineClientCatalog, getRendererCapabilities } from '@ant-design-x-vue/x-card';

const shop = defineClientCatalog({
  definition: shopCatalogDefinition, // A2UI 1.0 catalog_definition, with its catalogId
  components: { ProductCard },
  functions: { addToCart: (args, { dataContext }) => cart.add(args.sku) },
});

// send with each request; inline definitions only when the agent accepts them (acceptsInlineCatalogs)
const capabilities = getRendererCapabilities([agentFunctionCatalog, shop], { inlineCatalogs: true });
```

Pass it in `XCard.Box`'s `catalogs`. Cards may use its components (`"@catalogId"`, or as the surface catalog) and
its functions (`catalogId` in the call). A component of a client catalog uses its own Vue component and never a
basic component of the same name; `fallbackComponent` (e.g. `placeholderComponent` from `/basic`) renders the ones
without a Vue component.

An agent's `callRendererFunction` runs with the Box's exposed `callRendererFunction(message)`, which resolves with the
`rendererFunctionResponse` messages for the host to send back. Messages in `commands` that call renderer functions are
answered through `onMessage`.
