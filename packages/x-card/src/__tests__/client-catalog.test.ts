import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import {
  BASIC_CATALOG_V1_0_ID,
  defineClientCatalog,
  getRendererCapabilities,
  XCard,
} from '../index';

const flush = async () => {
  for (let i = 0; i < 4; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await nextTick();
  }
};

const CLIENT_ID = 'https://example.com/a2ui/shop/catalog.json';
const DYNAMIC = 'common_types.json#/$defs/DynamicValue';

const definition = {
  catalogId: CLIENT_ID,
  protocolVersion: '1.0',
  components: {
    Badge: {
      type: 'object',
      properties: {
        component: { const: 'Badge' },
        label: { $ref: 'common_types.json#/$defs/DynamicString' },
      },
      required: ['component', 'label'],
    },
    Chart: {
      type: 'object',
      properties: { component: { const: 'Chart' }, title: { type: 'string' } },
      required: ['component'],
    },
  },
  functions: {
    echo: {
      type: 'object',
      properties: {
        '@call': { const: 'echo' },
        args: { type: 'object', additionalProperties: { $ref: DYNAMIC } },
      },
      required: ['@call'],
      returnType: 'any',
      allowedCallers: 'rendererOrAgent',
    },
    cartTotal: {
      type: 'object',
      properties: { '@call': { const: 'cartTotal' } },
      required: ['@call'],
      returnType: 'number',
      allowedCallers: 'rendererOnly',
    },
  },
};

const Badge = defineComponent({
  props: { label: { type: String, default: '' } },
  setup: (props) => () => h('span', { class: 'badge' }, props.label),
});
const Column = defineComponent({
  setup:
    (_p, { slots }) =>
    () =>
      h('div', slots.default?.()),
});
const Text = defineComponent({
  props: { text: { type: [String, Number], default: '' } },
  setup: (props) => () => h('span', { class: 'text' }, String(props.text)),
});
const Fallback = defineComponent({
  inheritAttrs: false,
  setup:
    (_p, { attrs }) =>
    () =>
      h('i', { class: 'fallback' }, String(attrs.title ?? '')),
});

describe('client catalogs', () => {
  const catalog = defineClientCatalog({
    definition,
    components: { Badge },
    functions: {
      echo: (args) => args,
      cartTotal: () => 42,
    },
  });

  it('renders client components and runs client functions in cards', async () => {
    const commands = [
      {
        version: '1.0',
        createSurface: { surfaceId: 's', catalogId: BASIC_CATALOG_V1_0_ID },
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 's',
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['badge', 'total', 'chart'],
            },
            {
              id: 'badge',
              component: 'Badge',
              '@catalogId': CLIENT_ID,
              label: 'VIP',
            },
            {
              id: 'total',
              component: 'Text',
              text: { '@call': 'cartTotal', catalogId: CLIENT_ID },
            },
            {
              id: 'chart',
              component: 'Chart',
              '@catalogId': CLIENT_ID,
              title: 'Sales',
            },
          ],
        },
      },
    ];
    const wrapper = mount(XCard.Box, {
      props: {
        commands: commands as never,
        components: { Column, Text },
        catalogs: [catalog],
        fallbackComponent: Fallback,
      },
      slots: { default: () => h(XCard.Card, { id: 's' }) },
    });
    await flush();
    expect(wrapper.find('.badge').text()).toBe('VIP');
    expect(wrapper.find('.text').text()).toBe('42');
    expect(wrapper.find('.fallback').text()).toBe('Sales');
    wrapper.unmount();
  });

  it('answers an agent callRendererFunction', async () => {
    const onMessage = vi.fn();
    const wrapper = mount(XCard.Box, {
      props: { commands: [], components: {}, catalogs: [catalog], onMessage },
    });
    await flush();
    const responses = await (
      wrapper.vm as unknown as {
        callRendererFunction(m: Record<string, unknown>): Promise<unknown[]>;
      }
    ).callRendererFunction({
      version: '1.0',
      callRendererFunction: {
        functionCallId: 'c1',
        callFunction: {
          '@call': 'echo',
          catalogId: CLIENT_ID,
          args: { sku: 'A1' },
        },
      },
    });
    expect(responses).toEqual([
      {
        version: '1.0',
        rendererFunctionResponse: {
          functionCallId: 'c1',
          value: { sku: 'A1' },
        },
      },
    ]);
    const refused = await (
      wrapper.vm as unknown as {
        callRendererFunction(m: Record<string, unknown>): Promise<unknown[]>;
      }
    ).callRendererFunction({
      version: '1.0',
      callRendererFunction: {
        functionCallId: 'c2',
        callFunction: { '@call': 'cartTotal', catalogId: CLIENT_ID, args: {} },
      },
    });
    expect(refused).toMatchObject([
      {
        rendererFunctionResponse: {
          functionCallId: 'c2',
          error: { code: expect.any(String) },
        },
      },
    ]);
    wrapper.unmount();
  });

  it('declares client catalogs, inline when asked', () => {
    expect(getRendererCapabilities([catalog])).toEqual({
      '1.0': { supportedCatalogIds: [BASIC_CATALOG_V1_0_ID, CLIENT_ID] },
    });
    expect(
      getRendererCapabilities([catalog], { inlineCatalogs: true }),
    ).toEqual({
      '1.0': {
        supportedCatalogIds: [BASIC_CATALOG_V1_0_ID, CLIENT_ID],
        inlineCatalogs: [definition],
      },
    });
  });
});

describe('runRendererFunction', () => {
  it('answers a call no surface owns', async () => {
    const { runRendererFunction } = await import('../index');
    const catalog = defineClientCatalog({
      definition,
      functions: { echo: (args) => args },
    });
    await expect(
      runRendererFunction([catalog], {
        version: '1.0',
        callRendererFunction: {
          surfaceId: 'gone',
          functionCallId: 'c3',
          callFunction: {
            '@call': 'echo',
            catalogId: CLIENT_ID,
            args: { n: 1 },
          },
        },
      }),
    ).resolves.toEqual([
      {
        version: '1.0',
        rendererFunctionResponse: { functionCallId: 'c3', value: { n: 1 } },
      },
    ]);
  });
});
