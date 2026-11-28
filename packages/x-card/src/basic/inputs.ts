/**
 * Interactive components of the basic catalog (v0.9 and v1.0): Button,
 * TextField, CheckBox, ChoicePicker, Slider, DateTimeInput.
 *
 * A bound value arrives as `value` with a `setValue` setter from web_core;
 * checks arrive as `isValid` / `validationErrors`. A text field keeps typing
 * local and writes it back shortly after the last keystroke (and on blur), so
 * a function call bound to the value is not re-run on every key.
 */
import {
  Button,
  Checkbox,
  DatePicker,
  Input,
  Radio,
  Slider,
  Tag,
  TimePicker,
} from 'ant-design-vue';
import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  ref,
  watch,
  type Component,
  type PropType,
} from 'vue';
import {
  commonProps,
  field,
  rootAttrs,
  useDisabled,
  useTouched,
} from './shared';

type ChangeEvent = { target: { value?: unknown; checked?: boolean } };
type Setter<T> = ((value: T) => void) | undefined;

const setterProp = <T>() => ({
  type: Function as PropType<(value: T) => void>,
  default: undefined,
});

export const A2uiButton = defineComponent({
  name: 'A2uiButton',
  props: {
    ...commonProps,
    variant: { type: String, default: 'default' },
    action: { type: Function as PropType<() => unknown>, default: undefined },
  },
  setup(props, { slots }) {
    const disabled = useDisabled();
    const busy = ref(false);
    async function click() {
      if (disabled.value || props.isValid === false || !props.action) return;
      busy.value = true;
      try {
        await props.action();
      } finally {
        busy.value = false;
      }
    }
    return () =>
      h(
        Button,
        {
          ...rootAttrs(props),
          type:
            props.variant === 'primary'
              ? 'primary'
              : props.variant === 'borderless'
              ? 'link'
              : 'default',
          disabled: disabled.value || props.isValid === false,
          loading: busy.value,
          onClick: click,
        },
        () => slots.default?.(),
      );
  },
});

const COMMIT_DELAY = 400;

export const A2uiTextField = defineComponent({
  name: 'A2uiTextField',
  props: {
    ...commonProps,
    label: { type: String, default: '' },
    value: { type: [String, Number], default: undefined },
    setValue: setterProp<string>(),
    placeholder: { type: String, default: '' },
    variant: { type: String, default: 'shortText' },
  },
  setup(props) {
    const disabled = useDisabled();
    const { touched, touch } = useTouched();
    const local = ref(
      props.value === undefined || props.value === null
        ? ''
        : String(props.value),
    );
    let timer: ReturnType<typeof setTimeout> | undefined;
    const commit = () => {
      if (timer) clearTimeout(timer);
      timer = undefined;
      const next = local.value;
      if (String(props.value ?? '') === next) return;
      touch();
      (props.setValue as Setter<string>)?.(next);
    };
    watch(
      () => props.value,
      (value) => {
        if (!timer)
          local.value =
            value === undefined || value === null ? '' : String(value);
      },
    );
    onBeforeUnmount(commit);
    const onChange = (event: ChangeEvent) => {
      local.value = String(event.target.value ?? '');
      if (timer) clearTimeout(timer);
      timer = setTimeout(commit, COMMIT_DELAY);
    };
    return () => {
      const model = {
        value: local.value,
        placeholder: props.placeholder || undefined,
        disabled: disabled.value,
        status: touched.value && props.isValid === false ? 'error' : undefined,
        onChange,
        onBlur: commit,
        onPressEnter: commit,
      };
      let control;
      if (props.variant === 'longText')
        control = h(Input.TextArea as Component, { ...model, rows: 3 });
      else if (props.variant === 'obscured')
        control = h(Input.Password as Component, model);
      else if (props.variant === 'number')
        control = h(Input as Component, { ...model, type: 'number' });
      else control = h(Input as Component, model);
      return field(props, control, touched.value);
    };
  },
});

export const A2uiCheckBox = defineComponent({
  name: 'A2uiCheckBox',
  props: {
    ...commonProps,
    label: { type: String, default: '' },
    value: { type: Boolean, default: undefined },
    setValue: setterProp<boolean>(),
  },
  setup(props) {
    const disabled = useDisabled();
    const { touched, touch } = useTouched();
    return () =>
      field(
        { ...props, label: undefined },
        h(
          Checkbox as Component,
          {
            checked: !!props.value,
            disabled: disabled.value,
            onChange: (e: ChangeEvent) => {
              touch();
              props.setValue?.(!!e.target.checked);
            },
          },
          () => props.label,
        ),
        touched.value,
      );
  },
});

