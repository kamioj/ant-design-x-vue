import { Divider as N, Modal as Y, Tabs as F, Image as z, Typography as H, TimePicker as L, DatePicker as D, Slider as R, Input as x, Tag as U, Checkbox as I, Radio as j, Button as W } from "ant-design-vue";
import { computed as C, ref as b, h as l, defineComponent as o, watch as $, onBeforeUnmount as G } from "vue";
import { u as T } from "./use-x-card-node-BpMN8pE2.mjs";
import { WarningOutlined as _, SoundFilled as K, AudioMutedOutlined as B, SoundOutlined as Q, EyeInvisibleOutlined as X, EyeOutlined as Z, UploadOutlined as q, StopOutlined as J, StarOutlined as ee, StarTwoTone as te, StarFilled as ae, StepBackwardOutlined as le, StepForwardOutlined as ie, ShoppingCartOutlined as ne, ShareAltOutlined as ue, SettingOutlined as re, SendOutlined as de, SearchOutlined as oe, FastBackwardOutlined as ce, ReloadOutlined as se, PrinterOutlined as fe, CaretRightOutlined as ve, PictureOutlined as me, PhoneOutlined as P, UserOutlined as V, PayCircleOutlined as ye, PauseOutlined as ge, BellFilled as he, BellOutlined as be, EllipsisOutlined as Se, MoreOutlined as xe, MenuOutlined as Oe, MailOutlined as Ae, UnlockOutlined as Ce, LockOutlined as we, EnvironmentOutlined as Te, InfoCircleOutlined as M, HomeOutlined as ke, QuestionCircleOutlined as pe, FolderOutlined as Fe, HeartOutlined as De, HeartFilled as Be, FastForwardOutlined as Pe, ExclamationCircleOutlined as Ve, ScheduleOutlined as Ie, EditOutlined as Me, DownloadOutlined as Ee, DeleteOutlined as Ne, CloseOutlined as Ye, CheckOutlined as ze, CameraOutlined as He, CalendarOutlined as Le, PaperClipOutlined as Re, ArrowRightOutlined as Ue, ArrowLeftOutlined as je, PlusOutlined as We } from "@ant-design/icons-vue";
const $e = {
  accountCircle: V,
  add: We,
  arrowBack: je,
  arrowForward: Ue,
  attachFile: Re,
  calendarToday: Le,
  call: P,
  camera: He,
  check: ze,
  close: Ye,
  delete: Ne,
  download: Ee,
  edit: Me,
  event: Ie,
  error: Ve,
  fastForward: Pe,
  favorite: Be,
  favoriteOff: De,
  folder: Fe,
  help: pe,
  home: ke,
  info: M,
  locationOn: Te,
  lock: we,
  lockOpen: Ce,
  mail: Ae,
  menu: Oe,
  moreVert: xe,
  moreHoriz: Se,
  notificationsOff: be,
  notifications: he,
  pause: ge,
  payment: ye,
  person: V,
  phone: P,
  photo: me,
  play: ve,
  print: fe,
  refresh: se,
  rewind: ce,
  search: oe,
  send: de,
  settings: re,
  share: ue,
  shoppingCart: ne,
  skipNext: ie,
  skipPrevious: le,
  star: ae,
  starHalf: te,
  starOff: ee,
  stop: J,
  upload: q,
  visibility: Z,
  visibilityOff: X,
  volumeDown: Q,
  volumeMute: B,
  volumeOff: B,
  volumeUp: K,
  warning: _
}, Ge = M, c = {
  weight: { type: Number, default: void 0 },
  accessibility: {
    type: Object,
    default: void 0
  },
  isValid: { type: Boolean, default: void 0 },
  validationErrors: { type: Array, default: void 0 }
};
function s(e, t = {}) {
  var a, i;
  return {
    style: {
      minWidth: 0,
      ...typeof e.weight == "number" ? { flex: `${e.weight} 1 0` } : {},
      ...t
    },
    "aria-label": ((a = e.accessibility) == null ? void 0 : a.label) || void 0,
    "aria-description": ((i = e.accessibility) == null ? void 0 : i.description) || void 0
  };
}
function O() {
  const e = b(!1);
  return {
    touched: e,
    touch: () => {
      e.value = !0;
    }
  };
}
function S() {
  const e = T();
  return C(() => !!(e != null && e.disabled.value));
}
function w(e) {
  if (typeof e != "string" || !e.trim()) return "";
  const t = e.trim();
  if (t.startsWith("//")) return "";
  try {
    const a = typeof window > "u" ? "http://localhost" : window.location.origin, i = new URL(t, a);
    return i.protocol === "http:" || i.protocol === "https:" ? t : "";
  } catch {
    return "";
  }
}
const _e = "var(--x-card-text-secondary, #8c8c8c)", Ke = "var(--x-card-error-color, #ff4d4f)";
function h(e, t, a = !0) {
  const i = a && e.isValid === !1 ? e.validationErrors ?? [] : [];
  return l(
    "label",
    s(e, { display: "flex", flexDirection: "column", gap: "4px" }),
    [
      e.label ? l(
        "span",
        { style: { fontSize: "12px", color: _e } },
        String(e.label)
      ) : null,
      t,
      ...i.map(
        (u) => l(
          "span",
          { role: "alert", style: { fontSize: "12px", color: Ke } },
          u
        )
      )
    ]
  );
}
const Qe = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch"
}, Xe = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  spaceBetween: "space-between",
  spaceAround: "space-around",
  spaceEvenly: "space-evenly",
  stretch: "stretch"
}, E = "var(--x-card-text-secondary, #8c8c8c)", Ze = o({
  name: "A2uiText",
  props: {
    ...c,
    text: { type: [String, Number, Boolean], default: "" },
    variant: { type: String, default: "body" }
  },
  setup(e) {
    const t = T();
    return () => {
      const a = e.text === null || e.text === void 0 ? "" : String(e.text), i = /^h[1-5]$/.test(e.variant) ? Number(e.variant.slice(1)) : 0;
      if (i)
        return l(
          H.Title,
          {
            ...s(e, { margin: 0 }),
            level: i
          },
          () => a
        );
      const n = e.variant === "caption" ? { fontSize: "12px", color: E } : {}, r = t == null ? void 0 : t.markdown.value;
      return r ? l("div", {
        ...s(e, n),
        class: "x-card-markdown",
        innerHTML: r(a)
      }) : l(
        "div",
        s(e, { whiteSpace: "pre-wrap", ...n }),
        a
      );
    };
  }
}), qe = {
  icon: 24,
  avatar: 40,
  smallFeature: 80,
  mediumFeature: 160,
  largeFeature: 240
}, Je = o({
  name: "A2uiImage",
  props: {
    ...c,
    url: { type: String, default: "" },
    description: { type: String, default: "" },
    fit: { type: String, default: "cover" },
    variant: { type: String, default: "mediumFeature" }
  },
  setup(e) {
    return () => {
      const t = w(e.url);
      if (!t) return null;
      const a = qe[e.variant];
      return l(z, {
        ...s(e),
        src: t,
        alt: e.description || void 0,
        preview: !1,
        style: {
          objectFit: e.fit,
          width: a ? `${a}px` : "100%",
          height: a ? `${a}px` : void 0,
          borderRadius: e.variant === "avatar" ? "50%" : "6px"
        }
      });
    };
  }
}), et = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]+$/, tt = o({
  name: "A2uiIcon",
  props: {
    ...c,
    name: { type: [String, Object], default: "" }
  },
  setup(e) {
    return () => {
      var i;
      const t = typeof e.name == "object" ? (i = e.name) == null ? void 0 : i.svgPath : void 0;
      if (typeof t == "string")
        return !et.test(t) || t.length > 4e3 ? null : l(
          "svg",
          {
            ...s(e, { fontSize: "18px" }),
            viewBox: "0 0 24 24",
            width: "1em",
            height: "1em",
            fill: "currentColor"
          },
          [l("path", { d: t })]
        );
      const a = typeof e.name == "string" && $e[e.name] || Ge;
      return l(a, s(e, { fontSize: "18px" }));
    };
  }
}), at = o({
  name: "A2uiVideo",
  props: {
    ...c,
    url: { type: String, default: "" },
    posterUrl: { type: String, default: "" }
  },
  setup(e) {
    return () => {
      const t = w(e.url);
      return t ? l("video", {
        ...s(e, {
          width: "100%",
          maxWidth: "480px",
          borderRadius: "6px"
        }),
        src: t,
        poster: w(e.posterUrl) || void 0,
        controls: !0,
        preload: "metadata"
      }) : null;
    };
  }
}), lt = o({
  name: "A2uiAudioPlayer",
  props: {
    ...c,
    url: { type: String, default: "" },
    description: { type: String, default: "" }
  },
  setup(e) {
    return () => {
      const t = w(e.url);
      return t ? l(
        "div",
        s(e, {
          display: "flex",
          flexDirection: "column",
          gap: "4px"
        }),
        [
          e.description ? l(
            "span",
            { style: { fontSize: "12px", color: E } },
            e.description
          ) : null,
          l("audio", {
            src: t,
            controls: !0,
            preload: "metadata",
            style: { width: "100%", maxWidth: "360px" }
          })
        ]
      ) : null;
    };
  }
});
function p(e, t) {
  return o({
    name: e,
    props: {
      ...c,
      align: { type: String, default: "" },
      justify: { type: String, default: "" },
      direction: { type: String, default: "vertical" }
    },
    setup(a, { slots: i }) {
      return () => {
        var n;
        const u = t === "row" || t === "list" && a.direction === "horizontal";
        return l(
          "div",
          s(a, {
            display: "flex",
            flexDirection: u ? "row" : "column",
            flexWrap: t === "row" ? "wrap" : void 0,
            overflowX: t === "list" && u ? "auto" : void 0,
            gap: "8px",
            alignItems: Qe[a.align] ?? (u ? "center" : "stretch"),
            justifyContent: Xe[a.justify]
          }),
          (n = i.default) == null ? void 0 : n.call(i)
        );
      };
    }
  });
}
const it = p("A2uiRow", "row"), nt = p("A2uiColumn", "column"), ut = p("A2uiList", "list"), rt = o({
  name: "A2uiCard",
  props: c,
  setup(e, { slots: t }) {
    return () => {
      var a;
      return l(
        "div",
        s(e, {
          padding: "12px",
          border: "1px solid var(--x-card-border-color, #d9d9d9)",
          borderRadius: "8px"
        }),
        (a = t.default) == null ? void 0 : a.call(t)
      );
    };
  }
}), dt = o({
  name: "A2uiDivider",
  props: { ...c, axis: { type: String, default: "horizontal" } },
  setup(e) {
    return () => l(N, {
      ...s(e, { margin: "4px 0" }),
      type: e.axis === "vertical" ? "vertical" : "horizontal"
    });
  }
}), ot = o({
  name: "A2uiTabs",
  props: {
    ...c,
    tabs: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const t = T(), a = b("0");
    return () => l(
      F,
      {
        ...s(e),
        activeKey: a.value,
        onChange: (i) => a.value = String(i)
      },
      () => e.tabs.map(
        (i, u) => l(
          F.TabPane,
          { key: String(u), tab: String(i.title ?? "") },
          () => t == null ? void 0 : t.buildChild(i.child)
        )
      )
    );
  }
}), ct = o({
  name: "A2uiModal",
  props: {
    ...c,
    trigger: {
      type: [String, Object],
      default: void 0
    },
    content: {
      type: [String, Object],
      default: void 0
    }
  },
  setup(e) {
    const t = T(), a = b(!1);
    return () => l("span", s(e), [
      l(
        "span",
        {
          style: { display: "inline-block" },
          onClickCapture: () => a.value = !0
        },
        [t == null ? void 0 : t.buildChild(e.trigger)]
      ),
      l(
        Y,
        {
          open: a.value,
          footer: null,
          destroyOnClose: !0,
          onCancel: () => a.value = !1
        },
        () => t == null ? void 0 : t.buildChild(e.content)
      )
    ]);
  }
}), A = () => ({
  type: Function,
  default: void 0
}), st = o({
  name: "A2uiButton",
  props: {
    ...c,
    variant: { type: String, default: "default" },
    action: { type: Function, default: void 0 }
  },
  setup(e, { slots: t }) {
    const a = S(), i = b(!1);
    async function u() {
      if (!(a.value || e.isValid === !1 || !e.action)) {
        i.value = !0;
        try {
          await e.action();
        } finally {
          i.value = !1;
        }
      }
    }
    return () => l(
      W,
      {
        ...s(e),
        type: e.variant === "primary" ? "primary" : e.variant === "borderless" ? "link" : "default",
        disabled: a.value || e.isValid === !1,
        loading: i.value,
        onClick: u
      },
      () => {
        var n;
        return (n = t.default) == null ? void 0 : n.call(t);
      }
    );
  }
}), ft = 400, vt = o({
  name: "A2uiTextField",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: [String, Number], default: void 0 },
    setValue: A(),
    placeholder: { type: String, default: "" },
    variant: { type: String, default: "shortText" }
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = O(), u = b(
      e.value === void 0 || e.value === null ? "" : String(e.value)
    );
    let n;
    const r = () => {
      var g;
      n && clearTimeout(n), n = void 0;
      const d = u.value;
      String(e.value ?? "") !== d && (i(), (g = e.setValue) == null || g.call(e, d));
    };
    $(
      () => e.value,
      (d) => {
        n || (u.value = d == null ? "" : String(d));
      }
    ), G(r);
    const m = (d) => {
      u.value = String(d.target.value ?? ""), n && clearTimeout(n), n = setTimeout(r, ft);
    };
    return () => {
      const d = {
        value: u.value,
        placeholder: e.placeholder || void 0,
        disabled: t.value,
        status: a.value && e.isValid === !1 ? "error" : void 0,
        onChange: m,
        onBlur: r,
        onPressEnter: r
      };
      let g;
      return e.variant === "longText" ? g = l(x.TextArea, { ...d, rows: 3 }) : e.variant === "obscured" ? g = l(x.Password, d) : e.variant === "number" ? g = l(x, { ...d, type: "number" }) : g = l(x, d), h(e, g, a.value);
    };
  }
}), mt = o({
  name: "A2uiCheckBox",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: Boolean, default: void 0 },
    setValue: A()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = O();
    return () => h(
      { ...e, label: void 0 },
      l(
        I,
        {
          checked: !!e.value,
          disabled: t.value,
          onChange: (u) => {
            var n;
            i(), (n = e.setValue) == null || n.call(e, !!u.target.checked);
          }
        },
        () => e.label
      ),
      a.value
    );
  }
}), yt = o({
  name: "A2uiChoicePicker",
  props: {
    ...c,
    label: { type: String, default: "" },
    variant: { type: String, default: "mutuallyExclusive" },
    displayStyle: { type: String, default: "checkbox" },
    filterable: { type: Boolean, default: !1 },
    options: {
      type: Array,
      default: () => []
    },
    value: { type: Array, default: void 0 },
    setValue: A()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = O(), u = b(""), n = (f) => {
      var y;
      i(), (y = e.setValue) == null || y.call(e, f);
    }, r = C(
      () => e.options.map((f) => ({
        label: String(f.label ?? f.value),
        value: f.value
      })).filter(
        (f) => !u.value || f.label.includes(u.value)
      )
    ), m = C(
      () => Array.isArray(e.value) ? e.value : []
    ), d = C(() => e.variant === "multipleSelection");
    function g(f, y) {
      if (d.value) {
        const v = m.value.filter((k) => k !== f);
        n(y ? [...v, f] : v);
      } else
        n(y ? [f] : []);
    }
    return () => {
      const f = e.filterable ? l(x, {
        size: "small",
        allowClear: !0,
        placeholder: "筛选",
        value: u.value,
        onChange: (v) => u.value = String(v.target.value ?? "")
      }) : null;
      let y;
      return e.displayStyle === "chips" ? y = l(
        "div",
        { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
        r.value.map(
          (v) => l(
            U.CheckableTag,
            {
              key: v.value,
              checked: m.value.includes(v.value),
              onChange: (k) => !t.value && g(v.value, k)
            },
            () => v.label
          )
        )
      ) : d.value ? y = l(I.Group, {
        value: m.value,
        options: r.value,
        disabled: t.value,
        onChange: (v) => n(v)
      }) : y = l(j.Group, {
        value: m.value[0],
        options: r.value,
        disabled: t.value,
        onChange: (v) => n([String(v.target.value)])
      }), h(e, f ? [f, y] : y, a.value);
    };
  }
}), gt = o({
  name: "A2uiSlider",
  props: {
    ...c,
    label: { type: String, default: "" },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    steps: { type: Number, default: void 0 },
    value: { type: Number, default: void 0 },
    setValue: A()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = O();
    return () => {
      const u = e.steps && e.steps > 0 ? (e.max - e.min) / e.steps : 1;
      return h(
        e,
        l(R, {
          value: Number(e.value ?? e.min),
          min: e.min,
          max: e.max,
          step: u,
          disabled: t.value,
          onChange: (n) => {
            var r;
            i(), (r = e.setValue) == null || r.call(e, Number(n));
          }
        }),
        a.value
      );
    };
  }
}), ht = o({
  name: "A2uiDateTimeInput",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: String, default: void 0 },
    setValue: A(),
    enableDate: { type: Boolean, default: !0 },
    enableTime: { type: Boolean, default: !1 },
    min: { type: String, default: void 0 },
    max: { type: String, default: void 0 }
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = O(), u = (r) => {
      var m;
      i(), (m = e.setValue) == null || m.call(e, typeof r == "string" ? r : "");
    }, n = (r) => {
      if (!r) return !1;
      const m = r.format("YYYY-MM-DD");
      return !!(e.min && m < e.min.slice(0, 10) || e.max && m > e.max.slice(0, 10));
    };
    return () => {
      const r = {
        value: e.value || void 0,
        disabled: t.value,
        status: a.value && e.isValid === !1 ? "error" : void 0,
        style: { width: "100%" },
        onChange: u
      };
      return e.enableTime && !e.enableDate ? h(
        e,
        l(L, { ...r, valueFormat: "HH:mm:ss" }),
        a.value
      ) : e.enableTime ? h(
        e,
        l(D, {
          ...r,
          showTime: !0,
          disabledDate: n,
          valueFormat: "YYYY-MM-DDTHH:mm:ss"
        }),
        a.value
      ) : h(
        e,
        l(D, {
          ...r,
          disabledDate: n,
          valueFormat: "YYYY-MM-DD"
        }),
        a.value
      );
    };
  }
}), At = {
  Text: Ze,
  Image: Je,
  Icon: tt,
  Video: at,
  AudioPlayer: lt,
  Row: it,
  Column: nt,
  List: ut,
  Card: rt,
  Tabs: ot,
  Modal: ct,
  Divider: dt,
  Button: st,
  TextField: vt,
  CheckBox: mt,
  ChoicePicker: yt,
  Slider: gt,
  DateTimeInput: ht
};
export {
  lt as A2uiAudioPlayer,
  st as A2uiButton,
  rt as A2uiCard,
  mt as A2uiCheckBox,
  yt as A2uiChoicePicker,
  nt as A2uiColumn,
  ht as A2uiDateTimeInput,
  dt as A2uiDivider,
  tt as A2uiIcon,
  Je as A2uiImage,
  ut as A2uiList,
  ct as A2uiModal,
  it as A2uiRow,
  gt as A2uiSlider,
  ot as A2uiTabs,
  Ze as A2uiText,
  vt as A2uiTextField,
  at as A2uiVideo,
  At as basicComponents,
  w as safeUrl
};
