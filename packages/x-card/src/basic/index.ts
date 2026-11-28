/**
 * Basic catalog components drawn with ant-design-vue, for `XCard.Box`'s
 * `components` prop. They cover all 18 components of the A2UI basic catalog
 * and render both v0.9 and v1.0 surfaces.
 *
 *   import { basicComponents } from '@ant-design-x-vue/x-card/basic';
 *   <XCard.Box :commands="commands" :components="basicComponents" />
 *
 * Media URLs only accept http(s) and same-origin paths; icons are local.
 * Pass `markdown` to the Box to render `Text` Markdown (sanitize its output).
 */
import {
  A2uiAudioPlayer,
  A2uiCard,
  A2uiColumn,
  A2uiDivider,
  A2uiIcon,
  A2uiImage,
  A2uiList,
  A2uiModal,
  A2uiPlaceholder,
  A2uiRow,
  A2uiTabs,
  A2uiText,
  A2uiVideo,
} from './display';
import {
  A2uiButton,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiDateTimeInput,
  A2uiSlider,
  A2uiTextField,
} from './inputs';

export { safeUrl } from './shared';

/** For `XCard.Box`'s `fallbackComponent`: shows a component no Vue component was given for. */
export const placeholderComponent = A2uiPlaceholder;

export const basicComponents = {
  Text: A2uiText,
  Image: A2uiImage,
  Icon: A2uiIcon,
  Video: A2uiVideo,
  AudioPlayer: A2uiAudioPlayer,
  Row: A2uiRow,
  Column: A2uiColumn,
  List: A2uiList,
  Card: A2uiCard,
  Tabs: A2uiTabs,
  Modal: A2uiModal,
  Divider: A2uiDivider,
  Button: A2uiButton,
  TextField: A2uiTextField,
  CheckBox: A2uiCheckBox,
  ChoicePicker: A2uiChoicePicker,
  Slider: A2uiSlider,
  DateTimeInput: A2uiDateTimeInput,
};

export {
  A2uiAudioPlayer,
  A2uiButton,
  A2uiCard,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiColumn,
  A2uiDateTimeInput,
  A2uiDivider,
  A2uiIcon,
  A2uiImage,
  A2uiList,
  A2uiModal,
  A2uiRow,
  A2uiSlider,
  A2uiTabs,
  A2uiText,
  A2uiTextField,
  A2uiVideo,
};