export const A2uiChoicePicker = defineComponent({
  name: 'A2uiChoicePicker',
  props: {
    ...commonProps,
    label: { type: String, default: '' },
    variant: { type: String, default: 'mutuallyExclusive' },
    displayStyle: { type: String, default: 'checkbox' },
    filterable: { type: Boolean, default: false },
    options: {
      type: Array as PropType<{ label?: unknown; value: string }[]>,
      default: () => [],
    },
    value: { type: Array as PropType<string[]>, default: undefined },
    setValue: setterProp<string[]>(),
  },
  setup(props) {
    const disabled = useDisabled();
    const { touched, touch } = useTouched();
    const filter = ref('');
    const set = (value: string[]) => {
      touch();
      props.setValue?.(value);
    };
    const options = computed(() =>
      props.options
        .map((option) => ({
          label: String(option.label ?? option.value),
          value: option.value,
        }))
        .filter(
          (option) => !filter.value || option.label.includes(filter.value),
        ),
    );
    const picked = computed(() =>
      Array.isArray(props.value) ? props.value : [],
    );
    const multiple = computed(() => props.variant === 'multipleSelection');
    function toggle(value: string, on: boolean) {
      if (multiple.value) {
        const rest = picked.value.filter((item) => item !== value);
        set(on ? [...rest, value] : rest);
      } else {
        set(on ? [value] : []);
      }
    }
    return () => {
      const search = props.filterable
        ? h(Input as Component, {
            size: 'small',
            allowClear: true,
            placeholder: '筛选',
            value: filter.value,
            onChange: (e: ChangeEvent) =>
              (filter.value = String(e.target.value ?? '')),
          })
        : null;
      let control;
      if (props.displayStyle === 'chips') {
        control = h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', gap: '6px' } },
          options.value.map((option) =>
            h(
              Tag.CheckableTag as Component,
              {
                key: option.value,
                checked: picked.value.includes(option.value),
                onChange: (on: boolean) =>
                  !disabled.value && toggle(option.value, on),
              },
              () => option.label,
            ),
          ),
        );
      } else if (multiple.value) {
        control = h(Checkbox.Group as Component, {
          value: picked.value,
          options: options.value,
          disabled: disabled.value,
          onChange: (value: unknown) => set(value as string[]),
        });
      } else {
        control = h(Radio.Group as Component, {
          value: picked.value[0],
          options: options.value,
          disabled: disabled.value,
          onChange: (e: ChangeEvent) => set([String(e.target.value)]),
        });
      }
      return field(props, search ? [search, control] : control, touched.value);
    };
  },
});

export const A2uiSlider = defineComponent({
  name: 'A2uiSlider',
  props: {
    ...commonProps,
    label: { type: String, default: '' },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    steps: { type: Number, default: undefined },
    value: { type: Number, default: undefined },
    setValue: setterProp<number>(),
  },
  setup(props) {
    const disabled = useDisabled();
    const { touched, touch } = useTouched();
    return () => {
      const step =
        props.steps && props.steps > 0
          ? (props.max - props.min) / props.steps
          : 1;
      return field(
        props,
        h(Slider as Component, {
          value: Number(props.value ?? props.min),
          min: props.min,
          max: props.max,
          step,
          disabled: disabled.value,
          onChange: (value: unknown) => {
            touch();
            props.setValue?.(Number(value));
          },
        }),
        touched.value,
      );
    };
  },
});

/** day.js-like value handed to disabledDate */
type DayLike = { format(pattern: string): string };

export const A2uiDateTimeInput = defineComponent({
  name: 'A2uiDateTimeInput',
  props: {
    ...commonProps,
    label: { type: String, default: '' },
    value: { type: String, default: undefined },
    setValue: setterProp<string>(),
    enableDate: { type: Boolean, default: true },
    enableTime: { type: Boolean, default: false },
    min: { type: String, default: undefined },
    max: { type: String, default: undefined },
  },
  setup(props) {
    const disabled = useDisabled();
    const { touched, touch } = useTouched();
    const change = (value: unknown) => {
      touch();
      props.setValue?.(typeof value === 'string' ? value : '');
    };
    const disabledDate = (current: DayLike) => {
      if (!current) return false;
      const day = current.format('YYYY-MM-DD');
      if (props.min && day < props.min.slice(0, 10)) return true;
      if (props.max && day > props.max.slice(0, 10)) return true;
      return false;
    };
    return () => {
      const model = {
        value: props.value || undefined,
        disabled: disabled.value,
        status: touched.value && props.isValid === false ? 'error' : undefined,
        style: { width: '100%' },
        onChange: change,
      };
      if (props.enableTime && !props.enableDate) {
        return field(
          props,
          h(TimePicker as Component, { ...model, valueFormat: 'HH:mm:ss' }),
          touched.value,
        );
      }
      if (props.enableTime) {
        return field(
          props,
          h(DatePicker as Component, {
            ...model,
            showTime: true,
            disabledDate,
            valueFormat: 'YYYY-MM-DDTHH:mm:ss',
          }),
          touched.value,
        );
      }
      return field(
        props,
        h(DatePicker as Component, {
          ...model,
          disabledDate,
          valueFormat: 'YYYY-MM-DD',
        }),
        touched.value,
      );
    };
  },
});
