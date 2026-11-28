import { Divider as E, Modal as z, Tabs as P, Image as Y, Typography as H, TimePicker as L, DatePicker as B, Slider as R, Input as x, Tag as j, Checkbox as M, Radio as U, Button as W } from "ant-design-vue";
import { computed as C, ref as b, h as l, defineComponent as d, watch as $, onBeforeUnmount as G } from "vue";
import { u as O } from "./use-x-card-node-BpMN8pE2.mjs";
import { WarningOutlined as _, SoundFilled as Z, AudioMutedOutlined as D, SoundOutlined as J, EyeInvisibleOutlined as K, EyeOutlined as Q, UploadOutlined as X, StopOutlined as q, StarOutlined as ee, StarTwoTone as te, StarFilled as ae, StepBackwardOutlined as ie, StepForwardOutlined as le, ShoppingCartOutlined as ne, ShareAltOutlined as ue, SettingOutlined as re, SendOutlined as de, SearchOutlined as oe, FastBackwardOutlined as ce, ReloadOutlined as se, PrinterOutlined as fe, CaretRightOutlined as ve, PictureOutlined as me, PhoneOutlined as V, UserOutlined as I, PayCircleOutlined as ye, PauseOutlined as he, BellFilled as ge, BellOutlined as be, EllipsisOutlined as Se, MoreOutlined as xe, MenuOutlined as Oe, MailOutlined as Ae, UnlockOutlined as we, LockOutlined as Ce, EnvironmentOutlined as pe, InfoCircleOutlined as N, HomeOutlined as ke, QuestionCircleOutlined as Te, FolderOutlined as Fe, HeartOutlined as Pe, HeartFilled as Be, FastForwardOutlined as De, ExclamationCircleOutlined as Ve, ScheduleOutlined as Ie, EditOutlined as Me, DownloadOutlined as Ne, DeleteOutlined as Ee, CloseOutlined as ze, CheckOutlined as Ye, CameraOutlined as He, CalendarOutlined as Le, PaperClipOutlined as Re, ArrowRightOutlined as je, ArrowLeftOutlined as Ue, PlusOutlined as We } from "@ant-design/icons-vue";
const $e = {
  accountCircle: I,
  add: We,
  arrowBack: Ue,
  arrowForward: je,
  attachFile: Re,
  calendarToday: Le,
  call: V,
  camera: He,
  check: Ye,
  close: ze,
  delete: Ee,
  download: Ne,
  edit: Me,
  event: Ie,
  error: Ve,
  fastForward: De,
  favorite: Be,
  favoriteOff: Pe,
  folder: Fe,
  help: Te,
  home: ke,
  info: N,
  locationOn: pe,
  lock: Ce,
  lockOpen: we,
  mail: Ae,
  menu: Oe,
  moreVert: xe,
  moreHoriz: Se,
  notificationsOff: be,
  notifications: ge,
  pause: he,
  payment: ye,
  person: I,
  phone: V,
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
  skipNext: le,
  skipPrevious: ie,
  star: ae,
  starHalf: te,
  starOff: ee,
  stop: q,
  upload: X,
  visibility: Q,
  visibilityOff: K,
  volumeDown: J,
  volumeMute: D,
  volumeOff: D,
  volumeUp: Z,
  warning: _
}, Ge = N, c = {
  weight: { type: Number, default: void 0 },
  accessibility: {
    type: Object,
    default: void 0
  },
  isValid: { type: Boolean, default: void 0 },
  validationErrors: { type: Array, default: void 0 }
};
function f(e, t = {}) {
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
function A() {
  const e = b(!1);
  return {
    touched: e,
    touch: () => {
      e.value = !0;
    }
  };
}
function S() {
  const e = O();
  return C(() => !!(e != null && e.disabled.value));
}
function p(e) {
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
const _e = "var(--x-card-text-secondary, #8c8c8c)", Ze = "var(--x-card-error-color, #ff4d4f)";
function g(e, t, a = !0) {
  const i = a && e.isValid === !1 ? e.validationErrors ?? [] : [];
  return l(
    "label",
    f(e, { display: "flex", flexDirection: "column", gap: "4px" }),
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
          { role: "alert", style: { fontSize: "12px", color: Ze } },
          u
        )
      )
    ]
  );
}
const Je = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch"
}, Ke = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  spaceBetween: "space-between",
  spaceAround: "space-around",
  spaceEvenly: "space-evenly",
  stretch: "stretch"
}, T = "var(--x-card-text-secondary, #8c8c8c)", Qe = d({
  name: "A2uiText",
  props: {
    ...c,
    text: { type: [String, Number, Boolean], default: "" },
    variant: { type: String, default: "body" }
  },
  setup(e) {
    const t = O();
    return () => {
      const a = e.text === null || e.text === void 0 ? "" : String(e.text), i = /^h[1-5]$/.test(e.variant) ? Number(e.variant.slice(1)) : 0;
      if (i)
        return l(
          H.Title,
          {
            ...f(e, { margin: 0 }),
            level: i
          },
          () => a
        );
      const n = e.variant === "caption" ? { fontSize: "12px", color: T } : {}, r = t == null ? void 0 : t.markdown.value;
      return r ? l("div", {
        ...f(e, n),
        class: "x-card-markdown",
        innerHTML: r(a)
      }) : l(
        "div",
        f(e, { whiteSpace: "pre-wrap", ...n }),
        a
      );
    };
  }
}), Xe = {
  icon: 24,
  avatar: 40,
  smallFeature: 80,
  mediumFeature: 160,
  largeFeature: 240
}, qe = d({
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
      const t = p(e.url);
      if (!t) return null;
      const a = Xe[e.variant];
      return l(Y, {
        ...f(e),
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
}), et = /^[MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]+$/, tt = d({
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
            ...f(e, { fontSize: "18px" }),
            viewBox: "0 0 24 24",
            width: "1em",
            height: "1em",
            fill: "currentColor"
          },
          [l("path", { d: t })]
        );
      const a = typeof e.name == "string" && $e[e.name] || Ge;
      return l(a, f(e, { fontSize: "18px" }));
    };
  }
}), at = d({
  name: "A2uiVideo",
  props: {
    ...c,
    url: { type: String, default: "" },
    posterUrl: { type: String, default: "" }
  },
  setup(e) {
    return () => {
      const t = p(e.url);
      return t ? l("video", {
        ...f(e, {
          width: "100%",
          maxWidth: "480px",
          borderRadius: "6px"
        }),
        src: t,
        poster: p(e.posterUrl) || void 0,
        controls: !0,
        preload: "metadata"
      }) : null;
    };
  }
}), it = d({
  name: "A2uiAudioPlayer",
  props: {
    ...c,
    url: { type: String, default: "" },
    description: { type: String, default: "" }
  },
  setup(e) {
    return () => {
      const t = p(e.url);
      return t ? l(
        "div",
        f(e, {
          display: "flex",
          flexDirection: "column",
          gap: "4px"
        }),
        [
          e.description ? l(
            "span",
            { style: { fontSize: "12px", color: T } },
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
function F(e, t) {
  return d({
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
          f(a, {
            display: "flex",
            flexDirection: u ? "row" : "column",
            flexWrap: t === "row" ? "wrap" : void 0,
            overflowX: t === "list" && u ? "auto" : void 0,
            gap: "8px",
            alignItems: Je[a.align] ?? (u ? "center" : "stretch"),
            justifyContent: Ke[a.justify]
          }),
          (n = i.default) == null ? void 0 : n.call(i)
        );
      };
    }
  });
}
const lt = F("A2uiRow", "row"), nt = F("A2uiColumn", "column"), ut = F("A2uiList", "list"), rt = d({
  name: "A2uiCard",
  props: c,
  setup(e, { slots: t }) {
    return () => {
      var a;
      return l(
        "div",
        f(e, {
          padding: "12px",
          border: "1px solid var(--x-card-border-color, #d9d9d9)",
          borderRadius: "8px"
        }),
        (a = t.default) == null ? void 0 : a.call(t)
      );
    };
  }
}), dt = d({
  name: "A2uiDivider",
  props: { ...c, axis: { type: String, default: "horizontal" } },
  setup(e) {
    return () => l(E, {
      ...f(e, { margin: "4px 0" }),
      type: e.axis === "vertical" ? "vertical" : "horizontal"
    });
  }
}), ot = d({
  name: "A2uiTabs",
  props: {
    ...c,
    tabs: {
      type: Array,
      default: () => []
    }
  },
  setup(e) {
    const t = O(), a = b("0");
    return () => l(
      P,
      {
        ...f(e),
        activeKey: a.value,
        onChange: (i) => a.value = String(i)
      },
      () => e.tabs.map(
        (i, u) => l(
          P.TabPane,
          { key: String(u), tab: String(i.title ?? "") },
          () => t == null ? void 0 : t.buildChild(i.child)
        )
      )
    );
  }
}), ct = d({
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
    const t = O(), a = b(!1);
    return () => l("span", f(e), [
      l(
        "span",
        {
          style: { display: "inline-block" },
          onClickCapture: () => a.value = !0
        },
        [t == null ? void 0 : t.buildChild(e.trigger)]
      ),
      l(
        z,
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
}), st = d({
  name: "A2uiPlaceholder",
  inheritAttrs: !1,
  setup(e, { attrs: t, slots: a }) {
    const i = O();
    return () => {
      var n;
      const u = {};
      for (const [r, s] of Object.entries(t))
        typeof s == "function" || /^on[A-Z]/.test(r) || (u[r] = s);
      return l(
        "div",
        {
          style: {
            padding: "8px",
            border: "1px dashed var(--x-card-border-color, #d9d9d9)",
            borderRadius: "6px",
            fontSize: "12px",
            minWidth: 0
          }
        },
        [
          l("div", { style: { fontWeight: 600 } }, (i == null ? void 0 : i.node.type) ?? "组件"),
          l(
            "pre",
            {
              style: {
                margin: "4px 0 0",
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                color: T
              }
            },
            JSON.stringify(u, null, 2)
          ),
          (n = a.default) == null ? void 0 : n.call(a)
        ]
      );
    };
  }
}), w = () => ({
  type: Function,
  default: void 0
}), ft = d({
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
        ...f(e),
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
}), vt = 400, mt = d({
  name: "A2uiTextField",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: [String, Number], default: void 0 },
    setValue: w(),
    placeholder: { type: String, default: "" },
    variant: { type: String, default: "shortText" }
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = A(), u = b(
      e.value === void 0 || e.value === null ? "" : String(e.value)
    );
    let n;
    const r = () => {
      var h;
      n && clearTimeout(n), n = void 0;
      const o = u.value;
      String(e.value ?? "") !== o && (i(), (h = e.setValue) == null || h.call(e, o));
    };
    $(
      () => e.value,
      (o) => {
        n || (u.value = o == null ? "" : String(o));
      }
    ), G(r);
    const s = (o) => {
      u.value = String(o.target.value ?? ""), n && clearTimeout(n), n = setTimeout(r, vt);
    };
    return () => {
      const o = {
        value: u.value,
        placeholder: e.placeholder || void 0,
        disabled: t.value,
        status: a.value && e.isValid === !1 ? "error" : void 0,
        onChange: s,
        onBlur: r,
        onPressEnter: r
      };
      let h;
      return e.variant === "longText" ? h = l(x.TextArea, { ...o, rows: 3 }) : e.variant === "obscured" ? h = l(x.Password, o) : e.variant === "number" ? h = l(x, { ...o, type: "number" }) : h = l(x, o), g(e, h, a.value);
    };
  }
}), yt = d({
  name: "A2uiCheckBox",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: Boolean, default: void 0 },
    setValue: w()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = A();
    return () => g(
      { ...e, label: void 0 },
      l(
        M,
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
}), ht = d({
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
    setValue: w()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = A(), u = b(""), n = (v) => {
      var y;
      i(), (y = e.setValue) == null || y.call(e, v);
    }, r = C(
      () => e.options.map((v) => ({
        label: String(v.label ?? v.value),
        value: v.value
      })).filter(
        (v) => !u.value || v.label.includes(u.value)
      )
    ), s = C(
      () => Array.isArray(e.value) ? e.value : []
    ), o = C(() => e.variant === "multipleSelection");
    function h(v, y) {
      if (o.value) {
        const m = s.value.filter((k) => k !== v);
        n(y ? [...m, v] : m);
      } else
        n(y ? [v] : []);
    }
    return () => {
      const v = e.filterable ? l(x, {
        size: "small",
        allowClear: !0,
        placeholder: "筛选",
        value: u.value,
        onChange: (m) => u.value = String(m.target.value ?? "")
      }) : null;
      let y;
      return e.displayStyle === "chips" ? y = l(
        "div",
        { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
        r.value.map(
          (m) => l(
            j.CheckableTag,
            {
              key: m.value,
              checked: s.value.includes(m.value),
              onChange: (k) => !t.value && h(m.value, k)
            },
            () => m.label
          )
        )
      ) : o.value ? y = l(M.Group, {
        value: s.value,
        options: r.value,
        disabled: t.value,
        onChange: (m) => n(m)
      }) : y = l(U.Group, {
        value: s.value[0],
        options: r.value,
        disabled: t.value,
        onChange: (m) => n([String(m.target.value)])
      }), g(e, v ? [v, y] : y, a.value);
    };
  }
}), gt = d({
  name: "A2uiSlider",
  props: {
    ...c,
    label: { type: String, default: "" },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    steps: { type: Number, default: void 0 },
    value: { type: Number, default: void 0 },
    setValue: w()
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = A();
    return () => {
      const u = e.steps && e.steps > 0 ? (e.max - e.min) / e.steps : 1;
      return g(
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
}), bt = d({
  name: "A2uiDateTimeInput",
  props: {
    ...c,
    label: { type: String, default: "" },
    value: { type: String, default: void 0 },
    setValue: w(),
    enableDate: { type: Boolean, default: !0 },
    enableTime: { type: Boolean, default: !1 },
    min: { type: String, default: void 0 },
    max: { type: String, default: void 0 }
  },
  setup(e) {
    const t = S(), { touched: a, touch: i } = A(), u = (r) => {
      var s;
      i(), (s = e.setValue) == null || s.call(e, typeof r == "string" ? r : "");
    }, n = (r) => {
      if (!r) return !1;
      const s = r.format("YYYY-MM-DD");
      return !!(e.min && s < e.min.slice(0, 10) || e.max && s > e.max.slice(0, 10));
    };
    return () => {
      const r = {
        value: e.value || void 0,
        disabled: t.value,
        status: a.value && e.isValid === !1 ? "error" : void 0,
        style: { width: "100%" },
        onChange: u
      };
      return e.enableTime && !e.enableDate ? g(
        e,
        l(L, { ...r, valueFormat: "HH:mm:ss" }),
        a.value
      ) : e.enableTime ? g(
        e,
        l(B, {
          ...r,
          showTime: !0,
          disabledDate: n,
          valueFormat: "YYYY-MM-DDTHH:mm:ss"
        }),
        a.value
      ) : g(
        e,
        l(B, {
          ...r,
          disabledDate: n,
          valueFormat: "YYYY-MM-DD"
        }),
        a.value
      );
    };
  }
}), wt = st, Ct = {
  Text: Qe,
  Image: qe,
  Icon: tt,
  Video: at,
  AudioPlayer: it,
  Row: lt,
  Column: nt,
  List: ut,
  Card: rt,
  Tabs: ot,
  Modal: ct,
  Divider: dt,
  Button: ft,
  TextField: mt,
  CheckBox: yt,
  ChoicePicker: ht,
  Slider: gt,
  DateTimeInput: bt
};
export {
  it as A2uiAudioPlayer,
  ft as A2uiButton,
  rt as A2uiCard,
  yt as A2uiCheckBox,
  ht as A2uiChoicePicker,
  nt as A2uiColumn,
  bt as A2uiDateTimeInput,
  dt as A2uiDivider,
  tt as A2uiIcon,
  qe as A2uiImage,
  ut as A2uiList,
  ct as A2uiModal,
  lt as A2uiRow,
  gt as A2uiSlider,
  ot as A2uiTabs,
  Qe as A2uiText,
  mt as A2uiTextField,
  at as A2uiVideo,
  Ct as basicComponents,
  wt as placeholderComponent,
  p as safeUrl
};
