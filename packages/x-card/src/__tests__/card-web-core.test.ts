import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import {
  BASIC_CATALOG_V0_9_ID,
  BASIC_CATALOG_V1_0_ID,
  getRendererCapabilities,
  useXCardNode,
  XCard,
} from '../index';

const flush = async () => {
  for (let i = 0; i < 4; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await nextTick();
  }
};

const Text = defineComponent({
  props: { text: { type: [String, Number], default: '' } },
  setup: (props) => () =>
    h('span', { class: 'text' }, String(props.text ?? '')),
});
const Column = defineComponent({
  setup:
    (_p, { slots }) =>
    () =>
      h('div', { class: 'column' }, slots.default?.()),
});
const List = Column;
const Button = defineComponent({
  props: { action: { type: Function, default: undefined } },
  setup:
    (props, { slots }) =>
    () =>
      h(
        'button',
        { class: 'button', onClick: () => (props.action as () => void)?.() },
        slots.default?.(),
      ),
});
const TextField = defineComponent({
  props: {
    value: { type: String, default: '' },
    setValue: { type: Function, default: undefined },
    isValid: { type: Boolean, default: undefined },
  },
  setup: (props) => () =>
    h('input', {
      class: ['field', props.isValid === false ? 'invalid' : ''],
      value: props.value,
      onInput: (e: Event) =>
        (props.setValue as (v: string) => void)?.(
          (e.target as HTMLInputElement).value,
        ),
    }),
});
const Tabs = defineComponent({
  props: { tabs: { type: Array, default: () => [] } },
  setup(props) {
    const ctx = useXCardNode();
    return () =>
      h(
        'div',
        { class: 'tabs' },
        (props.tabs as { child: string }[]).map((tab) =>
          ctx?.buildChild(tab.child),
        ),
      );
  },
});
const components = { Text, Column, List, Button, TextField, Tabs };

const APP_CATALOG = {
  catalogId: 'urn:test:app',
  protocolVersion: '1.0',
  components: {},
  functions: {
    weather: {
      properties: {
        '@call': { const: 'weather' },
        args: {
          type: 'object',
          properties: {
            city: { $ref: 'common_types.json#/$defs/DynamicString' },
          },
          required: ['city'],
        },
      },
      required: ['@call', 'args'],
      returnType: 'any',
      allowedCallers: 'rendererOnly',
    },
  },
};

const v1Commands = [
  {
    version: '1.0',
    createSurface: {
      surfaceId: 's1',
      catalogId: BASIC_CATALOG_V1_0_ID,
      sendDataModel: true,
    },
  },
  {
    version: '1.0',
    updateComponents: {
      surfaceId: 's1',
      components: [
        {
          id: 'root',
          component: 'Column',
          children: ['greet', 'city', 'list', 'tabs', 'go', 'forecast'],
        },
        {
          id: 'greet',
          component: 'Text',
          text: { '@call': 'formatString', args: { value: 'Hi ${/name}' } },
        },
        {
          id: 'city',
          component: 'TextField',
          label: 'City',
          value: { '@path': '/city' },
          '@checks': [
            {
              condition: {
                '@call': 'required',
                args: { value: { '@path': '/city' } },
              },
              message: 'required',
            },
          ],
        },
        {
          id: 'list',
          component: 'List',
          children: { componentId: 'item', path: '/items' },
        },
        { id: 'item', component: 'Text', text: { '@path': 'label' } },
        {
          id: 'tabs',
          component: 'Tabs',
          tabs: [{ title: 'A', child: 'tab_a' }],
        },
        { id: 'tab_a', component: 'Text', text: 'tab a' },
        { id: 'go_label', component: 'Text', text: 'Go' },
        {
          id: 'go',
          component: 'Button',
          child: 'go_label',
          action: {
            event: {
              name: 'submit',
              context: { city: { '@path': '/city' } },
              userMessage: 'sent',
            },
          },
        },
        {
          id: 'forecast',
          component: 'Text',
          text: {
            '@call': 'weather',
            catalogId: 'urn:test:app',
            args: { city: { '@path': '/city' } },
          },
        },
      ],
    },
  },
  {
    version: '1.0',
    updateDataModel: {
      surfaceId: 's1',
      path: '/',
      value: {
        name: 'Ann',
        city: 'Paris',
        items: [{ label: 'x' }, { label: 'y' }],
      },
    },
  },
];

