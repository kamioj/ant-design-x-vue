/**
 * Shared bits of the ant-design-vue basic catalog: common props, the root
 * style every component applies (`weight`, accessibility), safe media URLs and
 * the labelled field shell.
 */
import { computed, h, ref, type PropType, type VNode } from 'vue';
import { useXCardNode } from '../hooks/use-x-card-node';

export type Plain = Record<string, unknown>;

/** Props every basic component accepts from the node view. */
export const commonProps = {
  weight: { type: Number, default: undefined },
  accessibility: {
    type: Object as PropType<{ label?: string; description?: string }>,
    default: undefined,
  },
  isValid: { type: Boolean, default: undefined },
  validationErrors: { type: Array as PropType<string[]>, default: undefined },
};

export interface CommonProps {
  weight?: number;
  accessibility?: { label?: string; description?: string };
  isValid?: boolean;
  validationErrors?: string[];
}

/** Style and aria attributes of a component's root element. */
export function rootAttrs(
  props: CommonProps,
  style: Record<string, unknown> = {},
) {
  return {
    style: {
      minWidth: 0,
      ...(typeof props.weight === 'number'
        ? { flex: `${props.weight} 1 0` }
        : {}),
      ...style,
    },
    'aria-label': props.accessibility?.label || undefined,
    'aria-description': props.accessibility?.description || undefined,
  };
}

/** Check messages show once the user has changed the field, not on a fresh card. */
export function useTouched() {
  const touched = ref(false);
  return {
    touched,
    touch: () => {
      touched.value = true;
    },
  };
}

/** Whether the card is read-only. */
export function useDisabled() {
  const ctx = useXCardNode();
  return computed(() => !!ctx?.disabled.value);
}

/** Only http(s) and same-origin paths; javascript:, data:, blob: and protocol-relative URLs are dropped. */
export function safeUrl(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return '';
  const value = raw.trim();
  if (value.startsWith('//')) return '';
  try {
    const base =
      typeof window === 'undefined'
        ? 'http://localhost'
        : window.location.origin;
    const url = new URL(value, base);
    return url.protocol === 'http:' || url.protocol === 'https:' ? value : '';
  } catch {
    return '';
  }
}

const muted = 'var(--x-card-text-secondary, #8c8c8c)';
const danger = 'var(--x-card-error-color, #ff4d4f)';

/** Labelled field with its check messages underneath. */
export function field(
  props: CommonProps & { label?: unknown },
  control: VNode | VNode[],
  showErrors = true,
) {
  const errors =
    showErrors && props.isValid === false ? props.validationErrors ?? [] : [];
  return h(
    'label',
    rootAttrs(props, { display: 'flex', flexDirection: 'column', gap: '4px' }),
    [
      props.label
        ? h(
            'span',
            { style: { fontSize: '12px', color: muted } },
            String(props.label),
          )
        : null,
      control,
      ...errors.map((message) =>
        h(
          'span',
          { role: 'alert', style: { fontSize: '12px', color: danger } },
          message,
        ),
      ),
    ],
  );
}

export const ALIGN: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
};

export const JUSTIFY: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  spaceBetween: 'space-between',
  spaceAround: 'space-around',
  spaceEvenly: 'space-evenly',
  stretch: 'stretch',
};
