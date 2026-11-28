/**
 * Display and layout components of the basic catalog (v0.9 and v1.0):
 * Text, Image, Icon, Video, AudioPlayer, Row, Column, List, Card, Divider,
 * Tabs, Modal.
 */
import { Divider, Image, Modal, Tabs, Typography } from 'ant-design-vue';
import { defineComponent, h, ref, type Component, type PropType } from 'vue';
import type { ChildRef } from '../context';
import { useXCardNode } from '../hooks/use-x-card-node';
import { FALLBACK_ICON, ICONS } from './icons';
import {
  ALIGN,
  JUSTIFY,
  commonProps,
  rootAttrs,
  safeUrl,
  type Plain,
} from './shared';

const muted = 'var(--x-card-text-secondary, #8c8c8c)';

export const A2uiText = defineComponent({
  name: 'A2uiText',
  props: {
    ...commonProps,
    text: { type: [String, Number, Boolean], default: '' },
    variant: { type: String, default: 'body' },
  },
  setup(props) {
    const ctx = useXCardNode();
    return () => {
      const text =
        props.text === null || props.text === undefined
          ? ''
          : String(props.text);
      // v0.9 heading variants; v1.0 headings come as Markdown
      const level = /^h[1-5]$/.test(props.variant)
        ? Number(props.variant.slice(1))
        : 0;
      if (level) {
        return h(
          Typography.Title as Component,
          {
            ...rootAttrs(props, { margin: 0 }),
            level: level as 1 | 2 | 3 | 4 | 5,
          },
          () => text,
        );
      }
      const caption = props.variant === 'caption';
      const style = caption ? { fontSize: '12px', color: muted } : {};
      const markdown = ctx?.markdown.value;
      if (markdown) {
        return h('div', {
          ...rootAttrs(props, style),
          class: 'x-card-markdown',
          innerHTML: markdown(text),
        });
      }
      return h(
        'div',
        rootAttrs(props, { whiteSpace: 'pre-wrap', ...style }),
        text,
      );
    };
  },
});

const IMAGE_SIZES: Record<string, number> = {
  icon: 24,
  avatar: 40,
  smallFeature: 80,
  mediumFeature: 160,
  largeFeature: 240,
};

export const A2uiImage = defineComponent({
  name: 'A2uiImage',
  props: {
    ...commonProps,
    url: { type: String, default: '' },
    description: { type: String, default: '' },
    fit: { type: String, default: 'cover' },
    variant: { type: String, default: 'mediumFeature' },
  },
  setup(props) {
    return () => {
      const url = safeUrl(props.url);
      if (!url) return null;
      const size = IMAGE_SIZES[props.variant];
      return h(Image as Component, {
        ...rootAttrs(props),
        src: url,
        alt: props.description || undefined,
        preview: false,
        style: {
          objectFit: props.fit,
          width: size ? `${size}px` : '100%',
          height: size ? `${size}px` : undefined,
          borderRadius: props.variant === 'avatar' ? '50%' : '6px',
        },
      });
    };
  },
});

/** svgPath only lets path commands through; anything else is dropped */
const SVG_PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]+$/;

export const A2uiIcon = defineComponent({
  name: 'A2uiIcon',
  props: {
    ...commonProps,
    name: { type: [String, Object] as PropType<string | Plain>, default: '' },
  },
  setup(props) {
    return () => {
      const svgPath =
        typeof props.name === 'object' ? props.name?.svgPath : undefined;
      if (typeof svgPath === 'string') {
        if (!SVG_PATH.test(svgPath) || svgPath.length > 4000) return null;
        return h(
          'svg',
          {
            ...rootAttrs(props, { fontSize: '18px' }),
            viewBox: '0 0 24 24',
            width: '1em',
            height: '1em',
            fill: 'currentColor',
          },
          [h('path', { d: svgPath })],
        );
      }
      const icon =
        (typeof props.name === 'string' && ICONS[props.name]) || FALLBACK_ICON;
      return h(icon, rootAttrs(props, { fontSize: '18px' }));
    };
  },
});

export const A2uiVideo = defineComponent({
  name: 'A2uiVideo',
  props: {
    ...commonProps,
    url: { type: String, default: '' },
    posterUrl: { type: String, default: '' },
  },
  setup(props) {
    return () => {
      const url = safeUrl(props.url);
      if (!url) return null;
      return h('video', {
        ...rootAttrs(props, {
          width: '100%',
          maxWidth: '480px',
          borderRadius: '6px',
        }),
        src: url,
        poster: safeUrl(props.posterUrl) || undefined,
        controls: true,
        preload: 'metadata',
      });
    };
  },
});