describe('XCard on @a2ui/web_core', () => {
  it('renders v1.0 with functions, templates, checks, actions and agent functions', async () => {
    const onAction = vi.fn();
    const onAgentFunction = vi.fn(
      async (_surfaceId: string, call: { args: { city: string } }) => ({
        value: `sunny in ${call.args.city}`,
      }),
    );
    const wrapper = mount(XCard.Box, {
      props: {
        commands: v1Commands as never,
        components,
        catalogs: [APP_CATALOG],
        onAction,
        onAgentFunction,
      },
      slots: { default: () => h(XCard.Card, { id: 's1' }) },
    });
    await flush();
    const texts = wrapper.findAll('.text').map((t) => t.text());
    expect(texts).toContain('Hi Ann');
    expect(texts).toContain('x');
    expect(texts).toContain('y');
    expect(texts).toContain('tab a');
    expect(texts).toContain('sunny in Paris');
    expect(onAgentFunction).toHaveBeenCalledWith(
      's1',
      {
        '@call': 'weather',
        catalogId: 'urn:test:app',
        args: { city: 'Paris' },
      },
      expect.any(String),
    );

    await wrapper.find('.field').setValue('');
    await flush();
    expect(wrapper.find('.field').classes()).toContain('invalid');
    await wrapper.find('.field').setValue('Rome');
    await flush();

    await wrapper.find('.button').trigger('click');
    await flush();
    expect(onAction).toHaveBeenCalledTimes(1);
    const payload = onAction.mock.calls[0][0];
    expect(payload).toMatchObject({
      name: 'submit',
      surfaceId: 's1',
      sourceComponentId: 'go',
      context: { city: 'Rome' },
      userMessage: 'sent',
      version: '1.0',
      message: {
        version: '1.0',
        action: {
          name: 'submit',
          sourceComponentId: 'go',
          context: { city: 'Rome' },
        },
      },
    });
    expect(payload.dataModel).toMatchObject({
      version: '1.0',
      surfaces: { s1: { city: 'Rome' } },
    });
    wrapper.unmount();
  });

  it('still renders v0.9 and reports v0.9 envelopes', async () => {
    const onAction = vi.fn();
    const commands = [
      {
        version: 'v0.9',
        createSurface: { surfaceId: 'old', catalogId: BASIC_CATALOG_V0_9_ID },
      },
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'old',
          components: [
            { id: 'root', component: 'Column', children: ['t', 'b'] },
            { id: 't', component: 'Text', text: { path: '/date' } },
            { id: 'bl', component: 'Text', text: 'OK' },
            {
              id: 'b',
              component: 'Button',
              child: 'bl',
              action: {
                event: {
                  name: 'confirm',
                  context: { date: { path: '/date' } },
                },
              },
            },
          ],
        },
      },
      {
        version: 'v0.9',
        updateDataModel: {
          surfaceId: 'old',
          path: '/',
          value: { date: '2026-12-01' },
        },
      },
    ];
    const wrapper = mount(XCard.Box, {
      props: { commands: commands as never, components, onAction },
      slots: { default: () => h(XCard.Card, { id: 'old' }) },
    });
    await flush();
    expect(wrapper.findAll('.text').map((t) => t.text())).toEqual([
      '2026-12-01',
      'OK',
    ]);
    await wrapper.find('.button').trigger('click');
    await flush();
    expect(onAction.mock.calls[0][0].message).toMatchObject({
      version: 'v0.9',
      action: {
        name: 'confirm',
        surfaceId: 'old',
        sourceComponentId: 'b',
        context: { date: '2026-12-01' },
      },
    });
    wrapper.unmount();
  });

  it('drops actions of a read-only box', async () => {
    const onAction = vi.fn();
    const wrapper = mount(XCard.Box, {
      props: {
        commands: v1Commands as never,
        components,
        catalogs: [APP_CATALOG],
        onAction,
        disabled: true,
      },
      slots: { default: () => h(XCard.Card, { id: 's1' }) },
    });
    await flush();
    await wrapper.find('.button').trigger('click');
    await flush();
    expect(onAction).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it('describes renderer capabilities', () => {
    expect(getRendererCapabilities([APP_CATALOG])).toEqual({
      '1.0': {
        supportedCatalogIds: expect.arrayContaining([
          BASIC_CATALOG_V1_0_ID,
          'urn:test:app',
        ]),
      },
    });
  });
});