export const A2uiAudioPlayer = defineComponent({
  name: 'A2uiAudioPlayer',
  props: {
    ...commonProps,
    url: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  setup(props) {
    return () => {
      const url = safeUrl(props.url);
      if (!url) return null;
      return h(
        'div',
        rootAttrs(props, {
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }),
        [
          props.description
            ? h(
                'span',
                { style: { fontSize: '12px', color: muted } },
                props.description,
              )
            : null,
          h('audio', {
            src: url,
            controls: true,
            preload: 'metadata',
            style: { width: '100%', maxWidth: '360px' },
          }),
        ],
      );
    };
  },
});

function flexBox(name: string, direction: 'row' | 'column' | 'list') {
  return defineComponent({
    name,
    props: {
      ...commonProps,
      align: { type: String, default: '' },
      justify: { type: String, default: '' },
      direction: { type: String, default: 'vertical' },
    },
    setup(props, { slots }) {
      return () => {
        const row =
          direction === 'row' ||
          (direction === 'list' && props.direction === 'horizontal');
        return h(
          'div',
          rootAttrs(props, {
            display: 'flex',
            flexDirection: row ? 'row' : 'column',
            flexWrap: direction === 'row' ? 'wrap' : undefined,
            overflowX: direction === 'list' && row ? 'auto' : undefined,
            gap: '8px',
            alignItems: ALIGN[props.align] ?? (row ? 'center' : 'stretch'),
            justifyContent: JUSTIFY[props.justify],
          }),
          slots.default?.(),
        );
      };
    },
  });
}

export const A2uiRow = flexBox('A2uiRow', 'row');
export const A2uiColumn = flexBox('A2uiColumn', 'column');
export const A2uiList = flexBox('A2uiList', 'list');

export const A2uiCard = defineComponent({
  name: 'A2uiCard',
  props: commonProps,
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        rootAttrs(props, {
          padding: '12px',
          border: '1px solid var(--x-card-border-color, #d9d9d9)',
          borderRadius: '8px',
        }),
        slots.default?.(),
      );
  },
});

export const A2uiDivider = defineComponent({
  name: 'A2uiDivider',
  props: { ...commonProps, axis: { type: String, default: 'horizontal' } },
  setup(props) {
    return () =>
      h(Divider as Component, {
        ...rootAttrs(props, { margin: '4px 0' }),
        type: props.axis === 'vertical' ? 'vertical' : 'horizontal',
      });
  },
});

export const A2uiTabs = defineComponent({
  name: 'A2uiTabs',
  props: {
    ...commonProps,
    tabs: {
      type: Array as PropType<{ title?: unknown; child?: ChildRef }[]>,
      default: () => [],
    },
  },
  setup(props) {
    const ctx = useXCardNode();
    const active = ref('0');
    return () =>
      h(
        Tabs as Component,
        {
          ...rootAttrs(props),
          activeKey: active.value,
          onChange: (key: unknown) => (active.value = String(key)),
        },
        () =>
          props.tabs.map((tab, index) =>
            h(
              Tabs.TabPane as Component,
              { key: String(index), tab: String(tab.title ?? '') },
              () => ctx?.buildChild(tab.child),
            ),
          ),
      );
  },
});

/** Modal: the trigger opens it (read-only cards can still open it; their controls stay disabled). */
export const A2uiModal = defineComponent({
  name: 'A2uiModal',
  props: {
    ...commonProps,
    trigger: {
      type: [String, Object] as PropType<ChildRef>,
      default: undefined,
    },
    content: {
      type: [String, Object] as PropType<ChildRef>,
      default: undefined,
    },
  },
  setup(props) {
    const ctx = useXCardNode();
    const open = ref(false);
    return () =>
      h('span', rootAttrs(props), [
        h(
          'span',
          {
            style: { display: 'inline-block' },
            onClickCapture: () => (open.value = true),
          },
          [ctx?.buildChild(props.trigger)],
        ),
        h(
          Modal as Component,
          {
            open: open.value,
            footer: null,
            destroyOnClose: true,
            onCancel: () => (open.value = false),
          },
          () => ctx?.buildChild(props.content),
        ),
      ]);
  },
});

/**
 * Stands in for a component no Vue component was given for (`XCard.Box`'s
 * `fallbackComponent`): shows the component name and its resolved props, and
 * renders its children. Useful while trying out a client catalog.
 */
export const A2uiPlaceholder = defineComponent({
  name: 'A2uiPlaceholder',
  inheritAttrs: false,
  setup(_props, { attrs, slots }) {
    const ctx = useXCardNode();
    return () => {
      const shown: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(attrs)) {
        if (typeof value === 'function' || /^on[A-Z]/.test(key)) continue;
        shown[key] = value;
      }
      return h(
        'div',
        {
          style: {
            padding: '8px',
            border: '1px dashed var(--x-card-border-color, #d9d9d9)',
            borderRadius: '6px',
            fontSize: '12px',
            minWidth: 0,
          },
        },
        [
          h('div', { style: { fontWeight: 600 } }, ctx?.node.type ?? '组件'),
          h(
            'pre',
            {
              style: {
                margin: '4px 0 0',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
                color: muted,
              },
            },
            JSON.stringify(shown, null, 2),
          ),
          slots.default?.(),
        ],
      );
    };
  },
});
