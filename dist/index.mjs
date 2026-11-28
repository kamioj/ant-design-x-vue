import { shallowRef as nr, triggerRef as la, defineComponent as po, computed as dn, markRaw as fs, watch as hs, onBeforeUnmount as mo, provide as Lc, createElementBlock as qu, openBlock as zu, renderSlot as Ku, inject as Uc, toRaw as Wu, h as ps, ref as da } from "vue";
import { b as yo, n as Yu } from "./use-x-card-node-BpMN8pE2.mjs";
import { u as sw } from "./use-x-card-node-BpMN8pE2.mjs";
var W;
(function(t) {
  t.assertEqual = (r) => {
  };
  function e(r) {
  }
  t.assertIs = e;
  function n(r) {
    throw new Error();
  }
  t.assertNever = n, t.arrayToEnum = (r) => {
    const s = {};
    for (const o of r)
      s[o] = o;
    return s;
  }, t.getValidEnumValues = (r) => {
    const s = t.objectKeys(r).filter((a) => typeof r[r[a]] != "number"), o = {};
    for (const a of s)
      o[a] = r[a];
    return t.objectValues(o);
  }, t.objectValues = (r) => t.objectKeys(r).map(function(s) {
    return r[s];
  }), t.objectKeys = typeof Object.keys == "function" ? (r) => Object.keys(r) : (r) => {
    const s = [];
    for (const o in r)
      Object.prototype.hasOwnProperty.call(r, o) && s.push(o);
    return s;
  }, t.find = (r, s) => {
    for (const o of r)
      if (s(o))
        return o;
  }, t.isInteger = typeof Number.isInteger == "function" ? (r) => Number.isInteger(r) : (r) => typeof r == "number" && Number.isFinite(r) && Math.floor(r) === r;
  function i(r, s = " | ") {
    return r.map((o) => typeof o == "string" ? `'${o}'` : o).join(s);
  }
  t.joinValues = i, t.jsonStringifyReplacer = (r, s) => typeof s == "bigint" ? s.toString() : s;
})(W || (W = {}));
var ua;
(function(t) {
  t.mergeShapes = (e, n) => ({
    ...e,
    ...n
    // second overwrites first
  });
})(ua || (ua = {}));
const T = W.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Dt = (t) => {
  switch (typeof t) {
    case "undefined":
      return T.undefined;
    case "string":
      return T.string;
    case "number":
      return Number.isNaN(t) ? T.nan : T.number;
    case "boolean":
      return T.boolean;
    case "function":
      return T.function;
    case "bigint":
      return T.bigint;
    case "symbol":
      return T.symbol;
    case "object":
      return Array.isArray(t) ? T.array : t === null ? T.null : t.then && typeof t.then == "function" && t.catch && typeof t.catch == "function" ? T.promise : typeof Map < "u" && t instanceof Map ? T.map : typeof Set < "u" && t instanceof Set ? T.set : typeof Date < "u" && t instanceof Date ? T.date : T.object;
    default:
      return T.unknown;
  }
}, C = W.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class Ue extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (i) => {
      this.issues = [...this.issues, i];
    }, this.addIssues = (i = []) => {
      this.issues = [...this.issues, ...i];
    };
    const n = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, n) : this.__proto__ = n, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const n = e || function(s) {
      return s.message;
    }, i = { _errors: [] }, r = (s) => {
      for (const o of s.issues)
        if (o.code === "invalid_union")
          o.unionErrors.map(r);
        else if (o.code === "invalid_return_type")
          r(o.returnTypeError);
        else if (o.code === "invalid_arguments")
          r(o.argumentsError);
        else if (o.path.length === 0)
          i._errors.push(n(o));
        else {
          let a = i, c = 0;
          for (; c < o.path.length; ) {
            const l = o.path[c];
            c === o.path.length - 1 ? (a[l] = a[l] || { _errors: [] }, a[l]._errors.push(n(o))) : a[l] = a[l] || { _errors: [] }, a = a[l], c++;
          }
        }
    };
    return r(this), i;
  }
  static assert(e) {
    if (!(e instanceof Ue))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, W.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (n) => n.message) {
    const n = {}, i = [];
    for (const r of this.issues)
      if (r.path.length > 0) {
        const s = r.path[0];
        n[s] = n[s] || [], n[s].push(e(r));
      } else
        i.push(e(r));
    return { formErrors: i, fieldErrors: n };
  }
  get formErrors() {
    return this.flatten();
  }
}
Ue.create = (t) => new Ue(t);
const ms = (t, e) => {
  let n;
  switch (t.code) {
    case C.invalid_type:
      t.received === T.undefined ? n = "Required" : n = `Expected ${t.expected}, received ${t.received}`;
      break;
    case C.invalid_literal:
      n = `Invalid literal value, expected ${JSON.stringify(t.expected, W.jsonStringifyReplacer)}`;
      break;
    case C.unrecognized_keys:
      n = `Unrecognized key(s) in object: ${W.joinValues(t.keys, ", ")}`;
      break;
    case C.invalid_union:
      n = "Invalid input";
      break;
    case C.invalid_union_discriminator:
      n = `Invalid discriminator value. Expected ${W.joinValues(t.options)}`;
      break;
    case C.invalid_enum_value:
      n = `Invalid enum value. Expected ${W.joinValues(t.options)}, received '${t.received}'`;
      break;
    case C.invalid_arguments:
      n = "Invalid function arguments";
      break;
    case C.invalid_return_type:
      n = "Invalid function return type";
      break;
    case C.invalid_date:
      n = "Invalid date";
      break;
    case C.invalid_string:
      typeof t.validation == "object" ? "includes" in t.validation ? (n = `Invalid input: must include "${t.validation.includes}"`, typeof t.validation.position == "number" && (n = `${n} at one or more positions greater than or equal to ${t.validation.position}`)) : "startsWith" in t.validation ? n = `Invalid input: must start with "${t.validation.startsWith}"` : "endsWith" in t.validation ? n = `Invalid input: must end with "${t.validation.endsWith}"` : W.assertNever(t.validation) : t.validation !== "regex" ? n = `Invalid ${t.validation}` : n = "Invalid";
      break;
    case C.too_small:
      t.type === "array" ? n = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "more than"} ${t.minimum} element(s)` : t.type === "string" ? n = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "over"} ${t.minimum} character(s)` : t.type === "number" ? n = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "bigint" ? n = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "date" ? n = `Date must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(t.minimum))}` : n = "Invalid input";
      break;
    case C.too_big:
      t.type === "array" ? n = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "less than"} ${t.maximum} element(s)` : t.type === "string" ? n = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "under"} ${t.maximum} character(s)` : t.type === "number" ? n = `Number must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "bigint" ? n = `BigInt must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "date" ? n = `Date must be ${t.exact ? "exactly" : t.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(t.maximum))}` : n = "Invalid input";
      break;
    case C.custom:
      n = "Invalid input";
      break;
    case C.invalid_intersection_types:
      n = "Intersection results could not be merged";
      break;
    case C.not_multiple_of:
      n = `Number must be a multiple of ${t.multipleOf}`;
      break;
    case C.not_finite:
      n = "Number must be finite";
      break;
    default:
      n = e.defaultError, W.assertNever(t);
  }
  return { message: n };
};
let Hu = ms;
function Ju() {
  return Hu;
}
const Gu = (t) => {
  const { data: e, path: n, errorMaps: i, issueData: r } = t, s = [...n, ...r.path || []], o = {
    ...r,
    path: s
  };
  if (r.message !== void 0)
    return {
      ...r,
      path: s,
      message: r.message
    };
  let a = "";
  const c = i.filter((l) => !!l).slice().reverse();
  for (const l of c)
    a = l(o, { data: e, defaultError: a }).message;
  return {
    ...r,
    path: s,
    message: a
  };
};
function _(t, e) {
  const n = Ju(), i = Gu({
    issueData: e,
    data: t.data,
    path: t.path,
    errorMaps: [
      t.common.contextualErrorMap,
      // contextual error map is first priority
      t.schemaErrorMap,
      // then schema-bound map if available
      n,
      // then global override map
      n === ms ? void 0 : ms
      // then global default map
    ].filter((r) => !!r)
  });
  t.common.issues.push(i);
}
class _e {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(e, n) {
    const i = [];
    for (const r of n) {
      if (r.status === "aborted")
        return j;
      r.status === "dirty" && e.dirty(), i.push(r.value);
    }
    return { status: e.value, value: i };
  }
  static async mergeObjectAsync(e, n) {
    const i = [];
    for (const r of n) {
      const s = await r.key, o = await r.value;
      i.push({
        key: s,
        value: o
      });
    }
    return _e.mergeObjectSync(e, i);
  }
  static mergeObjectSync(e, n) {
    const i = {};
    for (const r of n) {
      const { key: s, value: o } = r;
      if (s.status === "aborted" || o.status === "aborted")
        return j;
      s.status === "dirty" && e.dirty(), o.status === "dirty" && e.dirty(), s.value !== "__proto__" && (typeof o.value < "u" || r.alwaysSet) && (i[s.value] = o.value);
    }
    return { status: e.value, value: i };
  }
}
const j = Object.freeze({
  status: "aborted"
}), si = (t) => ({ status: "dirty", value: t }), Be = (t) => ({ status: "valid", value: t }), fa = (t) => t.status === "aborted", ha = (t) => t.status === "dirty", Vn = (t) => t.status === "valid", ir = (t) => typeof Promise < "u" && t instanceof Promise;
var E;
(function(t) {
  t.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, t.toString = (e) => typeof e == "string" ? e : e == null ? void 0 : e.message;
})(E || (E = {}));
class at {
  constructor(e, n, i, r) {
    this._cachedPath = [], this.parent = e, this.data = n, this._path = i, this._key = r;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const pa = (t, e) => {
  if (Vn(e))
    return { success: !0, data: e.value };
  if (!t.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const n = new Ue(t.common.issues);
      return this._error = n, this._error;
    }
  };
};
function P(t) {
  if (!t)
    return {};
  const { errorMap: e, invalid_type_error: n, required_error: i, description: r } = t;
  if (e && (n || i))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: r } : { errorMap: (o, a) => {
    const { message: c } = t;
    return o.code === "invalid_enum_value" ? { message: c ?? a.defaultError } : typeof a.data > "u" ? { message: c ?? i ?? a.defaultError } : o.code !== "invalid_type" ? { message: a.defaultError } : { message: c ?? n ?? a.defaultError };
  }, description: r };
}
class M {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return Dt(e.data);
  }
  _getOrReturnCtx(e, n) {
    return n || {
      common: e.parent.common,
      data: e.data,
      parsedType: Dt(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new _e(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: Dt(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const n = this._parse(e);
    if (ir(n))
      throw new Error("Synchronous parse encountered promise.");
    return n;
  }
  _parseAsync(e) {
    const n = this._parse(e);
    return Promise.resolve(n);
  }
  parse(e, n) {
    const i = this.safeParse(e, n);
    if (i.success)
      return i.data;
    throw i.error;
  }
  safeParse(e, n) {
    const i = {
      common: {
        issues: [],
        async: (n == null ? void 0 : n.async) ?? !1,
        contextualErrorMap: n == null ? void 0 : n.errorMap
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Dt(e)
    }, r = this._parseSync({ data: e, path: i.path, parent: i });
    return pa(i, r);
  }
  "~validate"(e) {
    var i, r;
    const n = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Dt(e)
    };
    if (!this["~standard"].async)
      try {
        const s = this._parseSync({ data: e, path: [], parent: n });
        return Vn(s) ? {
          value: s.value
        } : {
          issues: n.common.issues
        };
      } catch (s) {
        (r = (i = s == null ? void 0 : s.message) == null ? void 0 : i.toLowerCase()) != null && r.includes("encountered") && (this["~standard"].async = !0), n.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: n }).then((s) => Vn(s) ? {
      value: s.value
    } : {
      issues: n.common.issues
    });
  }
  async parseAsync(e, n) {
    const i = await this.safeParseAsync(e, n);
    if (i.success)
      return i.data;
    throw i.error;
  }
  async safeParseAsync(e, n) {
    const i = {
      common: {
        issues: [],
        contextualErrorMap: n == null ? void 0 : n.errorMap,
        async: !0
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Dt(e)
    }, r = this._parse({ data: e, path: i.path, parent: i }), s = await (ir(r) ? r : Promise.resolve(r));
    return pa(i, s);
  }
  refine(e, n) {
    const i = (r) => typeof n == "string" || typeof n > "u" ? { message: n } : typeof n == "function" ? n(r) : n;
    return this._refinement((r, s) => {
      const o = e(r), a = () => s.addIssue({
        code: C.custom,
        ...i(r)
      });
      return typeof Promise < "u" && o instanceof Promise ? o.then((c) => c ? !0 : (a(), !1)) : o ? !0 : (a(), !1);
    });
  }
  refinement(e, n) {
    return this._refinement((i, r) => e(i) ? !0 : (r.addIssue(typeof n == "function" ? n(i, r) : n), !1));
  }
  _refinement(e) {
    return new St({
      schema: this,
      typeName: x.ZodEffects,
      effect: { type: "refinement", refinement: e }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (n) => this["~validate"](n)
    };
  }
  optional() {
    return ot.create(this, this._def);
  }
  nullable() {
    return Wt.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return st.create(this);
  }
  promise() {
    return cr.create(this, this._def);
  }
  or(e) {
    return Ai.create([this, e], this._def);
  }
  and(e) {
    return wi.create(this, e, this._def);
  }
  transform(e) {
    return new St({
      ...P(this._def),
      schema: this,
      typeName: x.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const n = typeof e == "function" ? e : () => e;
    return new Bn({
      ...P(this._def),
      innerType: this,
      defaultValue: n,
      typeName: x.ZodDefault
    });
  }
  brand() {
    return new qc({
      typeName: x.ZodBranded,
      type: this,
      ...P(this._def)
    });
  }
  catch(e) {
    const n = typeof e == "function" ? e : () => e;
    return new Si({
      ...P(this._def),
      innerType: this,
      catchValue: n,
      typeName: x.ZodCatch
    });
  }
  describe(e) {
    const n = this.constructor;
    return new n({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return bo.create(this, e);
  }
  readonly() {
    return lr.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Xu = /^c[^\s-]{8,}$/i, Qu = /^[0-9a-z]+$/, ef = /^[0-9A-HJKMNP-TV-Z]{26}$/i, tf = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, nf = /^[a-z0-9_-]{21}$/i, rf = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, sf = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, of = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, af = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Qr;
const cf = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, lf = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, df = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, uf = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, ff = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, hf = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Vc = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", pf = new RegExp(`^${Vc}$`);
function Zc(t) {
  let e = "[0-5]\\d";
  t.precision ? e = `${e}\\.\\d{${t.precision}}` : t.precision == null && (e = `${e}(\\.\\d+)?`);
  const n = t.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${n}`;
}
function mf(t) {
  return new RegExp(`^${Zc(t)}$`);
}
function yf(t) {
  let e = `${Vc}T${Zc(t)}`;
  const n = [];
  return n.push(t.local ? "Z?" : "Z"), t.offset && n.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${n.join("|")})`, new RegExp(`^${e}$`);
}
function gf(t, e) {
  return !!((e === "v4" || !e) && cf.test(t) || (e === "v6" || !e) && df.test(t));
}
function bf(t, e) {
  if (!rf.test(t))
    return !1;
  try {
    const [n] = t.split(".");
    if (!n)
      return !1;
    const i = n.replace(/-/g, "+").replace(/_/g, "/").padEnd(n.length + (4 - n.length % 4) % 4, "="), r = JSON.parse(atob(i));
    return !(typeof r != "object" || r === null || "typ" in r && (r == null ? void 0 : r.typ) !== "JWT" || !r.alg || e && r.alg !== e);
  } catch {
    return !1;
  }
}
function vf(t, e) {
  return !!((e === "v4" || !e) && lf.test(t) || (e === "v6" || !e) && uf.test(t));
}
class it extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== T.string) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: C.invalid_type,
        expected: T.string,
        received: s.parsedType
      }), j;
    }
    const i = new _e();
    let r;
    for (const s of this._def.checks)
      if (s.kind === "min")
        e.data.length < s.value && (r = this._getOrReturnCtx(e, r), _(r, {
          code: C.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), i.dirty());
      else if (s.kind === "max")
        e.data.length > s.value && (r = this._getOrReturnCtx(e, r), _(r, {
          code: C.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), i.dirty());
      else if (s.kind === "length") {
        const o = e.data.length > s.value, a = e.data.length < s.value;
        (o || a) && (r = this._getOrReturnCtx(e, r), o ? _(r, {
          code: C.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }) : a && _(r, {
          code: C.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }), i.dirty());
      } else if (s.kind === "email")
        of.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "email",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "emoji")
        Qr || (Qr = new RegExp(af, "u")), Qr.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "emoji",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "uuid")
        tf.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "uuid",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "nanoid")
        nf.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "nanoid",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "cuid")
        Xu.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "cuid",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "cuid2")
        Qu.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "cuid2",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "ulid")
        ef.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
          validation: "ulid",
          code: C.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "url")
        try {
          new URL(e.data);
        } catch {
          r = this._getOrReturnCtx(e, r), _(r, {
            validation: "url",
            code: C.invalid_string,
            message: s.message
          }), i.dirty();
        }
      else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "regex",
        code: C.invalid_string,
        message: s.message
      }), i.dirty())) : s.kind === "trim" ? e.data = e.data.trim() : s.kind === "includes" ? e.data.includes(s.value, s.position) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: { includes: s.value, position: s.position },
        message: s.message
      }), i.dirty()) : s.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : s.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : s.kind === "startsWith" ? e.data.startsWith(s.value) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: { startsWith: s.value },
        message: s.message
      }), i.dirty()) : s.kind === "endsWith" ? e.data.endsWith(s.value) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: { endsWith: s.value },
        message: s.message
      }), i.dirty()) : s.kind === "datetime" ? yf(s).test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: "datetime",
        message: s.message
      }), i.dirty()) : s.kind === "date" ? pf.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: "date",
        message: s.message
      }), i.dirty()) : s.kind === "time" ? mf(s).test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.invalid_string,
        validation: "time",
        message: s.message
      }), i.dirty()) : s.kind === "duration" ? sf.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "duration",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "ip" ? gf(e.data, s.version) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "ip",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "jwt" ? bf(e.data, s.alg) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "jwt",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "cidr" ? vf(e.data, s.version) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "cidr",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "base64" ? ff.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "base64",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "base64url" ? hf.test(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        validation: "base64url",
        code: C.invalid_string,
        message: s.message
      }), i.dirty()) : W.assertNever(s);
    return { status: i.value, value: e.data };
  }
  _regex(e, n, i) {
    return this.refinement((r) => e.test(r), {
      validation: n,
      code: C.invalid_string,
      ...E.errToObj(i)
    });
  }
  _addCheck(e) {
    return new it({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...E.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...E.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...E.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...E.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...E.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...E.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...E.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...E.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...E.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...E.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...E.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...E.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...E.errToObj(e) });
  }
  datetime(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: e
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      offset: (e == null ? void 0 : e.offset) ?? !1,
      local: (e == null ? void 0 : e.local) ?? !1,
      ...E.errToObj(e == null ? void 0 : e.message)
    });
  }
  date(e) {
    return this._addCheck({ kind: "date", message: e });
  }
  time(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: e
    }) : this._addCheck({
      kind: "time",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      ...E.errToObj(e == null ? void 0 : e.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...E.errToObj(e) });
  }
  regex(e, n) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...E.errToObj(n)
    });
  }
  includes(e, n) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: n == null ? void 0 : n.position,
      ...E.errToObj(n == null ? void 0 : n.message)
    });
  }
  startsWith(e, n) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...E.errToObj(n)
    });
  }
  endsWith(e, n) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...E.errToObj(n)
    });
  }
  min(e, n) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...E.errToObj(n)
    });
  }
  max(e, n) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...E.errToObj(n)
    });
  }
  length(e, n) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...E.errToObj(n)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, E.errToObj(e));
  }
  trim() {
    return new it({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new it({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new it({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === "base64url");
  }
  get minLength() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
}
it.create = (t) => new it({
  checks: [],
  typeName: x.ZodString,
  coerce: (t == null ? void 0 : t.coerce) ?? !1,
  ...P(t)
});
function Af(t, e) {
  const n = (t.toString().split(".")[1] || "").length, i = (e.toString().split(".")[1] || "").length, r = n > i ? n : i, s = Number.parseInt(t.toFixed(r).replace(".", "")), o = Number.parseInt(e.toFixed(r).replace(".", ""));
  return s % o / 10 ** r;
}
class mn extends M {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== T.number) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: C.invalid_type,
        expected: T.number,
        received: s.parsedType
      }), j;
    }
    let i;
    const r = new _e();
    for (const s of this._def.checks)
      s.kind === "int" ? W.isInteger(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.invalid_type,
        expected: "integer",
        received: "float",
        message: s.message
      }), r.dirty()) : s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.too_small,
        minimum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), r.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.too_big,
        maximum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), r.dirty()) : s.kind === "multipleOf" ? Af(e.data, s.value) !== 0 && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), r.dirty()) : s.kind === "finite" ? Number.isFinite(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.not_finite,
        message: s.message
      }), r.dirty()) : W.assertNever(s);
    return { status: r.value, value: e.data };
  }
  gte(e, n) {
    return this.setLimit("min", e, !0, E.toString(n));
  }
  gt(e, n) {
    return this.setLimit("min", e, !1, E.toString(n));
  }
  lte(e, n) {
    return this.setLimit("max", e, !0, E.toString(n));
  }
  lt(e, n) {
    return this.setLimit("max", e, !1, E.toString(n));
  }
  setLimit(e, n, i, r) {
    return new mn({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: n,
          inclusive: i,
          message: E.toString(r)
        }
      ]
    });
  }
  _addCheck(e) {
    return new mn({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: E.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: E.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: E.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: E.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: E.toString(e)
    });
  }
  multipleOf(e, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: E.toString(n)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: E.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: E.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: E.toString(e)
    });
  }
  get minValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && W.isInteger(e.value));
  }
  get isFinite() {
    let e = null, n = null;
    for (const i of this._def.checks) {
      if (i.kind === "finite" || i.kind === "int" || i.kind === "multipleOf")
        return !0;
      i.kind === "min" ? (n === null || i.value > n) && (n = i.value) : i.kind === "max" && (e === null || i.value < e) && (e = i.value);
    }
    return Number.isFinite(n) && Number.isFinite(e);
  }
}
mn.create = (t) => new mn({
  checks: [],
  typeName: x.ZodNumber,
  coerce: (t == null ? void 0 : t.coerce) || !1,
  ...P(t)
});
class yn extends M {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== T.bigint)
      return this._getInvalidInput(e);
    let i;
    const r = new _e();
    for (const s of this._def.checks)
      s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.too_small,
        type: "bigint",
        minimum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), r.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.too_big,
        type: "bigint",
        maximum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), r.dirty()) : s.kind === "multipleOf" ? e.data % s.value !== BigInt(0) && (i = this._getOrReturnCtx(e, i), _(i, {
        code: C.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), r.dirty()) : W.assertNever(s);
    return { status: r.value, value: e.data };
  }
  _getInvalidInput(e) {
    const n = this._getOrReturnCtx(e);
    return _(n, {
      code: C.invalid_type,
      expected: T.bigint,
      received: n.parsedType
    }), j;
  }
  gte(e, n) {
    return this.setLimit("min", e, !0, E.toString(n));
  }
  gt(e, n) {
    return this.setLimit("min", e, !1, E.toString(n));
  }
  lte(e, n) {
    return this.setLimit("max", e, !0, E.toString(n));
  }
  lt(e, n) {
    return this.setLimit("max", e, !1, E.toString(n));
  }
  setLimit(e, n, i, r) {
    return new yn({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: n,
          inclusive: i,
          message: E.toString(r)
        }
      ]
    });
  }
  _addCheck(e) {
    return new yn({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: E.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: E.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: E.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: E.toString(e)
    });
  }
  multipleOf(e, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: E.toString(n)
    });
  }
  get minValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
}
yn.create = (t) => new yn({
  checks: [],
  typeName: x.ZodBigInt,
  coerce: (t == null ? void 0 : t.coerce) ?? !1,
  ...P(t)
});
class rr extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== T.boolean) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.boolean,
        received: i.parsedType
      }), j;
    }
    return Be(e.data);
  }
}
rr.create = (t) => new rr({
  typeName: x.ZodBoolean,
  coerce: (t == null ? void 0 : t.coerce) || !1,
  ...P(t)
});
class Zn extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== T.date) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: C.invalid_type,
        expected: T.date,
        received: s.parsedType
      }), j;
    }
    if (Number.isNaN(e.data.getTime())) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: C.invalid_date
      }), j;
    }
    const i = new _e();
    let r;
    for (const s of this._def.checks)
      s.kind === "min" ? e.data.getTime() < s.value && (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.too_small,
        message: s.message,
        inclusive: !0,
        exact: !1,
        minimum: s.value,
        type: "date"
      }), i.dirty()) : s.kind === "max" ? e.data.getTime() > s.value && (r = this._getOrReturnCtx(e, r), _(r, {
        code: C.too_big,
        message: s.message,
        inclusive: !0,
        exact: !1,
        maximum: s.value,
        type: "date"
      }), i.dirty()) : W.assertNever(s);
    return {
      status: i.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Zn({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, n) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: E.toString(n)
    });
  }
  max(e, n) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: E.toString(n)
    });
  }
  get minDate() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e != null ? new Date(e) : null;
  }
  get maxDate() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e != null ? new Date(e) : null;
  }
}
Zn.create = (t) => new Zn({
  checks: [],
  coerce: (t == null ? void 0 : t.coerce) || !1,
  typeName: x.ZodDate,
  ...P(t)
});
class ma extends M {
  _parse(e) {
    if (this._getType(e) !== T.symbol) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.symbol,
        received: i.parsedType
      }), j;
    }
    return Be(e.data);
  }
}
ma.create = (t) => new ma({
  typeName: x.ZodSymbol,
  ...P(t)
});
class ys extends M {
  _parse(e) {
    if (this._getType(e) !== T.undefined) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.undefined,
        received: i.parsedType
      }), j;
    }
    return Be(e.data);
  }
}
ys.create = (t) => new ys({
  typeName: x.ZodUndefined,
  ...P(t)
});
class gs extends M {
  _parse(e) {
    if (this._getType(e) !== T.null) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.null,
        received: i.parsedType
      }), j;
    }
    return Be(e.data);
  }
}
gs.create = (t) => new gs({
  typeName: x.ZodNull,
  ...P(t)
});
class bs extends M {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return Be(e.data);
  }
}
bs.create = (t) => new bs({
  typeName: x.ZodAny,
  ...P(t)
});
class vs extends M {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return Be(e.data);
  }
}
vs.create = (t) => new vs({
  typeName: x.ZodUnknown,
  ...P(t)
});
class Kt extends M {
  _parse(e) {
    const n = this._getOrReturnCtx(e);
    return _(n, {
      code: C.invalid_type,
      expected: T.never,
      received: n.parsedType
    }), j;
  }
}
Kt.create = (t) => new Kt({
  typeName: x.ZodNever,
  ...P(t)
});
class ya extends M {
  _parse(e) {
    if (this._getType(e) !== T.undefined) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.void,
        received: i.parsedType
      }), j;
    }
    return Be(e.data);
  }
}
ya.create = (t) => new ya({
  typeName: x.ZodVoid,
  ...P(t)
});
class st extends M {
  _parse(e) {
    const { ctx: n, status: i } = this._processInputParams(e), r = this._def;
    if (n.parsedType !== T.array)
      return _(n, {
        code: C.invalid_type,
        expected: T.array,
        received: n.parsedType
      }), j;
    if (r.exactLength !== null) {
      const o = n.data.length > r.exactLength.value, a = n.data.length < r.exactLength.value;
      (o || a) && (_(n, {
        code: o ? C.too_big : C.too_small,
        minimum: a ? r.exactLength.value : void 0,
        maximum: o ? r.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: r.exactLength.message
      }), i.dirty());
    }
    if (r.minLength !== null && n.data.length < r.minLength.value && (_(n, {
      code: C.too_small,
      minimum: r.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.minLength.message
    }), i.dirty()), r.maxLength !== null && n.data.length > r.maxLength.value && (_(n, {
      code: C.too_big,
      maximum: r.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.maxLength.message
    }), i.dirty()), n.common.async)
      return Promise.all([...n.data].map((o, a) => r.type._parseAsync(new at(n, o, n.path, a)))).then((o) => _e.mergeArray(i, o));
    const s = [...n.data].map((o, a) => r.type._parseSync(new at(n, o, n.path, a)));
    return _e.mergeArray(i, s);
  }
  get element() {
    return this._def.type;
  }
  min(e, n) {
    return new st({
      ...this._def,
      minLength: { value: e, message: E.toString(n) }
    });
  }
  max(e, n) {
    return new st({
      ...this._def,
      maxLength: { value: e, message: E.toString(n) }
    });
  }
  length(e, n) {
    return new st({
      ...this._def,
      exactLength: { value: e, message: E.toString(n) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
st.create = (t, e) => new st({
  type: t,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: x.ZodArray,
  ...P(e)
});
function kn(t) {
  if (t instanceof oe) {
    const e = {};
    for (const n in t.shape) {
      const i = t.shape[n];
      e[n] = ot.create(kn(i));
    }
    return new oe({
      ...t._def,
      shape: () => e
    });
  } else return t instanceof st ? new st({
    ...t._def,
    type: kn(t.element)
  }) : t instanceof ot ? ot.create(kn(t.unwrap())) : t instanceof Wt ? Wt.create(kn(t.unwrap())) : t instanceof gn ? gn.create(t.items.map((e) => kn(e))) : t;
}
class oe extends M {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), n = W.objectKeys(e);
    return this._cached = { shape: e, keys: n }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== T.object) {
      const l = this._getOrReturnCtx(e);
      return _(l, {
        code: C.invalid_type,
        expected: T.object,
        received: l.parsedType
      }), j;
    }
    const { status: i, ctx: r } = this._processInputParams(e), { shape: s, keys: o } = this._getCached(), a = [];
    if (!(this._def.catchall instanceof Kt && this._def.unknownKeys === "strip"))
      for (const l in r.data)
        o.includes(l) || a.push(l);
    const c = [];
    for (const l of o) {
      const d = s[l], u = r.data[l];
      c.push({
        key: { status: "valid", value: l },
        value: d._parse(new at(r, u, r.path, l)),
        alwaysSet: l in r.data
      });
    }
    if (this._def.catchall instanceof Kt) {
      const l = this._def.unknownKeys;
      if (l === "passthrough")
        for (const d of a)
          c.push({
            key: { status: "valid", value: d },
            value: { status: "valid", value: r.data[d] }
          });
      else if (l === "strict")
        a.length > 0 && (_(r, {
          code: C.unrecognized_keys,
          keys: a
        }), i.dirty());
      else if (l !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const l = this._def.catchall;
      for (const d of a) {
        const u = r.data[d];
        c.push({
          key: { status: "valid", value: d },
          value: l._parse(
            new at(r, u, r.path, d)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: d in r.data
        });
      }
    }
    return r.common.async ? Promise.resolve().then(async () => {
      const l = [];
      for (const d of c) {
        const u = await d.key, f = await d.value;
        l.push({
          key: u,
          value: f,
          alwaysSet: d.alwaysSet
        });
      }
      return l;
    }).then((l) => _e.mergeObjectSync(i, l)) : _e.mergeObjectSync(i, c);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return E.errToObj, new oe({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (n, i) => {
          var s, o;
          const r = ((o = (s = this._def).errorMap) == null ? void 0 : o.call(s, n, i).message) ?? i.defaultError;
          return n.code === "unrecognized_keys" ? {
            message: E.errToObj(e).message ?? r
          } : {
            message: r
          };
        }
      } : {}
    });
  }
  strip() {
    return new oe({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new oe({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(e) {
    return new oe({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...e
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(e) {
    return new oe({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: x.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(e, n) {
    return this.augment({ [e]: n });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(e) {
    return new oe({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const n = {};
    for (const i of W.objectKeys(e))
      e[i] && this.shape[i] && (n[i] = this.shape[i]);
    return new oe({
      ...this._def,
      shape: () => n
    });
  }
  omit(e) {
    const n = {};
    for (const i of W.objectKeys(this.shape))
      e[i] || (n[i] = this.shape[i]);
    return new oe({
      ...this._def,
      shape: () => n
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return kn(this);
  }
  partial(e) {
    const n = {};
    for (const i of W.objectKeys(this.shape)) {
      const r = this.shape[i];
      e && !e[i] ? n[i] = r : n[i] = r.optional();
    }
    return new oe({
      ...this._def,
      shape: () => n
    });
  }
  required(e) {
    const n = {};
    for (const i of W.objectKeys(this.shape))
      if (e && !e[i])
        n[i] = this.shape[i];
      else {
        let s = this.shape[i];
        for (; s instanceof ot; )
          s = s._def.innerType;
        n[i] = s;
      }
    return new oe({
      ...this._def,
      shape: () => n
    });
  }
  keyof() {
    return Bc(W.objectKeys(this.shape));
  }
}
oe.create = (t, e) => new oe({
  shape: () => t,
  unknownKeys: "strip",
  catchall: Kt.create(),
  typeName: x.ZodObject,
  ...P(e)
});
oe.strictCreate = (t, e) => new oe({
  shape: () => t,
  unknownKeys: "strict",
  catchall: Kt.create(),
  typeName: x.ZodObject,
  ...P(e)
});
oe.lazycreate = (t, e) => new oe({
  shape: t,
  unknownKeys: "strip",
  catchall: Kt.create(),
  typeName: x.ZodObject,
  ...P(e)
});
class Ai extends M {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), i = this._def.options;
    function r(s) {
      for (const a of s)
        if (a.result.status === "valid")
          return a.result;
      for (const a of s)
        if (a.result.status === "dirty")
          return n.common.issues.push(...a.ctx.common.issues), a.result;
      const o = s.map((a) => new Ue(a.ctx.common.issues));
      return _(n, {
        code: C.invalid_union,
        unionErrors: o
      }), j;
    }
    if (n.common.async)
      return Promise.all(i.map(async (s) => {
        const o = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await s._parseAsync({
            data: n.data,
            path: n.path,
            parent: o
          }),
          ctx: o
        };
      })).then(r);
    {
      let s;
      const o = [];
      for (const c of i) {
        const l = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        }, d = c._parseSync({
          data: n.data,
          path: n.path,
          parent: l
        });
        if (d.status === "valid")
          return d;
        d.status === "dirty" && !s && (s = { result: d, ctx: l }), l.common.issues.length && o.push(l.common.issues);
      }
      if (s)
        return n.common.issues.push(...s.ctx.common.issues), s.result;
      const a = o.map((c) => new Ue(c));
      return _(n, {
        code: C.invalid_union,
        unionErrors: a
      }), j;
    }
  }
  get options() {
    return this._def.options;
  }
}
Ai.create = (t, e) => new Ai({
  options: t,
  typeName: x.ZodUnion,
  ...P(e)
});
const yt = (t) => t instanceof or ? yt(t.schema) : t instanceof St ? yt(t.innerType()) : t instanceof ar ? [t.value] : t instanceof bn ? t.options : t instanceof ws ? W.objectValues(t.enum) : t instanceof Bn ? yt(t._def.innerType) : t instanceof ys ? [void 0] : t instanceof gs ? [null] : t instanceof ot ? [void 0, ...yt(t.unwrap())] : t instanceof Wt ? [null, ...yt(t.unwrap())] : t instanceof qc || t instanceof lr ? yt(t.unwrap()) : t instanceof Si ? yt(t._def.innerType) : [];
class go extends M {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    if (n.parsedType !== T.object)
      return _(n, {
        code: C.invalid_type,
        expected: T.object,
        received: n.parsedType
      }), j;
    const i = this.discriminator, r = n.data[i], s = this.optionsMap.get(r);
    return s ? n.common.async ? s._parseAsync({
      data: n.data,
      path: n.path,
      parent: n
    }) : s._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }) : (_(n, {
      code: C.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [i]
    }), j);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(e, n, i) {
    const r = /* @__PURE__ */ new Map();
    for (const s of n) {
      const o = yt(s.shape[e]);
      if (!o.length)
        throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
      for (const a of o) {
        if (r.has(a))
          throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(a)}`);
        r.set(a, s);
      }
    }
    return new go({
      typeName: x.ZodDiscriminatedUnion,
      discriminator: e,
      options: n,
      optionsMap: r,
      ...P(i)
    });
  }
}
function As(t, e) {
  const n = Dt(t), i = Dt(e);
  if (t === e)
    return { valid: !0, data: t };
  if (n === T.object && i === T.object) {
    const r = W.objectKeys(e), s = W.objectKeys(t).filter((a) => r.indexOf(a) !== -1), o = { ...t, ...e };
    for (const a of s) {
      const c = As(t[a], e[a]);
      if (!c.valid)
        return { valid: !1 };
      o[a] = c.data;
    }
    return { valid: !0, data: o };
  } else if (n === T.array && i === T.array) {
    if (t.length !== e.length)
      return { valid: !1 };
    const r = [];
    for (let s = 0; s < t.length; s++) {
      const o = t[s], a = e[s], c = As(o, a);
      if (!c.valid)
        return { valid: !1 };
      r.push(c.data);
    }
    return { valid: !0, data: r };
  } else return n === T.date && i === T.date && +t == +e ? { valid: !0, data: t } : { valid: !1 };
}
class wi extends M {
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e), r = (s, o) => {
      if (fa(s) || fa(o))
        return j;
      const a = As(s.value, o.value);
      return a.valid ? ((ha(s) || ha(o)) && n.dirty(), { status: n.value, value: a.data }) : (_(i, {
        code: C.invalid_intersection_types
      }), j);
    };
    return i.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: i.data,
        path: i.path,
        parent: i
      }),
      this._def.right._parseAsync({
        data: i.data,
        path: i.path,
        parent: i
      })
    ]).then(([s, o]) => r(s, o)) : r(this._def.left._parseSync({
      data: i.data,
      path: i.path,
      parent: i
    }), this._def.right._parseSync({
      data: i.data,
      path: i.path,
      parent: i
    }));
  }
}
wi.create = (t, e, n) => new wi({
  left: t,
  right: e,
  typeName: x.ZodIntersection,
  ...P(n)
});
class gn extends M {
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e);
    if (i.parsedType !== T.array)
      return _(i, {
        code: C.invalid_type,
        expected: T.array,
        received: i.parsedType
      }), j;
    if (i.data.length < this._def.items.length)
      return _(i, {
        code: C.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), j;
    !this._def.rest && i.data.length > this._def.items.length && (_(i, {
      code: C.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), n.dirty());
    const s = [...i.data].map((o, a) => {
      const c = this._def.items[a] || this._def.rest;
      return c ? c._parse(new at(i, o, i.path, a)) : null;
    }).filter((o) => !!o);
    return i.common.async ? Promise.all(s).then((o) => _e.mergeArray(n, o)) : _e.mergeArray(n, s);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new gn({
      ...this._def,
      rest: e
    });
  }
}
gn.create = (t, e) => {
  if (!Array.isArray(t))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new gn({
    items: t,
    typeName: x.ZodTuple,
    rest: null,
    ...P(e)
  });
};
class sr extends M {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e);
    if (i.parsedType !== T.object)
      return _(i, {
        code: C.invalid_type,
        expected: T.object,
        received: i.parsedType
      }), j;
    const r = [], s = this._def.keyType, o = this._def.valueType;
    for (const a in i.data)
      r.push({
        key: s._parse(new at(i, a, i.path, a)),
        value: o._parse(new at(i, i.data[a], i.path, a)),
        alwaysSet: a in i.data
      });
    return i.common.async ? _e.mergeObjectAsync(n, r) : _e.mergeObjectSync(n, r);
  }
  get element() {
    return this._def.valueType;
  }
  static create(e, n, i) {
    return n instanceof M ? new sr({
      keyType: e,
      valueType: n,
      typeName: x.ZodRecord,
      ...P(i)
    }) : new sr({
      keyType: it.create(),
      valueType: e,
      typeName: x.ZodRecord,
      ...P(n)
    });
  }
}
class ga extends M {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e);
    if (i.parsedType !== T.map)
      return _(i, {
        code: C.invalid_type,
        expected: T.map,
        received: i.parsedType
      }), j;
    const r = this._def.keyType, s = this._def.valueType, o = [...i.data.entries()].map(([a, c], l) => ({
      key: r._parse(new at(i, a, i.path, [l, "key"])),
      value: s._parse(new at(i, c, i.path, [l, "value"]))
    }));
    if (i.common.async) {
      const a = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const c of o) {
          const l = await c.key, d = await c.value;
          if (l.status === "aborted" || d.status === "aborted")
            return j;
          (l.status === "dirty" || d.status === "dirty") && n.dirty(), a.set(l.value, d.value);
        }
        return { status: n.value, value: a };
      });
    } else {
      const a = /* @__PURE__ */ new Map();
      for (const c of o) {
        const l = c.key, d = c.value;
        if (l.status === "aborted" || d.status === "aborted")
          return j;
        (l.status === "dirty" || d.status === "dirty") && n.dirty(), a.set(l.value, d.value);
      }
      return { status: n.value, value: a };
    }
  }
}
ga.create = (t, e, n) => new ga({
  valueType: e,
  keyType: t,
  typeName: x.ZodMap,
  ...P(n)
});
class Ci extends M {
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e);
    if (i.parsedType !== T.set)
      return _(i, {
        code: C.invalid_type,
        expected: T.set,
        received: i.parsedType
      }), j;
    const r = this._def;
    r.minSize !== null && i.data.size < r.minSize.value && (_(i, {
      code: C.too_small,
      minimum: r.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.minSize.message
    }), n.dirty()), r.maxSize !== null && i.data.size > r.maxSize.value && (_(i, {
      code: C.too_big,
      maximum: r.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.maxSize.message
    }), n.dirty());
    const s = this._def.valueType;
    function o(c) {
      const l = /* @__PURE__ */ new Set();
      for (const d of c) {
        if (d.status === "aborted")
          return j;
        d.status === "dirty" && n.dirty(), l.add(d.value);
      }
      return { status: n.value, value: l };
    }
    const a = [...i.data.values()].map((c, l) => s._parse(new at(i, c, i.path, l)));
    return i.common.async ? Promise.all(a).then((c) => o(c)) : o(a);
  }
  min(e, n) {
    return new Ci({
      ...this._def,
      minSize: { value: e, message: E.toString(n) }
    });
  }
  max(e, n) {
    return new Ci({
      ...this._def,
      maxSize: { value: e, message: E.toString(n) }
    });
  }
  size(e, n) {
    return this.min(e, n).max(e, n);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
Ci.create = (t, e) => new Ci({
  valueType: t,
  minSize: null,
  maxSize: null,
  typeName: x.ZodSet,
  ...P(e)
});
class or extends M {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    return this._def.getter()._parse({ data: n.data, path: n.path, parent: n });
  }
}
or.create = (t, e) => new or({
  getter: t,
  typeName: x.ZodLazy,
  ...P(e)
});
class ar extends M {
  _parse(e) {
    if (e.data !== this._def.value) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        received: n.data,
        code: C.invalid_literal,
        expected: this._def.value
      }), j;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
ar.create = (t, e) => new ar({
  value: t,
  typeName: x.ZodLiteral,
  ...P(e)
});
function Bc(t, e) {
  return new bn({
    values: t,
    typeName: x.ZodEnum,
    ...P(e)
  });
}
class bn extends M {
  _parse(e) {
    if (typeof e.data != "string") {
      const n = this._getOrReturnCtx(e), i = this._def.values;
      return _(n, {
        expected: W.joinValues(i),
        received: n.parsedType,
        code: C.invalid_type
      }), j;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const n = this._getOrReturnCtx(e), i = this._def.values;
      return _(n, {
        received: n.data,
        code: C.invalid_enum_value,
        options: i
      }), j;
    }
    return Be(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  get Values() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  get Enum() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  extract(e, n = this._def) {
    return bn.create(e, {
      ...this._def,
      ...n
    });
  }
  exclude(e, n = this._def) {
    return bn.create(this.options.filter((i) => !e.includes(i)), {
      ...this._def,
      ...n
    });
  }
}
bn.create = Bc;
class ws extends M {
  _parse(e) {
    const n = W.getValidEnumValues(this._def.values), i = this._getOrReturnCtx(e);
    if (i.parsedType !== T.string && i.parsedType !== T.number) {
      const r = W.objectValues(n);
      return _(i, {
        expected: W.joinValues(r),
        received: i.parsedType,
        code: C.invalid_type
      }), j;
    }
    if (this._cache || (this._cache = new Set(W.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const r = W.objectValues(n);
      return _(i, {
        received: i.data,
        code: C.invalid_enum_value,
        options: r
      }), j;
    }
    return Be(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
ws.create = (t, e) => new ws({
  values: t,
  typeName: x.ZodNativeEnum,
  ...P(e)
});
class cr extends M {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    if (n.parsedType !== T.promise && n.common.async === !1)
      return _(n, {
        code: C.invalid_type,
        expected: T.promise,
        received: n.parsedType
      }), j;
    const i = n.parsedType === T.promise ? n.data : Promise.resolve(n.data);
    return Be(i.then((r) => this._def.type.parseAsync(r, {
      path: n.path,
      errorMap: n.common.contextualErrorMap
    })));
  }
}
cr.create = (t, e) => new cr({
  type: t,
  typeName: x.ZodPromise,
  ...P(e)
});
class St extends M {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === x.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e), r = this._def.effect || null, s = {
      addIssue: (o) => {
        _(i, o), o.fatal ? n.abort() : n.dirty();
      },
      get path() {
        return i.path;
      }
    };
    if (s.addIssue = s.addIssue.bind(s), r.type === "preprocess") {
      const o = r.transform(i.data, s);
      if (i.common.async)
        return Promise.resolve(o).then(async (a) => {
          if (n.value === "aborted")
            return j;
          const c = await this._def.schema._parseAsync({
            data: a,
            path: i.path,
            parent: i
          });
          return c.status === "aborted" ? j : c.status === "dirty" || n.value === "dirty" ? si(c.value) : c;
        });
      {
        if (n.value === "aborted")
          return j;
        const a = this._def.schema._parseSync({
          data: o,
          path: i.path,
          parent: i
        });
        return a.status === "aborted" ? j : a.status === "dirty" || n.value === "dirty" ? si(a.value) : a;
      }
    }
    if (r.type === "refinement") {
      const o = (a) => {
        const c = r.refinement(a, s);
        if (i.common.async)
          return Promise.resolve(c);
        if (c instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return a;
      };
      if (i.common.async === !1) {
        const a = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i
        });
        return a.status === "aborted" ? j : (a.status === "dirty" && n.dirty(), o(a.value), { status: n.value, value: a.value });
      } else
        return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((a) => a.status === "aborted" ? j : (a.status === "dirty" && n.dirty(), o(a.value).then(() => ({ status: n.value, value: a.value }))));
    }
    if (r.type === "transform")
      if (i.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i
        });
        if (!Vn(o))
          return j;
        const a = r.transform(o.value, s);
        if (a instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: n.value, value: a };
      } else
        return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((o) => Vn(o) ? Promise.resolve(r.transform(o.value, s)).then((a) => ({
          status: n.value,
          value: a
        })) : j);
    W.assertNever(r);
  }
}
St.create = (t, e, n) => new St({
  schema: t,
  typeName: x.ZodEffects,
  effect: e,
  ...P(n)
});
St.createWithPreprocess = (t, e, n) => new St({
  schema: e,
  effect: { type: "preprocess", transform: t },
  typeName: x.ZodEffects,
  ...P(n)
});
class ot extends M {
  _parse(e) {
    return this._getType(e) === T.undefined ? Be(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ot.create = (t, e) => new ot({
  innerType: t,
  typeName: x.ZodOptional,
  ...P(e)
});
class Wt extends M {
  _parse(e) {
    return this._getType(e) === T.null ? Be(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Wt.create = (t, e) => new Wt({
  innerType: t,
  typeName: x.ZodNullable,
  ...P(e)
});
class Bn extends M {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    let i = n.data;
    return n.parsedType === T.undefined && (i = this._def.defaultValue()), this._def.innerType._parse({
      data: i,
      path: n.path,
      parent: n
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Bn.create = (t, e) => new Bn({
  innerType: t,
  typeName: x.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...P(e)
});
class Si extends M {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), i = {
      ...n,
      common: {
        ...n.common,
        issues: []
      }
    }, r = this._def.innerType._parse({
      data: i.data,
      path: i.path,
      parent: {
        ...i
      }
    });
    return ir(r) ? r.then((s) => ({
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new Ue(i.common.issues);
        },
        input: i.data
      })
    })) : {
      status: "valid",
      value: r.status === "valid" ? r.value : this._def.catchValue({
        get error() {
          return new Ue(i.common.issues);
        },
        input: i.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Si.create = (t, e) => new Si({
  innerType: t,
  typeName: x.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...P(e)
});
class ba extends M {
  _parse(e) {
    if (this._getType(e) !== T.nan) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: C.invalid_type,
        expected: T.nan,
        received: i.parsedType
      }), j;
    }
    return { status: "valid", value: e.data };
  }
}
ba.create = (t) => new ba({
  typeName: x.ZodNaN,
  ...P(t)
});
class qc extends M {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), i = n.data;
    return this._def.type._parse({
      data: i,
      path: n.path,
      parent: n
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class bo extends M {
  _parse(e) {
    const { status: n, ctx: i } = this._processInputParams(e);
    if (i.common.async)
      return (async () => {
        const s = await this._def.in._parseAsync({
          data: i.data,
          path: i.path,
          parent: i
        });
        return s.status === "aborted" ? j : s.status === "dirty" ? (n.dirty(), si(s.value)) : this._def.out._parseAsync({
          data: s.value,
          path: i.path,
          parent: i
        });
      })();
    {
      const r = this._def.in._parseSync({
        data: i.data,
        path: i.path,
        parent: i
      });
      return r.status === "aborted" ? j : r.status === "dirty" ? (n.dirty(), {
        status: "dirty",
        value: r.value
      }) : this._def.out._parseSync({
        data: r.value,
        path: i.path,
        parent: i
      });
    }
  }
  static create(e, n) {
    return new bo({
      in: e,
      out: n,
      typeName: x.ZodPipeline
    });
  }
}
class lr extends M {
  _parse(e) {
    const n = this._def.innerType._parse(e), i = (r) => (Vn(r) && (r.value = Object.freeze(r.value)), r);
    return ir(n) ? n.then((r) => i(r)) : i(n);
  }
  unwrap() {
    return this._def.innerType;
  }
}
lr.create = (t, e) => new lr({
  innerType: t,
  typeName: x.ZodReadonly,
  ...P(e)
});
var x;
(function(t) {
  t.ZodString = "ZodString", t.ZodNumber = "ZodNumber", t.ZodNaN = "ZodNaN", t.ZodBigInt = "ZodBigInt", t.ZodBoolean = "ZodBoolean", t.ZodDate = "ZodDate", t.ZodSymbol = "ZodSymbol", t.ZodUndefined = "ZodUndefined", t.ZodNull = "ZodNull", t.ZodAny = "ZodAny", t.ZodUnknown = "ZodUnknown", t.ZodNever = "ZodNever", t.ZodVoid = "ZodVoid", t.ZodArray = "ZodArray", t.ZodObject = "ZodObject", t.ZodUnion = "ZodUnion", t.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", t.ZodIntersection = "ZodIntersection", t.ZodTuple = "ZodTuple", t.ZodRecord = "ZodRecord", t.ZodMap = "ZodMap", t.ZodSet = "ZodSet", t.ZodFunction = "ZodFunction", t.ZodLazy = "ZodLazy", t.ZodLiteral = "ZodLiteral", t.ZodEnum = "ZodEnum", t.ZodEffects = "ZodEffects", t.ZodNativeEnum = "ZodNativeEnum", t.ZodOptional = "ZodOptional", t.ZodNullable = "ZodNullable", t.ZodDefault = "ZodDefault", t.ZodCatch = "ZodCatch", t.ZodPromise = "ZodPromise", t.ZodBranded = "ZodBranded", t.ZodPipeline = "ZodPipeline", t.ZodReadonly = "ZodReadonly";
})(x || (x = {}));
const g = it.create, L = mn.create;
yn.create;
const G = rr.create;
Zn.create;
const ge = bs.create, le = vs.create;
Kt.create;
const D = st.create, m = oe.create, z = Ai.create, zc = wi.create;
gn.create;
const re = sr.create, Gn = or.create, we = ar.create, R = bn.create;
cr.create;
ot.create;
Wt.create;
const Pr = St.createWithPreprocess, Kc = {
  string: (t) => it.create({ ...t, coerce: !0 }),
  number: (t) => mn.create({ ...t, coerce: !0 }),
  boolean: (t) => rr.create({
    ...t,
    coerce: !0
  }),
  bigint: (t) => yn.create({ ...t, coerce: !0 }),
  date: (t) => Zn.create({ ...t, coerce: !0 })
};
var wf = Symbol.for("preact-signals");
function Lr() {
  if (Ct > 1)
    Ct--;
  else {
    var t, e = !1;
    for (function() {
      var r = ur;
      for (ur = void 0; r !== void 0; ) {
        var s = r.S;
        if (s.v === r.v) for (var o = s.t; o !== void 0; o = o.x) o.i === r.i && (o.i = s.i);
        r = r.o;
      }
    }(); mi !== void 0; ) {
      var n = mi;
      for (mi = void 0, dr++; n !== void 0; ) {
        var i = n.u;
        if (n.u = void 0, n.f &= -3, !(8 & n.f) && Yc(n)) try {
          n.c();
        } catch (r) {
          e || (t = r, e = !0);
        }
        n = i;
      }
    }
    if (dr = 0, Ct--, e) throw t;
  }
}
function Cf(t) {
  if (Ct > 0) return t();
  Cs = ++Sf, Ct++;
  try {
    return t();
  } finally {
    Lr();
  }
}
var pi, ie = void 0;
function Ur(t) {
  var e = ie, n = pi;
  ie = void 0, pi = void 0;
  try {
    return t();
  } finally {
    ie = e, pi = n;
  }
}
var mi = void 0, Ct = 0, dr = 0, Sf = 0, Cs = 0, ur = void 0, fr = 0;
function Wc(t) {
  if (ie !== void 0) {
    var e = t.n;
    if (e === void 0 || e.t !== ie)
      return e = { i: 0, S: t, p: ie.s, n: void 0, t: ie, e: void 0, x: void 0, r: e }, ie.s !== void 0 && (ie.s.n = e), ie.s = e, t.n = e, 32 & ie.f && t.S(e), e;
    if (e.i === -1)
      return e.i = 0, e.n !== void 0 && (e.n.p = e.p, e.p !== void 0 && (e.p.n = e.n), e.p = ie.s, e.n = void 0, ie.s.n = e, ie.s = e), e;
  }
}
function Oe(t, e) {
  this.v = t, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = e == null ? void 0 : e.watched, this.Z = e == null ? void 0 : e.unwatched, this.name = e == null ? void 0 : e.name;
}
Oe.prototype.brand = wf;
Oe.prototype.h = function() {
  return !0;
};
Oe.prototype.S = function(t) {
  var e = this, n = this.t;
  n !== t && t.e === void 0 && (t.x = n, this.t = t, n !== void 0 ? n.e = t : Ur(function() {
    var i;
    (i = e.W) == null || i.call(e);
  }));
};
Oe.prototype.U = function(t) {
  var e = this;
  if (this.t !== void 0) {
    var n = t.e, i = t.x;
    n !== void 0 && (n.x = i, t.e = void 0), i !== void 0 && (i.e = n, t.x = void 0), t === this.t && (this.t = i, i === void 0 && Ur(function() {
      var r;
      (r = e.Z) == null || r.call(e);
    }));
  }
};
Oe.prototype.subscribe = function(t) {
  var e = this;
  return Xc(function() {
    var n = e.value;
    Ur(function() {
      return t(n);
    });
  }, { name: "sub" });
};
Oe.prototype.valueOf = function() {
  return this.value;
};
Oe.prototype.toString = function() {
  return this.value + "";
};
Oe.prototype.toJSON = function() {
  return this.value;
};
Oe.prototype.peek = function() {
  var t = this;
  return Ur(function() {
    return t.value;
  });
};
Object.defineProperty(Oe.prototype, "value", { get: function() {
  var t = Wc(this);
  return t !== void 0 && (t.i = this.i), this.v;
}, set: function(t) {
  if (t !== this.v) {
    if (dr > 100) throw new Error("Cycle detected");
    (function(n) {
      Ct !== 0 && dr === 0 && n.l !== Cs && (n.l = Cs, ur = { S: n, v: n.v, i: n.i, o: ur });
    })(this), this.v = t, this.i++, fr++, Ct++;
    try {
      for (var e = this.t; e !== void 0; e = e.x) e.t.N();
    } finally {
      Lr();
    }
  }
} });
function xf(t, e) {
  return new Oe(t, e);
}
function Yc(t) {
  for (var e = t.s; e !== void 0; e = e.n) if (e.S.i !== e.i || !e.S.h() || e.S.i !== e.i) return !0;
  return !1;
}
function Hc(t) {
  for (var e = t.s; e !== void 0; e = e.n) {
    var n = e.S.n;
    if (n !== void 0 && (e.r = n), e.S.n = e, e.i = -1, e.n === void 0) {
      t.s = e;
      break;
    }
  }
}
function Jc(t) {
  for (var e = t.s, n = void 0; e !== void 0; ) {
    var i = e.p;
    e.i === -1 ? (e.S.U(e), i !== void 0 && (i.n = e.n), e.n !== void 0 && (e.n.p = i)) : n = e, e.S.n = e.r, e.r !== void 0 && (e.r = void 0), e = i;
  }
  t.s = n;
}
function Gt(t, e) {
  Oe.call(this, void 0, e), this.x = t, this.s = void 0, this.g = fr - 1, this.f = 4;
}
Gt.prototype = new Oe();
Gt.prototype.h = function() {
  if (this.f &= -3, 1 & this.f) return !1;
  if ((36 & this.f) == 32 || (this.f &= -5, this.g === fr)) return !0;
  if (this.g = fr, this.f |= 1, this.i > 0 && !Yc(this))
    return this.f &= -2, !0;
  var t = ie;
  try {
    Hc(this), ie = this;
    var e = this.x();
    (16 & this.f || this.v !== e || this.i === 0) && (this.v = e, this.f &= -17, this.i++);
  } catch (n) {
    this.v = n, this.f |= 16, this.i++;
  }
  return ie = t, Jc(this), this.f &= -2, !0;
};
Gt.prototype.S = function(t) {
  if (this.t === void 0) {
    this.f |= 36;
    for (var e = this.s; e !== void 0; e = e.n) e.S.S(e);
  }
  Oe.prototype.S.call(this, t);
};
Gt.prototype.U = function(t) {
  if (this.t !== void 0 && (Oe.prototype.U.call(this, t), this.t === void 0)) {
    this.f &= -33;
    for (var e = this.s; e !== void 0; e = e.n) e.S.U(e);
  }
};
Gt.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var t = this.t; t !== void 0; t = t.x) t.t.N();
  }
};
Object.defineProperty(Gt.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var t = Wc(this);
  if (this.h(), t !== void 0 && (t.i = this.i), 16 & this.f) throw this.v;
  return this.v;
} });
function If(t, e) {
  return new Gt(t, e);
}
function Gc(t) {
  var e = t.j;
  if (t.j = void 0, typeof e == "function") {
    Ct++;
    var n = ie;
    ie = void 0;
    try {
      e();
    } catch (i) {
      throw t.f &= -2, t.f |= 8, vo(t), i;
    } finally {
      ie = n, Lr();
    }
  }
}
function vo(t) {
  for (var e = t.s; e !== void 0; e = e.n) e.S.U(e);
  t.x = void 0, t.s = void 0, Gc(t);
}
function _f(t) {
  if (ie !== this) throw new Error("Out-of-order effect");
  Jc(this), ie = t, this.f &= -2;
  try {
    8 & this.f && vo(this);
  } finally {
    Lr();
  }
}
function Xn(t, e) {
  this.x = t, this.j = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = e == null ? void 0 : e.name, pi && pi.push(this);
}
Xn.prototype.c = function() {
  var t = this.S();
  try {
    if (8 & this.f || this.x === void 0) return;
    var e = this.x();
    typeof e == "function" && (this.j = e);
  } finally {
    t();
  }
};
Xn.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1, this.f &= -9, Gc(this), Hc(this), Ct++;
  var t = ie;
  return ie = this, _f.bind(this, t);
};
Xn.prototype.N = function() {
  2 & this.f || (this.f |= 2, this.u = mi, mi = this);
};
Xn.prototype.d = function() {
  this.f |= 8, 1 & this.f || vo(this);
};
Xn.prototype.dispose = function() {
  this.d();
};
function Xc(t, e) {
  var n = new Xn(t, e);
  try {
    n.c();
  } catch (r) {
    throw n.d(), r;
  }
  var i = n.d.bind(n);
  return i[Symbol.dispose] = i, i;
}
let Qc, el, tl, nl, il, rl, sl, ol;
const Of = {
  signal: xf,
  computed: If,
  effect: Xc,
  batchWrite: Cf,
  isSignal: (t) => typeof t == "function" || !!t && typeof t == "object" && ("value" in t || "peek" in t),
  getValue: (t) => typeof t == "function" ? t() : t.value,
  setValue: (t, e) => {
    if (typeof (t == null ? void 0 : t.set) == "function") {
      t.set(e);
      return;
    }
    if (t instanceof Gt || typeof t == "function")
      throw new TypeError("Cannot set value of a read-only computed signal.");
    t.value = e;
  },
  peekValue: (t) => typeof (t == null ? void 0 : t.peek) == "function" ? t.peek() : typeof t == "function" ? t() : t && typeof t == "object" && "value" in t ? t.value : t
};
Tf(Of);
function Tf(t) {
  Qc = t.signal, el = t.computed, tl = t.effect, nl = t.batchWrite, il = t.isSignal, rl = t.getValue, sl = t.setValue, ol = t.peekValue;
}
function ve(t) {
  return Qc(t);
}
function Lt(t) {
  return el(t);
}
function Ft(t) {
  return tl(t);
}
function hr(t) {
  return nl(t);
}
function et(t) {
  return il(t);
}
function ye(t) {
  return rl(t);
}
function se(t, e) {
  sl(t, e);
}
function ne(t) {
  return ol(t);
}
class Pe extends Error {
  /**
   * Initializes a new `A2uiError` instance.
   *
   * @param message Human-readable error description.
   * @param code Machine-readable error category code.
   * @param context Optional error context metadata (path, surfaceId, functionCallId).
   */
  constructor(e, n = "UNKNOWN_ERROR", i) {
    super(e), this.name = this.constructor.name, this.code = n, (i == null ? void 0 : i.path) !== void 0 && (this.path = i.path), (i == null ? void 0 : i.surfaceId) !== void 0 && (this.surfaceId = i.surfaceId), (i == null ? void 0 : i.functionCallId) !== void 0 && (this.functionCallId = i.functionCallId), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class N extends Pe {
  /**
   * Initializes a new `A2uiValidationError` instance.
   *
   * @param message Error description detailing the validation failure.
   * @param details Additional error context or Zod validation issues.
   * @param code Optional error category code.
   * @param context Optional error context metadata.
   */
  constructor(e, n, i = "VALIDATION_ERROR", r) {
    super(e, i, r), this.details = n;
  }
}
class Ie extends Pe {
  /**
   * Initializes a new `A2uiDataError` instance.
   *
   * @param message Error description.
   * @param path Target data model path where the mutation failed.
   * @param surfaceId Optional target surface identifier.
   */
  constructor(e, n, i) {
    super(e, "DATA_ERROR", { path: n, surfaceId: i });
  }
}
class Z extends Pe {
  /**
   * Initializes a new `A2uiExpressionError` instance.
   *
   * @param message Error description.
   * @param expression Evaluated expression string.
   * @param details Additional error details.
   * @param context Optional error context metadata.
   */
  constructor(e, n, i, r) {
    super(e, "EXPRESSION_ERROR", r), this.expression = n, this.details = i;
  }
}
class xi extends Pe {
  /**
   * Initializes a new `A2uiStateError` instance.
   *
   * @param message Error description.
   * @param context Optional error context metadata.
   */
  constructor(e, n) {
    super(e, "STATE_ERROR", n);
  }
}
class te extends Pe {
  /**
   * Initializes a new `A2uiCatalogError` instance.
   *
   * @param message Human-readable error description.
   * @param code Machine-readable error category code. Defaults to `'CATALOG_ERROR'`.
   * @param context Optional error context metadata.
   */
  constructor(e, n = "CATALOG_ERROR", i) {
    super(e, n, i);
  }
}
class Mt extends N {
  /**
   * Initializes a new `A2uiIntegrityError` instance.
   *
   * @param message Error description.
   * @param details Additional error details.
   * @param code Error category code. Defaults to 'INTEGRITY_ERROR'.
   * @param context Optional error context metadata.
   */
  constructor(e, n, i = "INTEGRITY_ERROR", r) {
    super(e, n, i, r), this.name = "A2uiIntegrityError";
  }
}
class un extends N {
  /**
   * Initializes a new `A2uiRecursionError` instance.
   *
   * @param message Error description.
   * @param details Additional error details.
   * @param code Error category code. Defaults to 'RECURSION_ERROR'.
   * @param context Optional error context metadata.
   */
  constructor(e, n, i = "RECURSION_ERROR", r) {
    super(e, n, i, r), this.name = "A2uiRecursionError";
  }
}
var ee;
(function(t) {
  t.INVALID_FUNCTION_CALL = "INVALID_FUNCTION_CALL", t.EXECUTION_ERROR = "EXECUTION_ERROR", t.UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION", t.UNKNOWN_ERROR = "UNKNOWN_ERROR", t.TIMEOUT = "TIMEOUT", t.CANCELLED = "CANCELLED", t.DISPOSED = "DISPOSED", t.DUPLICATE = "DUPLICATE", t.NO_LISTENER = "NO_LISTENER", t.TOO_MANY_PENDING = "TOO_MANY_PENDING";
})(ee || (ee = {}));
class Ce extends Pe {
  /**
   * Initializes a new `A2uiRpcError` instance.
   *
   * @param message Human-readable error description.
   * @param code Category code or string identifying the RPC error.
   * @param functionCallId Optional identifier of the failed function call.
   * @param details Optional structured error details.
   */
  constructor(e, n = ee.UNKNOWN_ERROR, i, r) {
    const s = n || ee.UNKNOWN_ERROR;
    super(`[${s}] ${e}`, s), this.functionCallId = i, this.details = r, this.name = "A2uiRpcError", this.rawMessage = e;
  }
}
function ti(t) {
  return /^(0|[1-9]\d*)$/.test(t);
}
const Nt = 1e4, Rf = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function yi(t) {
  if (t == null || typeof t != "object")
    return t;
  if (Array.isArray(t))
    return t.map((n) => yi(n));
  const e = Object.getPrototypeOf(t);
  if (e === Object.prototype || e === null) {
    const n = {};
    for (const [i, r] of Object.entries(t))
      Object.defineProperty(n, i, {
        value: yi(r),
        enumerable: !0,
        writable: !0,
        configurable: !0
      });
    return n;
  }
  return t;
}
class pr {
  /**
   * Initializes a new `DataModel` instance.
   *
   * @param initialData Initial data for the model. Defaults to an empty object.
   */
  constructor(e = {}) {
    this.data = {}, this.signals = /* @__PURE__ */ new Map(), this.subscriptions = /* @__PURE__ */ new Set(), this.data = yi(e);
  }
  /**
   * Retrieves a Preact Signal for a specific data path.
   *
   * This provides a reactive way to access a value. If the value at the path
   * changes via `set()`, the signal will automatically be updated.
   *
   * @param path The JSON pointer path to create or retrieve a signal for.
   * @returns A Preact Signal representing the value at the specified path.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  getSignal(e) {
    const n = this.normalizePath(e);
    return this.signals.has(n) || this.signals.set(n, ve(this.get(n))), this.signals.get(n);
  }
  /**
   * Updates the model at the specific path and notifies all relevant signals.
   * If path is '/' or empty, replaces the entire root.
   *
   * Note on `undefined` values:
   * - For objects: Setting a property to `undefined` removes the key from the
   * object.
   * - For arrays: Setting an index to `undefined` sets that index to
   * `undefined` but preserves the array length (sparse array).
   *
   * @param path The JSON pointer path to set value for.
   * @param value The value to set at the specified path.
   * @param preserveNull Whether to store `null` as a value instead of treating
   *     it like `undefined`. Pre-1.0 data models stored `null`; the v1.0
   *     protocol removes the entry.
   * @returns This `DataModel` instance for chaining.
   * @throws {A2uiDataError} If path is null, undefined, invalid for
   *     arrays/primitives, exceeds max array bounds, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  set(e, n, i = !1) {
    if (e == null)
      throw new Ie("Path cannot be null or undefined.");
    const r = this.parsePath(e);
    if (r.length === 0)
      return this.data = n == null ? {} : yi(n), this.notifyAllSignals(), this;
    const s = r.pop(), o = n === void 0 || !i && n === null;
    if (o && this.get(e) === void 0)
      return this;
    if (this.data === void 0 || this.data === null)
      this.data = {};
    else if (typeof this.data != "object")
      throw new Ie(`Cannot set path '${e}': the data model root is a primitive value.`, e);
    let a = this.data;
    for (let c = 0; c < r.length; c++) {
      const l = r[c];
      if (Array.isArray(a)) {
        if (!ti(l))
          throw new Ie(`Cannot use non-numeric segment '${l}' on an array in path '${e}'.`, e);
        const d = parseInt(l, 10);
        if (d > Nt)
          throw new Ie(`Cannot set path '${e}': array index '${l}' exceeds maximum supported index (${Nt}).`, e);
        const u = a[d];
        if (u != null && typeof u != "object")
          throw new Ie(`Cannot set path '${e}': segment '${l}' is a primitive value.`, e);
        if (u == null) {
          const f = c < r.length - 1 ? r[c + 1] : s;
          if (ti(f)) {
            if (parseInt(f, 10) > Nt)
              throw new Ie(`Cannot set path '${e}': array index '${f}' exceeds maximum supported index (${Nt}).`, e);
            a[d] = [];
          } else
            a[d] = {};
        }
      } else {
        const d = Object.prototype.hasOwnProperty.call(a, l);
        if (d) {
          const u = a[l];
          if (u != null && typeof u != "object")
            throw new Ie(`Cannot set path '${e}': segment '${l}' is a primitive value.`, e);
        }
        if (!d || a[l] === void 0 || a[l] === null) {
          const u = c < r.length - 1 ? r[c + 1] : s;
          if (ti(u)) {
            if (parseInt(u, 10) > Nt)
              throw new Ie(`Cannot set path '${e}': array index '${u}' exceeds maximum supported index (${Nt}).`, e);
            a[l] = [];
          } else
            a[l] = {};
        }
      }
      a = a[l];
    }
    if (Array.isArray(a)) {
      if (!ti(s))
        throw new Ie(`Cannot use non-numeric segment '${s}' on an array in path '${e}'.`, e);
      if (parseInt(s, 10) > Nt)
        throw new Ie(`Cannot set path '${e}': array index '${s}' exceeds maximum supported index (${Nt}).`, e);
    }
    if (o)
      if (Array.isArray(a)) {
        const c = parseInt(s, 10);
        c < a.length && (a[c] = void 0);
      } else
        delete a[s];
    else
      a[s] = yi(n);
    return this.notifySignals(e), this;
  }
  /**
   * Deletes the value at the specified JSON pointer path.
   *
   * If `path` is `'/'` or empty, resets the root data model to an empty object.
   *
   * @param path The JSON pointer path to remove.
   * @returns This `DataModel` instance for chaining.
   */
  delete(e) {
    return this.set(e, void 0);
  }
  /**
   * Resolves a relative path against a base context path.
   *
   * @param path The path to resolve.
   * @param contextPath The base path (optional).
   * @returns The resolved absolute path.
   */
  static resolvePath(e, n) {
    return e.startsWith("/") ? e : n ? `${n.endsWith("/") ? n : `${n}/`}${e}` : `/${e}`;
  }
  /**
   * Retrieves data at a specific JSON pointer path.
   *
   * @template T The expected type of the returned value. Defaults to `any`.
   * @param path The JSON pointer path to read from.
   * @returns The value at the specified path, or undefined if not found.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  get(e) {
    if (e == null)
      throw new Ie("Path cannot be null or undefined.");
    if (e === "/" || e === "")
      return this.data;
    const n = this.parsePath(e);
    let i = this.data;
    for (const r of n) {
      if (i == null || typeof i != "object")
        return;
      if (Array.isArray(i)) {
        if (!ti(r))
          return;
        const s = parseInt(r, 10);
        if (s < 0 || s >= i.length)
          return;
        i = i[s];
      } else {
        if (!Object.prototype.hasOwnProperty.call(i, r))
          return;
        i = i[r];
      }
    }
    return i;
  }
  /**
   * Checks whether a JSON pointer path physically exists in the data model.
   *
   * Differentiates between a path holding an explicit `null` value (`true`) and
   * a path that is absent from the object or array hierarchy (`false`).
   *
   * @param path Absolute JSON pointer path to check.
   * @returns Whether every segment along `path` exists in the hierarchy.
   */
  hasPath(e) {
    return e == null ? !1 : this.get(e) !== void 0;
  }
  /**
   * Subscribes to changes at the specified data path.
   *
   * This is a backwards-compatible layer using Preact Signals internally. It
   * allows listeners to be notified whenever the value at the specified path
   * (or any of its ancestors/descendants) changes.
   *
   * @param path The JSON pointer path to observe.
   * @param onChange A callback fired whenever the value changes.
   * @returns A `DataSubscription` containing the initial value and an
   *     `unsubscribe` method.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  subscribe(e, n) {
    const i = this.getSignal(e);
    let r = !0, s = ne(i);
    const o = Ft(() => {
      const a = ye(i);
      s = a, r || n(a);
    });
    return r = !1, this.subscriptions.add(o), {
      get value() {
        return s;
      },
      unsubscribe: () => {
        o(), this.subscriptions.delete(o);
      }
    };
  }
  /**
   * Clears all internal subscriptions and active signals.
   */
  dispose() {
    for (const e of this.subscriptions)
      e();
    this.subscriptions.clear(), this.signals.clear();
  }
  normalizePath(e) {
    const n = e.split("/").filter((i) => i.length > 0);
    return n.length === 0 ? "/" : `/${n.join("/")}`;
  }
  parsePath(e) {
    return e.split("/").filter((n) => n.length > 0).map((n) => {
      const i = n.replace(/~([01])/g, (r, s) => s === "1" ? "/" : "~");
      if (Rf.has(i))
        throw new Ie(`Forbidden path segment '${i}' in path '${e}'.`, e);
      return i;
    });
  }
  notifySignals(e) {
    const n = this.normalizePath(e);
    hr(() => {
      this.updateSignal(n);
      let i = n;
      for (; i !== "/" && i !== ""; )
        i = i.substring(0, i.lastIndexOf("/")) || "/", this.updateSignal(i);
      for (const r of this.signals.keys())
        this.isDescendant(r, n) && this.updateSignal(r);
    });
  }
  updateSignal(e) {
    const n = this.signals.get(e);
    if (n) {
      const i = this.get(e);
      Array.isArray(i) ? se(n, i.slice()) : typeof i == "object" && i !== null ? se(n, { ...i }) : se(n, i);
    }
  }
  notifyAllSignals() {
    hr(() => {
      for (const e of this.signals.keys())
        this.updateSignal(e);
    });
  }
  isDescendant(e, n) {
    return n === "/" || n === "" ? e !== "/" : e.startsWith(n + "/");
  }
}
function Qn(t, e) {
  return t._def.a2uiChildRef = e, t;
}
function kf(t) {
  var e;
  return (e = t == null ? void 0 : t._def) == null ? void 0 : e.a2uiChildRef;
}
const Ef = new RegExp("^[\\p{XID_Start}_][\\p{XID_Continue}]*$", "u");
function ji(t, e = !1) {
  if (!t)
    return !1;
  const n = e && t.startsWith("@") ? t.slice(1) : t;
  return Ef.test(n);
}
function qn(t, e, n = !1) {
  if (!ji(t, n))
    throw new te(`Invalid UAX #31 ${e}`);
}
const vn = Qn(g().describe("REF:common_types.json#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id"), Xt = m({
  path: g().describe("A JSON Pointer path to a value in the data model.").optional(),
  "@path": g().describe("A JSON Pointer path to a value in the data model.").optional()
}).refine((t) => t["@path"] !== void 0 || t.path !== void 0, {
  message: "Either '@path' or 'path' must be provided."
}).describe("REF:common_types.json#/$defs/DataBinding"), ct = m({
  call: g().describe("The name of the function to call.").optional(),
  "@call": g().describe("The name of the function to call.").optional(),
  args: re(g(), le()).describe("Arguments passed to the function.").optional(),
  returnType: R(["string", "number", "boolean", "array", "object", "any", "void"]).describe("The expected return type of the function call.").optional(),
  catalogId: g().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).strict().refine((t) => t["@call"] !== void 0 || t.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:common_types.json#/$defs/FunctionCall|Invokes a named function, combining common function properties with the catalog function definition."), Ii = z([g(), Xt, ct]).describe("REF:common_types.json#/$defs/DynamicString|Represents a string"), Vr = z([G(), Xt, ct]).describe("REF:common_types.json#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \\'valid\\' boolean)."), At = m({
  label: Ii.optional(),
  description: Ii.optional(),
  live: R(["off", "polite", "assertive"]).default("off").describe("Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.").optional(),
  hidden: Vr.optional()
}).describe("REF:common_types.json#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding."), Ao = re(g(), le()).superRefine((t, e) => {
  for (const n in t)
    ji(n) || e.addIssue({
      path: [n],
      code: C.custom,
      message: `Invalid extension key "${n}": Keys MUST be Unicode identifiers (UAX #31).`
    });
}).describe("REF:#/$defs/Extensions|Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions."), Zr = m({
  id: vn,
  accessibility: At.optional(),
  "@catalogId": g().describe("The catalog ID for this component, overriding any surface-level default catalogId.").optional(),
  "@accessibility": At.optional(),
  "@metadata": m({
    extensions: Ao.optional()
  }).strict().describe("Optional component-level metadata for vendor extensions.").optional()
}).describe("REF:common_types.json#/$defs/ComponentCommon"), al = Qn(z([
  D(vn).describe("A static list of child component IDs."),
  m({
    componentId: vn,
    path: g().describe("The path to the list of component property objects in the data model.")
  }).describe("A template for generating a dynamic list of children.")
]).describe("REF:common_types.json#/$defs/ChildList"), "child-list"), cl = z([
  g(),
  L(),
  G(),
  D(le()),
  Xt,
  ct,
  re(g(), le()).refine((t) => !t || !("@path" in t) && !("path" in t) && !("@call" in t) && !("call" in t))
]).describe("REF:common_types.json#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type."), wo = z([L(), Xt, ct]).describe("REF:common_types.json#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number."), ll = z([D(g()), Xt, ct]).describe("REF:common_types.json#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array."), mr = m({
  condition: z([Vr, Xt, ct]).describe("Path or function call evaluating to a structured validation result object or a boolean."),
  message: g().describe("Optional fallback error message.").optional()
}).describe("REF:common_types.json#/$defs/CheckRule|A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object)."), dl = m({
  checks: D(mr).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
  "@checks": D(mr).describe("A list of validation check rules to perform on the component.").optional()
}).describe("REF:common_types.json#/$defs/Checkable|Properties for components that support renderer-side checks."), ul = z([
  m({
    event: m({
      name: g().describe("The name of the action to be dispatched to the server."),
      context: re(g(), le()).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the server.")
  }).strict().describe("Triggers a server-side event."),
  m({
    functionCall: ct
  }).strict().describe("Executes a local client-side function."),
  m({
    event: m({
      name: g().describe("The name of the action to be dispatched to the agent."),
      userMessage: Ii.optional(),
      context: re(g(), le()).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the agent.")
  }).strict().describe("Triggers an agent-side event."),
  m({
    functionCall: ct
  }).strict().describe("Executes a renderer or agent-side function.")
]).describe("REF:common_types.json#/$defs/Action|Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function."), Co = g().describe("REF:common_types.json#/$defs/CallId|The unique identifier for a function call."), fl = vn, hl = m({
  call: g().describe("The name of the function to call.").optional(),
  "@call": g().describe("The name of the function to call.").optional(),
  catalogId: g().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).refine((t) => t["@call"] !== void 0 || t.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:common_types.json#/$defs/FunctionCommon|Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog."), pl = m({
  call: we("@index").optional(),
  "@call": we("@index").optional(),
  args: m({
    offset: wo.optional()
  }).optional()
}).refine((t) => t["@call"] !== void 0 || t.call !== void 0, {
  message: "Either '@call' or 'call' must be '@index'."
}).describe("REF:common_types.json#/$defs/IndexSystemFunction|Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context."), ml = m({
  component: we("Surface").optional(),
  child: we("root").optional()
}).strict().describe("REF:common_types.json#/$defs/Surface|The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \\'child\\': \\'root\\'."), yl = m({
  functionCallId: Co,
  value: le().describe("The return value of the function.").optional(),
  error: m({
    code: g(),
    message: g()
  }).strict().describe("An error object indicating failure of the function execution.").optional()
}).strict().describe("REF:common_types.json#/$defs/FunctionResponse|The return response matching a callAgentFunction or callRendererFunction invocation."), yr = {
  ComponentId: vn,
  DataBinding: Xt,
  FunctionCall: ct,
  DynamicString: Ii,
  DynamicBoolean: Vr,
  AccessibilityAttributes: At,
  Extensions: Ao,
  ComponentCommon: Zr,
  ChildList: al,
  DynamicValue: cl,
  DynamicNumber: wo,
  DynamicStringList: ll,
  CheckRule: mr,
  Checkable: dl,
  Action: ul,
  CallId: Co,
  Child: fl,
  FunctionCommon: hl,
  IndexSystemFunction: pl,
  Surface: ml,
  FunctionResponse: yl
}, $f = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AccessibilityAttributesSchema: At,
  ActionSchema: ul,
  CallIdSchema: Co,
  CheckRuleSchema: mr,
  CheckableSchema: dl,
  ChildListSchema: al,
  ChildSchema: fl,
  CommonSchemas: yr,
  ComponentCommonSchema: Zr,
  ComponentIdSchema: vn,
  DataBindingSchema: Xt,
  DynamicBooleanSchema: Vr,
  DynamicNumberSchema: wo,
  DynamicStringListSchema: ll,
  DynamicStringSchema: Ii,
  DynamicValueSchema: cl,
  ExtensionsSchema: Ao,
  FunctionCallSchema: ct,
  FunctionCommonSchema: hl,
  FunctionResponseSchema: yl,
  IndexSystemFunctionSchema: pl,
  SurfaceSchema: ml
}, Symbol.toStringTag, { value: "Module" })), gr = 1e3;
m({
  component: g().describe("The type name of the component."),
  id: Gn(() => vn).optional(),
  weight: L().optional()
}).passthrough().describe("A generic A2UI component definition.");
class ni extends Error {
  constructor(e) {
    super(e), this.name = "NonJsonValueError";
  }
}
function gl(t, e = !1) {
  return Ss(t, e, /* @__PURE__ */ new Set(), "");
}
function bl(t) {
  try {
    return JSON.stringify(gl(t, !0));
  } catch {
    return;
  }
}
function Ss(t, e, n, i) {
  var r;
  if (t === null || typeof t == "string" || typeof t == "boolean")
    return t;
  if (typeof t == "number") {
    if (!Number.isFinite(t))
      throw new ni(`${ii(i)} is ${String(t)}`);
    return t;
  }
  if (typeof t != "object")
    throw new ni(`${ii(i)} is a ${typeof t}`);
  if (n.has(t))
    throw new ni(`${ii(i)} is a circular reference`);
  n.add(t);
  try {
    if (Array.isArray(t))
      return t.map((c, l) => {
        if (c === void 0)
          throw new ni(`${ii(`${i}/${l}`)} is undefined`);
        return Ss(c, e, n, `${i}/${l}`);
      });
    const s = Object.getPrototypeOf(t);
    if (s !== Object.prototype && s !== null) {
      const c = ((r = t.constructor) == null ? void 0 : r.name) || "object";
      throw new ni(`${ii(i)} is a ${c}, not a plain object`);
    }
    const o = Object.keys(t);
    e && o.sort();
    const a = {};
    for (const c of o) {
      const l = t[c];
      l !== void 0 && Object.defineProperty(a, c, {
        value: Ss(l, e, n, `${i}/${c}`),
        enumerable: !0,
        writable: !0,
        configurable: !0
      });
    }
    return a;
  } finally {
    n.delete(t);
  }
}
function ii(t) {
  return t ? `the value at '${t}'` : "the value";
}
const Nf = /^[vV]?(0|[1-9]\d*)\.(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
function zn(t) {
  if (!t || typeof t != "string")
    return "";
  const e = t.trim().replace(/^[vV]/, ""), n = e.indexOf("-"), i = e.indexOf("+");
  let r = e.length;
  return n !== -1 && i !== -1 ? r = Math.min(n, i) : n !== -1 ? r = n : i !== -1 && (r = i), `${e.slice(0, r).replace(/_/g, ".")}${e.slice(r)}`;
}
function Df(t) {
  if (!t || typeof t != "string")
    return null;
  const e = t.trim().match(Nf);
  return e ? {
    major: parseInt(e[1], 10),
    minor: parseInt(e[2], 10),
    patch: e[3] !== void 0 ? parseInt(e[3], 10) : 0,
    prerelease: e[4] ? e[4].split(".") : [],
    build: e[5] ? e[5].split(".") : []
  } : null;
}
function An(t) {
  if (!t)
    return null;
  if (typeof t == "object") {
    const e = t;
    return typeof e.major != "number" || !Number.isInteger(e.major) || e.major < 0 || typeof e.minor == "number" && (!Number.isInteger(e.minor) || e.minor < 0) || typeof e.patch == "number" && (!Number.isInteger(e.patch) || e.patch < 0) ? null : {
      major: e.major,
      minor: typeof e.minor == "number" ? e.minor : 0,
      patch: typeof e.patch == "number" ? e.patch : 0,
      prerelease: Array.isArray(e.prerelease) ? e.prerelease : [],
      build: Array.isArray(e.build) ? e.build : []
    };
  }
  return Df(zn(t));
}
function Se(t) {
  if (!t)
    return null;
  const e = An(t);
  if (!e)
    return null;
  if (e.patch === 0 && e.prerelease.length === 0 && e.build.length === 0)
    return `${e.major}.${e.minor}`;
  const n = e.prerelease.length > 0 ? `-${e.prerelease.join(".")}` : "", i = e.build.length > 0 ? `+${e.build.join(".")}` : "";
  return `${e.major}.${e.minor}.${e.patch}${n}${i}`;
}
function jf(t, e) {
  const n = /^\d+$/.test(t), i = /^\d+$/.test(e);
  return n && i ? t.length !== e.length ? t.length - e.length : t < e ? -1 : t > e ? 1 : 0 : n ? -1 : i ? 1 : t < e ? -1 : t > e ? 1 : 0;
}
function Ff(t, e) {
  if (t.length === 0 && e.length === 0)
    return 0;
  if (t.length === 0)
    return 1;
  if (e.length === 0)
    return -1;
  const n = Math.min(t.length, e.length);
  for (let i = 0; i < n; i++) {
    const r = jf(t[i], e[i]);
    if (r !== 0)
      return r;
  }
  return t.length - e.length;
}
function oi(t, e) {
  const n = An(t), i = An(e);
  return !n && !i ? 0 : n ? i ? n.major !== i.major ? n.major - i.major : n.minor !== i.minor ? n.minor - i.minor : n.patch !== i.patch ? n.patch - i.patch : Ff(n.prerelease, i.prerelease) : 1 : -1;
}
function B(t, e) {
  if (!t)
    return !1;
  const n = An(t), i = An(e);
  return !n || !i ? !1 : oi(n, i) >= 0;
}
class rn {
  constructor(e) {
    this.error = e;
  }
}
function Ge(t) {
  if (t instanceof rn)
    return t;
  if (Array.isArray(t)) {
    for (const e of t) {
      const n = Ge(e);
      if (n)
        return n;
    }
    return;
  }
  if (So(t)) {
    for (const e of Object.values(t)) {
      const n = Ge(e);
      if (n)
        return n;
    }
    return;
  }
}
const vl = /* @__PURE__ */ new WeakMap();
function va(t, e) {
  vl.set(t, { value: e });
}
function me(t) {
  return typeof t == "object" && t !== null && typeof t.then == "function";
}
function So(t) {
  if (Array.isArray(t) || typeof t != "object" || t === null)
    return !1;
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
function rt(t) {
  if (me(t)) {
    const e = vl.get(t);
    return e !== void 0 ? rt(e.value) : Promise.resolve(t).then(rt);
  }
  if (Array.isArray(t)) {
    const e = t.map(rt);
    return e.some(me) ? Promise.all(e) : e.every((n, i) => n === t[i]) ? t : e;
  }
  if (So(t)) {
    const e = Object.entries(t).map(([n, i]) => [n, rt(i)]);
    return e.some(([, n]) => me(n)) ? Promise.all(e.map(([, n]) => n)).then((n) => Object.fromEntries(e.map(([i], r) => [i, n[r]]))) : e.every(([n, i]) => i === t[n]) ? t : Object.fromEntries(e);
  }
  return t;
}
var Kn;
(function(t) {
  t.V0_8 = "v0.8", t.V0_9 = "v0.9", t.V0_9_1 = "v0.9.1", t.V1_0 = "1.0";
})(Kn || (Kn = {}));
function xs(t, e, n) {
  var r;
  const i = t.defaultCatalog ?? t.catalog;
  if (e !== void 0) {
    const s = (r = t.availableCatalogs) == null ? void 0 : r.get(e);
    if (s)
      return s;
    if (i && i.id === e)
      return i;
    throw new te(`Catalog not found: ${e}`);
  }
  if (!i)
    throw new te(`${n} names no catalogId and surface '${t.id}' has no default catalogId.`);
  return i;
}
const wn = Qn(g().describe("REF:#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id"), Br = g().describe("REF:#/$defs/CallId|The unique identifier for a function call."), Qe = m({
  "@path": g().describe("A JSON Pointer path to a value in the data model.").optional(),
  path: g().describe("A JSON Pointer path to a value in the data model.").optional()
}).refine((t) => t["@path"] !== void 0 || t.path !== void 0, {
  message: "Either '@path' or 'path' must be provided."
}).describe("REF:#/$defs/DataBinding"), xo = m({
  "@call": g().describe("The name of the function to call.").optional(),
  call: g().describe("The name of the function to call.").optional(),
  catalogId: g().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).refine((t) => t["@call"] !== void 0 || t.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:#/$defs/FunctionCommon|Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog."), qe = re(g(), ge()).and(zc(xo, ge())).describe("REF:#/$defs/FunctionCall|Invokes a named function, combining common function properties with the catalog function definition."), U = z([g(), Qe, qe]).describe("REF:#/$defs/DynamicString|Represents a string"), Ot = z([G(), Qe, qe]).describe("REF:#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its 'valid' boolean)."), Io = m({
  label: U.optional(),
  description: U.optional(),
  live: R(["off", "polite", "assertive"]).describe("Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.").default("off"),
  hidden: Ot.optional()
}).strict().describe("REF:#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding."), qr = re(g(), le()).superRefine((t, e) => {
  for (const n in t)
    ji(n) || e.addIssue({
      path: [n],
      code: C.custom,
      message: `Invalid extension key "${n}": Keys MUST be Unicode identifiers (UAX #31).`
    });
}).describe("REF:#/$defs/Extensions|Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions."), _o = m({
  id: wn,
  "@catalogId": g().describe("The catalog ID for this component, overriding any surface-level default catalogId.").optional(),
  "@accessibility": Io.optional(),
  "@metadata": m({ extensions: qr.optional() }).strict().describe("Optional component-level metadata for vendor extensions.").optional()
}).describe("REF:#/$defs/ComponentCommon"), Cn = wn, Fi = Qn(z([
  D(wn).describe("A static list of child component IDs."),
  m({
    componentId: wn,
    path: g().describe("The path to the list of component property objects in the data model.")
  }).strict().describe("A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.")
]).describe("REF:#/$defs/ChildList"), "child-list"), zr = z([
  g(),
  L(),
  G(),
  D(ge()),
  re(g(), le()).refine((t) => !t || !("@path" in t) && !("path" in t) && !("@call" in t) && !("call" in t)),
  Qe,
  qe
]).describe("REF:#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type."), lt = z([L(), Qe, qe]).describe("REF:#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number."), Oo = z([D(g()), Qe, qe]).describe("REF:#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array."), Al = m({
  "@call": we("@index").optional(),
  call: we("@index").optional(),
  args: m({ offset: lt.optional() }).optional()
}).refine((t) => t["@call"] !== void 0 || t.call !== void 0, {
  message: "Either '@call' or 'call' must be '@index'."
}).describe("REF:#/$defs/IndexSystemFunction"), Tt = m({
  condition: z([Qe, qe]).describe("Path or function call evaluating to a structured validation result object or a boolean."),
  message: g().describe("Optional fallback error message.").optional()
}).strict().describe("REF:#/$defs/CheckRule|A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object)."), wl = m({
  "@checks": D(Tt).describe("A list of validation check rules to perform on the component.").optional()
}).describe("REF:#/$defs/Checkable|Properties for components that support renderer-side checks."), To = z([
  m({
    event: m({
      name: g().describe("The name of the action to be dispatched to the agent."),
      userMessage: U.optional(),
      context: re(g(), zr).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the agent.")
  }).strict().describe("Triggers an agent-side event."),
  m({ functionCall: qe }).strict().describe("Executes a renderer or agent-side function.")
]).describe("REF:#/$defs/Action|Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function."), Cl = m({ component: we("Surface").optional(), child: we("root").optional() }).strict().describe("REF:#/$defs/Surface|The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has 'child': 'root'."), Ro = m({
  functionCallId: Br,
  value: ge().describe("The return value of the function.").optional(),
  error: m({ code: g(), message: g() }).strict().describe("An error object indicating failure of the function execution.").optional()
}).strict().superRefine((t, e) => {
  const n = "value" in t, i = "error" in t;
  (n && i || !n && !i) && e.addIssue({
    code: C.custom,
    message: 'FunctionResponse must have either "value" or "error", but not both or neither.'
  });
}).describe("REF:#/$defs/FunctionResponse|The return response matching a callAgentFunction or callRendererFunction invocation."), Mf = {
  ComponentId: wn,
  CallId: Br,
  DataBinding: Qe,
  FunctionCommon: xo,
  FunctionCall: qe,
  DynamicString: U,
  DynamicBoolean: Ot,
  AccessibilityAttributes: Io,
  Extensions: qr,
  ComponentCommon: _o,
  Child: Cn,
  ChildList: Fi,
  DynamicValue: zr,
  DynamicNumber: lt,
  DynamicStringList: Oo,
  IndexSystemFunction: Al,
  CheckRule: Tt,
  Checkable: wl,
  Action: To,
  Surface: Cl,
  FunctionResponse: Ro
}, Sl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AccessibilityAttributesSchema: Io,
  ActionSchema: To,
  CallIdSchema: Br,
  CheckRuleSchema: Tt,
  CheckableSchema: wl,
  ChildListSchema: Fi,
  ChildSchema: Cn,
  CommonSchemas: Mf,
  ComponentCommonSchema: _o,
  ComponentIdSchema: wn,
  DataBindingSchema: Qe,
  DynamicBooleanSchema: Ot,
  DynamicNumberSchema: lt,
  DynamicStringListSchema: Oo,
  DynamicStringSchema: U,
  DynamicValueSchema: zr,
  ExtensionsSchema: qr,
  FunctionCallSchema: qe,
  FunctionCommonSchema: xo,
  FunctionResponseSchema: Ro,
  IndexSystemFunctionSchema: Al,
  SurfaceSchema: Cl
}, Symbol.toStringTag, { value: "Module" })), br = {
  /** Name of the system function. */
  name: "@index",
  /** Declared return type for catalog type checking. */
  returnType: "number",
  /** Scope of callers permitted to invoke this function. */
  allowedCallers: "rendererOnly",
  /**
   * Zod schema validating function arguments.
   *
   * `offset` is a DynamicNumber, so a payload may bind it to a path or a
   * nested call. Once resolved, the value is coerced to a number.
   */
  schema: m({
    offset: z([Qe, qe, Kc.number()]).optional()
  })
}, ko = J(br, (t, e) => {
  const n = typeof t.offset == "number" && Number.isFinite(t.offset) ? t.offset : 0, i = Il(e);
  if (i === void 0 || !Number.isFinite(i))
    throw new N("@index function can only be evaluated inside a collection template iteration scope.");
  return i + n;
}), Pf = [ko];
let Is;
function ei() {
  if (!Is)
    throw new Error("DataContext internals have not been registered.");
  return Is;
}
function Lf(t) {
  Is = t;
}
function Uf(t, e, n, i, r) {
  const s = ei(), o = s.withFlags(t, { noAgentRouting: !0 });
  return s.resolveValue(o, e, n, i, !0);
}
function Vf(t) {
  return ei().allowsAgentRouting(t);
}
function Zf(t, e) {
  return ei().resolveSignalValue(t, e, 0, !0);
}
function Bf(t) {
  return ei().withFlags(t, { noAgentRouting: !0 });
}
function qf(t) {
  return ei().activeCatalogId(t);
}
function xl(t, e, n) {
  const i = ei();
  return i.activeCatalogId(t) === e && (n === void 0 || i.activeCatalog(t) === n) ? t : i.withFlags(t, { activeCatalogId: e, activeCatalog: n });
}
const es = /* @__PURE__ */ new WeakMap(), zf = "a2ui:system-functions";
let Aa;
function Kf() {
  return Aa ?? (Aa = new Ee(zf, Kn.V1_0, [], Pf)), Aa;
}
function gi(t) {
  if (es.has(t))
    return es.get(t);
  const e = (() => {
    var i, r, s, o, a, c, l, d, u, f;
    let n = t;
    for (; n; ) {
      if (n instanceof oe || ((i = n._def) == null ? void 0 : i.typeName) === "ZodObject") {
        if (((r = n._def) == null ? void 0 : r.unknownKeys) === "passthrough")
          return null;
        const h = typeof n.shape == "function" ? n.shape() : n.shape;
        return h && typeof h == "object" ? new Set(Object.keys(h)) : null;
      }
      if (n instanceof St || ((s = n._def) == null ? void 0 : s.typeName) === "ZodEffects") {
        n = n._def.schema;
        continue;
      }
      if (n instanceof ot || n instanceof Wt || ((o = n._def) == null ? void 0 : o.typeName) === "ZodOptional" || ((a = n._def) == null ? void 0 : a.typeName) === "ZodNullable") {
        n = n._def.innerType;
        continue;
      }
      if (n instanceof Bn || ((c = n._def) == null ? void 0 : c.typeName) === "ZodDefault") {
        n = n._def.innerType;
        continue;
      }
      if (n instanceof Si || ((l = n._def) == null ? void 0 : l.typeName) === "ZodCatch") {
        n = n._def.innerType;
        continue;
      }
      if (n instanceof wi || ((d = n._def) == null ? void 0 : d.typeName) === "ZodIntersection") {
        const h = gi(n._def.left), p = gi(n._def.right);
        return !h || !p ? null : /* @__PURE__ */ new Set([...h, ...p]);
      }
      if (n instanceof Ai || n instanceof go || ((u = n._def) == null ? void 0 : u.typeName) === "ZodUnion" || ((f = n._def) == null ? void 0 : f.typeName) === "ZodDiscriminatedUnion") {
        const h = n._def.options, p = /* @__PURE__ */ new Set();
        for (const y of h) {
          const v = gi(y);
          if (!v)
            return null;
          for (const b of v)
            p.add(b);
        }
        return p;
      }
      return null;
    }
    return null;
  })();
  return es.set(t, e), e;
}
function wa(t, e, n) {
  var o, a;
  if (!e || typeof e != "object" || Array.isArray(e))
    return;
  const i = Object.keys(e);
  if (i.length > gr)
    throw new Z(`Function call '${t}' exceeds maximum allowed arguments count (${gr})`, t);
  const r = ((a = (o = n == null ? void 0 : n.functions) == null ? void 0 : o.get) == null ? void 0 : a.call(o, t)) ?? (t === "@index" && (n != null && n.protocolVersion) && B(n.protocolVersion, Kn.V1_0) ? br : void 0);
  if (!(r != null && r.schema))
    return;
  const s = gi(r.schema);
  if (s) {
    for (const c of i)
      if (!s.has(c))
        throw new Z(`Unknown argument '${c}' passed to function '${t}'`, t);
    if (i.length > s.size)
      throw new Z(`Too many arguments for function '${t}': expected at most ${s.size}, received ${i.length}`, t);
  }
}
function Wf(t) {
  return t.startsWith("@") && !t.startsWith("@@");
}
function Ca(t) {
  return t.startsWith("@@") ? t.slice(1) : t;
}
const Sa = /* @__PURE__ */ new Set(["@path", "@call"]);
function _s(t, e) {
  if (B(e, "1.0")) {
    for (const n of t)
      if (Wf(n) && !Sa.has(n))
        throw new N(`Unrecognized reserved protocol directive '${n}' in v1.0 dynamic object. Reserved keys must be in ${Array.from(Sa).join(", ")}, or escaped with prefix doubling (e.g. '@${n}').`, void 0, "INVALID_RESERVED_KEY");
  }
}
function Il(t) {
  let e = t;
  for (; e; ) {
    if (e.explicitIndex !== void 0 && Number.isFinite(e.explicitIndex))
      return e.explicitIndex;
    if (!(e instanceof dt) && typeof e.getIndex == "function") {
      const n = e.getIndex();
      if (n !== void 0 && Number.isFinite(n))
        return n;
    }
    if (!(e instanceof dt) && typeof e.index == "number" && Number.isFinite(e.index))
      return e.index;
    if (typeof e.path == "string") {
      const n = e.path.split("/").filter(Boolean);
      if (n.length > 0 && /^\d+$/.test(n[n.length - 1]))
        return parseInt(n[n.length - 1], 10);
    }
    e = e.parent;
  }
}
function Yf(t) {
  const e = new AbortController();
  return t != null && t.aborted ? e.abort() : t == null || t.addEventListener("abort", () => e.abort(), { once: !0 }), e;
}
function Os(t, e) {
  if (me(t))
    Promise.resolve(t).then((n) => {
      Ge(n) && e.abort();
    }, () => e.abort());
  else if (Array.isArray(t))
    for (const n of t)
      Os(n, e);
  else if (So(t))
    for (const n of Object.values(t))
      Os(n, e);
}
function ts(t) {
  return t instanceof Ce && t.code === ee.CANCELLED;
}
function ri(t, e, n) {
  Object.defineProperty(t, e, { value: n, enumerable: !0, writable: !0, configurable: !0 });
}
const ai = 1e3;
class dt {
  /**
   * Initializes a new DataContext instance.
   *
   * @param surface The surface model or data model this context belongs to.
   * @param path The absolute path in the DataModel that this context is scoped to.
   * @param index Optional explicit collection iteration index.
   * @param parent Optional parent DataContext in the scope chain.
   */
  constructor(e, n, i, r) {
    if (this.path = n, this._isUserActivated = !1, this._isPassiveEvaluation = !1, this._isActionExecution = !1, this._noAgentRouting = !1, e instanceof pr)
      this.surface = void 0, this.dataModel = e, this.functionInvoker = () => {
      };
    else {
      this.surface = e, this.dataModel = e.dataModel;
      const s = e.defaultCatalog ?? e.catalog;
      this.functionInvoker = (s == null ? void 0 : s.invoker) ?? ((o, ...a) => xs(e, void 0, `Function call '${o}'`).invoker(o, ...a));
    }
    this.explicitIndex = i, this.parent = r, this.warnedPaths = r ? r.warnedPaths : /* @__PURE__ */ new Set();
  }
  /** Whether the current function evaluation was initiated by an active user action. */
  get isUserActivated() {
    var e;
    return this._isUserActivated || !!((e = this.parent) != null && e.isUserActivated);
  }
  /** Whether the current function evaluation is running inside a passive reactive binding. */
  get isPassiveEvaluation() {
    var e;
    return this._isPassiveEvaluation || !!((e = this.parent) != null && e.isPassiveEvaluation);
  }
  /** Whether the current function evaluation was initiated by an imperative action. */
  get isActionExecution() {
    var e;
    return this._isActionExecution || !!((e = this.parent) != null && e.isActionExecution);
  }
  /**
   * Returns the 0-based iteration index if this context (or an ancestor context)
   * is scoped to a collection template item, or `undefined` when outside any
   * collection template scope.
   *
   * Mirrors `DataContext.index` in Python: checks an explicit `explicitIndex` first,
   * then checks strictly the trailing segment of `ctx.path`, walking `ctx.parent`.
   *
   * @returns The 0-based iteration index, or `undefined` if outside an iteration scope.
   */
  getIndex() {
    return Il(this);
  }
  /** Active iteration index if inside a collection template scope, or `undefined`. */
  get index() {
    return this.getIndex();
  }
  /**
   * Mutates the underlying DataModel at the specified path.
   *
   * @param path JSON pointer path, resolved relative to this context's `path` if not absolute.
   * @param value New value to store in the DataModel.
   */
  set(e, n) {
    const i = this.resolvePath(e), r = !!(this.surfaceProtocolVersion && !this.atLeastV10);
    this.dataModel.set(i, n, r);
  }
  /**
   * Protocol version of the bound surface.
   *
   * Reads the surface's own version, which is set even when the surface has
   * no default catalog, and falls back to the default or active catalog's
   * version for surface-like or surface-less contexts.
   */
  get surfaceProtocolVersion() {
    var e, n, i, r, s, o;
    return ((e = this.surface) == null ? void 0 : e.protocolVersion) ?? ((i = (n = this.surface) == null ? void 0 : n.defaultCatalog) == null ? void 0 : i.protocolVersion) ?? ((r = this.activeCatalog) == null ? void 0 : r.protocolVersion) ?? ((o = (s = this.surface) == null ? void 0 : s.catalog) == null ? void 0 : o.protocolVersion);
  }
  /** Whether this context targets A2UI protocol v1.0 or newer. */
  get atLeastV10() {
    return this._cachedAtLeastV10 === void 0 && (this._cachedAtLeastV10 = B(this.surfaceProtocolVersion, "1.0")), this._cachedAtLeastV10;
  }
  /**
   * Checks whether an object represents a data binding.
   *
   * In v1.0, data bindings must use `@path`. In v0.9, data bindings use `path`.
   *
   * @param val Candidate object to inspect.
   * @returns Whether the object represents a valid data binding for this context's protocol version.
   */
  isDataBindingObject(e) {
    return (this.atLeastV10 ? "@path" in e && typeof e["@path"] == "string" : "path" in e && typeof e.path == "string") && !("componentId" in e);
  }
  /**
   * Checks whether an object represents a function call.
   *
   * In v1.0, function calls must use `@call`. In v0.9, function calls use `call`.
   *
   * @param val Candidate object to inspect.
   * @returns Whether the object represents a valid function call for this context's protocol version.
   */
  isFunctionCallObject(e) {
    return this.atLeastV10 ? "@call" in e && typeof e["@call"] == "string" : "call" in e && typeof e.call == "string";
  }
  /**
   * Checks whether a value contains any dynamic parts (path bindings,
   * function calls, or escaped/reserved directive keys) at any nesting depth.
   *
   * @param value The value or data structure to inspect.
   * @returns Whether the value contains dynamic elements requiring resolution.
   */
  containsDynamicValue(e) {
    if (e === null || typeof e != "object" || me(e))
      return !1;
    if (Array.isArray(e))
      return e.some((i) => this.containsDynamicValue(i));
    const n = e;
    if (this.isDataBindingObject(n) || this.isFunctionCallObject(n))
      return !0;
    if (this.atLeastV10) {
      for (const i of Object.keys(n))
        if (i.startsWith("@"))
          return !0;
    }
    return Object.values(n).some((i) => this.containsDynamicValue(i));
  }
  /**
   * Emits a warning if a data binding path does not exist in the data model.
   *
   * @param absolutePath Absolute JSON pointer path to check.
   */
  emitMissingDataBindingWarning(e) {
    var n, i, r;
    typeof ((n = this.dataModel) == null ? void 0 : n.hasPath) == "function" && !this.dataModel.hasPath(e) && !this.warnedPaths.has(e) && (this.warnedPaths.add(e), (r = (i = this.surface) == null ? void 0 : i.dispatchWarning) == null || r.call(i, {
      code: "MISSING_DATA_BINDING",
      path: e,
      message: `Preflight DataBinding Warning: The bound JSON Pointer '${e}' does not physically exist in the active DataModel. Evaluating to None.`
    }));
  }
  /**
   * Synchronously evaluates a DynamicValue into its concrete runtime value.
   *
   * Evaluates the value once at the current moment without creating reactive subscriptions.
   * Use `subscribeDynamicValue` for reactive updates.
   *
   * The result of an asynchronous function, such as a call routed to the
   * agent, is a Promise that resolves to the value, or to `undefined` once
   * the failure has been reported on the surface.
   * @param value The DynamicValue object or raw value from the A2UI JSON payload.
   * @param depth The current recursion depth when evaluating nested arguments or expressions.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @returns The synchronously resolved value.
   */
  resolveDynamicValue(e, n = 0, i = !1) {
    return this.resolveValue(e, n, i, !1);
  }
  /**
   * Evaluates a DynamicValue once, as {@link resolveDynamicValue} does.
   *
   * Inside the arguments of a function call (`keepPending`), a pending result
   * stays a Promise, which the invoker of the enclosing call awaits before
   * validating its arguments, and, from v1.0, a call that fails resolves to a
   * `FailedArgument` that stops the enclosing call.
   *
   * @param value The DynamicValue object or raw value.
   * @param depth The current recursion depth.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the value is (part of) a function argument.
   * @param parentSignal Abort signal of the enclosing call. Calls nested in
   *   `value` are aborted with it.
   * @returns The resolved value.
   */
  resolveValue(e, n, i, r, s) {
    if (n > ai) {
      const a = new Z(`Maximum dynamic value nesting depth exceeded (${ai})`);
      return this.dispatchExpressionError(a, "DynamicValue"), r ? this.failedArgument(a) : void 0;
    }
    if (e === null || typeof e != "object" || me(e))
      return e;
    if (Array.isArray(e))
      return this.containsDynamicValue(e) ? e.map((a) => this.resolveValue(a, n + 1, i, r, s)) : e;
    const o = e;
    if (this.isDataBindingObject(o)) {
      const a = o["@path"] ?? o.path, c = this.resolvePath(a), l = this.dataModel.get(c);
      return l === void 0 && this.emitMissingDataBindingWarning(c), l;
    }
    return this.isFunctionCallObject(o) ? this.resolveFunctionCallValue(o, n, i, r, s) : this.resolvePlainObjectValue(o, n, i, r, s);
  }
  /**
   * Resolves a function call by validating arguments and invoking the function.
   *
   * An asynchronous function returns a pending Promise. Outside function
   * arguments (`!keepPending`), the Promise is returned with its rejection
   * turned into an `EXPRESSION_ERROR` on the surface, since nothing else would
   * report it; inside the arguments of another call (`keepPending`) it is
   * wrapped so the inner call reports its own rejection once and resolves to a
   * `FailedArgument` that stops the enclosing call from executing.
   *
   * When an argument fails, the call is aborted, and with it the calls in its
   * other arguments: one that has not sent its agent call yet does not send
   * it, and one that fails later reports nothing.
   *
   * @param call Function call definition to execute.
   * @param depth Current recursion depth for nested expression tracking.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the call is nested inside a function argument.
   * @param parentSignal Abort signal of the enclosing call, if any.
   * @returns The resolved function return value.
   */
  resolveFunctionCallValue(e, n, i, r, s) {
    const o = e["@call"] ?? e.call, a = this.resolveCallCatalog(o, e);
    if (!a)
      return r ? this.failedArgument(void 0) : void 0;
    try {
      wa(o, e.args, a);
    } catch (h) {
      return this.dispatchExpressionError(h, o), r ? this.failedArgument(h) : void 0;
    }
    const c = Yf(s), l = {};
    for (const [h, p] of Object.entries(e.args ?? {})) {
      const y = this.resolveValue(p, n + 1, i, !0, c.signal), v = Ge(y);
      if (v)
        return c.abort(), r ? v : void 0;
      ri(l, h, y);
    }
    Os(l, c);
    const d = o.startsWith("@") ? void 0 : a.id, u = i && !this.isUserActivated || d !== void 0 ? this.withFlags({
      userActivated: i && !this.isUserActivated,
      activeCatalogId: d,
      activeCatalog: d !== void 0 ? a : void 0
    }) : this, f = u.evaluateFunctionReactive(o, l, a.invoker, c.signal, r);
    if (f !== void 0)
      return f instanceof rn ? (c.abort(), r ? f : void 0) : me(f) ? r ? u.keepPendingResult(f, o, c.signal) : Promise.resolve(f).then((h) => {
        if (!(h instanceof rn))
          return et(h) ? ne(h) : h;
      }, (h) => {
        u.dispatchExpressionError(h, o);
      }) : et(f) ? ne(f) : f;
  }
  /**
   * Recursively resolves dynamic values nested inside a plain object.
   *
   * @param rec Plain object dictionary to resolve.
   * @param depth Current recursion depth for nested expression tracking.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the object is nested inside a function argument.
   * @param parentSignal Abort signal of the enclosing call, if any.
   * @returns A copy of the object with all nested dynamic values resolved.
   */
  resolvePlainObjectValue(e, n, i, r, s) {
    if (this.atLeastV10 && _s(Object.keys(e), this.surfaceProtocolVersion), !this.containsDynamicValue(e))
      return e;
    const o = {};
    for (const [a, c] of Object.entries(e)) {
      const l = this.atLeastV10 ? Ca(a) : a;
      ri(o, l, this.resolveValue(c, n + 1, i, r, s));
    }
    return o;
  }
  /**
   * Reactively listens to changes in a DynamicValue.
   *
   * Whenever the underlying data or function dependencies change, the `onChange`
   * callback fires with the freshly evaluated result.
   *
   * @template V Expected type of the resolved value.
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param onChange Callback fired whenever the evaluated result changes.
   * @returns A subscription containing the current value and an `unsubscribe` method.
   */
  subscribeDynamicValue(e, n) {
    const i = this.resolveSignal(e);
    let r = !0, s = ne(i);
    const o = Ft(() => {
      const a = ye(i);
      s = a, r || n(a);
    });
    return r = !1, {
      get value() {
        return s;
      },
      unsubscribe: () => {
        var a;
        o(), (a = i.unsubscribe) == null || a.call(i);
      }
    };
  }
  /**
   * Resolves a DynamicValue into a reactive Signal.
   *
   * Recursively resolves any nested path bindings or function calls into a
   * single reactive `Signal`. Changes to underlying data or function dependencies
   * cause the signal's value to update.
   *
   * @template V Expected type of the signal value.
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param depth The current recursion depth when evaluating nested arguments or expressions.
   * @returns A reactive Signal containing the result of the evaluation.
   */
  resolveSignal(e, n = 0) {
    return this.resolveSignalValue(e, n, !1);
  }
  /**
   * Resolves a DynamicValue into a reactive Signal, as {@link resolveSignal}.
   *
   * Inside the arguments of a function call (`keepPending`), the pending
   * result of an asynchronous function stays in its signal as a Promise, so
   * the invoker of the enclosing call waits for it before validating and
   * running, as it does when the value is resolved once. Elsewhere the
   * signal holds `undefined` until the result settles.
   *
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param depth The current recursion depth.
   * @param keepPending Whether the value is (part of) a function argument.
   * @returns A reactive Signal containing the result of the evaluation.
   */
  resolveSignalValue(e, n, i) {
    var c;
    if (n > ai) {
      const l = new Z(`Maximum dynamic value nesting depth exceeded (${ai})`);
      return this.dispatchExpressionError(l, typeof e == "object" && e && ("@call" in e || "call" in e) ? e["@call"] ?? e.call : "DynamicValue"), ve(i ? this.failedArgument(l) : void 0);
    }
    if (typeof e != "object" || e === null)
      return ve(e);
    if (me(e)) {
      if (i)
        return ve(this.keepPendingResult(e, "DynamicValue"));
      const l = ve(void 0);
      return this.settleIntoSignal(l, e, "DynamicValue"), l;
    }
    if (Array.isArray(e)) {
      if (!this.containsDynamicValue(e))
        return ve(e);
      const l = e.map((u) => this.resolveSignalValue(u, n + 1, i)), d = Lt(() => l.map((u) => ye(u)));
      return d.unsubscribe = () => {
        var u;
        for (const f of l)
          (u = f.unsubscribe) == null || u.call(f);
      }, d;
    }
    const r = e;
    if (this.isDataBindingObject(r)) {
      const l = r["@path"] ?? r.path, d = this.resolvePath(l);
      return this.emitMissingDataBindingWarning(d), this.dataModel.getSignal(d);
    }
    if (this.isFunctionCallObject(r)) {
      const l = r, d = l["@call"] ?? l.call, u = this.resolveCallCatalog(d, l);
      if (!u)
        return ve(i ? this.failedArgument(void 0) : void 0);
      try {
        wa(d, l.args, u);
      } catch (O) {
        return this.dispatchExpressionError(O, d), ve(i ? this.failedArgument(O) : void 0);
      }
      const f = d.startsWith("@") ? void 0 : u.id, h = this.withFlags({
        passive: !0,
        activeCatalogId: f,
        activeCatalog: f !== void 0 ? u : void 0
      }), p = {};
      for (const [O, I] of Object.entries(l.args ?? {}))
        p[O] = this.resolveSignalValue(I, n + 1, !0);
      if (Object.keys(p).length === 0) {
        const O = new AbortController(), I = h.evaluateFunctionReactive(d, {}, u.invoker, O.signal, i);
        let K;
        if (et(I))
          K = I;
        else if (me(I)) {
          const ue = ve(void 0);
          i ? se(ue, h.keepPendingResult(I, d, O.signal, {
            onSignal: (ae) => h.forwardSignal(ue, ae, O.signal)
          })) : h.settleIntoSignal(ue, I, d, O.signal), K = ue;
        } else I instanceof rn ? K = ve(i ? I : this.atLeastV10 ? null : void 0) : K = ve(I);
        return K.unsubscribe = () => O.abort(), K;
      }
      const y = Object.keys(p), v = ve(void 0);
      let b, w, S;
      const F = Lt(() => {
        const O = {};
        for (let I = 0; I < y.length; I++)
          ri(O, y[I], ye(p[y[I]]));
        return O;
      }), $ = Ft(() => {
        let O;
        try {
          const I = ye(F);
          if (O = bl(I), O !== void 0 && O === S)
            return;
          S = void 0, b && b.abort(), w && (w(), w = void 0);
          const K = new AbortController();
          b = K;
          const ue = O, ae = () => {
            K.signal.aborted || (S = ue);
          }, Q = h.evaluateFunctionReactive(d, I, u.invoker, K.signal, i);
          et(Q) ? (se(v, ne(Q)), w = Ft(() => {
            se(v, ye(Q));
          })) : me(Q) ? i ? se(v, h.keepPendingResult(Q, d, K.signal, {
            onSignal: (Xr) => h.forwardSignal(v, Xr, K.signal),
            onFailure: ae
          })) : h.settleIntoSignal(v, Q, d, K.signal, ae) : Q instanceof rn ? (ae(), se(v, i ? Q : this.atLeastV10 ? null : void 0)) : se(v, Q);
        } catch (I) {
          S = O, h.dispatchExpressionError(I, d), se(v, i ? h.failedArgument(I) : void 0);
        }
      });
      return v.unsubscribe = () => {
        var O, I;
        $(), w && w(), b && b.abort();
        for (let K = 0; K < y.length; K++)
          (I = (O = p[y[K]]).unsubscribe) == null || I.call(O);
      }, v;
    }
    if (this.atLeastV10 && _s(Object.keys(r), this.surfaceProtocolVersion), !this.containsDynamicValue(r))
      return ve(e);
    const s = Object.entries(r).map(([l, d]) => [this.atLeastV10 ? Ca(l) : l, this.resolveSignalValue(d, n + 1, i)]), o = Lt(() => {
      const l = {};
      for (const [d, u] of s)
        ri(l, d, ye(u));
      return l;
    }), a = (c = o.unsubscribe) == null ? void 0 : c.bind(o);
    return o.unsubscribe = () => {
      var l;
      a == null || a();
      for (const [, d] of s)
        (l = d.unsubscribe) == null || l.call(d);
    }, o;
  }
  handleInvalidAction(e) {
    var n, i;
    (i = this.surface) == null || i.dispatchError({
      code: "INVALID_ACTION",
      surfaceId: (n = this.surface) == null ? void 0 : n.id,
      message: e
    });
  }
  /**
   * Resolves the `context` entries and `userMessage` of an event action.
   *
   * The entries are resolved in declared order, then `userMessage`, one at a
   * time: an entry that waits on an asynchronous call, such as an agent
   * function call, settles before the next entry is evaluated. The first entry
   * that fails stops the resolution, so no later entry is evaluated and no
   * later agent call is sent.
   *
   * @param ev The event to resolve.
   * @param options `userActivation` as passed to {@link resolveAction}.
   * @returns The resolved event, a Promise of it when an entry waits on an
   *   asynchronous call, or `undefined` (or a Promise of it) when the event is
   *   invalid or an entry failed. Every failure has been reported by then.
   */
  resolveActionEventObject(e, n) {
    if (typeof e.name != "string" || e.name.length === 0)
      return this.handleInvalidAction("Action event is missing required 'name' string.");
    const i = (n == null ? void 0 : n.userActivation) ?? !0, r = this.withFlags({ action: !0, passive: (n == null ? void 0 : n.userActivation) === !1 }), s = e.context && typeof e.context == "object" && !Array.isArray(e.context) ? Object.entries(e.context) : void 0, o = e.userMessage !== void 0, a = ((s == null ? void 0 : s.length) ?? 0) + (o ? 1 : 0), c = {};
    let l;
    const d = () => {
      const f = { ...e };
      if (s && (f.context = c), e.context === void 0 && delete f.context, o)
        if (l == null)
          delete f.userMessage;
        else {
          if (typeof l != "string")
            return this.handleInvalidAction("Action event 'userMessage' must resolve to a string.");
          f.userMessage = l;
        }
      return f;
    }, u = (f) => {
      var h, p;
      for (let y = f; y < a; y++) {
        const v = s == null ? void 0 : s[y], b = new AbortController();
        let w;
        try {
          w = r.resolveValue(v ? v[1] : e.userMessage, 0, i, !0, b.signal);
        } catch ($) {
          b.abort(), (p = this.surface) == null || p.dispatchError({
            code: "EXPRESSION_ERROR",
            surfaceId: (h = this.surface) == null ? void 0 : h.id,
            message: `Action event ${v ? `context entry '${v[0]}'` : "userMessage"} is invalid: ${($ == null ? void 0 : $.message) ?? String($)}`
          });
          return;
        }
        const S = ($) => Ge($) ? (b.abort(), !1) : (v ? ri(c, v[0], $) : l = $, !0), F = rt(w);
        if (me(F))
          return Promise.resolve(F).then(($) => S($) ? u(y + 1) : void 0, ($) => {
            b.abort(), r.dispatchExpressionError($, "DynamicValue");
          });
        if (!S(F))
          return;
      }
      return d();
    };
    return u(0);
  }
  executeActionFunctionCall(e, n) {
    let i = "functionCall" in e ? e.functionCall : e;
    if (i && typeof i == "object") {
      const o = i["@call"] ?? i.call;
      typeof o == "string" && (i = this.atLeastV10 && !("@call" in i) ? { "@call": o, ...i } : !this.atLeastV10 && !("call" in i) ? { call: o, ...i } : i);
    }
    const r = (n == null ? void 0 : n.userActivation) ?? !0;
    return this.withFlags({ action: !0, passive: (n == null ? void 0 : n.userActivation) === !1 }).resolveValue(i, 0, r, !1);
  }
  /**
   * Resolves an action by evaluating its top-level dynamic values.
   *
   * For event actions, resolves each value in the context map, then
   * `userMessage`, in order and one at a time (see the protocol's event
   * actions). For function call actions, evaluates the function call.
   *
   * A `userMessage` that resolves to `null` or `undefined` is left out of the
   * resolved event; one that resolves to any other non-string is reported as
   * an `INVALID_ACTION`, and the action resolves to `undefined`.
   *
   * `options.userActivation` applies to both kinds: a function that requires
   * user activation runs, or is sent to the agent, only when the action is
   * user-activated (the default), and is refused when it is `false`.
   *
   * @param action The Action object to resolve.
   * @param options Whether the action was initiated by an active user gesture.
   * @returns For an event action, the action with its context and
   *   `userMessage` resolved, or a Promise of it when an entry waits on an
   *   asynchronous call such as an agent function call. `undefined`, or a
   *   Promise of `undefined`, when the action is invalid or an entry failed;
   *   the failure has then been reported and the action must not be
   *   dispatched. For a function call action, the function's result.
   */
  resolveAction(e, n) {
    if ("event" in e && typeof e.event == "object" && e.event !== null) {
      const i = this.resolveActionEventObject(e.event, n), r = (s) => s === void 0 ? void 0 : { ...e, event: s };
      return me(i) ? Promise.resolve(i).then(r) : r(i);
    }
    return "name" in e ? this.resolveActionEventObject(e, n) : "functionCall" in e || "call" in e || "@call" in e ? this.executeActionFunctionCall(e, n) : e;
  }
  /**
   * Resolves the catalog against which a function call executes.
   *
   * From v1.0, reserved `@`-prefixed system functions such as `@index` belong
   * to no catalog, so they resolve to the built-in system function set
   * whatever the surface's catalogs are. Before v1.0 a call cannot select a
   * catalog, so a `catalogId` on it is ignored and the call runs in the
   * surface catalog.
   *
   * @param name Name of the function being called.
   * @param catalogId Identifier of the catalog named by the call, if specified.
   * @param namesCatalog Whether the call carries a `catalogId` key, whatever
   *   its value.
   * @returns The resolved Catalog instance, or the surface default catalog if omitted.
   * @throws {A2uiExpressionError} If, from v1.0, a call to a reserved `@`
   *   system function names a catalog: such a function belongs to no catalog,
   *   so the call is a malformed expression.
   * @throws {A2uiCatalogError} If the call names a catalog ID that cannot be
   *   resolved on this surface, or names none on a surface without a default
   *   catalog. This is reported as a catalog fault rather than a missing
   *   function, since the function may exist in a catalog that is not
   *   available here.
   */
  resolveFunctionCatalog(e, n, i) {
    if (this.atLeastV10 && e.startsWith("@")) {
      if (i)
        throw new Z(`System function '${e}' belongs to no catalog and must not name a catalogId.`, e);
      return Kf();
    }
    const r = this.atLeastV10 ? n : void 0;
    if (typeof r == "string") {
      const s = this.lookupActiveCatalog(r);
      if (s)
        return s;
    }
    if (!this.surface)
      throw new te(`No surface available to resolve catalog: ${n ?? "default"}`);
    return xs(this.surface, r, `Function call '${e}'`);
  }
  /**
   * Resolves the catalog a function call runs in, dispatching a
   * `CATALOG_ERROR` to the surface when it cannot be resolved, and an
   * `EXPRESSION_ERROR` for any other failure, such as a system function call
   * that names a catalog.
   *
   * @param name Name of the function being called.
   * @param call The function call, whose `catalogId` selects the catalog.
   * @returns The resolved Catalog instance, or `undefined` if resolution failed.
   */
  resolveCallCatalog(e, n) {
    try {
      return this.resolveFunctionCatalog(e, n.catalogId, "catalogId" in n);
    } catch (i) {
      i instanceof te && this.surface ? this.surface.dispatchError({
        code: "CATALOG_ERROR",
        message: i.message,
        expression: e
      }) : this.dispatchExpressionError(i, e);
      return;
    }
  }
  /**
   * Returns a view of this context with evaluation flags added.
   *
   * The view shares everything else with this context. A call evaluated
   * through it keeps the flags for as long as it runs, including the parts
   * that run after its pending arguments settle, instead of reading flags
   * that were reset when the synchronous part returned.
   *
   * @param flags The flags to add to those of this context.
   * @returns The view.
   */
  withFlags(e) {
    const n = Object.create(this);
    return n._isUserActivated = this._isUserActivated || !!e.userActivated, n._isPassiveEvaluation = this._isPassiveEvaluation || !!e.passive, n._isActionExecution = this._isActionExecution || !!e.action, n._noAgentRouting = this._noAgentRouting || !!e.noAgentRouting, n._activeCatalogId = e.activeCatalogId ?? this._activeCatalogId, n._activeCatalog = e.activeCatalog !== void 0 ? e.activeCatalog : e.activeCatalogId !== void 0 && e.activeCatalogId !== this._activeCatalogId ? void 0 : this._activeCatalog, (e.activeCatalogId !== void 0 || e.activeCatalog !== void 0) && (n._cachedAtLeastV10 = void 0), n;
  }
  /**
   * The catalog ID of the catalog function currently executing in this context
   * or an ancestor context, if any.
   */
  get activeCatalogId() {
    var e;
    return this._activeCatalogId ?? ((e = this.parent) == null ? void 0 : e.activeCatalogId);
  }
  /**
   * The active `Catalog` instance attached to the nearest active catalog scope,
   * stopping at the closest context that defines `_activeCatalogId`.
   */
  get activeCatalog() {
    var e;
    return this._activeCatalogId !== void 0 ? this._activeCatalog : (e = this.parent) == null ? void 0 : e.activeCatalog;
  }
  /**
   * Looks up a scoped active `Catalog` instance matching `catalogId` on the
   * nearest active catalog scope.
   */
  lookupActiveCatalog(e) {
    const n = this.activeCatalog;
    return (n == null ? void 0 : n.id) === e ? n : void 0;
  }
  /**
   * Whether a call the renderer does not implement may be sent to the agent.
   * It may not in an evaluation that cannot wait for the answer, such as the
   * arguments of an agent's `callRendererFunction`.
   */
  get allowsAgentRouting() {
    var e;
    return !this._noAgentRouting && (((e = this.parent) == null ? void 0 : e.allowsAgentRouting) ?? !0);
  }
  /**
   * The value of a failed call inside the arguments of another call.
   *
   * From v1.0 it is a `FailedArgument`, which stops the enclosing call. Before
   * v1.0 it is `undefined`, as it always was.
   *
   * @param error The failure.
   * @returns The value standing for the failed call.
   */
  failedArgument(e) {
    return this.atLeastV10 ? new rn(e) : void 0;
  }
  /**
   * Evaluates a catalog function and returns its reactive Signal or static value.
   *
   * Invokes the function with this context through the invoker of the
   * catalog the call resolved to, and dispatches an `EXPRESSION_ERROR` if
   * execution throws.
   *
   * @template V Expected return type of the function evaluation.
   * @param name Name of the function to evaluate.
   * @param args Resolved arguments to pass to the function.
   * @param invoker Invoker of the catalog the call resolved to.
   * @param abortSignal Optional abort signal to cancel asynchronous execution.
   * @param keepPending Whether the call is nested inside a function argument.
   * @returns The evaluated result as a reactive `Signal` or static value, or `undefined` on failure.
   */
  evaluateFunctionReactive(e, n, i, r, s = !1) {
    try {
      return i(e, n, this, r);
    } catch (o) {
      return this.dispatchExpressionError(o, e), s ? this.failedArgument(o) : void 0;
    }
  }
  /**
   * Wraps a pending function result nested inside a function argument.
   *
   * The inner call reports its own rejection once (attributed to `name`) and
   * resolves to a `FailedArgument` (`undefined` before v1.0), which stops the
   * enclosing call from executing or reporting a duplicate error. Settled
   * values are recorded so `settleDeep` can read them synchronously if a
   * sibling reactive dependency changes later.
   *
   * @param pending The pending result.
   * @param name Name of the function that produced `pending`.
   * @param abortSignal Signal that marks the evaluation as stale.
   * @param handlers `onSignal` receives a `Signal` the result settles to, so
   *   a binding can follow its later values; `onFailure` runs when the result
   *   rejects. Neither runs once `abortSignal` has fired.
   * @returns A Promise resolving to the settled value or a `FailedArgument`.
   */
  keepPendingResult(e, n, i, r) {
    const s = Promise.resolve(e).then((o) => {
      var c;
      const a = et(o) ? ne(o) : o;
      return va(s, a), et(o) && !(i != null && i.aborted) && ((c = r == null ? void 0 : r.onSignal) == null || c.call(r, o)), a;
    }, (o) => {
      var c;
      i != null && i.aborted || (ts(o) || (c = r == null ? void 0 : r.onFailure) == null || c.call(r), this.dispatchExpressionError(o, n));
      const a = this.failedArgument(o);
      return va(s, a), a;
    });
    return s;
  }
  /**
   * Writes the settled value of a pending function result into a signal.
   *
   * The signal keeps its current value while the result is pending. A
   * completion that arrives after `abortSignal` fired is ignored, since the
   * arguments changed or the subscription ended in the meantime. A result
   * that settles to a `Signal` is followed until `abortSignal` fires. A
   * rejection is dispatched as an `EXPRESSION_ERROR` and resets the signal,
   * as a synchronous failure of the same call would.
   *
   * @param sig The signal that exposes the result.
   * @param pending The pending result.
   * @param name Name of the function being evaluated.
   * @param abortSignal Signal that marks the evaluation as stale.
   * @param onFailure Runs when the result rejects, before subscribers see it.
   */
  settleIntoSignal(e, n, i, r, s) {
    Promise.resolve(n).then((o) => {
      var a;
      r != null && r.aborted || (a = this.surface) != null && a.disposed || (o instanceof rn ? se(e, this.atLeastV10 ? null : void 0) : et(o) && r ? this.forwardSignal(e, o, r) : se(e, et(o) ? ne(o) : o));
    }, (o) => {
      var c;
      if (r != null && r.aborted || (c = this.surface) != null && c.disposed)
        return;
      const a = ts(o);
      a || s == null || s(), this.dispatchExpressionError(o, i), se(e, !a && this.atLeastV10 ? null : void 0);
    });
  }
  /**
   * Copies the values of `source` into `target` until `abortSignal` fires.
   *
   * @param target The signal that exposes the result.
   * @param source The signal a function returned.
   * @param abortSignal Signal that ends the forwarding.
   */
  forwardSignal(e, n, i) {
    if (i.aborted)
      return;
    const r = Ft(() => {
      se(e, ye(n));
    });
    i.addEventListener("abort", () => r(), { once: !0 });
  }
  /**
   * Dispatches an evaluation failure to the surface as an `EXPRESSION_ERROR`.
   *
   * Every failure other than an unresolvable catalog uses this code, including
   * a function missing from the catalog the call resolved to and an unknown
   * system function. Unresolvable catalogs are reported by
   * {@link resolveCallCatalog} as `CATALOG_ERROR`. A cancelled agent call
   * (an `A2uiRpcError` with code `CANCELLED`, as when its surface is deleted)
   * is not reported.
   *
   * @param e The error thrown while evaluating the call.
   * @param name Name of the function being evaluated.
   */
  dispatchExpressionError(e, n) {
    if (!(!this.surface || this.surface.disposed) && !ts(e))
      if (e instanceof Ue || typeof e == "object" && e !== null && e.name === "ZodError") {
        const i = e, r = new Z(`Validation failed for function '${n}': ${i.message}`, n, i.errors ?? i.issues);
        this.surface.dispatchError({
          code: "EXPRESSION_ERROR",
          message: r.message,
          expression: n,
          details: r.details
        });
      } else if (e instanceof Z)
        this.surface.dispatchError({
          code: "EXPRESSION_ERROR",
          message: e.message,
          expression: e.expression,
          details: e.details
        });
      else {
        const i = typeof e == "object" && e !== null ? e : {}, r = e instanceof Ce;
        this.surface.dispatchError({
          code: this.isActionExecution && !r ? "EXECUTION_ERROR" : "EXPRESSION_ERROR",
          message: i.message ?? `An unexpected error occurred in function ${n}.`,
          expression: n,
          ...r && e.functionCallId ? { functionCallId: e.functionCallId } : {}
        });
      }
  }
  /**
   * Creates a child DataContext scoped to a deeper relative path.
   *
   * @param relativePath The path relative to the current context's path.
   * @param index Optional explicit iteration index for this nested scope.
   * @returns A new DataContext instance pointing to the resolved absolute path.
   */
  nested(e, n) {
    const i = this.resolvePath(e);
    return new dt(this.surface ?? this.dataModel, i, n, this);
  }
  resolvePath(e) {
    if (e.startsWith("/"))
      return e;
    let n = this.path;
    return n.endsWith("/") && n.length > 1 && (n = n.slice(0, -1)), e === "" || e === "." ? n || "/" : (n === "/" && (n = ""), `${n}/${e}`);
  }
}
Lf({
  withFlags: (t, e) => t.withFlags(e),
  resolveValue: (t, e, n, i, r) => t.resolveValue(e, n, i, r),
  allowsAgentRouting: (t) => t.allowsAgentRouting,
  resolveSignalValue: (t, e, n, i) => t.resolveSignalValue(e, n, i),
  activeCatalogId: (t) => t.activeCatalogId,
  activeCatalog: (t) => t.activeCatalog
});
function Sn(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Hf(t) {
  if (!Sn(t))
    throw new N("Invalid metadata.extensions: expected a plain object.");
  for (const e of Object.keys(t))
    if (!ji(e))
      throw new N(`Invalid UAX #31 extension identifier: "${e}". Keys MUST be Unicode identifiers (UAX #31).`);
}
function Wn(t) {
  if (t !== void 0) {
    if (!Sn(t))
      throw new N("Invalid metadata: expected a plain object.");
    for (const e of Object.keys(t))
      if (e !== "extensions")
        throw new N(`Unexpected property "${e}" in metadata; only "extensions" is allowed.`);
    "extensions" in t && t.extensions !== void 0 && Hf(t.extensions);
  }
}
function Ts(t) {
  if (Array.isArray(t)) {
    const e = t.map((n) => Ts(n));
    return Object.freeze(e);
  }
  if (Sn(t)) {
    const e = {};
    for (const [n, i] of Object.entries(t))
      i !== void 0 && Object.defineProperty(e, n, {
        value: Ts(i),
        enumerable: !0,
        configurable: !0,
        writable: !0
      });
    return Object.freeze(e);
  }
  return t;
}
function Jf(t, e) {
  if (Wn(t), Wn(e), t === void 0 && e === void 0)
    return;
  if (t === void 0)
    return Ut(e);
  if (e === void 0)
    return Ut(t);
  const n = {};
  if (Sn(t.extensions))
    for (const [r, s] of Object.entries(t.extensions))
      Object.defineProperty(n, r, {
        value: s,
        enumerable: !0,
        configurable: !0,
        writable: !0
      });
  if (Sn(e.extensions))
    for (const [r, s] of Object.entries(e.extensions))
      Object.defineProperty(n, r, {
        value: s,
        enumerable: !0,
        configurable: !0,
        writable: !0
      });
  const i = Object.keys(n).length > 0 ? { extensions: n } : {};
  return Ut(i);
}
function Ut(t) {
  if (t !== void 0 && (Wn(t), !(!t.extensions || Object.keys(t.extensions).length === 0)))
    return Ts(t);
}
function Gf(t, e) {
  if (t.length !== e.length)
    return !1;
  for (let n = 0; n < t.length; n++)
    if (!Mi(t[n], e[n]))
      return !1;
  return !0;
}
function Xf(t, e) {
  const n = Object.keys(t).filter((r) => t[r] !== void 0), i = Object.keys(e).filter((r) => e[r] !== void 0);
  if (n.length !== i.length)
    return !1;
  for (const r of n)
    if (!Object.prototype.hasOwnProperty.call(e, r) || !Mi(t[r], e[r]))
      return !1;
  return !0;
}
function Mi(t, e) {
  return Object.is(t, e) ? !0 : Array.isArray(t) && Array.isArray(e) ? Gf(t, e) : Sn(t) && Sn(e) ? Xf(t, e) : !1;
}
function Rs(t, e) {
  return Mi(t, e);
}
const _l = Symbol.for("@a2ui/web_core/AgentFunction");
function Vt(t) {
  return typeof t == "object" && t !== null && t[_l] === !0 && typeof t.handler == "function";
}
const xn = /* @__PURE__ */ new WeakMap();
function vr(t) {
  return xn.get(t);
}
function Ol(t, e) {
  const n = xn.get(t);
  n !== void 0 && xn.set(e, n);
}
function Tl(t, e) {
  for (const [n, i] of Object.entries(e)) {
    let r = !1, s;
    Object.defineProperty(t, n, {
      enumerable: !0,
      get() {
        return r || (s = i(), r = !0), s;
      }
    });
  }
}
function ks(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function xa(t) {
  return Array.isArray(t) ? t.filter((e) => typeof e == "string") : void 0;
}
class Qf {
  /**
   * @param name The component's name.
   * @param jsonSchema The component's definition, deeply frozen.
   * @param deriveSchema Derives the component's Zod schema from its definition.
   */
  constructor(e, n, i) {
    this.name = e, xn.set(this, n), Tl(this, {
      schema: () => i(n),
      allowedParents: () => xa(n.allowedParents),
      allowedChildren: () => xa(n.allowedChildren),
      metadata: () => ks(n.metadata) ? n.metadata : void 0
    }), Object.freeze(this);
  }
  /** The component's JSON Schema definition, as its catalog document writes it. */
  get jsonSchema() {
    return xn.get(this);
  }
}
class Ia {
  /**
   * @param name The function's name.
   * @param jsonSchema The function's definition, deeply frozen.
   * @param deriveSchema Derives the Zod schema of the function's arguments
   *     from its definition.
   */
  constructor(e, n, i) {
    this.name = e, xn.set(this, n);
    const r = ks(n.properties) ? n.properties : void 0, s = (o) => {
      const a = r == null ? void 0 : r[o];
      return ks(a) ? a.const : void 0;
    };
    Tl(this, {
      schema: () => i(n),
      returnType: () => {
        const o = n.returnType ?? s("returnType");
        return typeof o == "string" ? o : "any";
      },
      description: () => typeof n.description == "string" ? n.description : void 0,
      allowedCallers: () => n.allowedCallers ?? s("allowedCallers"),
      requiresUserActivation: () => n.requiresUserActivation ?? s("requiresUserActivation")
    }), Object.freeze(this);
  }
  /** The function's JSON Schema definition, as its catalog document writes it. */
  get jsonSchema() {
    return xn.get(this);
  }
}
const Zt = /* @__PURE__ */ new WeakMap(), Rl = /* @__PURE__ */ new WeakMap();
function kl(t, e = t.description) {
  var i;
  return (Rl.get(t) ?? ((i = M == null ? void 0 : M.prototype) == null ? void 0 : i.describe) ?? t.describe).call(t, e);
}
function El(t, e, n = t.description) {
  var r;
  const i = kl(t, n);
  return Rl.set(i, ((r = M == null ? void 0 : M.prototype) == null ? void 0 : r.describe) ?? i.describe), Zt.set(i, e), i.describe = (s) => El(i, Zt.get(i) ?? e, s), i;
}
function A(t, e) {
  const n = kl(t, t.description);
  return Zt.set(n, { ...Zt.get(t), ...e }), n;
}
function Eo(t, e, n = {}) {
  const i = El(e, {
    ...Zt.get(e),
    ...n,
    defName: t
  });
  return Zt.set(i, {
    ...Zt.get(i),
    defName: t,
    defModel: i
  }), i;
}
function _i(t) {
  return typeof t == "object" && t !== null ? Zt.get(t) : void 0;
}
const ut = Qn(g().describe("REF:#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id"), Qt = m({ path: g().describe("A JSON Pointer path to a value in the data model.") }).strict().describe("REF:#/$defs/DataBinding"), Pi = z([
  g(),
  L(),
  G(),
  D(ge()),
  Qt,
  Gn(() => en)
]).describe("REF:#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type."), en = m({
  call: g().describe("The name of the function to call."),
  args: re(g(), z([
    Pi,
    re(g(), ge()).describe("A literal object argument (e.g. configuration).")
  ])).describe("Arguments passed to the function.").optional(),
  returnType: R(["string", "number", "boolean", "array", "object", "any", "void"]).describe("The expected return type of the function call.").default("boolean")
}).describe("REF:#/$defs/FunctionCall|Invokes a named function on the client."), Y = z([g(), Qt, en]).describe("REF:#/$defs/DynamicString|Represents a string"), de = m({ label: Y.optional(), description: Y.optional() }).describe("REF:#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers."), $l = m({ id: ut, accessibility: de.optional() }).describe("REF:#/$defs/ComponentCommon"), Li = Qn(z([
  D(ut).describe("A static list of child component IDs."),
  m({
    componentId: ut,
    path: g().describe("The path to the list of component property objects in the data model.")
  }).strict().describe("A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.")
]).describe("REF:#/$defs/ChildList"), "child-list"), xt = z([L(), Qt, en]).describe("REF:#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number."), Rt = z([G(), Qt, en]).describe("REF:#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean."), $o = z([D(g()), Qt, en]).describe("REF:#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array."), kt = m({
  condition: Rt,
  message: g().describe("The error message to display if the check fails.")
}).strict().describe("REF:#/$defs/CheckRule|A single validation rule applied to an input component."), Nl = m({
  checks: D(kt).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional()
}).describe("REF:#/$defs/Checkable|Properties for components that support client-side checks."), No = z([
  m({
    event: m({
      name: g().describe("The name of the action to be dispatched to the server."),
      context: re(g(), Pi).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the server.")
  }).strict().describe("Triggers a server-side event."),
  m({ functionCall: en }).strict().describe("Executes a local client-side function.")
]).describe("REF:#/$defs/Action|Defines an interaction handler that can either trigger a server-side event or execute a local client-side function."), eh = {
  ComponentId: ut,
  DataBinding: Qt,
  DynamicValue: Pi,
  FunctionCall: en,
  DynamicString: Y,
  AccessibilityAttributes: de,
  ComponentCommon: $l,
  ChildList: Li,
  DynamicNumber: xt,
  DynamicBoolean: Rt,
  DynamicStringList: $o,
  CheckRule: kt,
  Checkable: Nl,
  Action: No
}, Dl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AccessibilityAttributesSchema: de,
  ActionSchema: No,
  CheckRuleSchema: kt,
  CheckableSchema: Nl,
  ChildListSchema: Li,
  CommonSchemas: eh,
  ComponentCommonSchema: $l,
  ComponentIdSchema: ut,
  DataBindingSchema: Qt,
  DynamicBooleanSchema: Rt,
  DynamicNumberSchema: xt,
  DynamicStringListSchema: $o,
  DynamicStringSchema: Y,
  DynamicValueSchema: Pi,
  FunctionCallSchema: en
}, Symbol.toStringTag, { value: "Module" })), Do = ["metadata", "catalogId", "accessibility", "checks"], jl = new Set(Do.map(Yt));
function Yt(t) {
  return `@${t}`;
}
const Ln = /* @__PURE__ */ new WeakSet();
function on(t) {
  return Ln.add(t), t;
}
for (const t of [$f, Dl, Sl]) {
  for (const [e, n] of Object.entries(t.ComponentCommonSchema.shape))
    e !== "id" && on(n);
  for (const e of Object.values(t.CheckableSchema.shape))
    on(e);
  on(t.CheckRuleSchema), on(t.AccessibilityAttributesSchema);
}
const th = { customKeys: /* @__PURE__ */ new Set(), schemaKeys: /* @__PURE__ */ new Map() }, _a = /* @__PURE__ */ new WeakMap(), nh = /* @__PURE__ */ new Set([
  "ZodOptional",
  "ZodNullable",
  "ZodDefault",
  "ZodCatch",
  "ZodReadonly"
]);
function Fl(t) {
  const e = t == null ? void 0 : t.typeName;
  if (e === "ZodEffects")
    return t.schema;
  if (nh.has(e))
    return t.innerType;
  if (e === "ZodBranded")
    return t.type;
  if (e === "ZodLazy")
    return t.getter();
}
function En(t, e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set()) {
  let i = t;
  for (; i && !n.has(i); ) {
    n.add(i);
    const r = i._def;
    switch (r == null ? void 0 : r.typeName) {
      case "ZodObject": {
        const s = typeof i.shape == "function" ? i.shape() : i.shape;
        for (const [o, a] of Object.entries(s)) {
          const c = { schema: a, siblings: s }, l = e.get(o);
          l ? l.push(c) : e.set(o, [c]);
        }
        return e;
      }
      case "ZodIntersection":
        return En(r.left, e, n), En(r.right, e, n), e;
      case "ZodUnion":
      case "ZodDiscriminatedUnion":
        for (const s of r.options)
          En(s, e, n);
        return e;
      case "ZodPipeline":
        return En(r.in, e, n), En(r.out, e, n), e;
    }
    i = Fl(r);
  }
  return e;
}
function Oa(t) {
  let e = t;
  for (; e && !Ln.has(e); ) {
    const n = Fl(e._def);
    if (!n)
      break;
    e = n;
  }
  return e;
}
function Ta(t) {
  const e = t == null ? void 0 : t.description;
  return typeof e != "string" || !e.startsWith("REF:") ? void 0 : e.slice(4).split("|")[0].split("/").pop();
}
function ih(t, e, { schema: n, siblings: i }) {
  var o, a, c, l;
  const r = Oa(n);
  if (Ln.has(n) || Ln.has(r))
    return !0;
  const s = ((o = _i(t)) == null ? void 0 : o.mixins) ?? [];
  switch (e) {
    case "checks": {
      if (s.includes("Checkable"))
        return !0;
      if (((a = r == null ? void 0 : r._def) == null ? void 0 : a.typeName) !== "ZodArray")
        return !1;
      const d = Oa(r._def.type);
      return Ln.has(d) || Ta(d) === "CheckRule";
    }
    case "accessibility":
      return Ta(r) === "AccessibilityAttributes";
    case "catalogId":
      return Object.hasOwn(i, "id") && ((c = r == null ? void 0 : r._def) == null ? void 0 : c.typeName) === "ZodString";
    case "metadata": {
      if (!Object.hasOwn(i, "id") || ((l = r == null ? void 0 : r._def) == null ? void 0 : l.typeName) !== "ZodObject")
        return !1;
      const d = Object.keys(typeof r.shape == "function" ? r.shape() : r.shape);
      return d.length === 1 && d[0] === "extensions";
    }
  }
}
function Yn(t) {
  if (!t)
    return th;
  const e = _a.get(t);
  if (e)
    return e;
  const n = En(t), i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  for (const o of Do) {
    const a = Yt(o), c = n.get(o);
    n.has(a) ? (r.set(o, a), c && !c.every(({ schema: l }) => Ln.has(l)) && i.add(o)) : c && (c.every((l) => ih(t, o, l)) ? r.set(o, o) : i.add(o));
  }
  const s = { customKeys: i, schemaKeys: r };
  return _a.set(t, s), s;
}
function Ml(t, e, n) {
  if (!t.customKeys.has("catalogId") || e[Yt("catalogId")] !== void 0 || e.catalogId === void 0 || Yn(n).customKeys.has("catalogId"))
    return t;
  const i = new Set(t.customKeys);
  return i.delete("catalogId"), { customKeys: i, schemaKeys: t.schemaKeys };
}
function Ar(t, e) {
  const n = {};
  for (const [r, s] of Object.entries(t))
    r === "id" || r === "component" || jl.has(r) || (n[r] = s);
  const i = {};
  for (const r of Do) {
    const s = Yt(r), o = t[s] !== void 0, a = t[r] !== void 0, c = e.customKeys.has(r);
    if (o && a && !c) {
      const l = `Component '${String(t.id)}' cannot specify both '${s}' and legacy '${r}'.`;
      throw new N(l, [{ path: `/${s}`, code: "invalid_value", message: l }], "VALIDATION_ERROR", { path: `/${s}` });
    }
    o ? i[r] = { value: t[s], wireKey: s } : a && !c && (r !== "checks" || e.schemaKeys.has("checks")) && (i[r] = { value: t[r], wireKey: r }, delete n[r]);
  }
  return { properties: n, mixins: i };
}
function jo(t, e, n, i) {
  var a;
  if (!B(e, "1.0")) {
    const { id: c, component: l, ...d } = t;
    return { properties: d, metadata: void 0 };
  }
  let r = Yn(n);
  i && (r = Ml(r, t, i.defaultCatalogSchema));
  const { properties: s, mixins: o } = Ar(t, r);
  return o.accessibility && (s[Yt("accessibility")] = o.accessibility.value), o.checks && (s[Yt("checks")] = o.checks.value), { properties: s, metadata: (a = o.metadata) == null ? void 0 : a.value };
}
const Pl = Symbol("Let zodToJsonSchema decide on which parser to use"), Ra = {
  name: void 0,
  $refStrategy: "root",
  basePath: ["#"],
  effectStrategy: "input",
  pipeStrategy: "all",
  dateStrategy: "format:date-time",
  mapStrategy: "entries",
  removeAdditionalStrategy: "passthrough",
  allowedAdditionalProperties: !0,
  rejectedAdditionalProperties: !1,
  definitionPath: "definitions",
  target: "jsonSchema7",
  strictUnions: !1,
  definitions: {},
  errorMessages: !1,
  markdownDescription: !1,
  patternStrategy: "escape",
  applyRegexFlags: !1,
  emailStrategy: "format:email",
  base64Strategy: "contentEncoding:base64",
  nameStrategy: "ref",
  openAiAnyTypeName: "OpenAiAnyType"
}, rh = (t) => typeof t == "string" ? {
  ...Ra,
  name: t
} : {
  ...Ra,
  ...t
}, sh = (t) => {
  const e = rh(t), n = e.name !== void 0 ? [...e.basePath, e.definitionPath, e.name] : e.basePath;
  return {
    ...e,
    flags: { hasReferencedOpenAiAnyType: !1 },
    currentPath: n,
    propertyPath: void 0,
    seen: new Map(Object.entries(e.definitions).map(([i, r]) => [
      r._def,
      {
        def: r._def,
        path: [...e.basePath, e.definitionPath, i],
        // Resolution of references will be forced even though seen, so it's ok that the schema is undefined here for now.
        jsonSchema: void 0
      }
    ]))
  };
};
function Ll(t, e, n, i) {
  i != null && i.errorMessages && n && (t.errorMessage = {
    ...t.errorMessage,
    [e]: n
  });
}
function X(t, e, n, i, r) {
  t[e] = n, Ll(t, e, i, r);
}
const Ul = (t, e) => {
  let n = 0;
  for (; n < t.length && n < e.length && t[n] === e[n]; n++)
    ;
  return [(t.length - n).toString(), ...e.slice(n)].join("/");
};
function $e(t) {
  if (t.target !== "openAi")
    return {};
  const e = [
    ...t.basePath,
    t.definitionPath,
    t.openAiAnyTypeName
  ];
  return t.flags.hasReferencedOpenAiAnyType = !0, {
    $ref: t.$refStrategy === "relative" ? Ul(e, t.currentPath) : e.join("/")
  };
}
function oh(t, e) {
  var i, r, s;
  const n = {
    type: "array"
  };
  return (i = t.type) != null && i._def && ((s = (r = t.type) == null ? void 0 : r._def) == null ? void 0 : s.typeName) !== x.ZodAny && (n.items = H(t.type._def, {
    ...e,
    currentPath: [...e.currentPath, "items"]
  })), t.minLength && X(n, "minItems", t.minLength.value, t.minLength.message, e), t.maxLength && X(n, "maxItems", t.maxLength.value, t.maxLength.message, e), t.exactLength && (X(n, "minItems", t.exactLength.value, t.exactLength.message, e), X(n, "maxItems", t.exactLength.value, t.exactLength.message, e)), n;
}
function ah(t, e) {
  const n = {
    type: "integer",
    format: "int64"
  };
  if (!t.checks)
    return n;
  for (const i of t.checks)
    switch (i.kind) {
      case "min":
        e.target === "jsonSchema7" ? i.inclusive ? X(n, "minimum", i.value, i.message, e) : X(n, "exclusiveMinimum", i.value, i.message, e) : (i.inclusive || (n.exclusiveMinimum = !0), X(n, "minimum", i.value, i.message, e));
        break;
      case "max":
        e.target === "jsonSchema7" ? i.inclusive ? X(n, "maximum", i.value, i.message, e) : X(n, "exclusiveMaximum", i.value, i.message, e) : (i.inclusive || (n.exclusiveMaximum = !0), X(n, "maximum", i.value, i.message, e));
        break;
      case "multipleOf":
        X(n, "multipleOf", i.value, i.message, e);
        break;
    }
  return n;
}
function ch() {
  return {
    type: "boolean"
  };
}
function Vl(t, e) {
  return H(t.type._def, e);
}
const lh = (t, e) => H(t.innerType._def, e);
function Zl(t, e, n) {
  const i = n ?? e.dateStrategy;
  if (Array.isArray(i))
    return {
      anyOf: i.map((r, s) => Zl(t, e, r))
    };
  switch (i) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return dh(t, e);
  }
}
const dh = (t, e) => {
  const n = {
    type: "integer",
    format: "unix-time"
  };
  if (e.target === "openApi3")
    return n;
  for (const i of t.checks)
    switch (i.kind) {
      case "min":
        X(
          n,
          "minimum",
          i.value,
          // This is in milliseconds
          i.message,
          e
        );
        break;
      case "max":
        X(
          n,
          "maximum",
          i.value,
          // This is in milliseconds
          i.message,
          e
        );
        break;
    }
  return n;
};
function uh(t, e) {
  return {
    ...H(t.innerType._def, e),
    default: t.defaultValue()
  };
}
function fh(t, e) {
  return e.effectStrategy === "input" ? H(t.schema._def, e) : $e(e);
}
function hh(t) {
  return {
    type: "string",
    enum: Array.from(t.values)
  };
}
const ph = (t) => "type" in t && t.type === "string" ? !1 : "allOf" in t;
function mh(t, e) {
  const n = [
    H(t.left._def, {
      ...e,
      currentPath: [...e.currentPath, "allOf", "0"]
    }),
    H(t.right._def, {
      ...e,
      currentPath: [...e.currentPath, "allOf", "1"]
    })
  ].filter((s) => !!s);
  let i = e.target === "jsonSchema2019-09" ? { unevaluatedProperties: !1 } : void 0;
  const r = [];
  return n.forEach((s) => {
    if (ph(s))
      r.push(...s.allOf), s.unevaluatedProperties === void 0 && (i = void 0);
    else {
      let o = s;
      if ("additionalProperties" in s && s.additionalProperties === !1) {
        const { additionalProperties: a, ...c } = s;
        o = c;
      } else
        i = void 0;
      r.push(o);
    }
  }), r.length ? {
    allOf: r,
    ...i
  } : void 0;
}
function yh(t, e) {
  const n = typeof t.value;
  return n !== "bigint" && n !== "number" && n !== "boolean" && n !== "string" ? {
    type: Array.isArray(t.value) ? "array" : "object"
  } : e.target === "openApi3" ? {
    type: n === "bigint" ? "integer" : n,
    enum: [t.value]
  } : {
    type: n === "bigint" ? "integer" : n,
    const: t.value
  };
}
let ns;
const ze = {
  /**
   * `c` was changed to `[cC]` to replicate /i flag
   */
  cuid: /^[cC][^\s-]{8,}$/,
  cuid2: /^[0-9a-z]+$/,
  ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
  /**
   * `a-z` was added to replicate /i flag
   */
  email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
  /**
   * Constructed a valid Unicode RegExp
   *
   * Lazily instantiate since this type of regex isn't supported
   * in all envs (e.g. React Native).
   *
   * See:
   * https://github.com/colinhacks/zod/issues/2433
   * Fix in Zod:
   * https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
   */
  emoji: () => (ns === void 0 && (ns = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), ns),
  /**
   * Unused
   */
  uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
  /**
   * Unused
   */
  ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  /**
   * Unused
   */
  ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
  ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  nanoid: /^[a-zA-Z0-9_-]{21}$/,
  jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function Bl(t, e) {
  const n = {
    type: "string"
  };
  if (t.checks)
    for (const i of t.checks)
      switch (i.kind) {
        case "min":
          X(n, "minLength", typeof n.minLength == "number" ? Math.max(n.minLength, i.value) : i.value, i.message, e);
          break;
        case "max":
          X(n, "maxLength", typeof n.maxLength == "number" ? Math.min(n.maxLength, i.value) : i.value, i.message, e);
          break;
        case "email":
          switch (e.emailStrategy) {
            case "format:email":
              Ke(n, "email", i.message, e);
              break;
            case "format:idn-email":
              Ke(n, "idn-email", i.message, e);
              break;
            case "pattern:zod":
              xe(n, ze.email, i.message, e);
              break;
          }
          break;
        case "url":
          Ke(n, "uri", i.message, e);
          break;
        case "uuid":
          Ke(n, "uuid", i.message, e);
          break;
        case "regex":
          xe(n, i.regex, i.message, e);
          break;
        case "cuid":
          xe(n, ze.cuid, i.message, e);
          break;
        case "cuid2":
          xe(n, ze.cuid2, i.message, e);
          break;
        case "startsWith":
          xe(n, RegExp(`^${is(i.value, e)}`), i.message, e);
          break;
        case "endsWith":
          xe(n, RegExp(`${is(i.value, e)}$`), i.message, e);
          break;
        case "datetime":
          Ke(n, "date-time", i.message, e);
          break;
        case "date":
          Ke(n, "date", i.message, e);
          break;
        case "time":
          Ke(n, "time", i.message, e);
          break;
        case "duration":
          Ke(n, "duration", i.message, e);
          break;
        case "length":
          X(n, "minLength", typeof n.minLength == "number" ? Math.max(n.minLength, i.value) : i.value, i.message, e), X(n, "maxLength", typeof n.maxLength == "number" ? Math.min(n.maxLength, i.value) : i.value, i.message, e);
          break;
        case "includes": {
          xe(n, RegExp(is(i.value, e)), i.message, e);
          break;
        }
        case "ip": {
          i.version !== "v6" && Ke(n, "ipv4", i.message, e), i.version !== "v4" && Ke(n, "ipv6", i.message, e);
          break;
        }
        case "base64url":
          xe(n, ze.base64url, i.message, e);
          break;
        case "jwt":
          xe(n, ze.jwt, i.message, e);
          break;
        case "cidr": {
          i.version !== "v6" && xe(n, ze.ipv4Cidr, i.message, e), i.version !== "v4" && xe(n, ze.ipv6Cidr, i.message, e);
          break;
        }
        case "emoji":
          xe(n, ze.emoji(), i.message, e);
          break;
        case "ulid": {
          xe(n, ze.ulid, i.message, e);
          break;
        }
        case "base64": {
          switch (e.base64Strategy) {
            case "format:binary": {
              Ke(n, "binary", i.message, e);
              break;
            }
            case "contentEncoding:base64": {
              X(n, "contentEncoding", "base64", i.message, e);
              break;
            }
            case "pattern:zod": {
              xe(n, ze.base64, i.message, e);
              break;
            }
          }
          break;
        }
        case "nanoid":
          xe(n, ze.nanoid, i.message, e);
      }
  return n;
}
function is(t, e) {
  return e.patternStrategy === "escape" ? bh(t) : t;
}
const gh = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function bh(t) {
  let e = "";
  for (let n = 0; n < t.length; n++)
    gh.has(t[n]) || (e += "\\"), e += t[n];
  return e;
}
function Ke(t, e, n, i) {
  var r;
  t.format || (r = t.anyOf) != null && r.some((s) => s.format) ? (t.anyOf || (t.anyOf = []), t.format && (t.anyOf.push({
    format: t.format,
    ...t.errorMessage && i.errorMessages && {
      errorMessage: { format: t.errorMessage.format }
    }
  }), delete t.format, t.errorMessage && (delete t.errorMessage.format, Object.keys(t.errorMessage).length === 0 && delete t.errorMessage)), t.anyOf.push({
    format: e,
    ...n && i.errorMessages && { errorMessage: { format: n } }
  })) : X(t, "format", e, n, i);
}
function xe(t, e, n, i) {
  var r;
  t.pattern || (r = t.allOf) != null && r.some((s) => s.pattern) ? (t.allOf || (t.allOf = []), t.pattern && (t.allOf.push({
    pattern: t.pattern,
    ...t.errorMessage && i.errorMessages && {
      errorMessage: { pattern: t.errorMessage.pattern }
    }
  }), delete t.pattern, t.errorMessage && (delete t.errorMessage.pattern, Object.keys(t.errorMessage).length === 0 && delete t.errorMessage)), t.allOf.push({
    pattern: ka(e, i),
    ...n && i.errorMessages && { errorMessage: { pattern: n } }
  })) : X(t, "pattern", ka(e, i), n, i);
}
function ka(t, e) {
  var c;
  if (!e.applyRegexFlags || !t.flags)
    return t.source;
  const n = {
    i: t.flags.includes("i"),
    m: t.flags.includes("m"),
    s: t.flags.includes("s")
    // `.` matches newlines
  }, i = n.i ? t.source.toLowerCase() : t.source;
  let r = "", s = !1, o = !1, a = !1;
  for (let l = 0; l < i.length; l++) {
    if (s) {
      r += i[l], s = !1;
      continue;
    }
    if (n.i) {
      if (o) {
        if (i[l].match(/[a-z]/)) {
          a ? (r += i[l], r += `${i[l - 2]}-${i[l]}`.toUpperCase(), a = !1) : i[l + 1] === "-" && ((c = i[l + 2]) != null && c.match(/[a-z]/)) ? (r += i[l], a = !0) : r += `${i[l]}${i[l].toUpperCase()}`;
          continue;
        }
      } else if (i[l].match(/[a-z]/)) {
        r += `[${i[l]}${i[l].toUpperCase()}]`;
        continue;
      }
    }
    if (n.m) {
      if (i[l] === "^") {
        r += `(^|(?<=[\r
]))`;
        continue;
      } else if (i[l] === "$") {
        r += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (n.s && i[l] === ".") {
      r += o ? `${i[l]}\r
` : `[${i[l]}\r
]`;
      continue;
    }
    r += i[l], i[l] === "\\" ? s = !0 : o && i[l] === "]" ? o = !1 : !o && i[l] === "[" && (o = !0);
  }
  try {
    new RegExp(r);
  } catch {
    return console.warn(`Could not convert regex pattern at ${e.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`), t.source;
  }
  return r;
}
function ql(t, e) {
  var i, r, s, o, a, c;
  if (e.target === "openAi" && console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead."), e.target === "openApi3" && ((i = t.keyType) == null ? void 0 : i._def.typeName) === x.ZodEnum)
    return {
      type: "object",
      required: t.keyType._def.values,
      properties: t.keyType._def.values.reduce((l, d) => ({
        ...l,
        [d]: H(t.valueType._def, {
          ...e,
          currentPath: [...e.currentPath, "properties", d]
        }) ?? $e(e)
      }), {}),
      additionalProperties: e.rejectedAdditionalProperties
    };
  const n = {
    type: "object",
    additionalProperties: H(t.valueType._def, {
      ...e,
      currentPath: [...e.currentPath, "additionalProperties"]
    }) ?? e.allowedAdditionalProperties
  };
  if (e.target === "openApi3")
    return n;
  if (((r = t.keyType) == null ? void 0 : r._def.typeName) === x.ZodString && ((s = t.keyType._def.checks) != null && s.length)) {
    const { type: l, ...d } = Bl(t.keyType._def, e);
    return {
      ...n,
      propertyNames: d
    };
  } else {
    if (((o = t.keyType) == null ? void 0 : o._def.typeName) === x.ZodEnum)
      return {
        ...n,
        propertyNames: {
          enum: t.keyType._def.values
        }
      };
    if (((a = t.keyType) == null ? void 0 : a._def.typeName) === x.ZodBranded && t.keyType._def.type._def.typeName === x.ZodString && ((c = t.keyType._def.type._def.checks) != null && c.length)) {
      const { type: l, ...d } = Vl(t.keyType._def, e);
      return {
        ...n,
        propertyNames: d
      };
    }
  }
  return n;
}
function vh(t, e) {
  if (e.mapStrategy === "record")
    return ql(t, e);
  const n = H(t.keyType._def, {
    ...e,
    currentPath: [...e.currentPath, "items", "items", "0"]
  }) || $e(e), i = H(t.valueType._def, {
    ...e,
    currentPath: [...e.currentPath, "items", "items", "1"]
  }) || $e(e);
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [n, i],
      minItems: 2,
      maxItems: 2
    }
  };
}
function Ah(t) {
  const e = t.values, i = Object.keys(t.values).filter((s) => typeof e[e[s]] != "number").map((s) => e[s]), r = Array.from(new Set(i.map((s) => typeof s)));
  return {
    type: r.length === 1 ? r[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: i
  };
}
function wh(t) {
  return t.target === "openAi" ? void 0 : {
    not: $e({
      ...t,
      currentPath: [...t.currentPath, "not"]
    })
  };
}
function Ch(t) {
  return t.target === "openApi3" ? {
    enum: ["null"],
    nullable: !0
  } : {
    type: "null"
  };
}
const wr = {
  ZodString: "string",
  ZodNumber: "number",
  ZodBigInt: "integer",
  ZodBoolean: "boolean",
  ZodNull: "null"
};
function Sh(t, e) {
  if (e.target === "openApi3")
    return Ea(t, e);
  const n = t.options instanceof Map ? Array.from(t.options.values()) : t.options;
  if (n.every((i) => i._def.typeName in wr && (!i._def.checks || !i._def.checks.length))) {
    const i = n.reduce((r, s) => {
      const o = wr[s._def.typeName];
      return o && !r.includes(o) ? [...r, o] : r;
    }, []);
    return {
      type: i.length > 1 ? i : i[0]
    };
  } else if (n.every((i) => i._def.typeName === "ZodLiteral" && !i.description)) {
    const i = n.reduce((r, s) => {
      const o = typeof s._def.value;
      switch (o) {
        case "string":
        case "number":
        case "boolean":
          return [...r, o];
        case "bigint":
          return [...r, "integer"];
        case "object":
          if (s._def.value === null)
            return [...r, "null"];
        case "symbol":
        case "undefined":
        case "function":
        default:
          return r;
      }
    }, []);
    if (i.length === n.length) {
      const r = i.filter((s, o, a) => a.indexOf(s) === o);
      return {
        type: r.length > 1 ? r : r[0],
        enum: n.reduce((s, o) => s.includes(o._def.value) ? s : [...s, o._def.value], [])
      };
    }
  } else if (n.every((i) => i._def.typeName === "ZodEnum"))
    return {
      type: "string",
      enum: n.reduce((i, r) => [
        ...i,
        ...r._def.values.filter((s) => !i.includes(s))
      ], [])
    };
  return Ea(t, e);
}
const Ea = (t, e) => {
  const n = (t.options instanceof Map ? Array.from(t.options.values()) : t.options).map((i, r) => H(i._def, {
    ...e,
    currentPath: [...e.currentPath, "anyOf", `${r}`]
  })).filter((i) => !!i && (!e.strictUnions || typeof i == "object" && Object.keys(i).length > 0));
  return n.length ? { anyOf: n } : void 0;
};
function xh(t, e) {
  if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(t.innerType._def.typeName) && (!t.innerType._def.checks || !t.innerType._def.checks.length))
    return e.target === "openApi3" ? {
      type: wr[t.innerType._def.typeName],
      nullable: !0
    } : {
      type: [
        wr[t.innerType._def.typeName],
        "null"
      ]
    };
  if (e.target === "openApi3") {
    const i = H(t.innerType._def, {
      ...e,
      currentPath: [...e.currentPath]
    });
    return i && "$ref" in i ? { allOf: [i], nullable: !0 } : i && { ...i, nullable: !0 };
  }
  const n = H(t.innerType._def, {
    ...e,
    currentPath: [...e.currentPath, "anyOf", "0"]
  });
  return n && { anyOf: [n, { type: "null" }] };
}
function Ih(t, e) {
  const n = {
    type: "number"
  };
  if (!t.checks)
    return n;
  for (const i of t.checks)
    switch (i.kind) {
      case "int":
        n.type = "integer", Ll(n, "type", i.message, e);
        break;
      case "min":
        e.target === "jsonSchema7" ? i.inclusive ? X(n, "minimum", i.value, i.message, e) : X(n, "exclusiveMinimum", i.value, i.message, e) : (i.inclusive || (n.exclusiveMinimum = !0), X(n, "minimum", i.value, i.message, e));
        break;
      case "max":
        e.target === "jsonSchema7" ? i.inclusive ? X(n, "maximum", i.value, i.message, e) : X(n, "exclusiveMaximum", i.value, i.message, e) : (i.inclusive || (n.exclusiveMaximum = !0), X(n, "maximum", i.value, i.message, e));
        break;
      case "multipleOf":
        X(n, "multipleOf", i.value, i.message, e);
        break;
    }
  return n;
}
function _h(t, e) {
  const n = e.target === "openAi", i = {
    type: "object",
    properties: {}
  }, r = [], s = t.shape();
  for (const a in s) {
    let c = s[a];
    if (c === void 0 || c._def === void 0)
      continue;
    let l = Th(c);
    l && n && (c._def.typeName === "ZodOptional" && (c = c._def.innerType), c.isNullable() || (c = c.nullable()), l = !1);
    const d = H(c._def, {
      ...e,
      currentPath: [...e.currentPath, "properties", a],
      propertyPath: [...e.currentPath, "properties", a]
    });
    d !== void 0 && (i.properties[a] = d, l || r.push(a));
  }
  r.length && (i.required = r);
  const o = Oh(t, e);
  return o !== void 0 && (i.additionalProperties = o), i;
}
function Oh(t, e) {
  if (t.catchall._def.typeName !== "ZodNever")
    return H(t.catchall._def, {
      ...e,
      currentPath: [...e.currentPath, "additionalProperties"]
    });
  switch (t.unknownKeys) {
    case "passthrough":
      return e.allowedAdditionalProperties;
    case "strict":
      return e.rejectedAdditionalProperties;
    case "strip":
      return e.removeAdditionalStrategy === "strict" ? e.allowedAdditionalProperties : e.rejectedAdditionalProperties;
  }
}
function Th(t) {
  try {
    return t.isOptional();
  } catch {
    return !0;
  }
}
const Rh = (t, e) => {
  var i;
  if (e.currentPath.toString() === ((i = e.propertyPath) == null ? void 0 : i.toString()))
    return H(t.innerType._def, e);
  const n = H(t.innerType._def, {
    ...e,
    currentPath: [...e.currentPath, "anyOf", "1"]
  });
  return n ? {
    anyOf: [
      {
        not: $e(e)
      },
      n
    ]
  } : $e(e);
}, kh = (t, e) => {
  if (e.pipeStrategy === "input")
    return H(t.in._def, e);
  if (e.pipeStrategy === "output")
    return H(t.out._def, e);
  const n = H(t.in._def, {
    ...e,
    currentPath: [...e.currentPath, "allOf", "0"]
  }), i = H(t.out._def, {
    ...e,
    currentPath: [...e.currentPath, "allOf", n ? "1" : "0"]
  });
  return {
    allOf: [n, i].filter((r) => r !== void 0)
  };
};
function Eh(t, e) {
  return H(t.type._def, e);
}
function $h(t, e) {
  const i = {
    type: "array",
    uniqueItems: !0,
    items: H(t.valueType._def, {
      ...e,
      currentPath: [...e.currentPath, "items"]
    })
  };
  return t.minSize && X(i, "minItems", t.minSize.value, t.minSize.message, e), t.maxSize && X(i, "maxItems", t.maxSize.value, t.maxSize.message, e), i;
}
function Nh(t, e) {
  return t.rest ? {
    type: "array",
    minItems: t.items.length,
    items: t.items.map((n, i) => H(n._def, {
      ...e,
      currentPath: [...e.currentPath, "items", `${i}`]
    })).reduce((n, i) => i === void 0 ? n : [...n, i], []),
    additionalItems: H(t.rest._def, {
      ...e,
      currentPath: [...e.currentPath, "additionalItems"]
    })
  } : {
    type: "array",
    minItems: t.items.length,
    maxItems: t.items.length,
    items: t.items.map((n, i) => H(n._def, {
      ...e,
      currentPath: [...e.currentPath, "items", `${i}`]
    })).reduce((n, i) => i === void 0 ? n : [...n, i], [])
  };
}
function Dh(t) {
  return {
    not: $e(t)
  };
}
function jh(t) {
  return $e(t);
}
const Fh = (t, e) => H(t.innerType._def, e), Mh = (t, e, n) => {
  switch (e) {
    case x.ZodString:
      return Bl(t, n);
    case x.ZodNumber:
      return Ih(t, n);
    case x.ZodObject:
      return _h(t, n);
    case x.ZodBigInt:
      return ah(t, n);
    case x.ZodBoolean:
      return ch();
    case x.ZodDate:
      return Zl(t, n);
    case x.ZodUndefined:
      return Dh(n);
    case x.ZodNull:
      return Ch(n);
    case x.ZodArray:
      return oh(t, n);
    case x.ZodUnion:
    case x.ZodDiscriminatedUnion:
      return Sh(t, n);
    case x.ZodIntersection:
      return mh(t, n);
    case x.ZodTuple:
      return Nh(t, n);
    case x.ZodRecord:
      return ql(t, n);
    case x.ZodLiteral:
      return yh(t, n);
    case x.ZodEnum:
      return hh(t);
    case x.ZodNativeEnum:
      return Ah(t);
    case x.ZodNullable:
      return xh(t, n);
    case x.ZodOptional:
      return Rh(t, n);
    case x.ZodMap:
      return vh(t, n);
    case x.ZodSet:
      return $h(t, n);
    case x.ZodLazy:
      return () => t.getter()._def;
    case x.ZodPromise:
      return Eh(t, n);
    case x.ZodNaN:
    case x.ZodNever:
      return wh(n);
    case x.ZodEffects:
      return fh(t, n);
    case x.ZodAny:
      return $e(n);
    case x.ZodUnknown:
      return jh(n);
    case x.ZodDefault:
      return uh(t, n);
    case x.ZodBranded:
      return Vl(t, n);
    case x.ZodReadonly:
      return Fh(t, n);
    case x.ZodCatch:
      return lh(t, n);
    case x.ZodPipeline:
      return kh(t, n);
    case x.ZodFunction:
    case x.ZodVoid:
    case x.ZodSymbol:
      return;
    default:
      return /* @__PURE__ */ ((i) => {
      })();
  }
};
function H(t, e, n = !1) {
  var a;
  const i = e.seen.get(t);
  if (e.override) {
    const c = (a = e.override) == null ? void 0 : a.call(e, t, e, i, n);
    if (c !== Pl)
      return c;
  }
  if (i && !n) {
    const c = Ph(i, e);
    if (c !== void 0)
      return c;
  }
  const r = { def: t, path: e.currentPath, jsonSchema: void 0 };
  e.seen.set(t, r);
  const s = Mh(t, t.typeName, e), o = typeof s == "function" ? H(s(), e) : s;
  if (o && Lh(t, e, o), e.postProcess) {
    const c = e.postProcess(o, t, e);
    return r.jsonSchema = o, c;
  }
  return r.jsonSchema = o, o;
}
const Ph = (t, e) => {
  switch (e.$refStrategy) {
    case "root":
      return { $ref: t.path.join("/") };
    case "relative":
      return { $ref: Ul(e.currentPath, t.path) };
    case "none":
    case "seen":
      return t.path.length < e.currentPath.length && t.path.every((n, i) => e.currentPath[i] === n) ? (console.warn(`Recursive reference detected at ${e.currentPath.join("/")}! Defaulting to any`), $e(e)) : e.$refStrategy === "seen" ? $e(e) : void 0;
  }
}, Lh = (t, e, n) => (t.description && (n.description = t.description, e.markdownDescription && (n.markdownDescription = t.description)), n), Bt = (t, e) => {
  const n = sh(e);
  let i = typeof e == "object" && e.definitions ? Object.entries(e.definitions).reduce((c, [l, d]) => ({
    ...c,
    [l]: H(d._def, {
      ...n,
      currentPath: [...n.basePath, n.definitionPath, l]
    }, !0) ?? $e(n)
  }), {}) : void 0;
  const r = typeof e == "string" ? e : (e == null ? void 0 : e.nameStrategy) === "title" || e == null ? void 0 : e.name, s = H(t._def, r === void 0 ? n : {
    ...n,
    currentPath: [...n.basePath, n.definitionPath, r]
  }, !1) ?? $e(n), o = typeof e == "object" && e.name !== void 0 && e.nameStrategy === "title" ? e.name : void 0;
  o !== void 0 && (s.title = o), n.flags.hasReferencedOpenAiAnyType && (i || (i = {}), i[n.openAiAnyTypeName] || (i[n.openAiAnyTypeName] = {
    // Skipping "object" as no properties can be defined and additionalProperties must be "false"
    type: ["string", "number", "integer", "boolean", "array", "null"],
    items: {
      $ref: n.$refStrategy === "relative" ? "1" : [
        ...n.basePath,
        n.definitionPath,
        n.openAiAnyTypeName
      ].join("/")
    }
  }));
  const a = r === void 0 ? i ? {
    ...s,
    [n.definitionPath]: i
  } : s : {
    $ref: [
      ...n.$refStrategy === "relative" ? [] : n.basePath,
      n.definitionPath,
      r
    ].join("/"),
    [n.definitionPath]: {
      ...i,
      [r]: s
    }
  };
  return n.target === "jsonSchema7" ? a.$schema = "http://json-schema.org/draft-07/schema#" : (n.target === "jsonSchema2019-09" || n.target === "openAi") && (a.$schema = "https://json-schema.org/draft/2019-09/schema#"), n.target === "openAi" && ("anyOf" in a || "oneOf" in a || "allOf" in a || "type" in a && Array.isArray(a.type)) && console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property."), a;
};
/*
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
const zl = /* @__PURE__ */ new WeakSet();
function Uh(t) {
  const e = ge().superRefine((n, i) => {
    let r = 0;
    for (const s of t)
      if (s.safeParse(n).success && ++r > 1) {
        i.addIssue({
          code: C.custom,
          message: "Value matched more than one schema in oneOf"
        });
        return;
      }
  });
  return zl.add(e._def), e.pipe(z(t));
}
const qt = (t, e) => {
  const n = t;
  if (!n.in || !n.out || !zl.has(n.in._def))
    return Pl;
  const r = n.out._def.options.map((s, o) => H(s._def, { ...e, currentPath: [...e.currentPath, "oneOf", `${o}`] })).filter((s) => s !== void 0);
  return t.description === void 0 ? { oneOf: r } : { oneOf: r, description: t.description };
}, Fo = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList"]),
  childPropertyNames: /* @__PURE__ */ new Set(["child", "entryPointChild", "contentChild"])
}, Vh = {
  ComponentId: {
    description: "The unique identifier for a component, used for both definitions and references within the same surface.",
    type: "string"
  },
  TextItem: {
    additionalProperties: !1,
    description: "The value of the text field. This can be a literal string or a reference to a value in the data model ('path', e.g. '/user/name').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  UrlItem: {
    additionalProperties: !1,
    description: "The URL of the audio to be played. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/song/url').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  AltTextItem: {
    additionalProperties: !1,
    description: "The alt text for the image. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/thumbnail/altText').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  NameItem: {
    additionalProperties: !1,
    description: "The name of the icon to display. This can be a literal string or a reference to a value in the data model ('path', e.g. '/form/submit').",
    properties: {
      literalString: {
        enum: [
          "accountCircle",
          "add",
          "arrowBack",
          "arrowForward",
          "attachFile",
          "calendarToday",
          "call",
          "camera",
          "check",
          "close",
          "delete",
          "download",
          "edit",
          "event",
          "error",
          "favorite",
          "favoriteOff",
          "folder",
          "help",
          "home",
          "info",
          "locationOn",
          "lock",
          "lockOpen",
          "mail",
          "menu",
          "moreVert",
          "moreHoriz",
          "notificationsOff",
          "notifications",
          "payment",
          "person",
          "phone",
          "photo",
          "print",
          "refresh",
          "search",
          "send",
          "settings",
          "share",
          "shoppingCart",
          "star",
          "starHalf",
          "starOff",
          "upload",
          "visibility",
          "visibilityOff",
          "warning"
        ],
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  DescriptionItem: {
    additionalProperties: !1,
    description: "A description of the audio, such as a title or summary. This can be a literal string or a reference to a value in the data model ('path', e.g. '/song/title').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  ChildrenItem: {
    additionalProperties: !1,
    description: "Defines the children. Use 'explicitList' for a fixed set of children, or 'template' to generate children from a data list.",
    properties: {
      explicitList: {
        items: {
          type: "string"
        },
        type: "array"
      },
      template: {
        $ref: "#/$defs/TemplateItem",
        description: "A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children."
      }
    },
    type: "object"
  },
  TemplateItem: {
    additionalProperties: !1,
    description: "A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children.",
    properties: {
      componentId: {
        type: "string"
      },
      dataBinding: {
        type: "string"
      }
    },
    required: ["componentId", "dataBinding"],
    type: "object"
  },
  TabItemItem: {
    additionalProperties: !1,
    properties: {
      child: {
        type: "string"
      },
      title: {
        $ref: "#/$defs/TitleItem"
      }
    },
    required: ["title", "child"],
    type: "object"
  },
  TitleItem: {
    additionalProperties: !1,
    description: "The tab title. Defines the value as either a literal value or a path to data model value (e.g. '/options/title').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  ActionItem: {
    additionalProperties: !1,
    description: "The client-side action to be dispatched when the button is clicked. It includes the action's name and an optional context payload.",
    properties: {
      context: {
        items: {
          $ref: "#/$defs/ContextItem"
        },
        type: "array"
      },
      name: {
        type: "string"
      }
    },
    required: ["name"],
    type: "object"
  },
  ContextItem: {
    additionalProperties: !1,
    properties: {
      key: {
        type: "string"
      },
      value: {
        $ref: "#/$defs/ValueItem",
        description: "Defines the value to be included in the context as either a literal value or a path to a data model value (e.g. '/user/name')."
      }
    },
    required: ["key", "value"],
    type: "object"
  },
  ValueItem: {
    additionalProperties: !1,
    description: "The current value of the slider. This can be a literal number ('literalNumber') or a reference to a value in the data model ('path', e.g. '/restaurant/cost').",
    properties: {
      literalNumber: {
        type: "number"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  LabelItem: {
    additionalProperties: !1,
    description: "The label for the slider. This can be a literal string or a reference to a value in the data model ('path').",
    properties: {
      literalString: {
        type: "string"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  },
  OptionItem: {
    additionalProperties: !1,
    properties: {
      label: {
        $ref: "#/$defs/LabelItem",
        description: "The text to display for this option. This can be a literal string or a reference to a value in the data model (e.g. '/option/label')."
      },
      value: {
        description: "The value to be associated with this option when selected.",
        type: "string"
      }
    },
    required: ["label", "value"],
    type: "object"
  },
  SelectionItem: {
    additionalProperties: !1,
    description: "The currently selected values for the component. This can be a literal array of strings or a path to an array in the data model('path', e.g. '/hotel/options').",
    properties: {
      literalArray: {
        items: {
          type: "string"
        },
        type: "array"
      },
      path: {
        type: "string"
      }
    },
    type: "object"
  }
}, Mo = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList", "ChildrenItem", "TemplateItem"])
}, Es = {
  ComponentId: {
    type: "string",
    description: "The unique identifier for a component, used for both definitions and references within the same surface."
  },
  AccessibilityAttributes: {
    type: "object",
    description: "Attributes to enhance accessibility when using assistive technologies like screen readers.",
    properties: {
      label: {
        $ref: "#/$defs/DynamicString",
        description: "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of 'User ID' or a button might be labeled 'Submit'."
      },
      description: {
        $ref: "#/$defs/DynamicString",
        description: "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of 'Mute' and a description of 'Silences notifications about this conversation'."
      }
    }
  },
  ComponentCommon: {
    type: "object",
    properties: {
      id: {
        $ref: "#/$defs/ComponentId"
      },
      accessibility: {
        $ref: "#/$defs/AccessibilityAttributes"
      }
    },
    required: ["id"]
  },
  ChildList: {
    oneOf: [
      {
        type: "array",
        description: "A static list of child component IDs.",
        items: {
          $ref: "#/$defs/ComponentId"
        }
      },
      {
        type: "object",
        description: "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",
        properties: {
          componentId: {
            $ref: "#/$defs/ComponentId"
          },
          path: {
            type: "string",
            description: "The path to the list of component property objects in the data model."
          }
        },
        required: ["componentId", "path"],
        additionalProperties: !1
      }
    ]
  },
  DataBinding: {
    type: "object",
    properties: {
      path: {
        type: "string",
        description: "A JSON Pointer path to a value in the data model."
      }
    },
    required: ["path"],
    additionalProperties: !1
  },
  DynamicValue: {
    description: "A value that can be a literal, a path, or a function call returning any type.",
    oneOf: [
      {
        type: "string"
      },
      {
        type: "number"
      },
      {
        type: "boolean"
      },
      {
        type: "array"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  DynamicString: {
    description: "Represents a string",
    oneOf: [
      {
        type: "string"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        allOf: [
          {
            $ref: "#/$defs/FunctionCall"
          },
          {
            properties: {
              returnType: {
                const: "string"
              }
            }
          }
        ]
      }
    ]
  },
  DynamicNumber: {
    description: "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",
    oneOf: [
      {
        type: "number"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        allOf: [
          {
            $ref: "#/$defs/FunctionCall"
          },
          {
            properties: {
              returnType: {
                const: "number"
              }
            }
          }
        ]
      }
    ]
  },
  DynamicBoolean: {
    description: "A boolean value that can be a literal, a path, or a function call returning a boolean.",
    oneOf: [
      {
        type: "boolean"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        allOf: [
          {
            $ref: "#/$defs/FunctionCall"
          },
          {
            properties: {
              returnType: {
                const: "boolean"
              }
            }
          }
        ]
      }
    ]
  },
  DynamicStringList: {
    description: "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",
    oneOf: [
      {
        type: "array",
        items: {
          type: "string"
        }
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        allOf: [
          {
            $ref: "#/$defs/FunctionCall"
          },
          {
            properties: {
              returnType: {
                const: "array"
              }
            }
          }
        ]
      }
    ]
  },
  FunctionCall: {
    type: "object",
    description: "Invokes a named function on the client.",
    properties: {
      call: {
        type: "string",
        description: "The name of the function to call."
      },
      args: {
        type: "object",
        description: "Arguments passed to the function.",
        additionalProperties: {
          anyOf: [
            {
              $ref: "#/$defs/DynamicValue"
            },
            {
              type: "object",
              description: "A literal object argument (e.g. configuration)."
            }
          ]
        }
      },
      returnType: {
        type: "string",
        description: "The expected return type of the function call.",
        enum: ["string", "number", "boolean", "array", "object", "any", "void"],
        default: "boolean"
      }
    },
    required: ["call"],
    oneOf: [
      {
        $ref: "catalog.json#/$defs/anyFunction"
      }
    ]
  },
  CheckRule: {
    type: "object",
    description: "A single validation rule applied to an input component.",
    properties: {
      condition: {
        $ref: "#/$defs/DynamicBoolean"
      },
      message: {
        type: "string",
        description: "The error message to display if the check fails."
      }
    },
    required: ["condition", "message"],
    additionalProperties: !1
  },
  Checkable: {
    type: "object",
    description: "Properties for components that support client-side checks.",
    properties: {
      checks: {
        type: "array",
        description: "A list of checks to perform. These are function calls that must return a boolean indicating validity.",
        items: {
          $ref: "#/$defs/CheckRule"
        }
      }
    }
  },
  Action: {
    description: "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",
    oneOf: [
      {
        type: "object",
        description: "Triggers a server-side event.",
        properties: {
          event: {
            type: "object",
            description: "The event to dispatch to the server.",
            properties: {
              name: {
                type: "string",
                description: "The name of the action to be dispatched to the server."
              },
              context: {
                type: "object",
                description: "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",
                additionalProperties: {
                  $ref: "#/$defs/DynamicValue"
                }
              }
            },
            required: ["name"],
            additionalProperties: !1
          }
        },
        required: ["event"],
        additionalProperties: !1
      },
      {
        type: "object",
        description: "Executes a local client-side function.",
        properties: {
          functionCall: {
            $ref: "#/$defs/FunctionCall"
          }
        },
        required: ["functionCall"],
        additionalProperties: !1
      }
    ]
  }
}, Po = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList", "ChildrenItem", "TemplateItem"])
}, Kl = {
  ComponentId: {
    type: "string",
    description: "The unique identifier for a component, used for both definitions and references within the same surface."
  },
  CallId: {
    type: "string",
    description: "The unique identifier for a function call."
  },
  AccessibilityAttributes: {
    type: "object",
    description: "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",
    properties: {
      label: {
        $ref: "#/$defs/DynamicString",
        description: "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of 'User ID' or a button might be labeled 'Submit'."
      },
      description: {
        $ref: "#/$defs/DynamicString",
        description: "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of 'Mute' and a description of 'Silences notifications about this conversation'."
      },
      live: {
        type: "string",
        description: "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.",
        enum: ["off", "polite", "assertive"],
        default: "off"
      },
      hidden: {
        $ref: "#/$defs/DynamicBoolean",
        description: "Hides the element and its children from assistive technologies when true. Default is false."
      }
    },
    additionalProperties: !1
  },
  Extensions: {
    type: "object",
    description: "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions.",
    patternProperties: {
      "^[\\p{XID_Start}_][\\p{XID_Continue}]*$": {}
    },
    additionalProperties: !1
  },
  ComponentCommon: {
    type: "object",
    properties: {
      id: {
        $ref: "#/$defs/ComponentId"
      },
      "@catalogId": {
        type: "string",
        description: "The catalog ID for this component, overriding any surface-level default catalogId."
      },
      "@accessibility": {
        $ref: "#/$defs/AccessibilityAttributes"
      },
      "@metadata": {
        type: "object",
        description: "Optional component-level metadata for vendor extensions.",
        properties: {
          extensions: {
            $ref: "#/$defs/Extensions"
          }
        },
        additionalProperties: !1
      }
    },
    required: ["id"]
  },
  Child: {
    $ref: "#/$defs/ComponentId",
    description: "A reference to a single child component ID."
  },
  ChildList: {
    oneOf: [
      {
        type: "array",
        description: "A static list of child component IDs.",
        items: {
          $ref: "#/$defs/ComponentId"
        }
      },
      {
        type: "object",
        description: "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",
        properties: {
          componentId: {
            $ref: "#/$defs/ComponentId"
          },
          path: {
            type: "string",
            description: "The path to the list of component property objects in the data model."
          }
        },
        required: ["componentId", "path"],
        additionalProperties: !1
      }
    ]
  },
  DataBinding: {
    type: "object",
    properties: {
      "@path": {
        type: "string",
        description: "A JSON Pointer path to a value in the data model."
      }
    },
    required: ["@path"],
    additionalProperties: !1
  },
  DynamicValue: {
    description: "A value that can be a literal, a path, or a function call returning any type.",
    oneOf: [
      {
        type: "string"
      },
      {
        type: "number"
      },
      {
        type: "boolean"
      },
      {
        type: "array"
      },
      {
        type: "object",
        propertyNames: {
          not: {
            pattern: "^@([^@]|$)"
          }
        },
        not: {
          anyOf: [
            {
              required: ["@path"]
            },
            {
              required: ["@call"]
            }
          ]
        }
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  DynamicString: {
    description: "Represents a string",
    oneOf: [
      {
        type: "string"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  DynamicNumber: {
    description: "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",
    oneOf: [
      {
        type: "number"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  DynamicBoolean: {
    description: "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its 'valid' boolean).",
    oneOf: [
      {
        type: "boolean"
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  DynamicStringList: {
    description: "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",
    oneOf: [
      {
        type: "array",
        items: {
          type: "string"
        }
      },
      {
        $ref: "#/$defs/DataBinding"
      },
      {
        $ref: "#/$defs/FunctionCall"
      }
    ]
  },
  FunctionCommon: {
    type: "object",
    description: "Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog.",
    properties: {
      "@call": {
        type: "string",
        description: "The name of the function to call."
      },
      catalogId: {
        type: "string",
        description: "The catalog ID for this function, overriding any surface-level default catalogId."
      }
    },
    required: ["@call"]
  },
  IndexSystemFunction: {
    type: "object",
    description: "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",
    properties: {
      "@call": {
        const: "@index"
      },
      args: {
        type: "object",
        properties: {
          offset: {
            $ref: "#/$defs/DynamicNumber",
            description: "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",
            default: 0
          }
        },
        unevaluatedProperties: !1
      }
    },
    required: ["@call"],
    unevaluatedProperties: !1,
    returnType: "number"
  },
  FunctionCall: {
    type: "object",
    description: "Invokes a named function, combining common function properties with the catalog function definition.",
    allOf: [
      {
        $ref: "#/$defs/FunctionCommon"
      },
      {
        oneOf: [
          {
            $ref: "catalog.json#/$defs/anyFunction"
          },
          {
            $ref: "#/$defs/IndexSystemFunction"
          }
        ]
      }
    ],
    unevaluatedProperties: !1
  },
  CheckRule: {
    type: "object",
    description: "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",
    properties: {
      condition: {
        description: "Path or function call evaluating to a structured validation result object or a boolean.",
        oneOf: [
          {
            $ref: "#/$defs/DataBinding"
          },
          {
            $ref: "#/$defs/FunctionCall"
          }
        ]
      },
      message: {
        type: "string",
        description: "Optional fallback error message."
      }
    },
    required: ["condition"],
    additionalProperties: !1
  },
  Checkable: {
    type: "object",
    description: "Properties for components that support renderer-side checks.",
    properties: {
      "@checks": {
        type: "array",
        description: "A list of validation check rules to perform on the component.",
        items: {
          $ref: "#/$defs/CheckRule"
        }
      }
    }
  },
  Action: {
    description: "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",
    oneOf: [
      {
        type: "object",
        description: "Triggers an agent-side event.",
        properties: {
          event: {
            type: "object",
            description: "The event to dispatch to the agent.",
            properties: {
              name: {
                type: "string",
                description: "The name of the action to be dispatched to the agent."
              },
              userMessage: {
                $ref: "#/$defs/DynamicString",
                description: "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."
              },
              context: {
                type: "object",
                description: "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",
                additionalProperties: {
                  $ref: "#/$defs/DynamicValue"
                }
              }
            },
            required: ["name"],
            additionalProperties: !1
          }
        },
        required: ["event"],
        additionalProperties: !1
      },
      {
        type: "object",
        description: "Executes a renderer or agent-side function.",
        properties: {
          functionCall: {
            $ref: "#/$defs/FunctionCall"
          }
        },
        required: ["functionCall"],
        additionalProperties: !1
      }
    ]
  },
  Surface: {
    title: "Surface Container Component",
    description: "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has 'child': 'root'.",
    type: "object",
    allowedParents: [],
    properties: {
      component: {
        const: "Surface"
      },
      child: {
        const: "root"
      }
    },
    additionalProperties: !1
  },
  FunctionResponse: {
    type: "object",
    description: "The return response matching a callAgentFunction or callRendererFunction invocation.",
    properties: {
      functionCallId: {
        $ref: "#/$defs/CallId",
        description: "The unique ID matching the initiating function call."
      },
      value: {
        description: "The return value of the function."
      },
      error: {
        type: "object",
        description: "An error object indicating failure of the function execution.",
        properties: {
          code: {
            type: "string"
          },
          message: {
            type: "string"
          }
        },
        required: ["code", "message"],
        additionalProperties: !1
      }
    },
    required: ["functionCallId"],
    oneOf: [
      {
        required: ["value"]
      },
      {
        required: ["error"]
      }
    ],
    additionalProperties: !1
  }
}, Rn = "common_types.json", $a = {
  "0.8": Vh,
  "0.9": Es,
  "0.9.1": Es,
  "1.0": Kl
};
function Wl(t) {
  if (t) {
    const e = Se(t) ?? zn(t);
    if (e in $a)
      return $a[e];
    if (B(t, "1.0"))
      return Kl;
  }
  return Es;
}
function Na(t) {
  return JSON.parse(JSON.stringify(t));
}
function Fe(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
const Lo = 8;
function Da(t) {
  return t === null ? "null" : Array.isArray(t) ? "array" : typeof t;
}
function $s(t, e, n) {
  let i = t;
  for (let r = 0; Fe(i) && typeof i.$ref == "string"; r++) {
    if (r + n > Lo)
      return;
    i = e(i.$ref);
  }
  return Fe(i) ? i : void 0;
}
function ja(t) {
  const e = t.type;
  if (typeof e == "string" || Array.isArray(e))
    return new Set([].concat(e).map((n) => n === "integer" ? "number" : String(n)));
  if (Object.hasOwn(t, "const"))
    return /* @__PURE__ */ new Set([Da(t.const)]);
  if (Array.isArray(t.enum))
    return new Set(t.enum.map(Da));
}
function Fa(t) {
  let e;
  if (Object.hasOwn(t, "const"))
    e = [t.const];
  else if (Array.isArray(t.enum))
    e = t.enum;
  else
    return;
  if (!e.some((n) => typeof n == "object" && n !== null))
    return e.map((n) => JSON.stringify(n));
}
function Ns(t, e, n) {
  const i = /* @__PURE__ */ new Set();
  if (Array.isArray(t.required))
    for (const r of t.required)
      i.add(String(r));
  if (n < Lo && Array.isArray(t.allOf))
    for (const r of t.allOf) {
      const s = $s(r, e, n + 1);
      if (s)
        for (const o of Ns(s, e, n + 1))
          i.add(o);
    }
  return i;
}
function Ma(t) {
  if (t.additionalProperties !== !1 || Object.hasOwn(t, "patternProperties"))
    return;
  const e = t.properties;
  return new Set(Fe(e) ? Object.keys(e) : []);
}
function Pa(t, e) {
  const n = t.properties;
  return Fe(n) ? n[e] : void 0;
}
function Yl(t, e, n, i = 0) {
  if (i > Lo)
    return !1;
  const r = $s(t, n, i), s = $s(e, n, i);
  if (!r || !s)
    return !1;
  const o = ja(r), a = ja(s);
  if (o && a && ![...o].some((y) => a.has(y)))
    return !0;
  const c = Fa(r), l = Fa(s);
  if (c && l && !c.some((y) => l.includes(y)))
    return !0;
  const d = (y) => y !== void 0 && y.size === 1 && y.has("object");
  if (!d(o) || !d(a))
    return !1;
  const u = Ns(r, n, i), f = Ns(s, n, i), h = Ma(r), p = Ma(s);
  return h && [...f].some((y) => !h.has(y)) || p && [...u].some((y) => !p.has(y)) ? !0 : [...u].some((y) => f.has(y) && Yl(Pa(r, y), Pa(s, y), n, i + 1));
}
function an(t) {
  return t._def;
}
const rs = /* @__PURE__ */ new Set(["id", "component"]);
function Zh(t) {
  return Nn(t).mixins !== void 0;
}
function Bh(t) {
  return Object.keys(Nn(t)).length > 0;
}
function cn(t, e, n = /* @__PURE__ */ new Set()) {
  if (!Fe(t) || t.default !== void 0)
    return !1;
  if (Array.isArray(t.required) && t.required.length > 0 || typeof t.minProperties == "number" && t.minProperties > 0)
    return !0;
  const i = t.$ref;
  if (typeof i == "string" && e && i.startsWith("#/$defs/") && !n.has(i)) {
    let r = e;
    for (const s of i.slice(8).split("/")) {
      const o = s.replace(/~1/g, "/").replace(/~0/g, "~");
      r = Fe(r) && Object.hasOwn(r, o) ? r[o] : void 0;
    }
    if (r !== void 0 && cn(r, e, new Set(n).add(i)))
      return !0;
  }
  return !!(Array.isArray(t.allOf) && t.allOf.some((r) => cn(r, e, n)) || Array.isArray(t.oneOf) && t.oneOf.length > 0 && t.oneOf.every((r) => cn(r, e, n)) || Array.isArray(t.anyOf) && t.anyOf.length > 0 && t.anyOf.every((r) => cn(r, e, n)));
}
function Nn(t, e) {
  const n = [], i = e ? _i(e) : void 0;
  let r = t;
  for (; r && typeof r == "object" && "_def" in r; ) {
    const s = _i(r);
    if (e !== void 0 && (r === e || s && s === i))
      break;
    s && n.push(s);
    const o = Oi(r);
    if (!o)
      break;
    r = o;
  }
  return n.reduceRight((s, o) => ({ ...s, ...o }), {});
}
function Oi(t) {
  const e = an(t);
  switch (e.typeName) {
    case "ZodOptional":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodReadonly":
      return e.innerType;
    case "ZodEffects":
      return e.schema;
    case "ZodBranded":
      return e.type;
    default:
      return;
  }
}
class Hl {
  /**
   * @param protocolVersion The catalog's protocol version.
   * @param commonTypesUri How the catalog's document writes the common types
   *     document in references, such as `common_types.json`.
   */
  constructor(e, n = Rn) {
    this.commonTypesUri = n, this.standardDefsInCatalog = /* @__PURE__ */ new Map(), this.isV08 = !B(e, "0.9"), this.isV10 = B(e, "1.0"), this.standardDefs = Wl(e);
  }
  /**
   * Returns the definition a catalog document writes for a component.
   *
   * @param name The component's name.
   * @param schema The component's schema, annotated with its mixins.
   * @param allowedParents The component's allowed parents, if restricted.
   * @param allowedChildren The component's allowed children, if restricted.
   */
  componentSchema(e, n, i, r) {
    const s = /* @__PURE__ */ new Map();
    let o;
    if (this.isV08) {
      o = this.toJson(n, s);
      const a = o.properties;
      if (Fe(a))
        for (const c of rs)
          delete a[c];
      if (Array.isArray(o.required)) {
        const c = o.required.filter((l) => !rs.has(l));
        c.length > 0 ? o.required = c : delete o.required;
      }
    } else {
      const a = Nn(n), c = a.mixins ?? [], l = new Set(rs), d = [];
      for (const b of c) {
        d.push({ $ref: this.mixinRef(b, s) });
        for (const w of this.mixinProperties(b))
          l.add(w);
      }
      const u = ss(n), f = qh(n), h = this.objectSchema(u, a, (b) => !l.has(b), s), p = { component: { const: e }, ...h.properties }, y = ["component", ...h.required ?? []], v = { type: "object" };
      f !== void 0 && !this.isV10 && (v.description = f), v.properties = p, v.required = y, o = { type: "object" }, this.isV10 ? (f !== void 0 && (o.description = f), d.length > 0 ? o.allOf = [...d, v] : (o.properties = p, o.required = y)) : (o.allOf = [...d, v], o.unevaluatedProperties = !1);
    }
    return i && i.length > 0 && (o.allowedParents = [...i]), r && r.length > 0 && (o.allowedChildren = [...r]), { schema: o, catalogDefs: s };
  }
  /**
   * Returns the definition a catalog document writes for a function: the
   * schema of a call to it.
   *
   * @param name The function's name.
   * @param fn The function's API, whose `schema` is its argument model.
   */
  functionSchema(e, n, i, r) {
    const s = this.toJson(n.schema, r), o = cn(s, i), a = { type: "object" };
    return n.description && (a.description = n.description), this.isV10 ? (a.returnType = n.returnType, n.allowedCallers && (a.allowedCallers = n.allowedCallers), n.requiresUserActivation && (a.requiresUserActivation = !0), a.properties = { "@call": { const: e }, args: s }, a.required = o ? ["@call", "args"] : ["@call"], a) : (n.allowedCallers && (a.allowedCallers = n.allowedCallers), n.requiresUserActivation && (a.requiresUserActivation = !0), a.properties = { call: { const: e }, args: s, returnType: { const: n.returnType } }, a.required = o ? ["call", "args"] : ["call"], a.unevaluatedProperties = !1, a);
  }
  /**
   * Returns the definition a catalog document writes for a model, such as a
   * mixin or a theme.
   *
   * @param schema The model.
   */
  defSchema(e, n) {
    return this.toJson(e, n, !0);
  }
  /** Returns the reference a component's definition makes to a mixin. */
  mixinRef(e, n) {
    if (typeof e == "string")
      return `${this.commonTypesUri}#/$defs/${e}`;
    const i = Nn(e).defName;
    if (i === void 0)
      throw new Error("A component mixin model must be named with specDef().");
    return n.set(i, e), `#/$defs/${i}`;
  }
  /** Returns the names of the properties a mixin declares. */
  mixinProperties(e) {
    if (typeof e != "string") {
      const r = ss(e);
      return an(r).typeName === "ZodObject" ? Object.keys(r.shape) : [];
    }
    const n = [], i = (r, s) => {
      if (!(!Fe(r) || s.has(r))) {
        s.add(r), Fe(r.properties) && n.push(...Object.keys(r.properties));
        for (const o of Array.isArray(r.allOf) ? r.allOf : []) {
          const a = Fe(o) ? o.$ref : void 0, c = typeof a == "string" && a.startsWith("#/$defs/") ? this.standardDefs[a.substring(8)] : o;
          i(c, s);
        }
      }
    };
    return i(this.standardDefs[e], /* @__PURE__ */ new Set()), n;
  }
  /**
   * Returns the JSON Schema a catalog document writes for a Zod schema.
   *
   * @param schema The schema.
   * @param catalogDefs Optional map collecting referenced catalog `$defs` models.
   * @param isDefRoot Whether `schema` is the root of a `$defs` entry being serialized.
   */
  toJson(e, n, i = !1) {
    const r = Nn(e), s = Ds(e), o = La(e);
    let a = r, c = o, l, d = s;
    if (!i && n !== void 0 && r.defName !== void 0 && r.defModel !== void 0) {
      n.set(r.defName, r.defModel), l = { $ref: `#/$defs/${r.defName}` }, a = Nn(e, r.defModel);
      const f = Ds(r.defModel);
      d = s !== f ? s : void 0;
      const h = La(r.defModel);
      c = o !== h ? o : void 0;
    } else if (s !== void 0 && s.startsWith("REF:")) {
      const f = s.substring(4), h = f.indexOf("|"), p = h === -1 ? f : f.substring(0, h);
      d = h === -1 ? void 0 : f.substring(h + 1), l = { $ref: this.refTarget(p) };
    } else
      l = this.coreJson(ss(e), r, n);
    a.keywords && Object.assign(l, Na(a.keywords));
    const u = a.allOf ? { allOf: [l, ...a.allOf.map((f) => Na(f))] } : l;
    return d && (u.description = d), c !== void 0 && (u.default = c), u;
  }
  /**
   * Returns the standard definition a reference in the catalog document names
   * (`<commonTypesUri>#/$defs/<name>`), or `undefined` for any other
   * reference. A bare `#/$defs/<name>` in the catalog document names one of
   * the catalog's own definitions, which may share a standard definition's
   * name, so it is not followed.
   *
   * The definition is returned with its own references, which are local to
   * the common types document, written as the catalog document writes them,
   * so that they resolve against the same document when followed in turn.
   */
  resolveStandardRef(e) {
    const n = `${this.commonTypesUri}#/$defs/`;
    if (!e.startsWith(n))
      return;
    const i = e.substring(n.length);
    if (i.includes("/") || !Object.hasOwn(this.standardDefs, i))
      return;
    const r = this.standardDefsInCatalog.get(i);
    if (r)
      return r;
    const s = this.standardDefs[i];
    if (!Fe(s))
      return;
    const o = this.withCatalogRefs(s);
    return this.standardDefsInCatalog.set(i, o), o;
  }
  /**
   * Returns a copy of a part of the common types document with its local
   * references written as the catalog document writes them.
   */
  withCatalogRefs(e) {
    if (Array.isArray(e))
      return e.map((i) => this.withCatalogRefs(i));
    if (!Fe(e))
      return e;
    const n = {};
    for (const [i, r] of Object.entries(e))
      n[i] = i === "$ref" && typeof r == "string" ? this.refTarget(r) : this.withCatalogRefs(r);
    return n;
  }
  /** Writes a `REF:` marker's reference as the catalog document does. */
  refTarget(e) {
    return e.startsWith("#/$defs/") ? `${this.commonTypesUri}${e}` : e;
  }
  /** Converts the core of a schema, below its wrappers. */
  coreJson(e, n, i) {
    const r = an(e);
    switch (r.typeName) {
      case "ZodObject":
        return this.objectSchema(e, n, () => !0, i);
      case "ZodString":
        return zh(r);
      case "ZodNumber":
        return Kh(r);
      case "ZodBoolean":
        return { type: "boolean" };
      case "ZodNull":
        return { type: "null" };
      case "ZodEnum":
        return { type: "string", enum: [...r.values] };
      case "ZodLiteral":
        return { const: r.value };
      case "ZodAny":
      case "ZodUnknown":
        return {};
      case "ZodNever":
        return { not: {} };
      case "ZodArray": {
        const s = {
          type: "array",
          items: this.toJson(r.type, i)
        }, o = r.minLength, a = r.maxLength;
        return o && (s.minItems = o.value), a && (s.maxItems = a.value), s;
      }
      case "ZodUnion":
      case "ZodDiscriminatedUnion": {
        const o = [...r.options].map((l) => this.toJson(l, i)), a = (l) => {
          if (l.startsWith("#/$defs/") && i !== void 0) {
            const d = l.substring(8), u = i.get(d);
            if (u !== void 0)
              return this.defSchema(u, i);
          }
          return this.resolveStandardRef(l);
        };
        return { [o.every((l, d) => o.slice(d + 1).every((u) => Yl(l, u, a))) ? "oneOf" : "anyOf"]: o };
      }
      case "ZodRecord":
        return {
          type: "object",
          additionalProperties: this.toJson(r.valueType, i)
        };
      case "ZodLazy":
        return this.toJson(r.getter(), i);
      default:
        return Wh(e);
    }
  }
  /**
   * Converts an object schema, keeping the properties `keep` accepts. Its
   * `required` list follows the annotation, or else the property order.
   */
  objectSchema(e, n, i, r) {
    var y;
    const s = an(e);
    if (s.typeName !== "ZodObject")
      return this.toJson(e, r);
    const o = e.shape, a = {}, c = [];
    for (const [v, b] of Object.entries(o))
      i(v) && (a[v] = this.toJson(b, r), b.isOptional() || c.push(v));
    const l = { type: "object", properties: a }, d = (y = n.required) == null ? void 0 : y.filter((v) => c.includes(v)), u = c.filter((v) => !(d != null && d.includes(v)));
    c.length > 0 && (l.required = d ? [...d, ...u] : c);
    const f = s.unknownKeys, h = s.catchall, p = n.closure ?? (f === "strict" ? "additionalProperties" : "none");
    return h && an(h).typeName !== "ZodNever" ? l[p === "none" ? "additionalProperties" : p] = this.toJson(h, r) : p !== "none" && (l[p] = f === "passthrough"), l;
  }
}
function ss(t) {
  let e = t;
  for (let n = Oi(e); n; n = Oi(e))
    e = n;
  return e;
}
function Ds(t) {
  for (let e = t; e; e = Oi(e)) {
    const n = an(e).description;
    if (typeof n == "string")
      return n;
  }
}
function qh(t) {
  const e = Ds(t);
  return e !== void 0 && !e.startsWith("REF:") ? e : void 0;
}
function La(t) {
  for (let e = t; e; e = Oi(e)) {
    const n = an(e);
    if (n.typeName === "ZodDefault")
      return n.defaultValue();
  }
}
const Ua = {
  email: "email",
  url: "uri",
  uuid: "uuid",
  datetime: "date-time",
  date: "date",
  time: "time"
};
function zh(t) {
  const e = { type: "string" };
  for (const n of t.checks ?? [])
    n.kind === "regex" ? e.pattern = n.regex.source : n.kind === "min" ? e.minLength = n.value : n.kind === "max" ? e.maxLength = n.value : n.kind in Ua && (e.format = Ua[n.kind]);
  return e;
}
function Kh(t) {
  const e = t.checks ?? [], n = {
    type: e.some((i) => i.kind === "int") ? "integer" : "number"
  };
  for (const i of e)
    i.kind === "min" ? n[i.inclusive ? "minimum" : "exclusiveMinimum"] = i.value : i.kind === "max" && (n[i.inclusive ? "maximum" : "exclusiveMaximum"] = i.value);
  return n;
}
function Wh(t) {
  const e = Bt(t, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: qt
  });
  return delete e.$schema, delete e.definitions, delete e.$defs, e;
}
/*
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
const Yh = /* @__PURE__ */ new Set(["anyComponent", "anyFunction"]), Jl = ["theme", "themeSchema", "styles"];
function Ae(t) {
  return t === void 0 ? t : JSON.parse(JSON.stringify(t));
}
function ln(t) {
  if (typeof t == "object" && t !== null && !Object.isFrozen(t)) {
    Object.freeze(t);
    for (const e of Object.values(t))
      ln(e);
  }
  return t;
}
function Va(t) {
  return typeof t != "object" || t === null || Object.isFrozen(t) ? t : ln(Ae(t));
}
function ft(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Cr(t, e) {
  if (Array.isArray(t)) {
    for (const i of t)
      Cr(i, e);
    return;
  }
  if (!ft(t))
    return;
  const n = t.$ref;
  typeof n == "string" && n.startsWith("#/$defs/") && e.add(n.slice(8).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~"));
  for (const i of Object.values(t))
    Cr(i, e);
}
function js(t, e) {
  const n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const r of t)
    Cr(r, i);
  for (; i.size > 0; ) {
    const [r] = i;
    i.delete(r), !n.has(r) && (n.add(r), r in e && Cr(e[r], i));
  }
  return n;
}
function Fs(t, e) {
  const n = vr(t);
  if (!ft(n))
    return;
  const i = e ?? {};
  for (const r of js([n], i))
    if (!(r in i) && !Yh.has(r))
      return;
  return n;
}
function Za(t) {
  return typeof t.name == "string" && !("properties" in t);
}
function Hh(t, e, n, i) {
  if (!t)
    return t;
  const r = (d) => d.map((u) => Fs(u, t) ?? (Vt(u) ? u.jsonSchema : void 0)).filter((u) => u !== void 0), s = js(r(e), t), o = Object.keys(t).filter((d) => !s.has(d)), a = js([...r(n), i, ...o.map((d) => t[d])], t), c = {};
  let l = !1;
  for (const [d, u] of Object.entries(t))
    !s.has(d) || a.has(d) ? c[d] = u : l = !0;
  return l ? c : t;
}
function Ms(t, e, n = Rn) {
  if (Array.isArray(t)) {
    for (const i of t)
      Ms(i, e, n);
    return;
  }
  if (ft(t)) {
    if (typeof t.description == "string" && t.description.startsWith("REF:")) {
      const i = t.description.substring(4), r = i.indexOf("|"), s = r === -1 ? i : i.substring(0, r), o = r === -1 ? "" : i.substring(r + 1), a = t.default;
      for (const d of Object.keys(t))
        delete t[d];
      const c = s.split(/#\/(?:\$defs|definitions)\//)[1], l = c == null ? void 0 : c.split("/")[0];
      t.$ref = l === void 0 || s.startsWith("#") && e.has(l) ? s : `${n}#/$defs/${c}`, a !== void 0 && (t.default = a), o && (t.description = o);
      return;
    }
    for (const i of ["additionalProperties", "unevaluatedProperties"]) {
      const r = t[i];
      ft(r) && Object.keys(r).length === 0 && (t[i] = !0);
    }
    delete t.$schema;
    for (const i of Object.values(t))
      Ms(i, e, n);
  }
}
function Uo(t, e, n = Rn) {
  if (!t || typeof t != "object" || !("safeParse" in t))
    return { type: "object", properties: {} };
  const i = Bt(t, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: qt
  });
  return delete i.definitions, delete i.$defs, Ms(i, e, n), i;
}
function Jh(t) {
  if (t.type !== "object")
    return;
  const e = t.unevaluatedProperties ?? t.additionalProperties;
  delete t.additionalProperties, t.unevaluatedProperties = typeof e == "boolean" || ft(e) ? e : !1;
}
function Gh(t, e, n, i, r = Rn) {
  const s = Uo(e.schema, n, r), { component: o, id: a, ...c } = ft(s.properties) ? s.properties : {}, l = Array.isArray(s.required) ? s.required.filter((h) => h !== "component" && h !== "id") : [], d = s.unevaluatedProperties ?? s.additionalProperties, u = i ? d === !0 ? !0 : void 0 : typeof d == "boolean" || ft(d) ? d : !1, f = {
    type: "object",
    properties: { component: { const: t }, ...c },
    required: ["component", ...l],
    ...u !== void 0 ? { unevaluatedProperties: u } : {}
  };
  return e.allowedParents && e.allowedParents.length > 0 && (f.allowedParents = [...e.allowedParents]), e.allowedChildren && e.allowedChildren.length > 0 && (f.allowedChildren = [...e.allowedChildren]), e.metadata !== void 0 && (f.metadata = Ae(e.metadata)), f;
}
function Ba(t, e, n, i, r, s = Rn, o) {
  const a = Uo(e.schema, n, s), c = Vt(e) ? e.explicitAllowedCallers : e.allowedCallers, l = Vt(e) ? e.explicitRequiresUserActivation : e.requiresUserActivation;
  if (r)
    return {
      name: t,
      ...e.description ? { description: e.description } : {},
      returnType: e.returnType,
      parameters: a,
      ...c ? { allowedCallers: c } : {},
      ...l !== void 0 ? { requiresUserActivation: l } : {}
    };
  Jh(a);
  const d = cn(a, o), u = { type: "object" };
  return e.description && (u.description = e.description), i ? (u.returnType = e.returnType, c && (u.allowedCallers = c), l !== void 0 && (u.requiresUserActivation = l), u.properties = { "@call": { const: t }, args: a }, u.required = d ? ["@call", "args"] : ["@call"], u) : (c && (u.allowedCallers = c), l !== void 0 && (u.requiresUserActivation = l), u.properties = { call: { const: t }, args: a, returnType: { const: e.returnType } }, u.required = d ? ["call", "args"] : ["call"], u.unevaluatedProperties = !1, u);
}
function Xh(t, e, n = Rn) {
  const i = Uo(t, e, n);
  return {
    type: "object",
    properties: ft(i.properties) ? i.properties : {},
    ...Array.isArray(i.required) && i.required.length > 0 ? { required: i.required } : {},
    additionalProperties: i.additionalProperties !== void 0 ? i.additionalProperties : !0
  };
}
const Gl = { not: {} };
function Xl(t) {
  const e = [...t].map((n) => ({ $ref: `#/components/${ed(n)}` }));
  return e.length === 0 ? { ...Gl } : { oneOf: e, discriminator: { propertyName: "component" } };
}
function Ql(t) {
  const e = [...t].map((n) => ({ $ref: `#/functions/${ed(n)}` }));
  return e.length === 0 ? { ...Gl } : { oneOf: e };
}
function ed(t) {
  return t.replace(/~/g, "~0").replace(/\//g, "~1");
}
const qa = /* @__PURE__ */ new WeakMap();
function td(t) {
  let e = qa.get(t);
  return e || (e = Qh(t), qa.set(t, e)), e;
}
function Qh(t) {
  var d;
  const e = new Hl(t.protocolVersion, t.commonTypesUri), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const [u, f] of t.components) {
    if (vr(f) || !Zh(f.schema))
      continue;
    const { schema: h, catalogDefs: p } = e.componentSchema(u, f.schema, f.allowedParents, f.allowedChildren);
    f.metadata !== void 0 && (h.metadata = Ae(f.metadata)), i.set(u, ln(h));
    for (const [y, v] of p)
      n.set(y, v);
  }
  for (const u of t.defModels ?? []) {
    const f = (d = _i(u)) == null ? void 0 : d.defName;
    if (f === void 0)
      throw new Error("A catalog definition model must be named with specDef().");
    n.set(f, u);
  }
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const [u, f] of t.functions)
    !vr(f) && Bh(f.schema) && (s.set(u, f), e.toJson(f.schema, n));
  const o = { ...t.defs }, a = /* @__PURE__ */ new Set();
  for (; [...n.keys()].some((u) => !a.has(u) && !(u in o)); )
    for (const [u, f] of [...n])
      a.has(u) || u in o || (a.add(u), o[u] = e.defSchema(f, n));
  const c = { ...t.extensionFields };
  if (t.themeLocation === "styles" && t.themeSchema && !nd(t)) {
    const u = e.defSchema(t.themeSchema);
    c.styles = ft(u.properties) ? u.properties : {};
  }
  const l = /* @__PURE__ */ new Map();
  for (const [u, f] of t.components)
    l.set(u, i.get(u) ?? Fs(f, o));
  for (const [u, f] of t.functions) {
    const h = Fs(f, o);
    r.set(u, h ?? (s.has(u) ? ln(e.functionSchema(u, f, o, n)) : void 0));
  }
  return {
    components: l,
    functions: r,
    defs: ln(o),
    extensionFields: ln(c)
  };
}
function nd(t) {
  var e;
  return ft((e = t.defs) == null ? void 0 : e.theme) || Jl.some((n) => {
    var i;
    return ((i = t.extensionFields) == null ? void 0 : i[n]) !== void 0;
  });
}
function ep(t) {
  const e = B(t.protocolVersion, "1.0"), n = td(t), i = new Set(Object.keys(n.defs)), r = {};
  t.schemaUri !== void 0 && (r.$schema = t.schemaUri), t.schemaId !== void 0 && (r.$id = t.schemaId), typeof t.declaredProtocolVersion == "string" ? r.protocolVersion = t.declaredProtocolVersion : t.declaredProtocolVersion === void 0 && (r.protocolVersion = Se(t.protocolVersion) ?? t.protocolVersion), t.title !== void 0 && (r.title = t.title), t.description !== void 0 && (r.description = t.description), t.declaresCatalogId !== !1 && (r.catalogId = t.id), t.instructions !== void 0 && (r.instructions = t.instructions);
  const s = t.commonTypesUri ?? Rn;
  if (t.declaresComponents !== !1 || t.components.size > 0) {
    const u = {};
    for (const [f, h] of t.components) {
      const p = n.components.get(f);
      u[f] = p ? Ae(p) : Gh(f, h, i, e, s);
    }
    r.components = u;
  }
  const o = [...t.functions].filter(([u, f]) => vr(f) !== void 0 || !u.startsWith("@")), a = o.map(([u]) => u);
  if (t.functionsLayout === "list")
    r.functions = o.map(([u, f]) => {
      const h = n.functions.get(u);
      return h && Za(h) ? Ae(h) : Ba(u, f, i, e, !0, s, n.defs);
    });
  else if (t.functionsLayout === "map" || o.length > 0) {
    const u = {};
    for (const [f, h] of o) {
      const p = n.functions.get(f);
      u[f] = p && !Za(p) ? Ae(p) : Ba(f, h, i, e, !1, s, n.defs);
    }
    r.functions = u;
  }
  for (const [u, f] of Object.entries(n.extensionFields))
    u in r || (r[u] = Ae(f));
  const c = Ae({ ...n.defs });
  (t.themeLocation ?? (e ? void 0 : "defs")) === "defs" && t.themeSchema && !nd(n) && (c.theme = _i(t.themeSchema) ? new Hl(t.protocolVersion, t.commonTypesUri).defSchema(t.themeSchema) : Xh(t.themeSchema, i, s));
  const d = t.unions ?? {
    anyComponent: e || t.components.size > 0,
    anyFunction: e || a.length > 0
  };
  if (d.anyComponent && !("anyComponent" in c)) {
    const u = c.anyFunction;
    u !== void 0 && delete c.anyFunction, c.anyComponent = Xl(t.components.keys()), u !== void 0 && (c.anyFunction = u);
  }
  return d.anyFunction && !("anyFunction" in c) && (c.anyFunction = Ql(a)), (t.defs !== void 0 || Object.keys(c).length > 0) && (r.$defs = c), r;
}
const tp = "0.9";
function Kr(t, e) {
  if (!e.startsWith("#/"))
    return;
  const n = e.slice(2).split("/").map((r) => r.replace(/~1/g, "/").replace(/~0/g, "~"));
  let i = t;
  for (const r of n)
    if (i && typeof i == "object" && r in i)
      i = i[r];
    else
      return;
  return typeof i == "object" && i !== null ? i : void 0;
}
function id(t) {
  const e = t.split(/#\/(?:\$defs|definitions)\//)[1];
  return e && Object.hasOwn(yr, e) ? yr[e] : void 0;
}
function np(t) {
  return t.length === 0 ? le() : t.every((e) => typeof e == "string") ? R(t) : t.length === 1 ? we(t[0]) : z(t.map((e) => we(e)));
}
function Ti(t) {
  return t === null || typeof t != "object" ? JSON.stringify(t) : Array.isArray(t) ? `[${t.map(Ti).join(",")}]` : `{${Object.keys(t).sort().map((i) => `${JSON.stringify(i)}:${Ti(t[i])}`).join(",")}}`;
}
function We(t, e, n, i, r) {
  let s = t;
  if (e.not && typeof e.not == "object") {
    const o = Ht(e.not, n, new Set(i), r);
    s = Pr((a, c) => (o.safeParse(a).success && c.addIssue({
      code: C.custom,
      message: 'Value matched prohibited "not" schema'
    }), a), s);
  }
  return e.default !== void 0 && (s = s.default(e.default)), typeof e.description == "string" && (s = s.describe(e.description)), s;
}
function ip(t, e, n, i, r) {
  const s = id(t);
  if (s) {
    const o = t.split(/#\/(?:\$defs|definitions)\//)[1], a = typeof e.description == "string" ? `REF:common_types.json#/$defs/${o}|${e.description}` : s.description;
    return a ? s.describe(a) : s;
  }
  if (n && t.startsWith("#/")) {
    const o = Kr(n, t);
    if (!o)
      return le().superRefine((c, l) => {
        l.addIssue({
          code: C.custom,
          message: `Unresolvable schema reference: '${t}'`
        });
      });
    if (i.has(t)) {
      let c = r.get(t);
      return Gn(() => (c || (c = r.get(t) ?? Ht(o, n, /* @__PURE__ */ new Set([t]), r), r.set(t, c)), c));
    }
    let a = r.get(t);
    if (!a) {
      const c = new Set(i);
      c.add(t), a = Ht(o, n, c, r), r.set(t, a);
    }
    return typeof e.description == "string" && (a = a.describe(e.description)), a;
  }
}
function rp(t, e, n, i) {
  const r = Array.isArray(t.oneOf), o = (t.oneOf || t.anyOf).filter((f) => typeof f == "object" && f !== null);
  if (o.length === 0)
    return;
  const a = o.find((f) => Array.isArray(f.enum)), c = o.some((f) => typeof f.$ref == "string" && f.$ref.includes("DataBinding")), l = o.map((f) => Ht(f, e, new Set(n), i));
  let d;
  if (l.length === 1)
    d = l[0];
  else {
    const f = [l[0], l[1], ...l.slice(2)];
    d = r ? Uh(f) : z(f);
  }
  t.default !== void 0 && (d = d.default(t.default));
  const u = (typeof t.description == "string" ? t.description : void 0) || (a && c ? "REF:common_types.json#/$defs/DynamicString" : void 0);
  return u ? d.describe(u) : d;
}
function sp(t, e, n, i) {
  const s = t.allOf.filter((c) => typeof c == "object" && c !== null);
  if (s.length === 0)
    return;
  if (e) {
    const c = Sr(t, e, new Set(n), !1);
    if (c.length > 0) {
      const l = /* @__PURE__ */ new Set();
      for (const p of c)
        if (p.kind === "json" && Array.isArray(p.schema.required))
          for (const y of p.schema.required)
            typeof y == "string" && l.add(y);
      if (Array.isArray(t.required))
        for (const p of t.required)
          typeof p == "string" && l.add(p);
      const d = {};
      for (const p of c) {
        if (p.kind === "zod") {
          Object.assign(d, p.properties);
          continue;
        }
        const y = Wr(p.schema.properties || {}, l, !1, e, new Set(n), i);
        Object.assign(d, y);
      }
      const u = m(d), f = t.additionalProperties === !1 || t.unevaluatedProperties === !1 || c.some((p) => p.kind === "json" && (p.schema.additionalProperties === !1 || p.schema.unevaluatedProperties === !1)), h = Vo(u, [
        t,
        ...c.flatMap((p) => p.kind === "json" && p.schema !== t ? [p.schema] : [])
      ], f, e, n, i);
      return We(h, t, e, n, i);
    }
  }
  const o = s.map((c) => Ht(c, e, new Set(n), i));
  let a = o[0];
  for (let c = 1; c < o.length; c++)
    a = a.and(o[c]);
  return We(a, t, e, n, i);
}
function Ht(t, e, n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map()) {
  if (!t || typeof t != "object")
    return le();
  if (t instanceof M)
    return t;
  if (t.$ref && typeof t.$ref == "string") {
    const r = ip(t.$ref, t, e, n, i);
    if (r)
      return r;
  }
  if (Array.isArray(t.oneOf) || Array.isArray(t.anyOf)) {
    const r = rp(t, e, n, i);
    if (r)
      return r;
  }
  if (Array.isArray(t.allOf) && t.allOf.length > 0) {
    const r = sp(t, e, n, i);
    if (r)
      return r;
  }
  if (t.const !== void 0) {
    const r = we(t.const);
    return We(r, t, e, n, i);
  }
  if (Array.isArray(t.enum) && t.enum.length > 0) {
    const r = np(t.enum);
    return We(r, t, e, n, i);
  }
  if (t.type === "array") {
    const r = t.items && typeof t.items == "object" ? Ht(t.items, e, new Set(n), i) : le();
    let s = D(r);
    return typeof t.minItems == "number" && (s = s.min(t.minItems)), typeof t.maxItems == "number" && (s = s.max(t.maxItems)), t.uniqueItems === !0 && (s = s.refine((o) => new Set(o.map(Ti)).size === o.length, { message: "Array items must be unique" })), We(s, t, e, n, i);
  }
  switch (t.type) {
    case "string": {
      let r = g();
      if (typeof t.minLength == "number" && (r = r.min(t.minLength)), typeof t.maxLength == "number" && (r = r.max(t.maxLength)), typeof t.pattern == "string")
        try {
          r = r.regex(new RegExp(t.pattern, "u"));
        } catch {
        }
      return t.format === "uri" ? We(r.refine((s) => s.trim().length > 0 && !/\s/.test(s.trim()), "Invalid URI"), t, e, n, i) : We(r, t, e, n, i);
    }
    case "integer":
    case "number": {
      let r = t.type === "integer" ? L().int() : L();
      return typeof t.minimum == "number" && (r = r.min(t.minimum)), typeof t.maximum == "number" && (r = r.max(t.maximum)), typeof t.exclusiveMinimum == "number" && (r = r.gt(t.exclusiveMinimum)), typeof t.exclusiveMaximum == "number" && (r = r.lt(t.exclusiveMaximum)), typeof t.multipleOf == "number" && (r = r.multipleOf(t.multipleOf)), We(r, t, e, n, i);
    }
    case "boolean":
      return We(G(), t, e, n, i);
    case "object": {
      const r = t.properties, s = typeof t.patternProperties == "object" && t.patternProperties !== null;
      let o;
      if (typeof r == "object" && r !== null || s) {
        const a = Array.isArray(t.required) ? new Set(t.required.filter((d) => typeof d == "string")) : /* @__PURE__ */ new Set(), c = m(Wr(r ?? {}, a, !1, e, n, i)), l = t.additionalProperties === !1 || t.unevaluatedProperties === !1;
        o = Vo(c, [t], l, e, n, i);
      } else
        o = re(le());
      return We(o, t, e, n, i);
    }
    default:
      return We(le(), t, e, n, i);
  }
}
function rd(t) {
  return t === "id" || t === "component" || t === "@catalogId";
}
function op(t, e, n) {
  if (!Object.hasOwn(t, "id") || !wt(n))
    return !1;
  switch (e) {
    case "catalogId":
      return n.type === "string";
    case "metadata": {
      const i = n.properties;
      if (n.type !== "object" || !wt(i))
        return !1;
      const r = Object.keys(i);
      return r.length === 1 && r[0] === "extensions";
    }
    default:
      return !1;
  }
}
function Wr(t, e, n = !1, i, r, s = /* @__PURE__ */ new Map()) {
  const o = {};
  for (const [a, c] of Object.entries(t)) {
    if (n && rd(a))
      continue;
    const l = Ht(typeof c == "object" && c !== null ? c : {}, i, r ? new Set(r) : /* @__PURE__ */ new Set(), s);
    if (!e.has(a)) {
      o[a] = l instanceof Bn ? l : l.optional();
      continue;
    }
    l.safeParse(void 0).success ? o[a] = Pr((d, u) => (d === void 0 && u.addIssue({ code: C.custom, message: "Required" }), d), l) : o[a] = l;
  }
  for (const [a, c] of Object.entries(t))
    Object.hasOwn(o, a) && op(t, a, c) && on(o[a]);
  return o;
}
function Vo(t, e, n, i, r, s = /* @__PURE__ */ new Map()) {
  const o = [];
  for (const c of new Set(e)) {
    const l = c.patternProperties;
    if (!(!l || typeof l != "object" || Array.isArray(l)))
      for (const [d, u] of Object.entries(l)) {
        let f;
        try {
          f = new RegExp(d, "u");
        } catch {
          continue;
        }
        o.push({
          regex: f,
          schema: Ht(typeof u == "object" && u !== null ? u : {}, i, r ? new Set(r) : /* @__PURE__ */ new Set(), s)
        });
      }
  }
  if (o.length === 0)
    return n ? t.strict() : t.passthrough();
  const a = new Set(Object.keys(t.shape));
  return t.passthrough().superRefine((c, l) => {
    const d = [];
    for (const [u, f] of Object.entries(c)) {
      if (a.has(u))
        continue;
      let h = !1;
      for (const { regex: p, schema: y } of o) {
        if (!p.test(u))
          continue;
        h = !0;
        const v = y.safeParse(f);
        if (!v.success)
          for (const b of v.error.issues)
            l.addIssue({
              code: C.custom,
              message: b.message,
              path: [u, ...b.path]
            });
      }
      !h && n && d.push(u);
    }
    d.length > 0 && l.addIssue({ code: C.unrecognized_keys, keys: d });
  });
}
function ap(t) {
  const e = {};
  for (const [n, i] of Object.entries(Zr.shape)) {
    if (!t && n.startsWith("@"))
      continue;
    const r = n.replace(/^@/, "");
    r === "id" || r === "catalogId" || r === "metadata" && !t || (e[n] = on(i));
  }
  return e;
}
function Sr(t, e, n = /* @__PURE__ */ new Set(), i = !1) {
  if (!t || typeof t != "object")
    return [];
  const r = [], s = [], o = [];
  if (Array.isArray(t.allOf)) {
    for (const c of t.allOf)
      if (!(!c || typeof c != "object"))
        if (typeof c.$ref == "string") {
          const l = c.$ref;
          if (l.includes("common_types.json") && l.includes("ComponentCommon"))
            r.push({ kind: "zod", properties: ap(i) });
          else if (l.startsWith("#/")) {
            if (!n.has(l)) {
              n.add(l);
              const d = Kr(e, l);
              d && s.push(...Sr(d, e, n, i));
            }
          } else {
            const d = id(l);
            if (d instanceof oe) {
              const u = {};
              for (const [f, h] of Object.entries(d.shape))
                !i && f.startsWith("@") || (u[f] = on(h));
              r.push({ kind: "zod", properties: u });
            }
          }
        } else
          o.push(...Sr(c, e, n, i));
  }
  const a = [...r, ...s, ...o];
  return t.properties && a.push({ kind: "json", schema: t }), a;
}
function sd(t, e, n = !0, i = /* @__PURE__ */ new Map(), r = !1) {
  const s = {}, o = Sr(t, e, void 0, r), a = /* @__PURE__ */ new Set();
  for (const d of o)
    d.kind === "json" && Array.isArray(d.schema.required) && d.schema.required.forEach((u) => {
      typeof u == "string" && a.add(u);
    });
  for (const d of o) {
    if (d.kind === "zod") {
      for (const [f, h] of Object.entries(d.properties))
        n && rd(f) || (s[f] = h);
      continue;
    }
    const u = Wr(d.schema.properties || {}, a, n, e, void 0, i);
    Object.assign(s, u);
  }
  const c = m(s);
  return t.unevaluatedProperties === !0 || typeof t.unevaluatedProperties == "object" && t.unevaluatedProperties !== null || t.additionalProperties === !0 || typeof t.additionalProperties == "object" && t.additionalProperties !== null ? c.passthrough() : c.strict();
}
function Yr(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return !1;
  const e = t;
  return Object.keys(e).length > 0 && e.properties === void 0 && typeof e.type != "string" && !("$ref" in e) && !("allOf" in e) && !("oneOf" in e) && !("anyOf" in e) && !("not" in e) && Object.values(e).every((n) => n !== null && (typeof n == "object" || typeof n == "boolean"));
}
function za(t) {
  return t.unevaluatedProperties === !0 || typeof t.unevaluatedProperties == "object" && t.unevaluatedProperties !== null || t.additionalProperties === !0 || typeof t.additionalProperties == "object" && t.additionalProperties !== null;
}
function Ps(t, e, n = /* @__PURE__ */ new Set()) {
  const i = {
    schemas: [],
    hasUnresolvable: !1
  };
  if (!t || typeof t != "object" || Array.isArray(t))
    return i;
  if (Yr(t))
    return i.schemas.push({
      type: "object",
      properties: t
    }), i;
  if (typeof t.$ref == "string") {
    const s = t.$ref;
    if (s.startsWith("#/")) {
      if (!e)
        i.hasUnresolvable = !0;
      else if (!n.has(s)) {
        n.add(s);
        const o = Kr(e, s);
        if (o) {
          const a = Ps(o, e, n);
          i.schemas.push(...a.schemas), a.hasUnresolvable && (i.hasUnresolvable = !0);
        } else
          i.hasUnresolvable = !0;
      }
    } else
      i.hasUnresolvable = !0;
  }
  if (Array.isArray(t.allOf)) {
    for (const s of t.allOf)
      if (s && typeof s == "object" && !Array.isArray(s)) {
        const o = Ps(s, e, n);
        i.schemas.push(...o.schemas), o.hasUnresolvable && (i.hasUnresolvable = !0);
      }
  }
  const r = od(t.anyOf);
  return (Array.isArray(t.anyOf) && !r || Array.isArray(t.oneOf)) && (i.hasUnresolvable = !0), (t.properties || t.required || r || t.patternProperties || t.additionalProperties !== void 0 || t.unevaluatedProperties !== void 0) && i.schemas.push(t), i;
}
function od(t) {
  if (!Array.isArray(t) || t.length === 0)
    return;
  const e = [];
  for (const n of t) {
    if (!wt(n))
      return;
    const i = Object.keys(n);
    if (i.length !== 1 || i[0] !== "required" || !Array.isArray(n.required))
      return;
    const r = n.required.filter((s) => typeof s == "string");
    if (r.length === 0 || r.length !== n.required.length)
      return;
    e.push(r);
  }
  return e;
}
function xr(t, e, n = /* @__PURE__ */ new Map()) {
  const i = Ps(t, e), r = /* @__PURE__ */ new Set();
  for (const d of i.schemas)
    if (Array.isArray(d.required))
      for (const u of d.required)
        typeof u == "string" && r.add(u);
  const s = {};
  for (const d of i.schemas)
    if (d.properties && typeof d.properties == "object" && !Array.isArray(d.properties)) {
      const u = Wr(d.properties, r, !1, e, void 0, n);
      Object.assign(s, u);
    }
  const o = m(s), a = i.hasUnresolvable || i.schemas.some(za) || za(t), c = [t, ...i.schemas.filter((d) => d !== t)];
  let l = Vo(o, c, !a, e, void 0, n);
  for (const d of c) {
    const u = od(d.anyOf);
    if (u) {
      const f = u.map((h) => h.map((p) => `'${p}'`).join("+")).join(", ");
      l = l.refine((h) => wt(h) && u.some((p) => p.every((y) => h[y] !== void 0)), { message: `At least one of ${f} must be provided.` });
    }
  }
  return l;
}
function Zo(t) {
  return typeof t == "object" && t !== null && typeof t.safeParse == "function";
}
function cp(t) {
  const e = /* @__PURE__ */ new Set(), n = (i) => {
    const r = i == null ? void 0 : i._def;
    switch (r == null ? void 0 : r.typeName) {
      case "ZodObject": {
        const s = typeof i.shape == "function" ? i.shape() : i.shape;
        if (s && typeof s == "object")
          for (const o of Object.keys(s))
            e.add(o);
        return;
      }
      case "ZodEffects":
        n(r.schema);
        return;
      case "ZodOptional":
      case "ZodNullable":
      case "ZodDefault":
      case "ZodCatch":
      case "ZodReadonly":
        n(r.innerType);
        return;
      case "ZodBranded":
        n(r.type);
        return;
      case "ZodPipeline":
        n(r.in), n(r.out);
        return;
      case "ZodIntersection":
        n(r.left), n(r.right);
        return;
      case "ZodUnion":
      case "ZodDiscriminatedUnion":
        for (const s of r.options)
          n(s);
        return;
      default:
        return;
    }
  };
  return n(t), e;
}
function Ir(t, e) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return [];
  const n = t, i = [], r = /* @__PURE__ */ new Set(), s = (o) => {
    if (!o || typeof o != "object" || Array.isArray(o))
      return;
    const a = o;
    if (typeof a.$ref == "string" && e && a.$ref.startsWith("#/") && !r.has(a.$ref)) {
      r.add(a.$ref);
      const c = Kr(e, a.$ref);
      c && s(c);
    }
    a.properties && typeof a.properties == "object" && a.properties !== null && !Array.isArray(a.properties) && i.push(...Object.keys(a.properties));
    for (const c of [a.allOf, a.anyOf, a.oneOf])
      if (Array.isArray(c))
        for (const l of c)
          s(l);
  };
  return n.properties && typeof n.properties == "object" && n.properties !== null && !Array.isArray(n.properties) || Array.isArray(n.allOf) || Array.isArray(n.anyOf) || Array.isArray(n.oneOf) || typeof n.$ref == "string" ? (s(n), i) : Yr(n) ? Object.keys(n) : [];
}
function lp(t, e, n, i = !1) {
  const r = [];
  if (!t)
    return r;
  const s = /* @__PURE__ */ new Map(), o = (c, l) => {
    if (i) {
      qn(c, `function identifier: '${c}'`);
      for (const d of l)
        qn(d, `argument identifier: '${d}' in function '${c}'`);
    }
  }, a = (c) => {
    if (i && c.requiresUserActivation === !0 && c.allowedCallers !== void 0 && c.allowedCallers !== "rendererOnly")
      throw new te(`Function '${c.name}' declares requiresUserActivation=true with allowedCallers='${c.allowedCallers}'; requiresUserActivation=true requires allowedCallers='rendererOnly'.`);
  };
  if (Array.isArray(t)) {
    for (const c of t)
      if (c && typeof c == "object" && typeof c.name == "string") {
        const l = Ir(c.parameters, e);
        o(c.name, l);
        const d = new Ia(c.name, c, (u) => u.parameters && typeof u.parameters == "object" ? xr(u.parameters, e, s) : re(le()));
        if (a(d), n && !n.has(c.name))
          continue;
        r.push(d);
      }
    return r;
  }
  if (typeof t == "object" && t !== null)
    for (const [c, l] of Object.entries(t)) {
      const u = Ka(l && typeof l == "object" ? l : {}), f = Ir(u, e);
      if (o(c, f), !l || typeof l != "object")
        continue;
      const h = new Ia(c, l, (p) => {
        const y = Ka(p);
        return y ? xr(y, e, s) : re(le());
      });
      a(h), !(n && !n.has(c)) && r.push(h);
    }
  return r;
}
function Ka(t) {
  let e = t.properties && typeof t.properties == "object" && t.properties !== null && !Array.isArray(t.properties) ? t.properties : void 0;
  if (!(e != null && e.args) && Array.isArray(t.allOf))
    for (const i of t.allOf)
      i && typeof i == "object" && !Array.isArray(i) && i.properties && typeof i.properties == "object" && i.properties !== null && !Array.isArray(i.properties) && (e = {
        ...e,
        ...i.properties
      });
  let n = (e == null ? void 0 : e.args) ?? t.args ?? t.parameters;
  return !n && e && !("call" in e) && !("@call" in e) && !("function" in e) ? n = t : Yr(n) && (n = {
    type: "object",
    properties: n,
    required: t.required,
    additionalProperties: t.additionalProperties
  }), n && typeof n == "object" && !Array.isArray(n) ? n : void 0;
}
function Wa(t, e) {
  if (!Array.isArray(t))
    return;
  const n = /* @__PURE__ */ new Set();
  for (const i of t)
    if (typeof (i == null ? void 0 : i.$ref) == "string" && i.$ref.startsWith(e)) {
      const s = i.$ref.slice(e.length).replace(/~([01])/g, (o, a) => a === "1" ? "/" : "~");
      n.add(s);
    }
  return n;
}
function dp(t, e, n, i) {
  const r = [], s = /* @__PURE__ */ new Map();
  for (const [o, a] of Object.entries(t)) {
    const c = a || {};
    if (n) {
      qn(o, `component identifier: '${o}'`);
      const l = c.properties;
      if (l && typeof l == "object")
        for (const u of Object.keys(l))
          qn(u, `property identifier: '${u}' in component '${o}'`);
      const d = c.metadata;
      if (d !== void 0)
        try {
          Wn(d);
        } catch (u) {
          throw new te(u instanceof Error ? u.message : String(u));
        }
    }
    i && !i.has(o) || r.push(new Qf(o, c, (l) => sd(l, e, !0, s, n)));
  }
  return r;
}
function up(t, e) {
  const n = t.theme ?? t.themeSchema ?? t.styles ?? (e == null ? void 0 : e.theme);
  if (n && typeof n == "object") {
    const i = n, r = "properties" in i || "allOf" in i || i.type === "object" ? i : { type: "object", properties: i }, s = sd(r, t, !1);
    return r.additionalProperties === !1 || r.unevaluatedProperties === !1 ? s : s.passthrough();
  }
}
function fp(t) {
  if (t.startsWith("#"))
    return !0;
  const e = t.indexOf("#"), n = e === -1 ? t : t.slice(0, e);
  return n === "catalog.json" ? !0 : n.split("/").pop() === "common_types.json";
}
function hp(t) {
  return t.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Ls(t, e) {
  if (Array.isArray(t)) {
    t.forEach((n, i) => Ls(n, `${e}/${i}`));
    return;
  }
  if (wt(t))
    for (const [n, i] of Object.entries(t)) {
      const r = `${e}/${hp(n)}`;
      if (n === "$ref" && typeof i == "string" && !fp(i))
        throw new te(`Unsupported external $ref '${i}' at ${r}: a v1.0 catalog may only reference its own components and functions (#/...) or common_types.json.`);
      Ls(i, r);
    }
}
function pp(t, e, n) {
  const i = Ae(t), r = n ?? i.catalogId ?? i.$id ?? i.id;
  if (!r || typeof r != "string")
    throw new Error("Catalog ID must be specified via catalog metadata ('catalogId' or '$id').");
  const s = i.$defs, o = s == null ? void 0 : s.anyComponent, a = Wa(o == null ? void 0 : o.oneOf, "#/components/"), c = e ?? i.protocolVersion ?? tp, l = B(c, "1.0");
  l && Ls(i, "");
  const d = i.components ?? {}, u = dp(d, i, l, a), f = s == null ? void 0 : s.anyFunction, h = Wa(f == null ? void 0 : f.oneOf, "#/functions/"), p = lp(i.functions, i, h, l), y = up(i, s);
  return ln(i), {
    id: r,
    protocolVersion: c,
    components: u,
    functions: p,
    themeSchema: y,
    ...yp(i, u, p)
  };
}
const Ya = {
  $schema: "schemaUri",
  $id: "schemaId",
  title: "title",
  description: "description",
  instructions: "instructions"
}, mp = /* @__PURE__ */ new Set(["protocolVersion", "catalogId", "components"]);
function wt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ha(t, e) {
  return Ti(t) === Ti(e);
}
function yp(t, e, n) {
  const i = {}, r = {};
  for (const [s, o] of Object.entries(t))
    if (s in Ya && typeof o == "string")
      i[Ya[s]] = o;
    else if (s === "protocolVersion" && typeof o == "string")
      i.declaredProtocolVersion = o;
    else if (s === "functions" && (Array.isArray(o) || wt(o)))
      i.functionsLayout = Array.isArray(o) ? "list" : "map";
    else if (s === "$defs" && wt(o)) {
      const a = Ha(o.anyComponent, Xl(e.map((d) => d.name))), c = Ha(o.anyFunction, Ql(n.map((d) => d.name)));
      i.unions = { anyComponent: a, anyFunction: c };
      const l = {};
      for (const [d, u] of Object.entries(o))
        d === "anyComponent" && a || d === "anyFunction" && c || (l[d] = u);
      i.defs = Object.freeze(l);
    } else (!mp.has(s) || s === "components" && !wt(o)) && (r[s] = o);
  return i.declaredProtocolVersion ?? (i.declaredProtocolVersion = null), i.declaresCatalogId = typeof t.catalogId == "string", i.declaresComponents = wt(t.components), i.unions ?? (i.unions = { anyComponent: !1, anyFunction: !1 }), Object.keys(r).length > 0 && (i.extensionFields = Object.freeze(r)), i;
}
var ad;
const Us = Symbol("AgentFunction.fromApi"), cd = Symbol("AgentFunction.boundDefs");
class bi {
  /**
   * Initializes a new `rendererOnly` agent function.
   *
   * @param init The function's name, handler and signature.
   * @throws {TypeError} If `handler` is not callable.
   */
  constructor(e) {
    if (this[ad] = !0, typeof (e == null ? void 0 : e.handler) != "function")
      throw new TypeError(`Agent function '${(e == null ? void 0 : e.name) ?? ""}' requires a callable handler.`);
    const n = e[Us], i = e[cd];
    this.name = e.name, this.returnType = e.returnType ?? "any", this.schema = i ? i.resolvedSchema : gp(e.schema), e.schema !== void 0 && !Zo(e.schema) && (this.jsonSchema = e.schema, this.declaredParameterNames = i ? i.declaredParameterNames : Ir(e.schema, e.schema)), this.boundCatalogDefs = i == null ? void 0 : i.catalogDefs, this.handler = e.handler, this.explicitAllowedCallers = n == null ? void 0 : n.allowedCallers, this.allowedCallers = (n == null ? void 0 : n.allowedCallers) ?? "rendererOnly", this.explicitRequiresUserActivation = e.requiresUserActivation, this.requiresUserActivation = e.requiresUserActivation ?? !1, this.description = e.description, this.declaration = n == null ? void 0 : n.declaration;
  }
  /**
   * Binds an agent-side `handler` to a function a catalog declares (for
   * example, an entry from `Catalog.fromJson(doc).functions`).
   *
   * Keeps the declaration's signature, `allowedCallers` and JSON Schema
   * definition, so `Catalog.toJson()` continues to emit the authored catalog
   * document unchanged, and records `declaration` so
   * `catalog.copyWith({agentFunctions: [...]})` replaces the declaration in
   * place. That catalog must declare `api`.
   *
   * @param api Existing schema-only function declaration.
   * @param handler Agent-side execution callback.
   * @returns A new `AgentFunction` wrapping `api`.
   * @throws {TypeError} If `api` is already an `AgentFunction` or `handler` is not callable.
   * @throws {A2uiCatalogError} If `api` is `agentOnly`, which a renderer
   *   never calls, or requires user activation without being `rendererOnly`.
   */
  static fromApi(e, n) {
    if (Vt(e))
      throw new TypeError(`Function '${e.name}' is already an agent function.`);
    if (e.allowedCallers === "agentOnly")
      throw new te(`Function '${e.name}' is agentOnly, so a renderer never calls it and it can't be an agent function.`);
    if (e.requiresUserActivation === !0 && e.allowedCallers !== void 0 && e.allowedCallers !== "rendererOnly")
      throw new te(`Function '${e.name}' requires user activation, so its allowedCallers must be rendererOnly, not ${e.allowedCallers}.`);
    const i = {
      name: e.name,
      returnType: e.returnType,
      schema: e.schema,
      handler: n,
      requiresUserActivation: e.requiresUserActivation,
      description: e.description,
      [Us]: { declaration: e, allowedCallers: e.allowedCallers }
    }, r = new bi(i);
    return Ol(e, r), r;
  }
  /**
   * Returns a copy of this agent function bound to a different handler, with
   * the same name, signature, `allowedCallers` and description: for example,
   * to swap in a test double, or a handler for one session. One built with
   * `fromApi` is rebuilt from the same declaration, so it still replaces that
   * declaration in its catalog.
   *
   * @param handler The new agent-side execution callback.
   * @returns A new `AgentFunction`.
   * @throws {TypeError} If `handler` is not callable.
   */
  withHandler(e) {
    return this.declaration !== void 0 ? bi.fromApi(this.declaration, e) : new bi({
      name: this.name,
      returnType: this.returnType,
      schema: this.jsonSchema ?? this.schema,
      handler: e,
      requiresUserActivation: this.explicitRequiresUserActivation,
      description: this.description
    });
  }
}
ad = _l;
function gp(t) {
  return t === void 0 ? re(le()) : Zo(t) ? t : typeof t == "object" && t !== null && !Array.isArray(t) ? Object.keys(t).length === 0 ? re(le()) : xr(t, t) : re(le());
}
function ld(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function bp(t, e) {
  const n = ld(t.$defs) ? t.$defs : void 0, i = /* @__PURE__ */ new Set(), r = (s) => {
    if (typeof s != "object" || s === null || i.has(s))
      return !1;
    if (i.add(s), Array.isArray(s))
      return s.some(r);
    const o = s;
    if (typeof o.$ref == "string" && o.$ref.startsWith("#/$defs/")) {
      const a = o.$ref.slice(8).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~");
      if (a in e && !(n && a in n))
        return !0;
    }
    for (const a of Object.values(o))
      if (r(a))
        return !0;
    return !1;
  };
  return r(t);
}
function vp(t, e) {
  const n = t.jsonSchema;
  if (n === void 0 || t.boundCatalogDefs === e)
    return t;
  const i = e !== void 0 && Object.keys(e).length > 0 && bp(n, e);
  if (!i && t.boundCatalogDefs === void 0)
    return t;
  const r = ld(n.$defs) ? n.$defs : void 0, s = i ? {
    ...n,
    $defs: { ...e, ...r }
  } : { ...n }, o = Object.keys(n).length === 0 ? re(le()) : xr(n, s), a = Ir(n, s), c = {
    name: t.name,
    returnType: t.returnType,
    schema: n,
    handler: t.handler,
    requiresUserActivation: t.explicitRequiresUserActivation,
    description: t.description,
    ...t.declaration !== void 0 ? {
      [Us]: {
        declaration: t.declaration,
        allowedCallers: t.explicitAllowedCallers
      }
    } : {},
    [cd]: {
      catalogDefs: i ? e : void 0,
      resolvedSchema: o,
      declaredParameterNames: a
    }
  }, l = new bi(c);
  return Ol(t, l), l;
}
/*
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
function Ap(t, e) {
  return e != null && e.standardDefs ? e.standardDefs : Wl((e == null ? void 0 : e.protocolVersion) ?? t.protocolVersion);
}
const Bo = /^[^#]+#\/(?:\$defs|definitions)\/([^/]+)(\/.*)?$/;
function dd(t) {
  const e = Bo.exec(t);
  return e ? `#/$defs/${e[1]}${e[2] ?? ""}` : `#/$defs/${t.split("/").pop()}`;
}
function wp(t) {
  if (t.startsWith("#/$defs/"))
    return t.substring(8).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~");
}
function Cp(t) {
  if (typeof t.description != "string" || !t.description.startsWith("REF:"))
    return !1;
  const e = t.description.substring(4), n = e.indexOf("|"), i = n === -1 ? e : e.substring(0, n), r = n === -1 ? "" : e.substring(n + 1), s = t.default;
  for (const o of Object.keys(t))
    delete t[o];
  return t.$ref = i.startsWith("#") ? i : dd(i), s !== void 0 && (t.default = s), r && (t.description = r), !0;
}
function Sp(t, e = {}) {
  if (Array.isArray(t.allOf)) {
    const n = t.allOf.filter((r) => !(typeof r == "object" && r !== null && Object.keys(r).length === 0)), i = n.length === 1 ? n[0] : void 0;
    typeof i == "object" && i !== null && !Array.isArray(i) && Object.keys(i).every((r) => !(r in t) || r === "allOf") ? (delete t.allOf, Object.assign(t, i)) : n.length === 0 ? delete t.allOf : t.allOf = n;
  }
  e.stripAdditionalProperties ? (delete t.additionalProperties, delete t.unevaluatedProperties) : (t.additionalProperties && typeof t.additionalProperties == "object" && Object.keys(t.additionalProperties).length === 0 && (t.additionalProperties = !0), t.unevaluatedProperties && typeof t.unevaluatedProperties == "object" && Object.keys(t.unevaluatedProperties).length === 0 && (t.unevaluatedProperties = !0)), "$schema" in t && delete t.$schema;
}
function zt(t, e = /* @__PURE__ */ new Set(), n = {}) {
  if (typeof t != "object" || t === null || e.has(t))
    return;
  if (e.add(t), Array.isArray(t)) {
    for (const r of t)
      zt(r, e, n);
    return;
  }
  const i = t;
  if (!Cp(i)) {
    Sp(i, n);
    for (const r of Object.keys(i))
      zt(i[r], e, n);
  }
}
function Re(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
const xp = /* @__PURE__ */ new Set([
  "description",
  "title",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
]), Ip = /* @__PURE__ */ new Set(["id", "component", "catalogId", "@catalogId"]), ud = /* @__PURE__ */ new WeakSet(), _p = /* @__PURE__ */ new Set(["anyComponent", "anyFunction", "theme"]), Op = /^(?:([^#]*common_types\.json))?#\/\$defs\/([^/]+)(\/.*)?$/, Tp = /\/(ComponentCommon|Checkable)$/;
function Vs(t, e, n, i = "") {
  if (t.$ref = `#/$defs/${e}${i}`, i || t.description !== void 0)
    return;
  const r = n[e];
  Re(r) && typeof r.description == "string" && (t.description = r.description);
}
function Ri(t, e, n) {
  if (Array.isArray(t)) {
    for (const s of t)
      Ri(s, e, n);
    return;
  }
  if (!Re(t))
    return;
  const i = t.$ref, r = typeof i == "string" ? Op.exec(i) : null;
  if (r) {
    const [, s, o, a] = r;
    if (s !== void 0 || o in e) {
      if (n) {
        for (const c of Object.keys(t))
          c !== "$ref" && !xp.has(c) && delete t[c];
        Vs(t, o, e, a);
        return;
      }
      Vs(t, o, e, a);
    }
  }
  for (const s of Object.values(t))
    Ri(s, e, n);
}
function Rp(t, e) {
  if (!e.startsWith("#/"))
    return;
  let n = t;
  for (const i of e.substring(2).split("/")) {
    const r = i.replace(/~([01])/g, (s, o) => o === "1" ? "/" : "~");
    if (!Re(n) || !(r in n))
      return;
    n = n[r];
  }
  return n;
}
function Zs(t, e, n) {
  var a;
  const i = [], r = [], s = [];
  for (const c of Array.isArray(t.allOf) ? t.allOf : []) {
    if (!Re(c))
      continue;
    const l = c.$ref;
    if (typeof l != "string") {
      i.push(...Zs(c, e, n));
      continue;
    }
    const d = (a = Tp.exec(l)) == null ? void 0 : a[1], u = l.startsWith("#/") ? Rp(e.rootDoc, l) : void 0;
    if (d === void 0 && Re(u)) {
      n.has(l) || (n.add(l), r.push(...Zs(u, e, n)));
      continue;
    }
    const f = Bo.exec(l), h = d ?? (f && !f[2] ? f[1] : void 0), p = h !== void 0 ? e.standardDefs[h] : void 0;
    if (Re(p) && Re(p.properties)) {
      const y = {
        properties: Ae(p.properties),
        ...Array.isArray(p.required) ? { required: p.required } : {}
      };
      ud.add(y), s.push(y);
    }
  }
  const o = [...s, ...r, ...i];
  return ("properties" in t || "description" in t) && o.push(t), o;
}
function kp(t, e) {
  const n = Zs(t, e, /* @__PURE__ */ new Set());
  let i;
  const r = {}, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const l of n) {
    if (typeof l.description == "string" && (i = l.description), Re(l.properties) && (Object.assign(r, l.properties), !ud.has(l)))
      for (const d of Object.keys(l.properties))
        s.add(d);
    if (Array.isArray(l.required))
      for (const d of l.required)
        typeof d == "string" && o.add(d);
  }
  const a = (l) => Ip.has(l) && !(l === "catalogId" && s.has(l)), c = {};
  for (const [l, d] of Object.entries(r)) {
    if (a(l))
      continue;
    const u = Ae(d);
    Ri(u, e.standardDefs, !0), c[l] = u;
  }
  return {
    props: c,
    required: [...o].filter((l) => !a(l)).sort(),
    ...i !== void 0 ? { description: i } : {}
  };
}
function Ep(t, e) {
  const n = e.model.functions.get(t);
  if (!n)
    return;
  const i = Re(n.properties) ? n.properties : void 0, r = (i == null ? void 0 : i.args) ?? n.args ?? n.parameters;
  if (r !== void 0)
    return Re(r) ? Yr(r) ? {
      type: "object",
      properties: r,
      ...n.required !== void 0 ? { required: n.required } : {},
      ...n.additionalProperties !== void 0 ? { additionalProperties: n.additionalProperties } : {}
    } : r : {};
  const s = i && ("call" in i || "@call" in i || "function" in i);
  if (!i || s)
    return {};
  const { description: o, title: a, name: c, returnType: l, allowedCallers: d, requiresUserActivation: u, ...f } = n;
  return f;
}
function $p(t) {
  const e = Jl.map((n) => t.extensionFields[n]).find((n) => n !== void 0) ?? t.defs.theme;
  if (Re(e))
    return "properties" in e || "allOf" in e || e.type === "object" ? e : { type: "object", properties: e };
}
function Np(t) {
  return (Se(t.protocolVersion) ?? t.protocolVersion) === "0.8" || t.id.includes("v0_8") || t.id.includes("v0.8");
}
function Dp(t, e, n, i) {
  if (!t.themeSchema)
    return;
  const r = Np(t), s = $p(i.model);
  if (s) {
    const l = Ae({ ...s });
    !r && l.additionalProperties === void 0 && l.unevaluatedProperties === void 0 && (l.additionalProperties = !0), e.theme = l;
    return;
  }
  const o = Bt(t.themeSchema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: qt
  });
  zt(o), qo(o, e, n);
  const a = o.additionalProperties === !1, c = {
    type: "object",
    ...typeof o.description == "string" && !o.description.startsWith("REF:") ? { description: o.description } : {},
    properties: o.properties || {},
    ...Array.isArray(o.required) && o.required.length > 0 ? { required: o.required } : {},
    ...a ? { additionalProperties: !1 } : r ? {} : {
      additionalProperties: o.additionalProperties !== void 0 ? o.additionalProperties : !0
    }
  };
  n.push(c), e.theme = c;
}
function qo(t, e, n) {
  const i = Re(t.definitions) ? t.definitions : Re(t.$defs) ? t.$defs : void 0;
  delete t.definitions, delete t.$defs, i && (Object.assign(e, i), n.push(i));
}
function jp(t, e, n) {
  if (!t.schema || typeof t.schema != "object" || !("safeParse" in t.schema))
    return { props: {}, reqList: [], additionalProps: void 0 };
  const i = Bt(t.schema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: qt
  });
  zt(i), qo(i, e, n);
  const r = i.properties || {}, s = Array.isArray(i.required) ? i.required.filter((c) => c !== "component" && c !== "id") : [], o = i.unevaluatedProperties ?? i.additionalProperties, a = typeof o == "boolean" || Re(o) ? o : void 0;
  return { props: r, reqList: s, additionalProps: a };
}
function Fp(t) {
  var n;
  const e = (n = t.schema) == null ? void 0 : n.description;
  return typeof e == "string" && !e.startsWith("REF:") ? e : void 0;
}
function Mp(t) {
  return t.unevaluatedProperties ?? t.additionalProperties;
}
function Pp(t, e, n, i, r, s) {
  let o, a, c, l;
  const d = r.model.components.get(t);
  if (d)
    ({ props: o, required: a, description: c } = kp(d, r)), l = Mp(d) ?? (r.isV10 ? void 0 : !1);
  else {
    const v = jp(e, n, i), { component: b, id: w, ...S } = v.props;
    i.push(S), o = S, a = v.reqList, c = Fp(e), l = r.isV10 ? v.additionalProps === !0 ? !0 : void 0 : v.additionalProps ?? !1;
  }
  const u = {};
  Vs(u, "ComponentId", r.standardDefs);
  const f = { id: u, ...o, component: { const: t } }, h = ["id", ...a, "component"], p = l !== void 0 ? { unevaluatedProperties: l } : {};
  let y;
  return s != null && s.componentEnvelopeRef ? y = {
    ...c !== void 0 ? { description: c } : {},
    allOf: [
      { $ref: s.componentEnvelopeRef },
      {
        type: "object",
        properties: f,
        required: h
      }
    ],
    ...p
  } : y = {
    type: "object",
    ...c !== void 0 ? { description: c } : {},
    properties: f,
    required: h,
    ...p
  }, e.allowedParents && e.allowedParents.length > 0 && (y.allowedParents = e.allowedParents), e.allowedChildren && e.allowedChildren.length > 0 && (y.allowedChildren = e.allowedChildren), y;
}
function Lp(t, e, n, i, r, s) {
  if (t.components.size === 0) {
    e.components = {};
    return;
  }
  const o = {};
  for (const [a, c] of t.components.entries())
    o[a] = Pp(a, c, n, i, r, s);
  e.components = o, n.anyComponent = {
    oneOf: Array.from(t.components.keys()).map((a) => ({
      $ref: `#/components/${a}`
    })),
    discriminator: {
      propertyName: "component"
    }
  };
}
function Up(t, e, n, i, r) {
  let s;
  const o = Ep(t, r);
  if (o)
    s = Ae(o), Ri(s, r.standardDefs, !1);
  else if (e.schema && typeof e.schema == "object" && "safeParse" in e.schema) {
    const a = Bt(e.schema, {
      target: "jsonSchema2019-09",
      $refStrategy: "none",
      override: qt
    });
    zt(a), qo(a, n, i), i.push(a), s = a;
  } else
    s = { type: "object", properties: {} };
  if (s.type === "object") {
    const a = s.additionalProperties;
    delete s.additionalProperties, s.unevaluatedProperties = s.unevaluatedProperties ?? a ?? !1;
  }
  return s;
}
function Vp(t, e, n, i, r) {
  const s = Up(t, e, n, i, r), o = cn(s, { ...r.defs, ...n }), a = r.isV10 ? "@call" : "call", c = o ? [a, "args"] : [a];
  return r.isV10 ? {
    type: "object",
    ...e.description ? { description: e.description } : {},
    returnType: e.returnType,
    ...e.allowedCallers !== void 0 ? { allowedCallers: e.allowedCallers } : {},
    ...e.requiresUserActivation !== void 0 ? { requiresUserActivation: e.requiresUserActivation } : {},
    properties: {
      "@call": { const: t },
      args: s
    },
    required: c
  } : {
    type: "object",
    ...e.description ? { description: e.description } : {},
    properties: {
      call: { const: t },
      args: s,
      returnType: { const: e.returnType }
    },
    required: c,
    unevaluatedProperties: !1
  };
}
function Zp(t, e, n, i, r) {
  const s = Array.from(t.functions.keys()).filter((a) => !a.startsWith("@"));
  if (s.length === 0)
    return;
  const o = {};
  for (const a of s)
    o[a] = Vp(a, t.functions.get(a), n, i, r);
  e.functions = o, n.anyFunction = {
    oneOf: s.map((a) => ({
      $ref: `#/functions/${a}`
    }))
  };
}
const Bp = new Map(Object.values(yr).flatMap((t) => {
  const e = t.description;
  if (typeof e != "string" || !e.startsWith("REF:"))
    return [];
  const n = e.substring(4), i = n.indexOf("|");
  return i === -1 ? [] : [[n.substring(0, i).split("/").pop(), n.substring(i + 1)]];
}));
function Dn(t, e, n = /* @__PURE__ */ new Set()) {
  if (typeof t != "object" || t === null || n.has(t))
    return;
  if (n.add(t), Array.isArray(t)) {
    for (const s of t)
      Dn(s, e, n);
    return;
  }
  const i = t, r = i.$ref;
  if (typeof r == "string" && !r.startsWith("#") && r !== e) {
    if (!Bo.test(r))
      throw new Error(`Cannot bundle the external schema reference '${r}'.`);
    i.$ref = dd(r);
  }
  for (const s of Object.values(i))
    Dn(s, e, n);
}
function Bs(t, e, n = /* @__PURE__ */ new Set()) {
  if (typeof t != "object" || t === null || n.has(t))
    return;
  if (n.add(t), Array.isArray(t)) {
    for (const s of t)
      Bs(s, e, n);
    return;
  }
  const i = t, r = i.$ref;
  if (typeof r == "string" && r.startsWith("#/$defs/")) {
    const s = r.substring(8), o = s.includes("/") ? void 0 : e[s], a = i.description === void 0 || i.description === Bp.get(s);
    o && a && (typeof o.description == "string" ? i.description = o.description : delete i.description);
  }
  for (const s of Object.values(i))
    Bs(s, e, n);
}
function _r(t, e, n = /* @__PURE__ */ new Set()) {
  if (!(typeof t != "object" || t === null) && !n.has(t)) {
    if (n.add(t), typeof t.$ref == "string") {
      const i = wp(t.$ref);
      i !== void 0 && e.add(i);
    }
    if (Array.isArray(t))
      for (const i of t)
        _r(i, e, n);
    else
      for (const i of Object.values(t))
        _r(i, e, n);
  }
}
function qp(t, e) {
  const n = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    // The declared version, in the bare semantic version form
    // catalog_definition.json requires: `v0.9.1` becomes `0.9.1`.
    ...typeof t.declaredProtocolVersion == "string" ? { protocolVersion: t.declaredProtocolVersion.trim().replace(/^[vV](?=\d)/, "") } : {},
    catalogId: t.id
  };
  t.instructions && (n.instructions = t.instructions);
  const i = Ap(t, e), r = (e == null ? void 0 : e.protocolVersion) ?? t.protocolVersion, s = td(t), o = s.defs, a = {
    standardDefs: i,
    model: s,
    defs: o,
    rootDoc: { $defs: o },
    isV10: !!r && B(r, "1.0")
  }, c = {}, l = [];
  Dp(t, c, l, a), Lp(t, n, c, l, a, e), Zp(t, n, c, l, a), Dn(n, e == null ? void 0 : e.componentEnvelopeRef), Dn(c);
  for (const u of l)
    Bs(u, i);
  let d;
  do {
    d = Object.keys(c).length;
    const u = /* @__PURE__ */ new Set();
    _r(n, u), _r(c, u), (u.has("DynamicString") || u.has("DynamicNumber") || u.has("DynamicBoolean") || u.has("DynamicValue")) && (u.add("DataBinding"), u.add("FunctionCall"));
    for (const f of u)
      if (!(f in c)) {
        if (f in i) {
          const h = Ae(i[f]);
          Dn(h), c[f] = h;
        } else if (!_p.has(f) && f in o) {
          const h = Ae(o[f]);
          Ri(h, i, !1), Dn(h), c[f] = h;
        }
      }
    u.has("anyFunction") && !("anyFunction" in c) && (c.anyFunction = { not: {} });
  } while (Object.keys(c).length > d);
  return Object.keys(c).length > 0 && (n.$defs = c), n;
}
function In(t) {
  if (!t)
    return "";
  const e = t.lastIndexOf("#");
  return (e !== -1 ? t.slice(e + 1) : t).split("/").filter(Boolean).pop() ?? "";
}
const zp = /* @__PURE__ */ new Set([
  "ComponentId",
  "Child",
  "ChildComponentId"
]), Kp = /* @__PURE__ */ new Set([
  "ChildList",
  "TemplateChildList",
  "ChildrenItem",
  "TemplateItem"
]), Ja = /* @__PURE__ */ new Map(), Wp = {}, Ga = /* @__PURE__ */ new WeakMap();
function Xa(t, e) {
  var i, r, s, o;
  const n = (i = t == null ? void 0 : t._def) == null ? void 0 : i.typeName;
  if (n === "ZodUnion") {
    const a = (r = Ne(t)) == null ? void 0 : r[0];
    return !!(a && (a.description === e || ((s = a._def) == null ? void 0 : s.description) === e));
  }
  if (n === "ZodIntersection") {
    const a = t._def.left;
    return !!(a && (a.description === e || ((o = a._def) == null ? void 0 : o.description) === e));
  }
  return !1;
}
function k(t) {
  const e = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let a = "", c = !1, l = t;
  for (; l && typeof l == "object" && l._def && !s.has(l); ) {
    if (s.add(l), l.description && !Xa(l, l.description)) {
      e.push(l.description);
      const h = tc(l.description, n, i);
      !a && h && (a = h);
    }
    const d = l._def.description;
    if (d && d !== l.description && !Xa(l, d)) {
      e.push(d);
      const h = tc(d, n, i);
      !a && h && (a = h);
    }
    const u = kf(l);
    u && r.add(u);
    const f = l._def.typeName;
    if (f === "ZodOptional" || f === "ZodNullable" || f === "ZodDefault" || f === "ZodReadonly" || f === "ZodCatch")
      l = l._def.innerType;
    else if (f === "ZodEffects") {
      const h = l._def.effect;
      ((h == null ? void 0 : h.type) === "transform" || (h == null ? void 0 : h.type) === "preprocess") && (c = !0), l = l._def.schema;
    } else if (f === "ZodBranded")
      l = l._def.type;
    else if (f === "ZodLazy") {
      const h = l._def.getter;
      if (o.has(h))
        break;
      o.add(h), l = h();
    } else
      break;
  }
  return {
    schema: l,
    descriptions: e,
    firstRefDefName: a,
    refDefNames: n,
    bareDefNames: i,
    refs: r,
    traversed: s,
    hasTransform: c
  };
}
function Ne(t) {
  var i;
  const e = (i = t == null ? void 0 : t._def) == null ? void 0 : i.typeName;
  if (e !== "ZodUnion" && e !== "ZodDiscriminatedUnion")
    return;
  const n = t._def.options;
  if (n)
    return Array.isArray(n) ? n : Array.from(n.values());
}
function ht(t) {
  var n;
  if (((n = t == null ? void 0 : t._def) == null ? void 0 : n.typeName) !== "ZodObject")
    return !1;
  const e = t.shape;
  return !!(Object.hasOwn(e, "componentId") && (Object.hasOwn(e, "path") || Object.hasOwn(e, "dataBinding")) || Object.hasOwn(e, "explicitList") || Object.hasOwn(e, "template"));
}
function gt(t, e) {
  return he(k(t), /* @__PURE__ */ new Set(), e);
}
function Pt(t, e) {
  return pe(k(t), /* @__PURE__ */ new Set(), e);
}
function Yp(t, e, n) {
  var i;
  return ((i = pd(t, e, /* @__PURE__ */ new Set(), n)) == null ? void 0 : i.kind) === "single";
}
function fd(t) {
  var n, i;
  const e = k(t);
  return bt(e, /* @__PURE__ */ new Set()) || He(e, /* @__PURE__ */ new Set()) || ((i = (n = e.schema) == null ? void 0 : n._def) == null ? void 0 : i.typeName) === "ZodArray";
}
function zo(t, e) {
  if (!t)
    return Ja;
  const n = e ?? Wp;
  let i = Ga.get(n);
  if (i) {
    const a = i.get(t);
    if (a)
      return a;
  } else
    i = /* @__PURE__ */ new WeakMap(), Ga.set(n, i);
  const r = jt(t, /* @__PURE__ */ new Set(), e), s = r.fields;
  (r.isEmptyObject && !r.declaredKeys.has("child") || r.openChildFallback) && ce(s, "child", { kind: "single" }), (r.isEmptyObject && !r.declaredKeys.has("children") || r.openChildrenFallback) && ce(s, "children", { kind: "list" });
  const o = s.size === 0 ? Ja : s;
  return i.set(t, o), o;
}
function Or() {
  return {
    fields: /* @__PURE__ */ new Map(),
    declaredKeys: /* @__PURE__ */ new Set(),
    compatibleSingleKeys: /* @__PURE__ */ new Set(),
    compatibleListKeys: /* @__PURE__ */ new Set(),
    compatibleNestedKeys: /* @__PURE__ */ new Set(),
    nestedElementAnalyses: /* @__PURE__ */ new Map(),
    constrainsUnknownKeys: !0,
    isEmptyObject: !1,
    openSingle: !1,
    openList: !1,
    openChildFallback: !1,
    openChildrenFallback: !1
  };
}
function je(t, e, n) {
  return n.declaredKeys.has(t) ? !0 : e.kind === "single" ? n.openSingle : n.openList;
}
function jt(t, e, n) {
  var s, o;
  const i = k(t);
  for (const a of i.traversed)
    if (e.has(a))
      return Or();
  for (const a of i.traversed)
    e.add(a);
  switch ((o = (s = i.schema) == null ? void 0 : s._def) == null ? void 0 : o.typeName) {
    case "ZodObject": {
      const a = i.schema, c = a.shape, l = /* @__PURE__ */ new Map(), d = new Set(Object.keys(c)), u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
      for (const [I, K] of Object.entries(c)) {
        const ue = pd(I, K, e, n);
        ue && l.set(I, ue);
        const ae = k(K);
        if (he(ae, new Set(e), n, !0) && u.add(I), pe(ae, new Set(e), n, !0) && f.add(I), He(ae, new Set(e))) {
          h.add(I);
          const Q = nt(ae, new Set(e), n);
          Q && p.set(I, Q);
        }
      }
      const y = a._def, v = y.unknownKeys, b = y.catchall;
      let w = !1, S = !1, F = !1, $ = !1, O = !1;
      if (v === "passthrough")
        w = !0, S = !0, F = !d.has("child"), $ = !d.has("children");
      else if (b && b._def.typeName !== "ZodNever") {
        const I = k(b);
        w = he(I, new Set(e), n, !0), S = pe(I, new Set(e), n, !0), F = !d.has("child") && he(I, new Set(e), n, !1), $ = !d.has("children") && pe(I, new Set(e), n, !1), O = !0;
      } else v === "strict" && (O = !0);
      return {
        fields: l,
        declaredKeys: d,
        compatibleSingleKeys: u,
        compatibleListKeys: f,
        compatibleNestedKeys: h,
        nestedElementAnalyses: p,
        constrainsUnknownKeys: O,
        isEmptyObject: d.size === 0 && !O && !w && !S,
        openSingle: w,
        openList: S,
        openChildFallback: F,
        openChildrenFallback: $
      };
    }
    case "ZodRecord": {
      const a = i.schema._def.valueType;
      let c = !0, l = !0, d = !0, u = !0;
      if (a) {
        const f = k(a);
        c = he(f, new Set(e), n, !0), l = pe(f, new Set(e), n, !0), d = he(f, new Set(e), n, !1), u = pe(f, new Set(e), n, !1);
      }
      return {
        fields: /* @__PURE__ */ new Map(),
        declaredKeys: /* @__PURE__ */ new Set(),
        compatibleSingleKeys: /* @__PURE__ */ new Set(),
        compatibleListKeys: /* @__PURE__ */ new Set(),
        compatibleNestedKeys: /* @__PURE__ */ new Set(),
        nestedElementAnalyses: /* @__PURE__ */ new Map(),
        constrainsUnknownKeys: !0,
        isEmptyObject: !1,
        openSingle: c,
        openList: l,
        openChildFallback: d,
        openChildrenFallback: u
      };
    }
    case "ZodAny":
    case "ZodUnknown":
      return {
        fields: /* @__PURE__ */ new Map(),
        declaredKeys: /* @__PURE__ */ new Set(),
        compatibleSingleKeys: /* @__PURE__ */ new Set(),
        compatibleListKeys: /* @__PURE__ */ new Set(),
        compatibleNestedKeys: /* @__PURE__ */ new Set(),
        nestedElementAnalyses: /* @__PURE__ */ new Map(),
        constrainsUnknownKeys: !1,
        isEmptyObject: !1,
        openSingle: !0,
        openList: !0,
        openChildFallback: !0,
        openChildrenFallback: !0
      };
    case "ZodIntersection": {
      const a = i.schema._def, c = jt(a.left, new Set(e), n), l = jt(a.right, new Set(e), n);
      return Hr(c, l);
    }
    case "ZodPipeline": {
      const a = i.schema._def, c = jt(a.in, new Set(e), n), l = jt(a.out, new Set(e), n);
      return Ko(c, l);
    }
    case "ZodUnion":
    case "ZodDiscriminatedUnion": {
      const c = (Ne(i.schema) ?? []).map((l) => jt(l, new Set(e), n));
      return hd(c);
    }
    default:
      return Or();
  }
}
function hd(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  let o = t.length > 0, a = t.length > 0, c = !1, l = !1, d = !1, u = !1;
  for (const f of t) {
    for (const [h, p] of f.fields)
      ce(e, h, p);
    for (const h of f.declaredKeys)
      n.add(h);
    o = o && f.isEmptyObject, a = a && f.constrainsUnknownKeys, c = c || f.openSingle, l = l || f.openList, d = d || f.openChildFallback, u = u || f.openChildrenFallback;
  }
  for (const f of n)
    t.some((h) => fe(f, { kind: "single" }, h)) && i.add(f), t.some((h) => fe(f, { kind: "list" }, h)) && r.add(f), t.some((h) => fe(f, { kind: "nested" }, h)) && s.add(f);
  return {
    fields: e,
    declaredKeys: n,
    compatibleSingleKeys: i,
    compatibleListKeys: r,
    compatibleNestedKeys: s,
    nestedElementAnalyses: /* @__PURE__ */ new Map(),
    constrainsUnknownKeys: a,
    isEmptyObject: o,
    openSingle: c,
    openList: l,
    openChildFallback: d,
    openChildrenFallback: u
  };
}
function Ko(t, e) {
  const n = Hr(t, e, !0);
  for (const [i, r] of [...n.fields])
    (!je(i, r, t) || !je(i, r, e)) && n.fields.delete(i);
  for (const i of [...n.compatibleSingleKeys])
    (!je(i, { kind: "single" }, t) || !je(i, { kind: "single" }, e)) && n.compatibleSingleKeys.delete(i);
  for (const i of [...n.compatibleListKeys])
    (!je(i, { kind: "list" }, t) || !je(i, { kind: "list" }, e)) && n.compatibleListKeys.delete(i);
  for (const i of [...n.compatibleNestedKeys]) {
    const r = { kind: "nested" };
    (!je(i, r, t) || !je(i, r, e)) && (n.compatibleNestedKeys.delete(i), n.nestedElementAnalyses.delete(i));
  }
  return n.openSingle = !n.isEmptyObject && t.openSingle && e.openSingle, n.openList = !n.isEmptyObject && t.openList && e.openList, n.openChildFallback = !n.isEmptyObject && t.openChildFallback && e.openChildFallback, n.openChildrenFallback = !n.isEmptyObject && t.openChildrenFallback && e.openChildrenFallback, n;
}
function Hr(t, e, n = !1) {
  const i = /* @__PURE__ */ new Map();
  for (const [y, v] of t.fields)
    Qa(i, y, v, t, e, n);
  for (const [y, v] of e.fields)
    Qa(i, y, v, e, t, n);
  const r = /* @__PURE__ */ new Set([...t.declaredKeys, ...e.declaredKeys]), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const y of r)
    if (fe(y, { kind: "single" }, t) && fe(y, { kind: "single" }, e) && s.add(y), fe(y, { kind: "list" }, t) && fe(y, { kind: "list" }, e) && o.add(y), fe(y, { kind: "nested" }, t) && fe(y, { kind: "nested" }, e)) {
      a.add(y);
      const v = t.nestedElementAnalyses.get(y), b = e.nestedElementAnalyses.get(y);
      v && b ? c.set(y, n ? Ko(v, b) : Hr(v, b)) : (v || b) && c.set(y, v ?? b);
    }
  const l = t.constrainsUnknownKeys || e.constrainsUnknownKeys, d = !l && t.isEmptyObject && e.isEmptyObject, u = !d && (t.openSingle || e.openSingle) && (t.openSingle || !t.constrainsUnknownKeys) && (e.openSingle || !e.constrainsUnknownKeys), f = !d && (t.openList || e.openList) && (t.openList || !t.constrainsUnknownKeys) && (e.openList || !e.constrainsUnknownKeys), h = !d && !r.has("child") && (t.openChildFallback || e.openChildFallback) && (t.openChildFallback || !t.constrainsUnknownKeys) && (e.openChildFallback || !e.constrainsUnknownKeys), p = !d && !r.has("children") && (t.openChildrenFallback || e.openChildrenFallback) && (t.openChildrenFallback || !t.constrainsUnknownKeys) && (e.openChildrenFallback || !e.constrainsUnknownKeys);
  return {
    fields: i,
    declaredKeys: r,
    compatibleSingleKeys: s,
    compatibleListKeys: o,
    compatibleNestedKeys: a,
    nestedElementAnalyses: c,
    constrainsUnknownKeys: l,
    isEmptyObject: d,
    openSingle: u,
    openList: f,
    openChildFallback: h,
    openChildrenFallback: p
  };
}
function Wo(t, e, n, i = !1) {
  const r = /* @__PURE__ */ new Set();
  for (const s of t) {
    const o = (!e || fe(s, { kind: "single" }, e) && (!i || je(s, { kind: "single" }, e))) && (!n || fe(s, { kind: "single" }, n) && (!i || je(s, { kind: "single" }, n))), a = (!e || fe(s, { kind: "list" }, e) && (!i || je(s, { kind: "list" }, e))) && (!n || fe(s, { kind: "list" }, n) && (!i || je(s, { kind: "list" }, n)));
    (o || a) && r.add(s);
  }
  return r;
}
function Qa(t, e, n, i, r, s = !1) {
  if (n.kind === "nested") {
    if (!fe(e, n, r)) {
      i.compatibleListKeys.has(e) && fe(e, { kind: "list" }, r) ? ce(t, e, { kind: "list" }) : i.compatibleSingleKeys.has(e) && fe(e, { kind: "single" }, r) && ce(t, e, { kind: "single" });
      return;
    }
    const o = r.nestedElementAnalyses.get(e);
    if (!o && !s) {
      ce(t, e, n);
      return;
    }
    const a = Wo(n.keys, i.nestedElementAnalyses.get(e), o, s);
    a.size > 0 ? ce(t, e, { kind: "nested", keys: a }) : i.compatibleListKeys.has(e) && fe(e, { kind: "list" }, r) ? ce(t, e, { kind: "list" }) : i.compatibleSingleKeys.has(e) && fe(e, { kind: "single" }, r) && ce(t, e, { kind: "single" });
    return;
  }
  if (fe(e, n, r)) {
    ce(t, e, n);
    return;
  }
  n.kind === "list" && i.compatibleSingleKeys.has(e) && fe(e, { kind: "single" }, r) && ce(t, e, { kind: "single" });
}
function fe(t, e, n) {
  return n.declaredKeys.has(t) ? e.kind === "single" ? n.compatibleSingleKeys.has(t) : e.kind === "list" ? n.compatibleListKeys.has(t) : n.compatibleNestedKeys.has(t) : n.constrainsUnknownKeys ? e.kind === "single" ? n.openSingle : (e.kind === "list", n.openList) : !0;
}
function ce(t, e, n) {
  const i = t.get(e);
  if (!i) {
    t.set(e, n);
    return;
  }
  if (i.kind === "single" && (n.kind === "list" || n.kind === "nested") || i.kind === "list" && n.kind === "nested") {
    t.set(e, n);
    return;
  }
  i.kind === "nested" && n.kind === "nested" && t.set(e, {
    kind: "nested",
    keys: /* @__PURE__ */ new Set([...i.keys, ...n.keys])
  });
}
function pd(t, e, n, i) {
  var a;
  const r = fn(e, n, i);
  if (r)
    return r;
  const s = k(e);
  if ((t === "child" || !!((a = i == null ? void 0 : i.childPropertyNames) != null && a.has(t))) && he(s, new Set(n), i))
    return { kind: "single" };
  if (t === "children" && pe(s, new Set(n), i))
    return { kind: "list" };
}
function fn(t, e, n) {
  var a, c;
  const i = k(t);
  for (const l of i.traversed)
    if (e.has(l))
      return;
  const r = new Set(e);
  for (const l of i.traversed)
    r.add(l);
  const s = (c = (a = i.schema) == null ? void 0 : a._def) == null ? void 0 : c.typeName;
  if (s === "ZodIntersection") {
    const l = i.schema._def;
    return ec(l.left, l.right, r, n, i, !1);
  }
  const o = Ne(i.schema);
  if (o) {
    const l = /* @__PURE__ */ new Map(), d = Hp(o, r, n);
    return d && ce(l, "prop", d), On(i, n) || Tr(i.schema) ? ce(l, "prop", { kind: "list" }) : _n(i, n) && ce(l, "prop", { kind: "single" }), l.get("prop");
  }
  if (On(i, n) || ht(i.schema))
    return { kind: "list" };
  if (_n(i, n))
    return { kind: "single" };
  if (s === "ZodArray") {
    const l = i.schema._def.type, d = jt(l, new Set(r), n), u = /* @__PURE__ */ new Set();
    for (const [h, p] of d.fields)
      (p.kind === "single" || p.kind === "list") && u.add(h);
    if (u.size > 0)
      return { kind: "nested", keys: u };
    const f = fn(l, r, n);
    return (f == null ? void 0 : f.kind) === "single" || (f == null ? void 0 : f.kind) === "list" ? { kind: "list" } : void 0;
  }
  if (s === "ZodPipeline") {
    const l = i.schema._def, d = l.in, u = l.out, f = k(d);
    if (f.hasTransform) {
      const h = fn(d, new Set(r), n);
      if (h) {
        if (h.kind === "nested") {
          const y = k(u);
          if (He(y, new Set(r))) {
            const v = nt(f, new Set(r), n), b = nt(y, new Set(r), n), w = Wo(h.keys, v, b, !0);
            return w.size > 0 ? { kind: "nested", keys: w } : void 0;
          }
        }
        return h;
      }
      const p = fn(u, new Set(r), n);
      return p && md(p, f, new Set(r), n) ? p : void 0;
    }
    return ec(d, u, r, n, i, !0);
  }
}
function nt(t, e, n) {
  var o, a;
  for (const c of t.traversed)
    if (e.has(c))
      return;
  const i = new Set(e);
  for (const c of t.traversed)
    i.add(c);
  const r = Ne(t.schema);
  if (r) {
    const c = r.filter((d) => He(k(d), new Set(i)));
    if (c.length === 0)
      return Or();
    const l = [];
    for (const d of c) {
      const u = nt(k(d), new Set(i), n);
      if (!u)
        return;
      l.push(u);
    }
    return hd(l);
  }
  switch ((a = (o = t.schema) == null ? void 0 : o._def) == null ? void 0 : a.typeName) {
    case "ZodAny":
    case "ZodUnknown":
      return;
    case "ZodArray":
      return jt(t.schema._def.type, new Set(i), n);
    case "ZodIntersection": {
      const c = t.schema._def, l = nt(k(c.left), new Set(i), n), d = nt(k(c.right), new Set(i), n);
      return l && d ? Hr(l, d) : l ?? d;
    }
    case "ZodPipeline": {
      const c = t.schema._def, l = nt(k(c.in), new Set(i), n), d = nt(k(c.out), new Set(i), n);
      return l && d ? Ko(l, d) : l ?? d;
    }
    default:
      return Or();
  }
}
function ec(t, e, n, i, r, s = !1) {
  const o = k(t), a = k(e), c = fn(t, new Set(n), i), l = fn(e, new Set(n), i), d = /* @__PURE__ */ new Map();
  r && (On(r, i) && pe(o, new Set(n), i, !0) && pe(a, new Set(n), i, !0) ? ce(d, "prop", { kind: "list" }) : _n(r, i) && he(o, new Set(n), i, !0) && he(a, new Set(n), i, !0) && ce(d, "prop", { kind: "single" }));
  const u = (f, h, p) => {
    if (f) {
      if (md(f, p, new Set(n), i))
        if (f.kind === "nested") {
          const y = nt(h, new Set(n), i), v = nt(p, new Set(n), i), b = Wo(f.keys, y, v, s);
          if (b.size > 0) {
            ce(d, "prop", { kind: "nested", keys: b });
            return;
          }
        } else {
          ce(d, "prop", f);
          return;
        }
      f.kind === "nested" && pe(h, new Set(n), i, !0) && pe(p, new Set(n), i, !0) ? ce(d, "prop", { kind: "list" }) : (f.kind === "list" || f.kind === "nested") && he(h, new Set(n), i, !0) && he(p, new Set(n), i, !0) && ce(d, "prop", { kind: "single" });
    }
  };
  return u(c, o, a), u(l, a, o), d.get("prop");
}
function md(t, e, n, i) {
  return t.kind === "single" ? he(e, n, i, !0) : t.kind === "list" ? pe(e, n, i, !0) : He(e, n);
}
function Hp(t, e, n) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const s = fn(r, new Set(e), n);
    s && ce(i, "prop", s);
  }
  return i.get("prop");
}
function tc(t, e, n) {
  if (!t)
    return "";
  if (t.startsWith("REF:")) {
    const s = In(t.slice(4).split("|")[0]);
    return s && e.add(s), s;
  }
  const i = In(t.split("|")[0]);
  i && n.add(i);
  const r = t.trim();
  return r && n.add(r), "";
}
function _n(t, e) {
  if (t.refs.has("component-id"))
    return !0;
  const n = (e == null ? void 0 : e.childRefNames) ?? zp;
  for (const i of n)
    if (t.refDefNames.has(i) || t.bareDefNames.has(i))
      return !0;
  return !1;
}
function On(t, e) {
  if (t.refs.has("child-list"))
    return !0;
  const n = (e == null ? void 0 : e.childListRefNames) ?? Kp;
  for (const i of n)
    if (t.refDefNames.has(i) || t.bareDefNames.has(i))
      return !0;
  return !1;
}
function Yo(t, e) {
  return t.refDefNames.size === 0 ? !1 : !_n(t, e) && !On(t, e);
}
function Jp(t) {
  var n;
  if (((n = t == null ? void 0 : t._def) == null ? void 0 : n.typeName) !== "ZodObject" || ht(t))
    return !1;
  const e = t.shape;
  return Object.hasOwn(e, "path") || Object.hasOwn(e, "@path") || Object.hasOwn(e, "call") || Object.hasOwn(e, "@call");
}
function yd(t, e) {
  let n = !1, i = !1;
  const r = /* @__PURE__ */ new Set(), s = (o) => {
    var a, c;
    for (const l of o) {
      const d = k(l);
      let u = !1;
      for (const h of d.traversed)
        if (r.has(h)) {
          u = !0;
          break;
        }
      if (u)
        continue;
      for (const h of d.traversed)
        r.add(h);
      if (_n(d, e) || On(d, e)) {
        n = !0;
        return;
      }
      (Yo(d, e) || Jp(d.schema)) && (i = !0);
      const f = Ne(d.schema);
      if (f) {
        if (s(f), n)
          return;
      } else if (((c = (a = d.schema) == null ? void 0 : a._def) == null ? void 0 : c.typeName) === "ZodPipeline") {
        const h = d.schema._def, p = k(h.in);
        if (s([h.in]), n || !p.hasTransform && (bt(p, /* @__PURE__ */ new Set()) || he(p, /* @__PURE__ */ new Set(), e, !0) || pe(p, /* @__PURE__ */ new Set(), e, !0)) && (s([h.out]), n))
          return;
      }
    }
  };
  return s(t), i && !n;
}
function he(t, e = /* @__PURE__ */ new Set(), n, i = !1) {
  var o, a;
  for (const c of t.traversed)
    if (e.has(c))
      return !1;
  for (const c of t.traversed)
    e.add(c);
  const r = (a = (o = t.schema) == null ? void 0 : o._def) == null ? void 0 : a.typeName;
  if (r === "ZodIntersection") {
    const c = t.schema._def;
    return he(k(c.left), new Set(e), n, i) && he(k(c.right), new Set(e), n, i);
  }
  if (_n(t, n))
    return !0;
  if (!i && Yo(t, n))
    return !1;
  const s = Ne(t.schema);
  if (s)
    return !i && yd(s, n) ? !1 : s.some((c) => he(k(c), new Set(e), n, i));
  if (On(t, n))
    return !1;
  switch (r) {
    case "ZodString":
    case "ZodAny":
    case "ZodUnknown":
      return !0;
    case "ZodPipeline": {
      const c = t.schema._def, l = k(c.in);
      return l.hasTransform ? he(l, new Set(e), n, i) : he(l, new Set(e), n, i) && he(k(c.out), new Set(e), n, i);
    }
    default:
      return !1;
  }
}
function pe(t, e = /* @__PURE__ */ new Set(), n, i = !1) {
  var o, a;
  for (const c of t.traversed)
    if (e.has(c))
      return !1;
  for (const c of t.traversed)
    e.add(c);
  const r = (a = (o = t.schema) == null ? void 0 : o._def) == null ? void 0 : a.typeName;
  if (r === "ZodIntersection") {
    const c = t.schema._def;
    return pe(k(c.left), new Set(e), n, i) && pe(k(c.right), new Set(e), n, i);
  }
  if (On(t, n) || Tr(t.schema))
    return !0;
  if (!i && Yo(t, n))
    return !1;
  const s = Ne(t.schema);
  if (s)
    return !i && yd(s, n) ? !1 : s.some((c) => pe(k(c), new Set(e), n, i));
  if (_n(t, n))
    return !1;
  switch (r) {
    case "ZodAny":
    case "ZodUnknown":
      return !0;
    case "ZodArray": {
      const c = k(t.schema._def.type);
      return he(c, new Set(e), n, i) || ht(c.schema);
    }
    case "ZodObject":
      return ht(t.schema);
    case "ZodPipeline": {
      const c = t.schema._def, l = k(c.in);
      return l.hasTransform ? pe(l, new Set(e), n, i) : pe(l, new Set(e), n, i) && pe(k(c.out), new Set(e), n, i);
    }
    default:
      return !1;
  }
}
function He(t, e = /* @__PURE__ */ new Set()) {
  var r, s;
  for (const o of t.traversed)
    if (e.has(o))
      return !1;
  for (const o of t.traversed)
    e.add(o);
  const n = Ne(t.schema);
  if (n)
    return n.some((o) => He(k(o), new Set(e)));
  switch ((s = (r = t.schema) == null ? void 0 : r._def) == null ? void 0 : s.typeName) {
    case "ZodAny":
    case "ZodUnknown":
      return !0;
    case "ZodArray":
      return bt(k(t.schema._def.type), new Set(e));
    case "ZodIntersection": {
      const o = t.schema._def;
      return He(k(o.left), new Set(e)) && He(k(o.right), new Set(e));
    }
    case "ZodPipeline": {
      const o = t.schema._def, a = k(o.in);
      return a.hasTransform ? He(a, new Set(e)) : He(a, new Set(e)) && He(k(o.out), new Set(e));
    }
    default:
      return !1;
  }
}
function bt(t, e) {
  var r, s;
  for (const o of t.traversed)
    if (e.has(o))
      return !1;
  for (const o of t.traversed)
    e.add(o);
  const n = Ne(t.schema);
  if (n)
    return n.some((o) => bt(k(o), new Set(e)));
  switch ((s = (r = t.schema) == null ? void 0 : r._def) == null ? void 0 : s.typeName) {
    case "ZodObject":
    case "ZodRecord":
    case "ZodAny":
    case "ZodUnknown":
      return !0;
    case "ZodIntersection": {
      const o = t.schema._def;
      return bt(k(o.left), new Set(e)) && bt(k(o.right), new Set(e));
    }
    case "ZodPipeline": {
      const o = t.schema._def, a = k(o.in);
      return a.hasTransform ? bt(a, new Set(e)) : bt(a, new Set(e)) && bt(k(o.out), new Set(e));
    }
    default:
      return !1;
  }
}
function Tr(t, e = /* @__PURE__ */ new Set()) {
  var i, r;
  const n = Ne(t);
  if (!n)
    return !1;
  for (const s of n) {
    const o = k(s);
    let a = !1;
    for (const l of o.traversed)
      if (e.has(l)) {
        a = !0;
        break;
      }
    if (a)
      continue;
    const c = new Set(e);
    for (const l of o.traversed)
      c.add(l);
    if (ht(o.schema) || Tr(o.schema, c))
      return !0;
    if (((r = (i = o.schema) == null ? void 0 : i._def) == null ? void 0 : r.typeName) === "ZodPipeline") {
      const l = o.schema._def, d = k(l.in);
      if (!d.hasTransform && pe(d, new Set(c)) && (ht(k(l.out).schema) || Tr(k(l.out).schema, c)))
        return !0;
    }
  }
  return !1;
}
function Gp(t, e) {
  if (!t)
    return null;
  const n = In(t), i = e.childListRefNames, r = e.childRefNames;
  return i.has(n) ? { isChild: !1, isChildList: !0 } : r.has(n) ? { isChild: !0, isChildList: !1 } : null;
}
function Xp(t, e) {
  let n = !1;
  for (const i of t) {
    if (typeof i != "object" || i === null)
      continue;
    const r = Ho(i, e);
    if (r.isChildList)
      return { isChild: !1, isChildList: !0 };
    r.isChild && (n = !0);
  }
  return n ? { isChild: !0, isChildList: !1 } : null;
}
function Qp(t, e) {
  let n = !1;
  for (const i of ["oneOf", "anyOf", "allOf"]) {
    const r = t[i];
    if (!Array.isArray(r))
      continue;
    const s = Xp(r, e);
    if (s != null && s.isChildList)
      return s;
    s != null && s.isChild && (n = !0);
  }
  return n ? { isChild: !0, isChildList: !1 } : null;
}
function Ho(t, e) {
  const n = typeof t.$ref == "string" ? t.$ref : "", i = Gp(n, e);
  if (i)
    return i;
  if (t.type === "array" && typeof t.items == "object" && t.items !== null) {
    const o = Ho(t.items, e);
    if (o.isChild || o.isChildList)
      return { isChild: !1, isChildList: !0 };
  }
  const r = Qp(t, e);
  if (r)
    return r;
  const s = typeof t.properties == "object" && t.properties !== null ? t.properties : void 0;
  return t.type === "object" && s && (Object.hasOwn(s, "componentId") && (Object.hasOwn(s, "path") || Object.hasOwn(s, "dataBinding")) || Object.hasOwn(s, "explicitList") || Object.hasOwn(s, "template")) ? { isChild: !1, isChildList: !0 } : { isChild: !1, isChildList: !1 };
}
function em(t, e, n) {
  let i = !1;
  for (const r of t) {
    const s = Tn(r, e, n);
    if (s.isChildList)
      return { isChild: !1, isChildList: !0 };
    s.isChild && (i = !0);
  }
  return i ? { isChild: !0, isChildList: !1 } : { isChild: !1, isChildList: !1 };
}
function tm(t, e) {
  if (!t)
    return !1;
  if (t.startsWith("REF:")) {
    const r = In(t.substring(4).split("|")[0]);
    if (e.has(r))
      return !0;
  }
  const n = In(t.split("|")[0]);
  if (n && e.has(n))
    return !0;
  const i = t.trim();
  return !!e.has(i);
}
function nm(t, e) {
  if (!t)
    return !1;
  if (t.startsWith("REF:")) {
    const r = In(t.substring(4).split("|")[0]);
    if (e.has(r))
      return !0;
  }
  const n = In(t.split("|")[0]);
  if (n && e.has(n))
    return !0;
  const i = t.trim();
  return !!e.has(i);
}
function im(t, e) {
  const n = e.childListRefNames, i = e.childRefNames;
  for (const r of t) {
    if (tm(r, n))
      return { isChild: !1, isChildList: !0 };
    if (nm(r, i))
      return { isChild: !0, isChildList: !1 };
  }
  return null;
}
function rm(t, e, n) {
  const i = Tn(t, e, n);
  return i.isChild || i.isChildList ? { isChild: !1, isChildList: !0 } : { isChild: !1, isChildList: !1 };
}
function nc(t, e, n, i, r) {
  const s = Tn(t, n, i), o = Tn(e, n, i);
  return !!(r != null && r.isChildList) && Pt(t, n) && Pt(e, n) || s.isChildList && Pt(e, n) || o.isChildList && Pt(t, n) ? { isChild: !1, isChildList: !0 } : !!(r != null && r.isChild) && gt(t, n) && gt(e, n) || s.isChild && gt(e, n) || o.isChild && gt(t, n) || s.isChildList && gt(t, n) && gt(e, n) || o.isChildList && gt(e, n) && gt(t, n) ? { isChild: !0, isChildList: !1 } : { isChild: !1, isChildList: !1 };
}
function ic(t, e) {
  return Tn(t, e, /* @__PURE__ */ new Set());
}
function Tn(t, e, n) {
  if (!t || typeof t != "object")
    return { isChild: !1, isChildList: !1 };
  if (n.has(t))
    return { isChild: !1, isChildList: !1 };
  n.add(t);
  try {
    return sm(t, e, n);
  } finally {
    n.delete(t);
  }
}
function sm(t, e, n) {
  if (!("_def" in t) || !t._def)
    return Ho(t, e);
  const i = k(t);
  for (const l of i.traversed)
    if (l !== t && n.has(l))
      return { isChild: !1, isChildList: !1 };
  const r = i.refs.has("child-list") ? { isChild: !1, isChildList: !0 } : i.refs.has("component-id") ? { isChild: !0, isChildList: !1 } : im(i.descriptions, e), s = i.schema;
  if (!(s != null && s._def))
    return r ?? { isChild: !1, isChildList: !1 };
  if (s !== t && n.has(s))
    return { isChild: !1, isChildList: !1 };
  const o = new Set(n);
  for (const l of i.traversed)
    o.add(l);
  o.add(s);
  const a = s._def.typeName;
  if (a === "ZodIntersection") {
    const l = s._def;
    return nc(l.left, l.right, e, o, r);
  }
  if (r != null && r.isChildList)
    return r;
  const c = Ne(s);
  if (c) {
    const l = em(c, e, o);
    return l.isChildList ? l : l.isChild || r != null && r.isChild ? { isChild: !0, isChildList: !1 } : { isChild: !1, isChildList: !1 };
  }
  if (r)
    return r;
  if (a === "ZodArray")
    return rm(s._def.type, e, o);
  if (a === "ZodPipeline") {
    const l = s._def, d = l.in, u = l.out;
    if (k(d).hasTransform) {
      const h = Tn(d, e, o);
      if (h.isChild || h.isChildList)
        return h;
      const p = Tn(u, e, o);
      return p.isChildList && Pt(d, e) ? { isChild: !1, isChildList: !0 } : p.isChild && gt(d, e) ? { isChild: !0, isChildList: !1 } : { isChild: !1, isChildList: !1 };
    }
    return nc(d, u, e, o);
  }
  return ht(s) ? { isChild: !1, isChildList: !0 } : { isChild: !1, isChildList: !1 };
}
function gd(t, e, n) {
  const i = t.nestedRefs[e];
  if (i) {
    i.add(n);
    return;
  }
  t.nestedRefs[e] = /* @__PURE__ */ new Set([n]);
}
function bd(t) {
  if (typeof t != "object" || t === null)
    return [];
  const e = [], n = t;
  if (n.type === "array" || Object.hasOwn(n, "items")) {
    const i = n.items;
    if (typeof i == "object" && i !== null) {
      const r = i.properties;
      typeof r == "object" && r !== null && e.push(r);
    }
  }
  for (const i of ["oneOf", "anyOf", "allOf"]) {
    const r = n[i];
    if (Array.isArray(r))
      for (const s of r)
        e.push(...bd(s));
  }
  return e;
}
function vd(t) {
  if (t === !0)
    return !0;
  if (typeof t != "object" || t === null)
    return !1;
  const e = t;
  return e.type === void 0 || e.type === "string";
}
function Ad(t) {
  if (t === !0)
    return !0;
  if (typeof t != "object" || t === null)
    return !1;
  const e = t;
  return e.type === void 0 ? !0 : e.type !== "array" ? !1 : e.items === void 0 || vd(e.items);
}
function om(t, e, n) {
  var i, r;
  for (const [s, o] of Object.entries(t)) {
    const a = bd(o);
    let c = !1;
    for (const u of a)
      for (const [f, h] of Object.entries(u)) {
        const p = ic(h, n), y = f === "child" || !!((i = n.childPropertyNames) != null && i.has(f));
        (p.isChild || p.isChildList || y && typeof h == "object" && h !== null && h.type === "string") && (e.listRefs.add(s), gd(e, s, f), c = !0);
      }
    if (c)
      continue;
    const l = ic(o, n);
    if (l.isChildList) {
      e.listRefs.add(s);
      continue;
    }
    if (l.isChild) {
      e.singleRefs.add(s);
      continue;
    }
    if ((s === "child" || !!((r = n.childPropertyNames) != null && r.has(s))) && typeof o == "object" && o !== null && o.type === "string") {
      e.singleRefs.add(s);
      continue;
    }
    s === "children" && typeof o == "object" && o !== null && o.type === "array" && Ad(o) && e.listRefs.add(s);
  }
}
function wd(t, e, n) {
  if (!t || typeof t != "object")
    return;
  if (t._def) {
    const o = zo(t, n);
    for (const [a, c] of o)
      if (c.kind === "single")
        e.singleRefs.add(a);
      else if (c.kind === "list")
        e.listRefs.add(a);
      else if (c.kind === "nested") {
        e.listRefs.add(a);
        for (const l of c.keys)
          gd(e, a, l);
      }
    return;
  }
  const i = t, r = typeof i.properties == "object" && i.properties !== null ? i.properties : void 0;
  r && om(r, e, n);
  for (const o of ["allOf", "oneOf", "anyOf"]) {
    const a = i[o];
    if (Array.isArray(a))
      for (const c of a)
        wd(c, e, n);
  }
  const s = i.additionalProperties ?? i.unevaluatedProperties;
  vd(s) && (!r || !Object.hasOwn(r, "child")) && e.singleRefs.add("child"), Ad(s) && (!r || !Object.hasOwn(r, "children")) && e.listRefs.add("children");
}
function am(t, e) {
  var s;
  const n = {}, i = t, r = typeof ((s = i == null ? void 0 : i.components) == null ? void 0 : s.values) == "function" ? Array.from(i.components.values()) : Array.isArray(t) ? t : Array.from(t.values());
  for (const o of r) {
    const a = {
      singleRefs: /* @__PURE__ */ new Set(),
      listRefs: /* @__PURE__ */ new Set(),
      nestedRefs: {}
    };
    wd(o.schema, a, e), n[o.name] = {
      singleRefs: a.singleRefs,
      listRefs: a.listRefs,
      nestedRefs: a.nestedRefs
    };
  }
  return n;
}
const cm = /^REF:[^|#]*#\/\$defs\/DynamicBoolean(?:\||$)/;
function lm(t) {
  if (typeof t != "object" || t === null || Array.isArray(t))
    return;
  const e = t.valid;
  return typeof e == "boolean" ? e : void 0;
}
function Et(t) {
  if (typeof t == "boolean")
    return t;
  const e = lm(t);
  return e !== void 0 ? e : typeof t == "string" ? t.toLowerCase() === "true" : typeof t == "number" ? t !== 0 && !Number.isNaN(t) : !1;
}
function qs(t) {
  var n;
  const e = t._def;
  switch (e.typeName) {
    case "ZodOptional":
    case "ZodNullable":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodBranded":
    case "ZodReadonly":
      return e.innerType;
    case "ZodEffects":
      return e.schema;
    case "ZodLazy":
      return (n = e.getter) == null ? void 0 : n.call(e);
    default:
      return;
  }
}
function Jo(t) {
  let e = t;
  for (; e; ) {
    if (typeof e.description == "string" && cm.test(e.description))
      return !0;
    e = qs(e);
  }
  return !1;
}
function dm(t) {
  let e = t;
  for (let n = qs(e); n; n = qs(e))
    e = n;
  return e;
}
function um(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Rr(t, e) {
  if (Jo(t))
    return Et(e);
  if (typeof e != "object" || e === null)
    return e;
  const n = dm(t), i = n._def;
  if (i.typeName === "ZodArray" && Array.isArray(e) && i.type) {
    const r = i.type;
    let s = !1;
    const o = e.map((a) => {
      const c = Rr(r, a);
      return s || (s = c !== a), c;
    });
    return s ? o : e;
  }
  if (i.typeName === "ZodObject" && um(e)) {
    const r = n.shape;
    let s = !1;
    const o = {};
    for (const [a, c] of Object.entries(e)) {
      const l = r[a], d = l ? Rr(l, c) : c;
      s || (s = d !== c), o[a] = d;
    }
    return s ? o : e;
  }
  return e;
}
function J(t, e) {
  return {
    name: t.name,
    returnType: t.returnType,
    schema: t.schema,
    allowedCallers: t.allowedCallers,
    requiresUserActivation: t.requiresUserActivation,
    description: t.description,
    execute: e
  };
}
class Ee {
  /**
   * Self-contained JSON Schema for validating payloads against this catalog.
   *
   * Built from the catalog's model and memoized: from the definition of each
   * entry `toJson` writes, or, for an entry defined in code without
   * specification annotations, from its Zod schema. Common
   * types references are localized and the referenced standard definitions
   * for the catalog's protocol version, and any of the catalog's `defs` an
   * entry references, are bundled into `$defs`, together with the component
   * envelope and the `anyComponent`/`anyFunction` unions. Use `toJson` for the
   * catalog document itself.
   *
   * Each read returns a fresh copy that the caller may modify.
   */
  get validationSchema() {
    return this.cachedValidationSchema || (this.cachedValidationSchema = qp(this)), Ae(this.cachedValidationSchema);
  }
  /**
   * Dynamically reconstructs and memoizes the unified standard A2UI catalog JSON Schema document.
   *
   * @deprecated Use `validationSchema` for the bundled schema or `toJson` for
   *   the catalog document.
   */
  get catalogSchema() {
    return this.validationSchema;
  }
  /**
   * Returns the unbundled catalog document for this catalog, assembled from
   * its model and memoized.
   *
   * The document-level fields come from the catalog (`CatalogDocumentOptions`).
   * An entry `fromJson` loaded is written as its definition, with references
   * kept as written, unless it references a local definition the catalog
   * lacks. An entry defined in code whose schema is a specification model is
   * computed from its model in the layout of the catalog's protocol version,
   * with its mixins and the `defModels` written to `$defs`; any other entry
   * is generated from its Zod schema. Common types references are written
   * against `commonTypesUri`. The `anyComponent` and `anyFunction` unions are
   * computed from the entries. So for a catalog loaded with `fromJson`, the
   * result equals the loaded document (minus any entries that the document's
   * `anyComponent.oneOf` or `anyFunction.oneOf` unions omit, which `fromJson`
   * filters out on load), and for a built-in basic catalog, the published
   * document.
   *
   * @returns A fresh document that the caller may modify.
   */
  toJson() {
    return this.cachedDocument || (this.cachedDocument = ep(this)), Ae(this.cachedDocument);
  }
  /**
   * Returns a catalog with this catalog's ID, version, theme and
   * document-level fields, and the given entries instead of its own.
   *
   * Definitions of `defs` that only entries left out referenced are dropped,
   * so `toJson` of the result does not carry, say, the mixin of a pruned
   * component. Catalog transformers use it to derive a catalog.
   *
   * @param components The components of the new catalog.
   * @param functions The functions of the new catalog.
   * @returns A new catalog.
   */
  withEntries(e, n) {
    return this.rebuild(e, n, {
      id: this.id,
      schemaId: this.schemaId,
      title: this.title,
      description: this.description,
      instructions: this.instructions
    });
  }
  /**
   * Returns a shallow copy of this catalog with the specified fields or
   * entries replaced.
   *
   * When `agentFunctions` is provided and `functions` is omitted, any existing
   * `AgentFunction` entries in this catalog are first restored to their
   * original `declaration` (or dropped when they had no `declaration`) before
   * the new `agentFunctions` are merged in.
   *
   * @param options Fields and entries to override on the copied catalog.
   * @returns A new `Catalog` instance.
   * @throws {A2uiCatalogError} If an agent function's JSON Schema has a local
   *   `$defs` entry that the catalog's `$defs`, or another agent function's,
   *   defines differently.
   */
  copyWith(e = {}) {
    const n = e.components !== void 0 ? [...e.components] : [...this.components.values()];
    let i;
    if (e.functions !== void 0)
      i = [...e.functions];
    else if (e.agentFunctions !== void 0) {
      i = [];
      for (const o of this.functions.values())
        Vt(o) ? o.declaration !== void 0 && i.push(o.declaration) : i.push(o);
    } else
      i = [...this.functions.values()];
    const r = e.catalogId ?? this.id, s = pm(r, i, e.agentFunctions);
    return this.rebuild(n, s, {
      id: r,
      protocolVersion: e.protocolVersion ?? this.protocolVersion,
      themeSchema: e.themeSchema ?? this.themeSchema,
      schemaId: this.schemaId,
      title: this.title,
      description: this.description,
      instructions: e.instructions ?? this.instructions
    });
  }
  /**
   * Returns a new catalog, under its own ID, built from entries of this one
   * and new entries.
   *
   * In `components` and `functions`, a name keeps this catalog's entry of
   * that name, and an entry adds it, or replaces this catalog's entry of the
   * same name. Leaving either list out keeps all of this catalog's entries of
   * that kind. The new catalog keeps this catalog's version, theme and the
   * document-level fields that describe its layout, and drops `defs` that only
   * entries left out referenced, as `withEntries` does.
   *
   * It does not keep this catalog's `$id`, title, description or
   * instructions, which describe this catalog: instructions often name its
   * ID and its components in their examples, so they would teach a model to
   * write messages for the wrong catalog.
   *
   * @returns A new catalog.
   * @throws {A2uiCatalogError} If a name is not an entry of this catalog.
   */
  derive(e) {
    const n = (i, r, s) => s === void 0 ? [...r.values()] : s.map((o) => {
      if (typeof o != "string")
        return o;
      const a = r.get(o);
      if (!a)
        throw new te(`Catalog '${this.id}' has no ${i} '${o}' to derive catalog '${e.catalogId}' from.`);
      return a;
    });
    return this.rebuild(n("component", this.components, e.components), n("function", this.functions, e.functions), { id: e.catalogId, instructions: e.instructions });
  }
  /**
   * Builds a catalog with this catalog's version, theme and layout, the given
   * entries and the given fields that describe the catalog.
   */
  rebuild(e, n, i) {
    const r = e.length !== this.components.size || e.some((c) => this.components.get(c.name) !== c), s = n.length !== this.functions.size || n.some((c) => this.functions.get(c.name) !== c);
    let o = this.defs;
    if (o && (r || s)) {
      const c = { ...o };
      r && delete c.anyComponent, s && delete c.anyFunction, o = c;
    }
    const a = this.unions ? {
      anyComponent: this.unions.anyComponent || r,
      anyFunction: this.unions.anyFunction || s
    } : void 0;
    return new Ee(i.id, i.protocolVersion ?? this.protocolVersion, e, n, {
      themeSchema: i.themeSchema ?? this.themeSchema,
      instructions: i.instructions,
      schemaUri: this.schemaUri,
      schemaId: i.schemaId,
      title: i.title,
      description: i.description,
      declaredProtocolVersion: this.declaredProtocolVersion,
      declaresCatalogId: this.declaresCatalogId,
      declaresComponents: this.declaresComponents,
      functionsLayout: this.functionsLayout,
      unions: a,
      defs: Hh(o, [...this.components.values(), ...this.functions.values()], [...e, ...n], this.extensionFields),
      extensionFields: this.extensionFields,
      commonTypesUri: this.commonTypesUri,
      themeLocation: this.themeLocation,
      defModels: this.defModels
    });
  }
  /**
   * Lazily computed component reference map for child reference extraction and topology validation.
   */
  get componentRefMap() {
    if (!this._componentRefMap) {
      const e = B(this.protocolVersion, "1.0") ? Po : B(this.protocolVersion, "0.9") ? Mo : Fo;
      this._componentRefMap = am(this, e);
    }
    return this._componentRefMap;
  }
  constructor(e, n, i, r, s, o) {
    let a, c, l, d, u;
    if (typeof n != "string" ? (a = "0.9", c = n ?? [], l = i ?? [], d = r, u = s) : (a = n, c = i ?? [], l = r ?? [], d = s, u = o), !a)
      throw new te("protocolVersion must be provided.");
    this.id = e, this.protocolVersion = a;
    const f = /* @__PURE__ */ new Map();
    for (const w of c)
      f.set(w.name, w);
    this.components = f;
    const h = Zo(d) ? { themeSchema: d } : d ?? {}, p = Va(h.defs);
    l.some(Vt) && fm(this.id, l);
    const y = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map();
    for (const w of l)
      if (Vt(w)) {
        const S = vp(w, p);
        y.set(w.name, S), v.set(w.name, S);
      } else
        y.set(w.name, w), b.set(w.name, w);
    if (v.size > 0) {
      if (!B(this.protocolVersion, Kn.V1_0))
        throw new te(`Catalog '${this.id}' targets protocol version ${this.protocolVersion}, but agent functions need v1.0 or later.`);
      hm(p, v.values());
      for (const [w, S] of v) {
        qn(w, `function identifier: '${w}'`);
        const F = /* @__PURE__ */ new Set([
          ...cp(S.schema),
          ...S.declaredParameterNames ?? []
        ]);
        for (const $ of F)
          qn($, `argument identifier: '${$}' in function '${w}'`);
      }
    }
    this.functions = y, this.agentFunctions = v, this.rendererFunctions = b, this.themeSchema = h.themeSchema, this.instructions = h.instructions ?? u, this.schemaUri = h.schemaUri, this.schemaId = h.schemaId, this.title = h.title, this.description = h.description, this.declaredProtocolVersion = h.declaredProtocolVersion, this.declaresCatalogId = h.declaresCatalogId ?? !0, this.declaresComponents = h.declaresComponents ?? !0, this.functionsLayout = h.functionsLayout, this.unions = h.unions ? Object.freeze({ ...h.unions }) : void 0, this.defs = p, this.extensionFields = Va(h.extensionFields), this.commonTypesUri = h.commonTypesUri, this.themeLocation = h.themeLocation, this.defModels = h.defModels ? Object.freeze([...h.defModels]) : void 0, this.invoker = mm(this.id, this.protocolVersion, this.functions, this);
  }
  /**
   * Constructs a schema-only Catalog from an authored A2UI catalog document.
   *
   * Each entry is a `JsonComponentApi` or `JsonFunctionApi` whose model is
   * its definition as written, from which its Zod schema is derived on first
   * use, and the catalog keeps the document-level fields, so `toJson` returns
   * the document unchanged.
   *
   * @param json Raw catalog document or client capabilities inline catalog.
   * @param protocolVersion Protocol version of the catalog. When given, it
   *   takes precedence over the `protocolVersion` the document declares: it
   *   becomes the catalog's `protocolVersion` and selects the version's
   *   loading rules, while `toJson` still writes the version the document
   *   declares. When omitted, the document's version applies, and for a
   *   document that declares none, such as those published before v1.0,
   *   `DEFAULT_PROTOCOL_VERSION`.
   * @param catalogId Catalog ID to use instead of the one the document
   *   declares, or for a document that declares none, such as the v0.8 basic
   *   catalog. It becomes the catalog's `id`, and replaces the document's own
   *   `catalogId` in `toJson`; a document that declares none still has none
   *   in `toJson`.
   * @returns A new Catalog populated with component and function schemas.
   * @throws {Error} If the catalog ID is missing or not a string.
   * @throws {A2uiCatalogError} If a v1.0 catalog has a `$ref` to a document
   *   other than itself or `common_types.json`, such as another catalog. Such
   *   a reference is never fetched.
   */
  static fromJson(e, n, i) {
    const { id: r, protocolVersion: s, components: o, functions: a, ...c } = pp(e, n, i);
    return new Ee(r, s, o, a, c);
  }
  /**
   * Constructs a schema-only Catalog directly from a raw A2UI catalog schema.
   *
   * @deprecated Use `Catalog.fromJson` instead.
   * @param catalogSchema Raw catalog schema or client capabilities payload object.
   * @param protocolVersion Protocol version of the catalog, which takes
   *   precedence over the one the schema declares, as in `fromJson`.
   * @returns A new Catalog populated with component and function schemas.
   * @throws {Error} If the catalog ID is missing or not a string.
   */
  static fromSchema(e, n) {
    return Ee.fromJson(e, n);
  }
}
function fm(t, e) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (n.has(i.name))
      throw new te(`Catalog '${t}' already has a function named '${i.name}'.`);
    n.add(i.name);
  }
}
function hm(t, e) {
  var i;
  const n = /* @__PURE__ */ new Map();
  for (const [r, s] of Object.entries(t ?? {}))
    n.set(r, { definition: s });
  for (const r of e) {
    const s = (i = r.jsonSchema) == null ? void 0 : i.$defs;
    if (!(typeof s != "object" || s === null || Array.isArray(s)))
      for (const [o, a] of Object.entries(s)) {
        const c = n.get(o);
        if (c === void 0) {
          n.set(o, { definition: a, owner: r.name });
          continue;
        }
        if (!Mi(c.definition, a)) {
          const l = c.owner === void 0 ? "the catalog" : `agent function '${c.owner}'`;
          throw new te(`Agent function '${r.name}' defines $defs '${o}' differently from ${l}.`);
        }
      }
  }
}
function pm(t, e, n) {
  if (n === void 0)
    return [...e];
  const i = [...e], r = /* @__PURE__ */ new Map();
  for (let o = 0; o < i.length; o++)
    r.set(i[o].name, o);
  const s = /* @__PURE__ */ new Set();
  for (const o of n) {
    if (!Vt(o))
      throw new te(`Catalog '${t}' agentFunctions entry '${String((o == null ? void 0 : o.name) ?? o)}' is not an \`AgentFunction\`.`);
    if (s.has(o.name))
      throw new te(`agentFunctions lists '${o.name}' more than once; give each agent function its own name.`);
    s.add(o.name);
    const a = r.get(o.name);
    if (o.declaration !== void 0) {
      if (a === void 0)
        throw new te(`Catalog '${t}' has no function named '${o.name}' for AgentFunction.fromApi to bind; build an agent function the catalog doesn't declare with new AgentFunction(...).`);
      if (i[a] !== o.declaration)
        throw new te(`Agent function '${o.name}' was built with AgentFunction.fromApi from a different declaration than the one in catalog '${t}' (for example, from a reloaded or copied catalog); build it from this catalog's entry: AgentFunction.fromApi(catalog.functions.get('${o.name}')!, handler).`);
      i[a] = o;
    } else if (a === void 0)
      r.set(o.name, i.length), i.push(o);
    else
      throw new te(`Catalog '${t}' already has a function named '${o.name}', so an agent function can't use that name: a renderer that implements the other function would run it instead of calling the agent. Give the agent function its own name, or bind a handler to the declared function with AgentFunction.fromApi(catalog.functions.get('${o.name}')!, handler).`);
  }
  return i;
}
function mm(t, e, n, i) {
  const r = B(e, Kn.V1_0);
  return (s, o, a, c) => {
    const l = n.get(s) ?? (r && s === "@index" ? ko : void 0), d = l == null ? void 0 : l.execute;
    if (typeof d != "function") {
      const f = r && !s.startsWith("@") && a && Vf(a) ? a.surface : void 0;
      if (f != null && f.agentFunctionCaller)
        return ym(f, t, s, l, o, a, c);
    }
    if (!l)
      throw new Z(`Function not found in catalog '${t}': ${s}`, s);
    if (Sd(l), xd(l, a), typeof d != "function")
      throw new Z(`Function '${s}' in catalog '${t}' is schema-only and has no implementation.`, s);
    const u = r && !s.startsWith("@") && t && a instanceof dt ? xl(a, t, i) : a;
    return Cd(o, c, (f) => {
      try {
        const h = Rr(l.schema, f), p = l.schema.parse(h);
        return d.call(l, p, u, c);
      } catch (h) {
        throw (h == null ? void 0 : h.name) === "ZodError" || h instanceof Ue ? new Z(`Validation failed for function '${s}': ${h.message}`, s, h.errors ?? h.issues) : h;
      }
    });
  };
}
function Cd(t, e, n) {
  const i = rt(t);
  return me(i) ? Promise.resolve(i).then((r) => Ge(r) ?? (e != null && e.aborted ? void 0 : n(r))) : Ge(i) ?? n(i);
}
function ym(t, e, n, i, r, s, o) {
  i && (Sd(i), xd(i, s));
  const a = !!s.isActionExecution;
  return Cd(r, o, (c) => {
    let l = c ?? {};
    if (i) {
      l = Rr(i.schema, l);
      const d = i.schema.safeParse(l);
      if (!d.success)
        throw new Z(`Validation failed for function '${n}': ${d.error.message}`, n, d.error.errors);
      l = d.data;
    }
    return t.callAgentFunction({ "@call": n, catalogId: e, args: l }, { abortSignal: o, bypassCache: a });
  });
}
function Sd(t) {
  if (t.allowedCallers === "agentOnly")
    throw new Z(`Function '${t.name}' cannot be called by renderer (allowedCallers is agentOnly).`, t.name);
}
function xd(t, e) {
  var s;
  if (!t.requiresUserActivation)
    return;
  const n = !!(e != null && e.isPassiveEvaluation), r = !!!(e != null && e.isUserActivated) && typeof navigator < "u" && !(((s = navigator.userActivation) == null ? void 0 : s.isActive) ?? !0);
  if (n || r)
    throw new Z(`Function '${t.name}' requires user activation and cannot be evaluated without an active user gesture.`, t.name);
}
class De {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
  }
  /**
   * Subscribes to the event.
   *
   * @param listener The listener function to call when the event is emitted.
   * @returns A subscription object that can be used to unsubscribe.
   */
  subscribe(e) {
    return this.listeners.add(e), {
      unsubscribe: () => this.listeners.delete(e)
    };
  }
  /**
   * Emits an event to all subscribers.
   *
   * @param data The data to pass to subscribers.
   */
  async emit(e) {
    for (const n of this.listeners)
      try {
        const i = n(e);
        i && typeof i.then == "function" && await i;
      } catch (i) {
        console.error("EventEmitter error:", i);
      }
  }
  /**
   * Removes all registered listeners and disposes the emitter.
   */
  dispose() {
    this.listeners.clear();
  }
}
const kr = 50, zi = 5, Id = /^(?:(?:\/(?:[^~/]|~[01])*)*|(?:[^~/]|~[01])+(?:\/(?:[^~/]|~[01])*)*)$/;
function* Hi(t, e, n, i = !1) {
  if (typeof t == "string")
    yield [t, e];
  else if (Array.isArray(t))
    for (let r = 0; r < t.length; r++) {
      const s = t[r], o = `${e}[${r}]`;
      yield* Hi(s, o, n, !0);
    }
  else if (typeof t == "object" && t !== null) {
    const r = t, s = Object.hasOwn(r, "componentId") && typeof r.componentId == "string" && (Object.hasOwn(r, "path") || Object.hasOwn(r, "dataBinding")), o = !i && (Array.isArray(r.explicitList) || typeof r.template == "object" && r.template !== null);
    if (n != null && n.size && (i || !s && !o || Array.from(n).some((a) => Object.hasOwn(r, a))))
      for (const a of n)
        Object.hasOwn(r, a) && (yield* Hi(r[a], `${e}.${a}`));
    else if (s)
      yield [r.componentId, `${e}.componentId`];
    else {
      if (Object.hasOwn(r, "path") || Object.hasOwn(r, "@path") || Object.hasOwn(r, "call") || Object.hasOwn(r, "@call"))
        return;
      for (const [a, c] of Object.entries(r))
        yield* Hi(c, `${e}.${a}`);
    }
  }
}
function gm(t) {
  return t.componentRefMap;
}
function* Go(t, e) {
  if (!t || typeof t != "object")
    return;
  const n = e instanceof Ee ? gm(e) : e, i = t.component;
  let r = "", s = t;
  if (typeof i == "string")
    r = i;
  else if (typeof i == "object" && i !== null) {
    const d = i;
    r = Object.keys(d)[0] ?? "", s = d[r] ?? {};
  }
  if (!r || typeof s != "object" || s === null)
    return;
  const o = n[r], a = o ? o.singleRefs : /* @__PURE__ */ new Set(), c = o ? o.listRefs : /* @__PURE__ */ new Set(), l = o == null ? void 0 : o.nestedRefs;
  for (const [d, u] of Object.entries(s))
    (a.has(d) || c.has(d)) && (yield* Hi(u, d, l == null ? void 0 : l[d]));
}
function sn(t, e, n) {
  if (e > kr)
    throw new un(`Global recursion limit exceeded: Depth > ${kr}`);
  if (Array.isArray(t)) {
    for (const i of t)
      sn(i, e + 1, n);
    return;
  }
  if (typeof t == "object" && t !== null) {
    const i = t;
    for (const o of [i.path, i["@path"]])
      if (typeof o == "string" && !Id.test(o))
        throw new N(`Invalid path syntax: '${o}'`);
    const r = Object.hasOwn(i, "functionCall") && typeof i.functionCall == "object" && i.functionCall !== null, s = (Object.hasOwn(i, "call") || Object.hasOwn(i, "@call")) && Object.hasOwn(i, "args");
    if (r) {
      if (n >= zi)
        throw new un(`Recursion limit exceeded: functionCall depth > ${zi}`);
      for (const [o, a] of Object.entries(i))
        o === "functionCall" ? sn(a, e + 1, n + 1) : sn(a, e + 1, n);
    } else if (s) {
      if (n >= zi)
        throw new un(`Recursion limit exceeded: functionCall depth > ${zi}`);
      for (const [o, a] of Object.entries(i))
        o === "args" ? sn(a, e + 1, n + 1) : sn(a, e + 1, n);
    } else
      for (const o of Object.values(i))
        sn(o, e + 1, n);
  }
}
function bm(t) {
  sn(t, 0, 0);
}
class _d {
  /**
   * Initializes a new `SurfaceComponentsModel` instance.
   *
   * @param catalogOrRefMap Optional Catalog or precomputed ComponentRefMap used for schema-driven child reference extraction.
   */
  constructor(e) {
    this.components = /* @__PURE__ */ new Map(), this._onCreated = new De(), this._onDeleted = new De(), this.onCreated = this._onCreated, this.onDeleted = this._onDeleted, e && this.setCatalog(e);
  }
  /**
   * Associates a catalog or reference map with this model for schema-driven child detection.
   *
   * @param catalogOrRefMap Catalog instance or ComponentRefMap.
   */
  setCatalog(e) {
    this.refMap = e instanceof Ee ? e.componentRefMap : e;
  }
  /**
   * Retrieves a component by its ID.
   *
   * @param id The ID of the component to retrieve.
   * @returns The component model, or undefined if not found.
   */
  get(e) {
    return this.components.get(e);
  }
  /**
   * Returns a copy of the internal component map.
   *
   * @returns Map of component models keyed by component ID.
   */
  getAll() {
    return new Map(this.components);
  }
  /**
   * Checks whether a component with the specified ID exists in the model.
   *
   * @param id Component identifier to check.
   * @returns Whether the component exists in the model.
   */
  has(e) {
    return this.components.has(e);
  }
  /**
   * Returns an iterator over the component ID and model entries.
   */
  get entries() {
    return this.components.entries();
  }
  /**
   * Returns an iterator over all component IDs in the model.
   */
  get keys() {
    return this.components.keys();
  }
  /**
   * Returns an iterator over all component models in the model.
   */
  get values() {
    return this.components.values();
  }
  /**
   * Total number of components in the model.
   */
  get size() {
    return this.components.size;
  }
  /**
   * Returns a readonly map of all active components in the model.
   */
  get componentsMap() {
    return this.components;
  }
  /**
   * Adds a component to the model.
   * Throws an error if a component with the same ID already exists.
   *
   * @param component The component to add.
   */
  addComponent(e) {
    if (this.components.has(e.id))
      throw new xi(`Component with id '${e.id}' already exists.`);
    this.components.set(e.id, e), this._onCreated.emit(e);
  }
  /**
   * Adds a component to the model at a position in its order.
   *
   * The model holds its components in the order they were added, and iteration, topology
   * checks and their error messages follow it. This puts the component where `index` says
   * instead of last, as when an undo restores a component that an update replaced: the
   * replacement went last, the restored component goes back where it was. Inserting before
   * the last position rebuilds the order, so it takes time in proportion to the components
   * the model holds. Like `addComponent`, it fires `onCreated`.
   *
   * @param index How many components come before it. An index at or past the end adds it
   *     last.
   * @param component The component to add.
   * @throws {A2uiStateError} If a component with the same ID already exists.
   */
  insertComponent(e, n) {
    if (this.components.has(n.id))
      throw new xi(`Component with id '${n.id}' already exists.`);
    if (e < this.components.size) {
      const i = [...this.components].slice(Math.max(0, e));
      for (const [r] of i)
        this.components.delete(r);
      this.components.set(n.id, n);
      for (const [r, s] of i)
        this.components.set(r, s);
    } else
      this.components.set(n.id, n);
    this._onCreated.emit(n);
  }
  /**
   * Removes a component from the model by its ID.
   * Disposes of the component upon removal.
   *
   * @param id The ID of the component to remove.
   */
  removeComponent(e) {
    const n = this.components.get(e);
    n && (this.components.delete(e), n.dispose(), this._onDeleted.emit(e));
  }
  /**
   * Extracts child component references for a given component identifier.
   *
   * @param componentId The ID of the component whose children should be resolved.
   * @returns Array of tuples containing `[referencedId, propertyPath]`.
   */
  getChildReferences(e) {
    const n = this.components.get(e);
    if (!n)
      return [];
    const i = n.catalog.components.size ? n.catalog.componentRefMap : this.refMap ?? n.catalog.componentRefMap;
    return Array.from(Go(n.componentTree, i));
  }
  /**
   * Returns array of referenced child component IDs for a given component identifier.
   *
   * @param componentId The ID of the component whose child IDs should be retrieved.
   * @returns Array of unique child component IDs.
   */
  getChildIds(e) {
    return this.getChildReferences(e).map(([n]) => n);
  }
  /**
   * Detects self-references, circular dependencies, and exceeds depth limits via DFS.
   *
   * @param options Configuration specifying root node, max depth, or allowing missing root.
   * @returns Set of visited component identifiers.
   * @throws {A2uiRecursionError} When self-reference, cycle, or max depth limit is exceeded.
   */
  detectCycles(e = {}) {
    const n = e.rootId ?? "root", i = e.maxDepth ?? kr, r = e.allowMissingRoot ?? !1;
    for (const c of this.components.values())
      for (const [l, d] of this.getChildReferences(c.id))
        if (l === c.id)
          throw new un(`Circular reference detected: Component '${c.id}' references itself in field '${d}' (Self-reference detected)`);
    const s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = (c, l) => {
      if (l > i)
        throw new un(`Global recursion limit exceeded: logical depth > ${i}`);
      s.add(c), o.add(c);
      const d = this.getChildIds(c);
      for (const u of d)
        if (this.components.has(u)) {
          if (!s.has(u))
            a(u, l + 1);
          else if (o.has(u))
            throw new un(`Circular reference detected involving component '${u}'`);
        }
      o.delete(c);
    };
    if (r) {
      const c = Array.from(this.components.keys()).sort();
      for (const l of c)
        s.has(l) || a(l, 0);
    } else
      this.components.has(n) && a(n, 0);
    return s;
  }
  /**
   * Validates topology, completeness, and references across the component hierarchy.
   *
   * @param options Validation settings (allowMissingRoot, allowDanglingReferences, allowOrphanComponents).
   * @throws {A2uiIntegrityError} If missing root, dangling references, or orphan components exist.
   * @throws {A2uiRecursionError} If self-reference, cycle, or depth limit is detected.
   */
  validateTopology(e = {}) {
    if (this.components.size === 0)
      return;
    const n = e.rootId ?? "root", i = e.allowMissingRoot ?? !1, r = e.allowDanglingReferences ?? !1, s = e.allowOrphanComponents ?? !1;
    if (!i && !this.components.has(n))
      throw new Mt(`Missing root component: No component has id='${n}'`);
    if (!r) {
      for (const a of this.components.values())
        for (const [c, l] of this.getChildReferences(a.id))
          if (!this.components.has(c))
            throw new Mt(`Component '${a.id}' references non-existent component '${c}' in field '${l}' (Dangling reference '${c}' in component '${a.id}')`);
    }
    const o = this.detectCycles({ rootId: n, allowMissingRoot: i, maxDepth: e.maxDepth });
    if (!s && !i && o.size < this.components.size) {
      const a = Array.from(this.components.keys()).filter((c) => !o.has(c)).sort();
      if (a.length > 0)
        throw new Mt(`Component '${a[0]}' is not reachable from '${n}' (Orphaned component '${a[0]}' is not reachable from root)`);
    }
  }
  /**
   * Performs non-throwing validation of references and topology across the component graph.
   * Returns an array containing the first validation error encountered, or an empty array if valid.
   *
   * @param options Validation options.
   * @returns Array of validation error objects.
   */
  validateReferences(e = {}) {
    const n = [];
    try {
      this.validateTopology(e);
    } catch (i) {
      i instanceof N ? n.push(i) : i instanceof Error && n.push(new N(i.message));
    }
    return n;
  }
  /**
   * Disposes the model, clearing all components and update event emitters.
   */
  dispose() {
    const e = Array.from(this.components.keys());
    for (const n of this.components.values())
      n.dispose();
    this.components.clear();
    for (const n of e)
      this._onDeleted.emit(n);
    this._onCreated.dispose(), this._onDeleted.dispose();
  }
}
function vm(t) {
  if (!t)
    return;
  const e = Se(t);
  return e ? B(e, "1.0") ? e : `v${e}` : t;
}
class zs {
  /**
   * Sends calls to functions the renderer does not implement to the agent.
   *
   * When set, a v1.0 catalog's invoker routes a call whose function has no
   * local implementation in that catalog (undeclared, or declared
   * schema-only) here instead of failing, as the v1.0 fallback routing
   * defines. When unset, such a call fails with an `EXPRESSION_ERROR`.
   *
   * Setting a different caller, or clearing it, drops the shared in-flight
   * calls and the cached answers of the previous one.
   */
  get agentFunctionCaller() {
    return this._agentFunctionCaller;
  }
  set agentFunctionCaller(e) {
    e !== this._agentFunctionCaller && (this._agentFunctionCaller = e, this.inFlightAgentCalls.clear(), this.settledAgentCalls.clear());
  }
  /**
   * The most settled agent function answers this surface caches (256 by
   * default). When the cache is full, the oldest answer is evicted first.
   * Lowering it evicts the oldest answers beyond the new bound.
   *
   * @throws {RangeError} On set, if the value isn't a positive integer.
   */
  get maxAgentCallCacheEntries() {
    return this._maxAgentCallCacheEntries;
  }
  set maxAgentCallCacheEntries(e) {
    for (rc(e), this._maxAgentCallCacheEntries = e; this.settledAgentCalls.size > e; )
      this.evictOldestAgentCall();
  }
  evictOldestAgentCall() {
    const e = this.settledAgentCalls.keys().next().value;
    e !== void 0 && this.settledAgentCalls.delete(e);
  }
  /**
   * Whether this surface has been disposed.
   */
  get disposed() {
    return this.isDisposed;
  }
  constructor(e, n, i = /* @__PURE__ */ new Map(), r = {}, s = !1, o, a = "root", c, l, d) {
    this.id = e, this.defaultCatalog = n, this.rootId = a, this._onAction = new De(), this._onError = new De(), this._onWarning = new De(), this._onMetadataChanged = new De(), this.onAction = this._onAction, this.onError = this._onError, this.onWarning = this._onWarning, this.onMetadataChanged = this._onMetadataChanged, this.inFlightAgentCalls = /* @__PURE__ */ new Map(), this.settledAgentCalls = /* @__PURE__ */ new Map(), this._maxAgentCallCacheEntries = Am, this.isDisposed = !1, d !== void 0 && (rc(d), this._maxAgentCallCacheEntries = d), this._metadataSignal = ve(Ut(c)), this.metadataSignal = Lt(() => ye(this._metadataSignal)), this.protocolVersion = vm(l ?? (n == null ? void 0 : n.protocolVersion));
    let u, f = {}, h = !1;
    if (i != null && !(i instanceof Map))
      if (typeof i == "object" && !Array.isArray(i))
        f = i, h = r === !0, o = s instanceof pr ? s : void 0, u = void 0;
      else
        throw new TypeError("availableCatalogs must be a Map, or undefined/null. Note that availableCatalogs is now the 3rd argument to SurfaceModel and theme is the 4th argument.");
    else
      u = i, f = r ?? {}, h = !!s;
    this.theme = f, this.sendDataModel = h;
    const p = new Map(u ?? []);
    n != null && n.id && !p.has(n.id) && p.set(n.id, n), this.availableCatalogs = p, this.dataModel = o ?? new pr({}), this.componentsModel = new _d(n);
  }
  /**
   * The surface's default catalog.
   *
   * @deprecated Use {@link defaultCatalog}. Renamed for symmetry with the other
   *   SDKs now that a surface can carry more than one catalog. This alias will
   *   be removed in a future release. Typed as always present because every
   *   pre-1.0 surface has a default catalog.
   */
  get catalog() {
    return this.defaultCatalog;
  }
  /**
   * Resolves the catalog that an item on this surface uses.
   *
   * An item that names a catalog uses that entry of {@link availableCatalogs};
   * one that names none uses the {@link defaultCatalog}. Both the message
   * processor, when validating a payload, and `DataContext`, when running a
   * function call, resolve catalogs through this method.
   *
   * @param catalogId Catalog the item names, or `undefined` when it names none.
   * @param subject Description of the item for error messages, such as
   *   `Function call 'formatDate'`.
   * @returns The catalog the item resolves to.
   * @throws {A2uiCatalogError} If the named catalog is not available on this
   *   surface, or if the item names none and the surface has no default
   *   catalog.
   */
  resolveCatalog(e, n = "Item") {
    return xs(this, e, n);
  }
  /**
   * Sends a function call to the agent through {@link agentFunctionCaller}.
   *
   * For reactive bindings, a settled answer for the same catalog, function and
   * canonical arguments is returned from the surface cache, and a call
   * identical to one still awaiting its response shares that response instead
   * of sending another message, so re-evaluating a binding or flipping a bound
   * argument back does not repeat the request. Each caller receives its own
   * copy of a shared or cached answer. Failed calls are evicted on failure,
   * and imperative action calls (`bypassCache`) always execute fresh.
   *
   * Arguments that JSON cannot represent (such as `NaN`, a `Date` or an
   * `undefined` array element) fail the call locally; an `undefined` object
   * property is omitted.
   *
   * @param call The call to send, naming the catalog it resolved to.
   * @param options Optional settings: an `abortSignal`, and `bypassCache` for
   *   imperative action calls.
   * @returns A promise resolving to the agent's result.
   * @throws {A2uiRpcError} Through the returned promise, with code
   *   `CANCELLED`, if the surface is disposed, or is disposed or given another
   *   caller before the call is sent.
   * @throws {A2uiExpressionError} Through the returned promise, if no
   *   {@link agentFunctionCaller} is set or the arguments are not valid JSON.
   */
  callAgentFunction(e, n) {
    const i = n == null ? void 0 : n.abortSignal;
    if (this.isDisposed)
      return Promise.reject(new Ce(`Surface '${this.id}' has been disposed.`, ee.CANCELLED));
    const r = this.agentFunctionCaller;
    if (!r)
      return Promise.reject(new Z(`Function '${e["@call"]}' is not implemented locally and surface '${this.id}' cannot call the agent.`, e["@call"]));
    if (i != null && i.aborted)
      return Promise.resolve(void 0);
    let s;
    try {
      s = gl(e.args ?? {});
    } catch (u) {
      return Promise.reject(new Z(`Arguments of function '${e["@call"]}' are not valid JSON: ${u.message}.`, e["@call"]));
    }
    e = { ...e, args: s };
    const a = !!(n != null && n.bypassCache) ? void 0 : bl([e.catalogId, e["@call"], s]);
    if (a !== void 0) {
      const u = this.settledAgentCalls.get(a);
      if (u !== void 0)
        return Promise.resolve(os(u.value));
      const f = this.inFlightAgentCalls.get(a);
      if (f)
        return i ? f.signals.add(i) : f.hasUnabortedCaller = !0, f.promise.then(os);
    }
    const c = {
      promise: void 0,
      signals: new Set(i ? [i] : []),
      hasUnabortedCaller: !i
    }, l = () => {
      a !== void 0 && this.inFlightAgentCalls.get(a) === c && this.inFlightAgentCalls.delete(a);
    }, d = Promise.resolve().then(() => {
      if (this.isDisposed || this._agentFunctionCaller !== r)
        throw l(), new Ce(`Pending calls for surface '${this.id}' were cancelled.`, ee.CANCELLED);
      if (!c.hasUnabortedCaller && Array.from(c.signals).every((u) => u.aborted)) {
        l();
        return;
      }
      return r(e).then((u) => {
        if (l(), a !== void 0 && !this.isDisposed && this._agentFunctionCaller === r) {
          for (this.settledAgentCalls.delete(a); this.settledAgentCalls.size >= this._maxAgentCallCacheEntries; )
            this.evictOldestAgentCall();
          this.settledAgentCalls.set(a, { value: os(u) });
        }
        return u;
      }, (u) => {
        throw l(), u;
      });
    });
    return c.promise = d, a !== void 0 && (this.inFlightAgentCalls.set(a, c), d.then(l, l)), d;
  }
  /**
   * Synchronous snapshot of the surface's metadata envelope.
   */
  get metadata() {
    return ne(this._metadataSignal);
  }
  /**
   * Replaces the surface's metadata envelope, validating UAX #31 extension
   * keys and emitting changes when structurally modified.
   */
  set metadata(e) {
    const n = Ut(e);
    Rs(ne(this._metadataSignal), n) || (se(this._metadataSignal, n), this._onMetadataChanged.emit(n));
  }
  /**
   * Convenience view of `metadata.extensions`.
   */
  get extensions() {
    var e;
    return (e = ne(this._metadataSignal)) == null ? void 0 : e.extensions;
  }
  /**
   * Sets a single extension entry on the surface metadata.
   *
   * Passing `undefined` removes the extension key. Passing `null` stores
   * `null` as an explicit JSON value.
   *
   * @param key Extension identifier (must satisfy UAX #31).
   * @param value Extension payload value.
   */
  setExtension(e, n) {
    if (n === void 0) {
      this.removeExtension(e);
      return;
    }
    const i = ne(this._metadataSignal), r = {
      ...(i == null ? void 0 : i.extensions) ?? {},
      [e]: n
    };
    this.metadata = {
      ...i ?? {},
      extensions: r
    };
  }
  /**
   * Removes an extension entry by key, clearing `metadata` to `undefined` when
   * no metadata entries remain.
   *
   * @param key Extension identifier to remove.
   */
  removeExtension(e) {
    const n = ne(this._metadataSignal), i = n == null ? void 0 : n.extensions;
    if (!i || !(e in i))
      return;
    const r = { ...i };
    delete r[e];
    const s = { ...n };
    delete s.extensions, Object.keys(r).length > 0 ? this.metadata = { ...s, extensions: r } : Object.keys(s).length > 0 ? this.metadata = s : this.metadata = void 0;
  }
  /**
   * Dispatches an action from this surface to registered listeners.
   *
   * Resolves event action payload details, propagates any explicit `catalogId`
   * and `metadata`, and emits an `ActionPayload` via `onAction`. Local function
   * actions (`functionCall`) are executed locally and are not emitted as agent actions.
   *
   * `payload` may be pending, as the result of `DataContext.resolveAction` is
   * for an event action that waits on asynchronous calls, and its `context`
   * and `userMessage` may hold pending values; all are awaited before the
   * action is emitted. If any of them fails, nothing is emitted: a failure
   * that was already reported, or a cancelled agent call, is not reported
   * again, and any other rejection is reported as an `INVALID_ACTION`.
   *
   * A `userMessage` that is not a non-empty string is left out of the emitted
   * action, whether it was given directly or settled from a pending value.
   * `DataContext.resolveAction` is what reports an `INVALID_ACTION` for an
   * expression that does not resolve to a string.
   *
   * @param payload Action payload (name and context) to dispatch.
   * @param sourceComponentId Identifier of the component that triggered the action.
   * @param metadata Optional metadata envelope to attach to the outbound action.
   * @returns A promise that resolves once all registered listeners have processed the action.
   */
  async dispatchAction(e, n, i) {
    try {
      me(e) && (e = await e);
    } catch (f) {
      await this.reportUnresolvedAction(f);
      return;
    }
    if (!e || typeof e != "object")
      return;
    const r = Cm(e);
    if (!r)
      return;
    const s = r.name;
    if (!s || typeof s != "string")
      return;
    let o = {}, a;
    try {
      const f = rt(r.context), h = me(f) ? await f : f;
      if (Ge(h))
        return;
      if (h && typeof h == "object" && !Array.isArray(h) && (o = h), r.userMessage !== void 0) {
        const p = rt(r.userMessage);
        if (a = me(p) ? await p : p, Ge(a))
          return;
      }
    } catch (f) {
      await this.reportUnresolvedAction(f);
      return;
    }
    const c = {
      name: s,
      surfaceId: this.id,
      sourceComponentId: n,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      context: o
    }, l = r.catalogId ?? e.catalogId;
    typeof l == "string" && l && (c.catalogId = l), typeof a == "string" && a.length > 0 && (c.userMessage = a);
    const d = r.metadata ?? e.metadata, u = Jf(d, i);
    u !== void 0 && (c.metadata = u), await this._onAction.emit(c);
  }
  /**
   * Reports a pending action value that rejected, unless the rejection is the
   * cancellation of an agent call.
   */
  async reportUnresolvedAction(e) {
    wm(e) || await this.dispatchError({
      code: "INVALID_ACTION",
      surfaceId: this.id,
      message: `Action could not be resolved: ${(e == null ? void 0 : e.message) ?? String(e)}`
    });
  }
  /**
   * Dispatches an error from this surface to registered listeners.
   *
   * @param error Error payload to dispatch, conforming to the renderer-to-agent schema.
   * @returns A promise that resolves once all registered listeners have processed the error.
   */
  async dispatchError(e) {
    await this._onError.emit({
      ...e,
      ...e.functionCallId !== void 0 ? {} : { surfaceId: this.id }
    });
  }
  /**
   * Dispatches a non-fatal warning from this surface to registered listeners.
   *
   * @param warning The warning payload to dispatch.
   * @returns Promise that resolves once listeners have handled the warning.
   */
  async dispatchWarning(e) {
    await this._onWarning.emit({
      ...e,
      surfaceId: this.id
    });
  }
  /**
   * Disposes the surface, data model, components, and event emitters.
   */
  dispose() {
    this.isDisposed = !0, this._agentFunctionCaller = void 0, this.inFlightAgentCalls.clear(), this.settledAgentCalls.clear(), this.dataModel.dispose(), this.componentsModel.dispose(), this._onAction.dispose(), this._onError.dispose(), this._onWarning.dispose(), this._onMetadataChanged.dispose();
  }
}
const Am = 256;
function rc(t) {
  if (typeof t != "number" || !Number.isInteger(t) || t < 1)
    throw new RangeError("maxAgentCallCacheEntries must be a positive integer.");
}
function os(t) {
  if (t === null || typeof t != "object")
    return t;
  try {
    return structuredClone(t);
  } catch {
    return t;
  }
}
function wm(t) {
  return t instanceof Ce && t.code === ee.CANCELLED;
}
function Cm(t) {
  return "event" in t && t.event && typeof t.event == "object" ? t.event : "name" in t && typeof t.name == "string" ? t : null;
}
class Sm {
  constructor() {
    this.surfaces = /* @__PURE__ */ new Map(), this.surfaceUnsubscribers = /* @__PURE__ */ new Map(), this.surfaceErrorUnsubscribers = /* @__PURE__ */ new Map(), this._onSurfaceCreated = new De(), this._onSurfaceDeleted = new De(), this._onAction = new De(), this._onError = new De(), this.onSurfaceCreated = this._onSurfaceCreated, this.onSurfaceDeleted = this._onSurfaceDeleted, this.onAction = this._onAction, this.onError = this._onError;
  }
  /**
   * Emits a group-level error payload to all `onError` subscribers.
   *
   * @param error Structured error payload to emit.
   */
  emitError(e) {
    this._onError.emit(e);
  }
  /**
   * Adds a surface to the group.
   *
   * Ignores if a surface with the same ID already exists.
   *
   * @param surface The surface model to add.
   */
  addSurface(e) {
    if (this.surfaces.has(e.id)) {
      console.warn(`Surface ${e.id} already exists. Ignoring.`);
      return;
    }
    this.surfaces.set(e.id, e);
    const n = e.onAction.subscribe((r) => this._onAction.emit(r));
    this.surfaceUnsubscribers.set(e.id, n);
    const i = e.onError.subscribe((r) => {
      this._onError.emit(r);
    });
    this.surfaceErrorUnsubscribers.set(e.id, i), this._onSurfaceCreated.emit(e);
  }
  /**
   * Removes a surface from the group by its ID.
   *
   * Disposes of the surface upon removal.
   *
   * @param id The ID of the surface to remove.
   */
  deleteSurface(e) {
    const n = this.surfaces.get(e);
    if (n) {
      const i = this.surfaceUnsubscribers.get(e);
      i && (i.unsubscribe(), this.surfaceUnsubscribers.delete(e));
      const r = this.surfaceErrorUnsubscribers.get(e);
      r && (r.unsubscribe(), this.surfaceErrorUnsubscribers.delete(e)), this.surfaces.delete(e), n.dispose(), this._onSurfaceDeleted.emit(e);
    }
  }
  /**
   * Retrieves a surface by its ID.
   *
   * @param id The ID of the surface to retrieve.
   * @returns The surface model, or undefined if not found.
   */
  getSurface(e) {
    return this.surfaces.get(e);
  }
  /**
   * Readonly map of all active surfaces keyed by surface ID.
   */
  get surfacesMap() {
    return this.surfaces;
  }
  /**
   * Disposes the group and all contained surfaces.
   */
  dispose() {
    for (const e of Array.from(this.surfaces.keys()))
      this.deleteSurface(e);
    this._onSurfaceCreated.dispose(), this._onSurfaceDeleted.dispose(), this._onAction.dispose(), this._onError.dispose();
  }
}
class vi {
  /**
   * Initializes a new `ComponentModel` instance.
   *
   * @param id The unique identifier for this component.
   * @param type The component type name.
   * @param initialProperties The initial properties for the component.
   * @param catalog The catalog that defines this component's type. Omitting
   *   it is deprecated and kept only for pre-1.0 callers; pass the catalog.
   * @param metadata Optional component-level metadata envelope.
   */
  constructor(e, n, i, r, s) {
    this.id = e, this.type = n, this._onUpdated = new De(), this._onMetadataChanged = new De(), this.onUpdated = this._onUpdated, this.onMetadataChanged = this._onMetadataChanged, this._properties = i, this.catalog = r, this._metadataSignal = ve(Ut(s));
  }
  /**
   * Internal metadata signal used by `NodeResolver` to derive `ComponentNode.metadata`.
   *
   * @internal
   */
  get metadataSignal() {
    return this._metadataSignal;
  }
  /**
   * Synchronous snapshot of the component's metadata envelope.
   */
  get metadata() {
    return ne(this._metadataSignal);
  }
  /**
   * Replaces the component's metadata envelope, validating UAX #31 extension
   * keys and emitting changes when structurally modified.
   */
  set metadata(e) {
    const n = Ut(e);
    Rs(ne(this._metadataSignal), n) || (se(this._metadataSignal, n), this._onMetadataChanged.emit(n));
  }
  /**
   * Convenience view of `metadata.extensions`.
   */
  get extensions() {
    var e;
    return (e = ne(this._metadataSignal)) == null ? void 0 : e.extensions;
  }
  /**
   * Sets a single extension entry on the component metadata.
   *
   * Passing `undefined` removes the extension key. Passing `null` stores
   * `null` as an explicit JSON value.
   *
   * @param key Extension identifier (must satisfy UAX #31).
   * @param value Extension payload value.
   */
  setExtension(e, n) {
    if (n === void 0) {
      this.removeExtension(e);
      return;
    }
    const i = ne(this._metadataSignal), r = {
      ...(i == null ? void 0 : i.extensions) ?? {},
      [e]: n
    };
    this.metadata = {
      ...i ?? {},
      extensions: r
    };
  }
  /**
   * Removes an extension entry by key, clearing `metadata` to `undefined` when
   * no metadata entries remain.
   *
   * @param key Extension identifier to remove.
   */
  removeExtension(e) {
    const n = ne(this._metadataSignal), i = n == null ? void 0 : n.extensions;
    if (!i || !(e in i))
      return;
    const r = { ...i };
    delete r[e];
    const s = { ...n };
    delete s.extensions, Object.keys(r).length > 0 ? this.metadata = { ...s, extensions: r } : Object.keys(s).length > 0 ? this.metadata = s : this.metadata = void 0;
  }
  /**
   * Current properties of the component.
   */
  get properties() {
    return this._properties;
  }
  set properties(e) {
    this._properties = e, this._onUpdated.emit(this);
  }
  /**
   * Atomically updates both properties and metadata before emitting update
   * notifications, ensuring synchronous listeners never observe torn state.
   *
   * @param newProperties Replacement component properties.
   * @param newMetadata Replacement component metadata envelope, or `undefined`.
   */
  applyUpdate(e, n) {
    const i = Ut(n), r = !Mi(this._properties, e), s = !Rs(ne(this._metadataSignal), i);
    r && (this._properties = e), s && se(this._metadataSignal, i), r && this._onUpdated.emit(this), s && this._onMetadataChanged.emit(i);
  }
  /**
   * Disposes the component model and its update event emitters.
   */
  dispose() {
    this._onUpdated.dispose(), this._onMetadataChanged.dispose();
  }
  /**
   * Serialized JSON representation of the component definition.
   *
   * The component's envelope metadata, which only v1.0 components carry, is
   * always written as `@metadata`. A bare `metadata` key is left to the
   * component's own property of that name, so the tree reads back the same
   * way whether or not the schema declares one.
   */
  get componentTree() {
    const e = this.metadata;
    return {
      ...this._properties,
      id: this.id,
      component: this.type,
      ...e !== void 0 ? { "@metadata": e } : {}
    };
  }
}
const Od = [
  "createSurface",
  "updateComponents",
  "updateDataModel",
  "deleteSurface",
  "callRendererFunction",
  "agentFunctionResponse",
  "beginRendering",
  "surfaceUpdate",
  "dataModelUpdate"
];
function sc(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function $n(t, e) {
  if (!sc(t))
    return { version: e };
  const n = typeof t.version == "string" ? t.version : e, i = Od.find((c) => Object.hasOwn(t, c));
  if (!i)
    return { version: n };
  const r = i === "callRendererFunction", s = t[i];
  if (!sc(s))
    return { actionType: i, isCallRendererFunction: r, version: n };
  const o = typeof s.surfaceId == "string" ? s.surfaceId : void 0, a = typeof s.functionCallId == "string" ? s.functionCallId : void 0;
  return {
    surfaceId: o,
    functionCallId: a,
    actionType: i,
    isCallRendererFunction: r,
    version: n
  };
}
function Td(t) {
  return t.length > 0 && Od.includes(t[0]) ? t.slice(1) : t;
}
function Rd(t) {
  if (!t)
    return;
  if (t.startsWith("/"))
    return t;
  const e = t.replace(/\[(\d+)\]/g, "/$1").replace(/\./g, "/").replace(/^\/+/, "");
  if (!e)
    return "/";
  const n = Td(e.split("/").filter(Boolean));
  return n.length > 0 ? `/${n.join("/")}` : void 0;
}
function kd(t, e) {
  const n = [];
  for (const r of t)
    if (r.code === C.invalid_union && "unionErrors" in r) {
      const s = r.unionErrors.flatMap((o) => o.issues);
      n.push(...kd(s, e));
    } else
      n.push(r);
  if (!e)
    return n;
  const i = n.filter((r) => r.path[0] === e && r.path.length > 1);
  return i.length > 0 ? i : n;
}
function xm(t, e) {
  let n;
  if (t instanceof Ue)
    n = t.issues;
  else if (Array.isArray(t) && t.length > 0) {
    const o = t[0];
    if (typeof (o == null ? void 0 : o.path) == "string")
      return Rd(o.path);
    Array.isArray(o == null ? void 0 : o.path) && (n = t);
  }
  if (!n || n.length === 0)
    return;
  const i = kd(n, e)[0];
  if (!i)
    return;
  const r = i.path.map((o) => String(o).replace(/~/g, "~0").replace(/\//g, "~1"));
  i.code === C.unrecognized_keys && "keys" in i && Array.isArray(i.keys) && i.keys.length > 0 && r.push(String(i.keys[0]).replace(/~/g, "~0").replace(/\//g, "~1"));
  const s = Td(r);
  return s.length > 0 ? `/${s.join("/")}` : void 0;
}
function Im(t) {
  return t === "v0.8" || t === "0.8" ? "v0.8" : t === "v0.9.1" || t === "0.9.1" ? "v0.9.1" : t && B(t, "1.0") ? "1.0" : "v0.9";
}
function _m(t, e) {
  return t instanceof un ? "RECURSION_LIMIT_EXCEEDED" : t instanceof Mt || t instanceof xi ? "INTEGRITY_ERROR" : t instanceof te ? "CATALOG_NOT_FOUND" : t instanceof Ie ? "DATA_ERROR" : t instanceof Z ? "EXPRESSION_ERROR" : t instanceof N ? (t.code === "UNALLOWED_PARENT" || t.code === "UNALLOWED_CHILD") && e ? t.code : "VALIDATION_FAILED" : t instanceof Pe && t.code || "INTERNAL_ERROR";
}
function Ks(t, e = {}) {
  const n = Im(e.version), i = n === "1.0", r = t instanceof Pe ? t : void 0, s = t instanceof Error ? t.message : String(t), o = (r == null ? void 0 : r.functionCallId) ?? e.functionCallId;
  if (t instanceof Ce || i && (e.isCallRendererFunction || e.actionType === "callRendererFunction" || o !== void 0)) {
    const f = t instanceof Ce ? t.code : "INVALID_FUNCTION_CALL";
    if (o !== void 0)
      return {
        version: n,
        error: {
          code: f,
          functionCallId: o,
          message: s
        }
      };
    const h = (r == null ? void 0 : r.surfaceId) ?? e.surfaceId ?? "";
    return {
      version: n,
      error: {
        code: f,
        surfaceId: h,
        message: s
      }
    };
  }
  const c = _m(t, i), l = (r == null ? void 0 : r.surfaceId) ?? e.surfaceId ?? "", d = (r == null ? void 0 : r.path) ?? (t instanceof N ? xm(t.details, e.actionType) : void 0);
  let u = Rd(d);
  return u === void 0 && (c === "VALIDATION_FAILED" || c === "UNALLOWED_PARENT" || c === "UNALLOWED_CHILD") && (u = "/"), {
    version: n,
    error: {
      code: c,
      surfaceId: l,
      ...u !== void 0 ? { path: u } : {},
      message: s
    }
  };
}
class Er {
  constructor() {
    this.children = /* @__PURE__ */ new Map(), this.parents = /* @__PURE__ */ new Map(), this.heights = /* @__PURE__ */ new Map(), this.maxHeight = 0;
  }
  /**
   * Builds the bound of a graph.
   *
   * @param graph Each component id with the ids it references, held or not.
   * @returns The bound, or undefined when the graph holds a cycle, which a
   *     graph may hold and still pass a check that starts only at the root.
   */
  static of(e) {
    const n = new Er();
    for (const [r, s] of e)
      n.setChildren(r, s);
    const i = /* @__PURE__ */ new Set();
    for (const r of e.keys()) {
      if (n.heights.has(r))
        continue;
      const s = [
        { id: r, childIndex: 0, height: 0 }
      ];
      for (i.add(r); s.length > 0; ) {
        const o = s[s.length - 1], a = n.children.get(o.id) ?? [];
        let c = !0;
        for (; o.childIndex < a.length; ) {
          const l = a[o.childIndex];
          if (o.childIndex++, !e.has(l))
            continue;
          const d = n.heights.get(l);
          if (d === void 0) {
            if (i.has(l))
              return;
            o.childIndex--, s.push({ id: l, childIndex: 0, height: 0 }), i.add(l), c = !1;
            break;
          }
          d >= o.height && (o.height = d + 1);
        }
        c && (n.heights.set(o.id, o.height), o.height > n.maxHeight && (n.maxHeight = o.height), i.delete(o.id), s.pop());
      }
    }
    return n;
  }
  /** The ids the component `id` references, held or not, in order. */
  childrenOf(e) {
    return this.children.get(e) ?? [];
  }
  /** The components that reference `id`. */
  parentsOf(e) {
    return this.parents.get(e) ?? /* @__PURE__ */ new Set();
  }
  setChildren(e, n) {
    var i;
    for (const r of this.children.get(e) ?? [])
      (i = this.parents.get(r)) == null || i.delete(e);
    for (const r of n) {
      let s = this.parents.get(r);
      s || (s = /* @__PURE__ */ new Set(), this.parents.set(r, s)), s.add(e);
    }
    this.children.set(e, n);
  }
  /**
   * Updates the bound to the graph with `batch` applied, and tells whether it
   * shows that graph has no self-reference, no cycle and no chain of more
   * than `limit` references.
   *
   * The references and parents are updated whatever the answer, so
   * `childrenOf` and `parentsOf` describe the graph with the batch applied.
   * False means the bound cannot show the graph passes, not that it fails,
   * and leaves the heights unusable.
   *
   * @param batch Each component of the batch with the ids it references.
   * @param limit The longest chain allowed.
   * @param held Whether the graph holds an id before the batch.
   */
  admits(e, n, i) {
    for (const [o, a] of e)
      this.setChildren(o, a);
    if (this.maxHeight > n)
      return !1;
    for (const [o, a] of e)
      if (a.includes(o))
        return !1;
    const r = (o) => e.has(o) || i(o), s = [];
    for (const [o, a] of e) {
      let c = 0;
      for (const l of a) {
        const d = this.heights.get(l) ?? 0;
        r(l) && d >= c && (c = d + 1);
      }
      this.heights.set(o, c), s.push(o);
    }
    for (let o = 0; o < s.length; o++) {
      const a = s[o], c = this.heights.get(a) ?? 0;
      if (c > n)
        return !1;
      c > this.maxHeight && (this.maxHeight = c);
      for (const l of this.parents.get(a) ?? [])
        (this.heights.get(l) ?? 0) <= c && (this.heights.set(l, c + 1), s.push(l));
    }
    return !0;
  }
}
class Ui {
  constructor() {
    this.count = 0, this.seenCatalogs = /* @__PURE__ */ new Set();
  }
  /** The watcher of `model`, which starts following it on first use. */
  static of(e) {
    let n = oc.get(e);
    return n || (n = new Ui(), n.watch(e), oc.set(e, n)), n;
  }
  /** How many changes have been counted. */
  get changes() {
    return this.count;
  }
  /**
   * The catalogs of every component the model has held since the watcher
   * started, including components since removed.
   */
  get catalogs() {
    return this.seenCatalogs;
  }
  watch(e) {
    const n = /* @__PURE__ */ new Map(), i = () => {
      this.count++;
    }, r = (s) => {
      var o;
      this.seenCatalogs.add(s.catalog), (o = n.get(s.id)) == null || o.unsubscribe(), n.set(s.id, s.onUpdated.subscribe(i));
    };
    for (const s of e.values)
      r(s);
    e.onCreated.subscribe((s) => {
      this.count++, r(s);
    }), e.onDeleted.subscribe((s) => {
      var o;
      this.count++, (o = n.get(s)) == null || o.unsubscribe(), n.delete(s);
    });
  }
}
const oc = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakMap();
function Om(t, e, n, i, r) {
  const s = t.componentsModel, o = r.get(s);
  if (r.delete(s), !n || !Ed(n)) {
    as(t, e, i, n), cs(t, e, i, n);
    return;
  }
  const a = Rm(t, e, i), c = n.rootId ?? t.rootId;
  if (a && o && o.changes === Ui.of(s).changes && (n.allowMissingRoot || a.children.has(c) || s.has(c))) {
    const { bound: d } = o, u = /* @__PURE__ */ new Map();
    for (const p of a.children.keys())
      u.set(p, d.childrenOf(p));
    const f = d.admits(a.children, n.maxDepth ?? kr, (p) => s.has(p));
    if (km(t, a, u, d, n) || as(t, e, i, n), f)
      return d;
    const h = cs(t, e, i, n, !0);
    return h ? Er.of(h) : void 0;
  }
  as(t, e, i, n);
  const l = cs(t, e, i, n, !0);
  return l ? Er.of(l) : void 0;
}
function Tm(t, e, n) {
  n.set(t, { bound: e, changes: Ui.of(t).changes });
}
function Ed(t) {
  return t !== void 0 && t.allowDanglingReferences === !0 && (t.allowOrphanComponents === !0 || t.allowMissingRoot === !0);
}
function Rm(t, e, n) {
  var r, s, o, a;
  const i = { children: /* @__PURE__ */ new Map(), types: /* @__PURE__ */ new Map(), catalogs: /* @__PURE__ */ new Map() };
  for (const c of e) {
    const { id: l, component: d } = c;
    if (typeof l != "string" || !l)
      continue;
    const u = n(c, t), f = (typeof d == "string" ? d : (r = t.componentsModel.get(l)) == null ? void 0 : r.type) || "";
    if (!f || u.components.size === 0)
      return;
    const { properties: h } = jo(c, t.protocolVersion, (s = u.components.get(f)) == null ? void 0 : s.schema, { defaultCatalogSchema: (a = (o = t.defaultCatalog) == null ? void 0 : o.components.get(f)) == null ? void 0 : a.schema }), p = Array.from(Go({ ...h, id: l, component: f }, u.componentRefMap), ([y]) => y);
    i.children.set(l, p), i.types.set(l, f), i.catalogs.set(l, u);
  }
  return i;
}
function km(t, e, n, i, r) {
  if (!$d(t, e.catalogs.values(), r))
    return !0;
  const s = Nd(t, r), o = t.componentsModel, a = {
    get: (h) => {
      var p;
      return e.types.get(h) ?? ((p = o.get(h)) == null ? void 0 : p.type);
    }
  }, c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  for (const [h, p] of e.children) {
    for (const y of p)
      e.children.has(y) || c.add(y);
    for (const y of n.get(h) ?? [])
      e.children.has(y) || c.add(y);
    for (const y of i.parentsOf(h)) {
      if (e.children.has(y))
        continue;
      const v = l.get(y);
      v ? v.push(h) : l.set(y, [h]);
    }
  }
  const d = (h) => {
    var b;
    const p = a.get(h);
    if (!p)
      return;
    const y = e.catalogs.get(h) ?? ((b = o.get(h)) == null ? void 0 : b.catalog), v = y == null ? void 0 : y.components.get(p);
    return v ? { componentType: p, componentApi: v } : void 0;
  }, u = (h) => {
    const p = d(h);
    if (!p)
      return;
    const { componentType: y, componentApi: v } = p;
    if (v.allowedParents && v.allowedParents.length > 0) {
      const b = Array.from(i.parentsOf(h), (w) => ({
        parentId: w,
        parentType: a.get(w) || "Unknown"
      }));
      Dd(h, y, v.allowedParents, b, s);
    }
  }, f = (h, p) => {
    const y = d(h);
    if (!y)
      return;
    const { componentType: v, componentApi: b } = y;
    b.allowedChildren && b.allowedChildren.length > 0 && jd(h, v, b.allowedChildren, p, a);
  };
  try {
    for (const h of e.children.keys())
      u(h), f(h, i.childrenOf(h));
    for (const h of c)
      u(h);
    for (const [h, p] of l)
      f(h, p);
  } catch {
    return !1;
  }
  return !0;
}
function $d(t, e, n) {
  const i = (s) => {
    let o = ac.get(s);
    return o === void 0 && (o = Array.from(s.components.values()).some((a) => a.allowedParents !== void 0 && a.allowedParents.length > 0 || a.allowedChildren !== void 0 && a.allowedChildren.length > 0), ac.set(s, o)), o;
  };
  for (const s of e)
    if (i(s))
      return !0;
  if (Ed(n)) {
    for (const s of Ui.of(t.componentsModel).catalogs)
      if (i(s))
        return !0;
    return !1;
  }
  const r = new Set(t.availableCatalogs.values());
  t.defaultCatalog && r.add(t.defaultCatalog);
  for (const s of r)
    if (i(s))
      return !0;
  for (const s of t.componentsModel.values)
    if (!r.has(s.catalog) && i(s.catalog))
      return !0;
  return !1;
}
function Nd(t, e) {
  return (e == null ? void 0 : e.rootId) ?? t.rootId ?? "root";
}
function Dd(t, e, n, i, r, s, o, a) {
  if (t === r && !n.includes("Surface")) {
    const c = o !== void 0 ? `/components/${o}` : "/components", l = `Component '${t}' (${e}) cannot be placed under parent 'Surface' (Surface). Allowed parents: ${JSON.stringify(n)}.`, d = [
      {
        path: c,
        code: "UNALLOWED_PARENT",
        message: l,
        ...s !== void 0 ? { surfaceId: s } : {}
      }
    ];
    throw new N(l, d, "UNALLOWED_PARENT", { path: c, surfaceId: s });
  }
  for (const c of i ?? [])
    if (!n.includes(c.parentType)) {
      const l = o ?? (a == null ? void 0 : a.get(c.parentId)), d = l !== void 0 ? `/components/${l}` : "/components", u = `Component '${t}' (${e}) cannot be placed under parent '${c.parentId}' (${c.parentType || "unknown"}). Allowed parents: ${JSON.stringify(n)}.`, f = [
        {
          path: d,
          code: "UNALLOWED_PARENT",
          message: u,
          ...s !== void 0 ? { surfaceId: s } : {}
        }
      ];
      throw new N(u, f, "UNALLOWED_PARENT", { path: d, surfaceId: s });
    }
}
function jd(t, e, n, i, r, s, o, a, c) {
  for (const l of i) {
    const d = r.get(l);
    if (d && !n.includes(d)) {
      let u;
      if (o !== void 0) {
        const y = ((a == null ? void 0 : a.get(l)) ?? "children").replace(/\[(\d+)\]/g, "/$1").replace(/\./g, "/").replace(/^\/+/, "");
        u = `/components/${o}${y ? `/${y}` : ""}`;
      } else {
        const p = c == null ? void 0 : c.get(l);
        u = p !== void 0 ? `/components/${p}` : "/components";
      }
      const f = `Container '${t}' (${e}) cannot contain child '${l}' (${d}). Allowed children: ${JSON.stringify(n)}.`, h = [
        {
          path: u,
          code: "UNALLOWED_CHILD",
          message: f,
          ...s !== void 0 ? { surfaceId: s } : {}
        }
      ];
      throw new N(f, h, "UNALLOWED_CHILD", { path: u, surfaceId: s });
    }
  }
}
function Em(t, e, n) {
  const i = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const [l, d] of t.componentsModel.entries) {
    i.set(l, d.type), r.set(l, d.catalog);
    const u = t.componentsModel.getChildReferences(l);
    u.length > 0 && (s.set(l, u.map(([f]) => f)), o.set(l, new Map(u)));
  }
  for (let l = 0; l < e.length; l++) {
    const d = e[l], { id: u, component: f, ...h } = d;
    if (typeof u != "string")
      continue;
    a.set(u, l);
    const p = n(d, t);
    r.set(u, p);
    const y = t.componentsModel.get(u), v = (typeof f == "string" ? f : y == null ? void 0 : y.type) ?? "";
    v && i.set(u, v);
    const b = { id: u, component: v, ...h }, w = Array.from(Go(b, p));
    w.length > 0 ? (s.set(u, w.map(([S]) => S)), o.set(u, new Map(w))) : (s.delete(u), o.delete(u));
  }
  const c = /* @__PURE__ */ new Map();
  for (const [l, d] of s.entries()) {
    const u = i.get(l) || "Unknown";
    for (const f of d) {
      const h = c.get(f) ?? [];
      h.push({ parentId: l, parentType: u }), c.set(f, h);
    }
  }
  return { typeMap: i, compCatalogMap: r, childMap: s, childPathMap: o, parentMap: c, compIndexMap: a };
}
function as(t, e, n, i) {
  const r = e.filter((f) => typeof f.id == "string").map((f) => n(f, t));
  if (!$d(t, r, i))
    return;
  const { typeMap: s, compCatalogMap: o, childMap: a, childPathMap: c, parentMap: l, compIndexMap: d } = Em(t, e, n), u = Nd(t, i);
  for (const [f, h] of s.entries()) {
    const p = o.get(f), y = p == null ? void 0 : p.components.get(h);
    y && (y.allowedParents && y.allowedParents.length > 0 && Dd(f, h, y.allowedParents, l.get(f), u, t.id, d.get(f), d), y.allowedChildren && y.allowedChildren.length > 0 && jd(f, h, y.allowedChildren, a.get(f) || [], s, t.id, d.get(f), c.get(f), d));
  }
}
function cs(t, e, n, i, r = !1) {
  var a, c, l;
  if (!i)
    return;
  const s = new _d(t.defaultCatalog);
  for (const [d, u] of t.componentsModel.entries)
    s.addComponent(new vi(d, u.type, u.properties, u.catalog));
  for (const d of e) {
    const { id: u, component: f } = d;
    if (typeof u != "string" || !u)
      continue;
    const h = n(d, t), p = s.get(u), y = (typeof f == "string" ? f : p == null ? void 0 : p.type) || "";
    if (!y)
      continue;
    const { properties: v } = jo(d, t.protocolVersion, (a = h.components.get(y)) == null ? void 0 : a.schema, { defaultCatalogSchema: (l = (c = t.defaultCatalog) == null ? void 0 : c.components.get(y)) == null ? void 0 : l.schema });
    p ? y !== p.type || p.catalog.id !== h.id ? (s.removeComponent(u), s.addComponent(new vi(u, y, v, h))) : p.properties = v : s.addComponent(new vi(u, y, v, h));
  }
  if (s.validateTopology({
    ...i,
    rootId: i.rootId ?? t.rootId
  }), !r)
    return;
  const o = /* @__PURE__ */ new Map();
  for (const d of s.keys)
    o.set(d, s.getChildIds(d));
  return o;
}
function jn(t) {
  var n;
  const e = t.path.join(".") || "root";
  switch (t.code) {
    case C.invalid_union: {
      const i = (n = t.unionErrors) == null ? void 0 : n.flatMap((r) => r.issues);
      return i && i.length > 0 ? i.map(jn).join("; ") : `${e}: Invalid union`;
    }
    case C.unrecognized_keys: {
      const i = t.keys.map((r) => `'${r}'`).join(", ");
      return `${e}: Unrecognized key(s) in object: ${i}`;
    }
    case C.invalid_enum_value: {
      const i = t, r = i.options.map((s) => String(s)).join(" | ");
      return `${e}: Invalid enum value. Expected ${r}, received '${String(i.received)}'`;
    }
    case C.invalid_type: {
      const i = t;
      return `${e}: Expected ${i.expected}, received ${i.received}`;
    }
    case C.custom:
      return `${e}: ${t.message}`;
    default:
      return t.message ? `${e}: ${t.message}` : `${e}: Validation error (${t.code})`;
  }
}
const $m = {
  "0.8": /* @__PURE__ */ new Set(["0.8"]),
  "0.9": /* @__PURE__ */ new Set(["0.9", "0.9.1"]),
  "0.9.1": /* @__PURE__ */ new Set(["0.9.1", "0.9"]),
  "1.0": /* @__PURE__ */ new Set(["1.0"])
};
function vt(t, e, n = $m) {
  if (!t || !e)
    return !1;
  const i = Se(t), r = Se(e);
  if (i && r) {
    if (i === r)
      return !0;
    const a = n[r];
    if (a && a.has(i))
      return !0;
    const c = An(t), l = An(e);
    return !!(c && l && c.major >= 1 && c.major === l.major);
  }
  if (typeof t != "string" || typeof e != "string")
    return !1;
  const s = zn(t), o = zn(e);
  return s.length > 0 && s === o;
}
let Ws;
function Nm(t) {
  Ws = t;
}
function Dm(t, e) {
  for (const n of e) {
    const i = t[n];
    if (i && typeof i == "object") {
      const r = i;
      if ("surfaceId" in r && r.surfaceId !== void 0 && typeof r.surfaceId != "string") {
        const s = "surfaceId must be a string";
        throw new N(s, [{ path: `/${n}/surfaceId`, code: "type_mismatch", message: s }], "VALIDATION_ERROR", { path: "/surfaceId" });
      }
    }
  }
}
function jm(t, e, n) {
  if (t.issues.length !== 1)
    return t;
  const i = t.issues[0];
  if (i.code !== C.invalid_union || i.path.length !== 0)
    return t;
  const r = i.unionErrors.filter((s) => !s.issues.some((o) => o.code === C.unrecognized_keys && o.path.length === 0 && o.keys.includes(e) || o.code === C.invalid_type && o.path.length === 1 && o.path[0] !== e && n.includes(String(o.path[0])) && o.received === "undefined"));
  return r.length === 1 ? r[0] : t;
}
class Xo {
  /** Canonical catalog protocol versions compatible with this adapter. */
  get compatibleCatalogVersions() {
    const e = Se(this.version);
    return e ? /* @__PURE__ */ new Set([e]) : /* @__PURE__ */ new Set();
  }
  /** Set of valid message action keys supported by this protocol version. */
  get validActions() {
    return new Set(this.getNativeActionKeys());
  }
  /** Checks if a catalog protocol version is compatible with this adapter. */
  isCatalogCompatible(e) {
    return e ? vt(e, this.version) : !1;
  }
  extractOperations(e, n) {
    if (!e || typeof e != "object")
      return [];
    if (Array.isArray(e))
      return e.flatMap((c) => this.extractOperations(c, n));
    const i = e;
    if (Array.isArray(i.messages))
      return this.extractOperations(i.messages, n);
    const r = this.getNativeActionKeys();
    Dm(i, r);
    const s = r.filter((c) => Object.hasOwn(i, c)).sort();
    if (s.length > 1)
      throw new N(`Message contains multiple conflicting update actions: ${s.join(", ")}.`);
    if (s.length === 0) {
      const c = Ws ? Ws() : new Set(r), l = Object.keys(i).find((u) => c.has(u) && !r.includes(u)), d = r.slice().sort().join(", ");
      if (l) {
        const u = `Invalid ${this.version} message: action '${l}' is not supported in protocol version ${this.version}. Allowed actions: ${d}.`;
        throw new N(u, [{ path: "/version", code: "invalid_value", message: u }], "VALIDATION_ERROR", { path: "/version" });
      }
      throw new N(`Invalid ${this.version} message: message must contain exactly one update action: ${d}.`);
    }
    const o = this.preparePayloadForValidation(i, n), a = this.schema.safeParse(o);
    if (!a.success) {
      const c = jm(a.error, s[0], r), l = c.errors.map(jn).join("; "), d = $n(i, this.version), u = new N(`Invalid ${this.version} message: ${l}`, c, "VALIDATION_ERROR"), f = Ks(u, d);
      throw u.path = f.error.path, u.surfaceId = f.error.surfaceId || void 0, u.functionCallId = f.error.functionCallId, u;
    }
    return this.extractOperationsFromObject(o);
  }
  /**
   * Normalizes the message object before running schema validation.
   *
   * Defaults to attaching `version` if not present.
   *
   * @param msgObj Raw message object.
   * @param _options Optional validation configuration options.
   * @returns Normalized message payload for schema validation.
   */
  preparePayloadForValidation(e, n) {
    return "version" in e ? e : { version: this.version, ...e };
  }
}
const pt = (t, e) => {
  const n = Object.keys(t).filter((i) => t[i] !== void 0);
  n.length !== 1 && e.addIssue({
    code: C.custom,
    message: `Must define exactly one property, found ${n.length} (${n.join(", ")}).`
  });
}, Ve = m({
  path: g().optional(),
  literalString: g().optional(),
  literal: g().optional()
}).strict().superRefine(pt), Fd = Gn(() => m({
  key: g(),
  valueString: g().optional(),
  valueNumber: L().optional(),
  valueBoolean: G().optional(),
  valueMap: D(Fd).optional()
}).strict().superRefine((t, e) => {
  let n = 0;
  t.valueString !== void 0 && n++, t.valueNumber !== void 0 && n++, t.valueBoolean !== void 0 && n++, t.valueMap !== void 0 && n++, n !== 1 && e.addIssue({
    code: C.custom,
    message: `Value map item must have exactly one value property (valueString, valueNumber, valueBoolean, valueMap), found ${n}.`
  });
}));
function Fm(t = {}) {
  const e = t.maxDepth ?? 5;
  return Fd.superRefine((n, i) => {
    const r = (s, o) => {
      if (o > e) {
        i.addIssue({
          code: C.custom,
          message: `valueMap recursion exceeded maximum depth of ${e}.`
        });
        return;
      }
      if (s.valueMap && Array.isArray(s.valueMap))
        for (const a of s.valueMap)
          r(a, o + 1);
    };
    r(n, 1);
  });
}
const Mm = Fm();
m({
  path: g().optional(),
  literalNumber: L().optional(),
  literal: L().optional()
}).strict().superRefine(pt);
m({
  path: g().optional(),
  literalBoolean: G().optional(),
  literal: G().optional()
}).strict().superRefine(pt);
const Pm = m({
  name: g().describe("A unique name identifying the action (e.g., 'submitForm')."),
  context: D(m({
    key: g(),
    value: m({
      path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: g().describe("A fixed, hardcoded string value.").optional(),
      literalNumber: L().optional(),
      literalBoolean: G().optional()
    }).describe("The dynamic value. Define EXACTLY ONE of the nested properties.").strict().superRefine(pt)
  })).describe("A key-value map of data bindings to be resolved when the action is triggered.").optional()
});
m({
  text: Ve,
  usageHint: R(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).optional()
});
m({
  url: Ve,
  usageHint: R(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).optional(),
  fit: R(["contain", "cover", "fill", "none", "scale-down"]).optional(),
  altText: Ve.optional()
});
m({
  name: Ve
});
m({
  url: Ve
});
m({
  url: Ve,
  description: Ve.optional().describe("A label, title, or placeholder text.")
});
m({
  tabItems: D(m({
    title: m({
      path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: g().describe("A fixed, hardcoded string value.").optional()
    }),
    child: g().describe("A reference to a component instance by its unique ID.")
  }).strict().superRefine((t, e) => {
    t.title || e.addIssue({
      code: C.custom,
      message: "Tab item is missing 'title'."
    }), t.child || e.addIssue({
      code: C.custom,
      message: "Tab item is missing 'child'."
    }), t.title && pt(t.title, e);
  })).describe("A list of tabs, each with a title and a child component ID.")
});
m({
  axis: R(["horizontal", "vertical"]).optional().describe("The orientation."),
  color: g().optional().describe("The color of the divider (e.g., hex code or semantic name)."),
  thickness: L().optional().describe("The thickness of the divider.")
});
m({
  entryPointChild: g().describe("The ID of the component (e.g., a button) that triggers the modal."),
  contentChild: g().describe("The ID of the component to display as the modal's content.")
});
m({
  child: g().describe("The ID of the component to display as the button's content."),
  action: Pm.describe("Represents a user-initiated action."),
  primary: G().optional().describe("Indicates if this button should be styled as the primary action.")
});
m({
  label: Ve,
  value: m({
    path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalBoolean: G().optional()
  }).strict().superRefine(pt)
});
m({
  text: Ve.optional(),
  label: Ve.describe("A label, title, or placeholder text."),
  textFieldType: R(["shortText", "number", "date", "longText", "obscured"]).optional(),
  validationRegexp: g().optional().describe("A regex string to validate the input.")
});
m({
  value: Ve,
  enableDate: G().optional(),
  enableTime: G().optional(),
  outputFormat: g().optional().describe("The string format for the output (e.g., 'YYYY-MM-DD').")
});
m({
  selections: m({
    path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalArray: D(g()).optional()
  }).strict().superRefine(pt),
  options: D(m({
    label: m({
      path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: g().describe("A fixed, hardcoded string value.").optional()
    }).strict().superRefine(pt),
    value: g()
  })).optional(),
  maxAllowedSelections: L().optional(),
  type: R(["checkbox", "chips"]).optional(),
  filterable: G().optional()
});
m({
  value: m({
    path: g().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalNumber: L().optional()
  }).strict().superRefine(pt),
  minValue: L().optional(),
  maxValue: L().optional(),
  label: Ve.optional()
});
const Lm = m({
  componentId: g(),
  dataBinding: g()
}), Qo = m({
  explicitList: D(g()).optional(),
  template: Lm.describe("A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children.").optional()
}).strict().superRefine(pt);
m({
  children: Qo,
  distribution: R(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"]).optional(),
  alignment: R(["start", "center", "end", "stretch"]).optional()
});
m({
  children: Qo,
  distribution: R(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"]).optional(),
  alignment: R(["start", "center", "end", "stretch"]).optional()
});
m({
  children: Qo,
  direction: R(["vertical", "horizontal"]).optional(),
  alignment: R(["start", "center", "end", "stretch"]).optional()
});
m({
  child: g().describe("The ID of the component to be rendered inside the card.")
});
const Um = Mm.describe("A single data entry. Exactly one 'value*' property should be provided alongside the key."), Vm = re(ge()).refine((t) => Object.keys(t).length === 1, "A wrapper object that MUST contain exactly one key, which is the name of the component type (e.g., 'Heading')."), Zm = m({
  id: g().describe("The unique identifier for this component."),
  weight: L().optional().describe("The relative weight of this component within a Row or Column. This corresponds to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column."),
  component: Vm.describe("A wrapper object that MUST contain exactly one key, which is the name of the component type (e.g., 'Heading'). The value is an object containing the properties for that specific component.")
}).strict().describe("Represents a *single* component in a UI widget tree. This component could be one of many supported types."), Bm = m({
  surfaceId: g().describe("The unique identifier for the UI surface to be rendered."),
  catalogId: g().optional().describe("The identifier of the component catalog to use for this surface. If omitted, the client MUST default to the standard catalog for this A2UI version (https://a2ui.org/specification/v0_8/standard_catalog_definition.json)."),
  root: g().describe("The ID of the root component to render."),
  styles: m({
    font: g().optional().describe("The primary font for the UI."),
    primaryColor: g().regex(/^#[0-9a-fA-F]{6}$/).optional().describe("The primary UI color as a hexadecimal code (e.g., '#00BFFF').")
  }).strict().optional().describe("Styling information for the UI.")
}).strict().describe("Signals the client to begin rendering a surface with a root component and specific styles."), qm = m({
  surfaceId: g().describe("The unique identifier for the UI surface to be updated. If you are adding a new surface this *must* be a new, unique identified that has never been used for any existing surfaces shown."),
  components: D(Zm).min(1).describe("A list containing all UI components for the surface.")
}).strict().superRefine((t, e) => {
  var r;
  const n = /* @__PURE__ */ new Set();
  for (const s of t.components)
    s.id && (n.has(s.id) && e.addIssue({
      code: C.custom,
      message: `Duplicate component ID found: ${s.id}`,
      path: ["components"]
    }), n.add(s.id));
  const i = (s, o) => {
    for (const a of s)
      a && !n.has(a) && e.addIssue({
        code: C.custom,
        message: `Component '${o}' references non-existent component ID '${a}'.`,
        path: ["components"]
      });
  };
  for (const s of t.components) {
    if (!s.id || !s.component)
      continue;
    const o = Object.keys(s.component);
    if (o.length !== 1)
      continue;
    const a = o[0], c = s.component[a];
    switch (a) {
      case "Row":
      case "Column":
      case "List":
        if (c.children && !Array.isArray(c.children)) {
          const l = !!c.children.explicitList, d = !!c.children.template;
          (l && d || !l && !d) && e.addIssue({
            code: C.custom,
            message: `Component '${s.id}' must have either 'explicitList' or 'template' in children, but not both or neither.`
          }), l && i(c.children.explicitList, s.id), d && i([(r = c.children.template) == null ? void 0 : r.componentId], s.id);
        }
        break;
      case "Card":
        c.child && i([c.child], s.id);
        break;
      case "Tabs":
        c.tabItems && Array.isArray(c.tabItems) && c.tabItems.forEach((l) => {
          l.child && i([l.child], s.id);
        });
        break;
      case "Modal":
        i([c.entryPointChild, c.contentChild], s.id);
        break;
      case "Button":
        c.child && i([c.child], s.id);
        break;
    }
  }
}).describe("Updates a surface with a new set of components."), zm = m({
  surfaceId: g().describe("The unique identifier for the UI surface this data model update applies to."),
  path: g().optional().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', the entire data model will be replaced."),
  contents: D(Um).describe("An array of data entries. Each entry must contain a 'key' and exactly one corresponding typed 'value*' property.")
}).strict().describe("Updates the data model for a surface."), Km = m({
  surfaceId: g().describe("The unique identifier for the UI surface to be deleted.")
}).strict().describe("Signals the client to delete the surface identified by 'surfaceId'."), Wm = m({
  beginRendering: Bm.optional(),
  surfaceUpdate: qm.optional(),
  dataModelUpdate: zm.optional(),
  deleteSurface: Km.optional()
}).strict().superRefine((t, e) => {
  Object.keys(t).filter((i) => ["beginRendering", "surfaceUpdate", "dataModelUpdate", "deleteSurface"].includes(i)).length !== 1 && e.addIssue({
    code: C.custom,
    message: "A2UI Protocol message must have exactly one of: surfaceUpdate, dataModelUpdate, beginRendering, deleteSurface."
  });
}).describe("Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces. A message MUST contain exactly ONE of the action properties: 'beginRendering', 'surfaceUpdate', 'dataModelUpdate', or 'deleteSurface'.");
function cc(t) {
  if (!t || typeof t != "object")
    return { id: "", component: "" };
  const e = t;
  let n = typeof e.component == "string" ? e.component : "";
  const i = {};
  for (const [r, s] of Object.entries(e))
    r !== "component" && r !== "id" && (i[r] = s);
  if (e.component && typeof e.component == "object") {
    const r = e.component, s = Object.keys(r);
    if (s.length > 0) {
      n = s[0];
      const o = r[s[0]];
      o && typeof o == "object" && o !== null && !Array.isArray(o) && Object.assign(i, o);
    }
  }
  return {
    ...i,
    id: String(e.id ?? ""),
    component: n
  };
}
class Ym extends Xo {
  constructor() {
    super(...arguments), this.version = "v0.8", this.schema = Wm;
  }
  getNativeActionKeys() {
    return ["beginRendering", "surfaceUpdate", "dataModelUpdate", "deleteSurface"];
  }
  preparePayloadForValidation(e) {
    const n = { ...e };
    return delete n.version, n;
  }
  extractOperationsFromObject(e) {
    const n = [];
    if ("beginRendering" in e) {
      const i = e.beginRendering;
      n.push({
        type: "createSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) ?? ""),
        catalogId: typeof (i == null ? void 0 : i.catalogId) == "string" ? i.catalogId : void 0,
        theme: (i == null ? void 0 : i.theme) ?? (i == null ? void 0 : i.styles),
        sendDataModel: !!(i != null && i.sendDataModel),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components.map(cc) : void 0,
        dataModel: i != null && i.dataModel && typeof i.dataModel == "object" && !Array.isArray(i.dataModel) ? i.dataModel : void 0,
        version: typeof e.version == "string" ? e.version : this.version,
        rootId: typeof (i == null ? void 0 : i.root) == "string" && i.root ? i.root : void 0
      });
    }
    if ("surfaceUpdate" in e) {
      const i = e.surfaceUpdate;
      n.push({
        type: "updateComponents",
        surfaceId: String((i == null ? void 0 : i.surfaceId) ?? ""),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components.map(cc) : []
      });
    }
    if ("dataModelUpdate" in e) {
      const i = e.dataModelUpdate, r = String((i == null ? void 0 : i.surfaceId) ?? ""), s = typeof (i == null ? void 0 : i.path) == "string" ? i.path.trim() : "", o = s && s !== "/" ? (s.startsWith("/") ? s : `/${s}`).replace(/\/+$/, "") : "", a = (c) => {
        if ("valueNumber" in c)
          return c.valueNumber;
        if ("valueString" in c)
          return c.valueString;
        if ("valueBoolean" in c)
          return c.valueBoolean;
        if ("valueObject" in c)
          return c.valueObject;
        if ("valueArray" in c)
          return c.valueArray;
        if (Array.isArray(c.valueMap)) {
          const l = {};
          for (const d of c.valueMap)
            d && typeof d == "object" && typeof d.key == "string" && (l[d.key] = a(d));
          return l;
        }
        return c.value;
      };
      if (Array.isArray(i == null ? void 0 : i.contents)) {
        for (const c of i.contents)
          if (c && typeof c == "object" && typeof c.key == "string") {
            const l = a(c), d = c.key.replace(/^\/+/, ""), u = d === "." || d === "" ? o || "/" : `${o}/${d}`;
            n.push({
              type: "updateDataModel",
              surfaceId: r,
              path: u,
              value: l
            });
          }
      } else
        n.push({
          type: "updateDataModel",
          surfaceId: r,
          path: typeof (i == null ? void 0 : i.path) == "string" ? i.path : void 0,
          value: i == null ? void 0 : i.value
        });
    }
    if ("deleteSurface" in e) {
      const i = e.deleteSurface;
      n.push({
        type: "deleteSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) ?? "")
      });
    }
    return n;
  }
}
const Hm = m({
  version: R(["v0.9", "v0.9.1"]),
  createSurface: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be rendered."),
    catalogId: g().describe("A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog'."),
    theme: ge().optional(),
    sendDataModel: G().describe("If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false.").optional()
  }).strict().describe("Signals the client to create a new surface and begin rendering it. It is an error to send 'createSurface' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect 'updateComponents' and/or 'updateDataModel' messages for the same surfaceId that define the component tree.")
}).strict(), Jm = m({
  version: R(["v0.9", "v0.9.1"]),
  updateComponents: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be updated."),
    components: D(re(g(), ge())).min(1).describe("A list containing all UI components for the surface.")
  }).strict().describe("Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an 'id' of 'root' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict(), Gm = m({
  version: R(["v0.9", "v0.9.1"]),
  updateDataModel: m({
    surfaceId: g().describe("The unique identifier for the UI surface this data model update applies to."),
    path: g().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', refers to the entire data model.").optional(),
    value: ge().describe("The data to be updated in the data model. If present, the value at 'path' is replaced (or created). If omitted, the key at 'path' is removed.").optional()
  }).strict().describe("Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict(), Xm = m({
  version: R(["v0.9", "v0.9.1"]),
  deleteSurface: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be deleted.")
  }).strict().describe("Signals the client to delete the surface identified by 'surfaceId'. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict(), Md = z([
  Hm,
  Jm,
  Gm,
  Xm
]), Qm = D(Md).describe("A list of messages.");
m({
  messages: Qm
}).strict().describe("An object wrapping a list of messages.");
class lc extends Xo {
  constructor() {
    super(...arguments), this.version = "v0.9", this.schema = Md;
  }
  get compatibleCatalogVersions() {
    return /* @__PURE__ */ new Set(["0.9", "0.9.1"]);
  }
  getNativeActionKeys() {
    return ["createSurface", "updateComponents", "updateDataModel", "deleteSurface"];
  }
  extractOperationsFromObject(e) {
    const n = [];
    if ("createSurface" in e) {
      const i = e.createSurface;
      n.push({
        type: "createSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        catalogId: typeof (i == null ? void 0 : i.catalogId) == "string" ? i.catalogId : void 0,
        theme: i == null ? void 0 : i.theme,
        sendDataModel: !!(i != null && i.sendDataModel),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components : void 0,
        dataModel: i != null && i.dataModel && typeof i.dataModel == "object" && !Array.isArray(i.dataModel) ? i.dataModel : void 0,
        version: typeof e.version == "string" ? e.version : this.version
      });
    }
    if ("updateComponents" in e) {
      const i = e.updateComponents;
      n.push({
        type: "updateComponents",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components : []
      });
    }
    if ("updateDataModel" in e) {
      const i = e.updateDataModel;
      n.push({
        type: "updateDataModel",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        path: typeof (i == null ? void 0 : i.path) == "string" ? i.path : void 0,
        value: i == null ? void 0 : i.value
      });
    }
    if ("deleteSurface" in e) {
      const i = e.deleteSurface;
      n.push({
        type: "deleteSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || "")
      });
    }
    return n;
  }
}
const Pd = [
  "createSurface",
  "updateComponents",
  "updateDataModel",
  "deleteSurface",
  "callRendererFunction",
  "agentFunctionResponse"
];
function ey(t) {
  return typeof t == "object" && t !== null && "type" in t && typeof t.type == "string" && Pd.includes(t.type);
}
m({
  componentId: Gn(() => wn),
  path: g().describe("The path to the list of component property objects in the data model.")
}).strict().describe("REF:#/$defs/TemplateChildList|A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.");
const ty = Gn(() => _o.pick({ id: !0 }).extend({
  component: g()
}).passthrough().refine((t) => t.component !== "Surface", {
  message: 'Component type cannot be "Surface". "Surface" is a top-level protocol container defined in createSurface, not a child component.'
})), Ld = D(ty).min(1);
re(g(), ge());
const ny = m({
  version: we("1.0"),
  createSurface: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be rendered. It must be globally unique for the renderer's lifetime."),
    catalogId: g().describe("A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. 'mycompany.com:somecatalog'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId.").optional(),
    sendDataModel: G().describe("If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false.").optional(),
    components: Ld.optional(),
    dataModel: re(g(), ge()).describe("The initial root data model object for the surface.").optional(),
    metadata: m({ extensions: qr.optional() }).strict().describe("Optional surface-level metadata.").optional()
  }).strict().describe("Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical 'Surface' container component ('common_types.json#/$defs/Surface') with 'child': 'root'. It is an error to try to create a surface with an existing ID without first deleting it; surfaceId MUST be globally unique for the renderer's lifetime. The component tree and initial data model may be provided inline via 'components' and 'dataModel', or sent later in 'updateComponents' and/or 'updateDataModel' messages for the same surfaceId.")
}).strict(), iy = m({
  version: we("1.0"),
  updateComponents: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be updated. It must be globally unique for the renderer's lifetime."),
    components: Ld
  }).strict().describe("Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an 'id' of 'root' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict(), ry = m({
  version: we("1.0"),
  updateDataModel: m({
    surfaceId: g().describe("The unique identifier for the UI surface this data model update applies to. It must be globally unique for the renderer's lifetime."),
    path: g().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', refers to the entire data model.").optional(),
    value: ge().describe("The data to be updated in the data model. To delete the key/value at 'path', set 'value' explicitly to null.")
  }).strict().describe("Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict(), sy = m({
  version: we("1.0"),
  deleteSurface: m({
    surfaceId: g().describe("The unique identifier for the UI surface to be deleted. It must be globally unique for the renderer's lifetime.")
  }).strict().describe("Signals the renderer to delete the surface identified by 'surfaceId'. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict(), oy = m({
  version: we("1.0"),
  callRendererFunction: m({
    surfaceId: g().describe("Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model.").optional(),
    functionCallId: Br,
    callFunction: zc(qe, m({ catalogId: g() }).passthrough())
  }).strict().describe("Signals the renderer to execute a function locally on behalf of the agent.")
}).strict(), ay = m({ version: we("1.0"), agentFunctionResponse: Ro }).strict(), cy = z([
  ny,
  iy,
  ry,
  sy,
  oy,
  ay
]);
function ly(t, e, n) {
  if (Object.hasOwn(t, "args") && t.args !== void 0 && (typeof t.args != "object" || t.args === null || Array.isArray(t.args)))
    throw new N(`Invalid ${e} message: callRendererFunction.callFunction.args: Expected object, received ${Array.isArray(t.args) ? "array" : typeof t.args}`, void 0, "VALIDATION_ERROR", { functionCallId: n || void 0 });
}
function dy(t, e) {
  const n = (t == null ? void 0 : t.callFunction) || {}, i = String((t == null ? void 0 : t.functionCallId) || "");
  return ly(n, e, i), {
    type: "callRendererFunction",
    surfaceId: typeof (t == null ? void 0 : t.surfaceId) == "string" ? t.surfaceId : void 0,
    functionCallId: i,
    call: String((n == null ? void 0 : n["@call"]) || (n == null ? void 0 : n.call) || ""),
    version: e,
    catalogId: typeof (n == null ? void 0 : n.catalogId) == "string" ? n == null ? void 0 : n.catalogId : void 0,
    args: n != null && n.args && typeof n.args == "object" && !Array.isArray(n.args) ? n.args : {}
  };
}
class uy extends Xo {
  constructor() {
    super(...arguments), this.version = "1.0", this.schema = cy;
  }
  getNativeActionKeys() {
    return [...Pd];
  }
  preparePayloadForValidation(e, n) {
    const i = super.preparePayloadForValidation(e, n);
    if ((n ? n.allowUnknownElements ?? !1 : !0) && typeof i.createSurface == "object" && i.createSurface !== null && !Array.isArray(i.createSurface)) {
      const s = i.createSurface;
      if ("theme" in s) {
        const o = { ...s };
        return delete o.theme, { ...i, createSurface: o };
      }
    }
    return i;
  }
  extractOperationsFromObject(e) {
    const n = [];
    if ("createSurface" in e) {
      const i = e.createSurface;
      n.push({
        type: "createSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        catalogId: typeof (i == null ? void 0 : i.catalogId) == "string" ? i.catalogId : void 0,
        sendDataModel: !!(i != null && i.sendDataModel),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components : void 0,
        dataModel: i != null && i.dataModel && typeof i.dataModel == "object" && !Array.isArray(i.dataModel) ? i.dataModel : void 0,
        version: typeof e.version == "string" ? e.version : this.version,
        metadata: i != null && i.metadata && typeof i.metadata == "object" && !Array.isArray(i.metadata) ? i.metadata : void 0
      });
    }
    if ("updateComponents" in e) {
      const i = e.updateComponents;
      n.push({
        type: "updateComponents",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        components: Array.isArray(i == null ? void 0 : i.components) ? i.components : []
      });
    }
    if ("updateDataModel" in e) {
      const i = e.updateDataModel;
      n.push({
        type: "updateDataModel",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || ""),
        path: typeof (i == null ? void 0 : i.path) == "string" ? i.path : void 0,
        value: i == null ? void 0 : i.value
      });
    }
    if ("deleteSurface" in e) {
      const i = e.deleteSurface;
      n.push({
        type: "deleteSurface",
        surfaceId: String((i == null ? void 0 : i.surfaceId) || "")
      });
    }
    if ("callRendererFunction" in e && n.push(dy(e.callRendererFunction, this.version)), "agentFunctionResponse" in e) {
      const i = e.agentFunctionResponse;
      n.push({
        type: "agentFunctionResponse",
        functionCallId: String((i == null ? void 0 : i.functionCallId) || ""),
        version: this.version,
        value: i == null ? void 0 : i.value,
        error: i != null && i.error && typeof i.error == "object" ? i.error : void 0
      });
    }
    return n;
  }
}
class fy {
  constructor() {
    this.adapters = /* @__PURE__ */ new Map([
      ["0.8", new Ym()],
      ["0.9", new lc()],
      ["0.9.1", new lc()],
      ["1.0", new uy()]
    ]);
  }
  /**
   * Returns the aggregated set of all action keys supported by all registered adapters.
   *
   * @return A set of all supported action key strings.
   */
  getAllKnownActions() {
    const e = /* @__PURE__ */ new Set();
    for (const n of this.adapters.values())
      if (n.validActions)
        for (const i of n.validActions)
          e.add(i);
    return e;
  }
  /**
   * Dynamically registers a version adapter on this factory instance.
   *
   * @param adapter The version adapter instance to register.
   */
  registerAdapter(e) {
    const n = Se(e.version) ?? zn(e.version);
    this.adapters.set(n, e);
  }
  /**
   * Resolves the version adapter for the specified version string from this factory instance.
   *
   * @param version The protocol version string (e.g. '1.0').
   * @return The matching version adapter.
   * @throws A2uiValidationError if the version string is unsupported.
   */
  getAdapter(e) {
    const n = Se(e) ?? zn(e), i = this.adapters.get(n);
    if (!i) {
      const r = Array.from(new Set(Array.from(this.adapters.entries()).map(([s, o]) => s === "0.9.1" ? "v0.9.1" : o.version))).sort().join(", ");
      throw new N(`[VersionAdapterFactory] Unsupported protocol version '${e}'. Supported versions: ${r}.`);
    }
    return i;
  }
  /**
   * Resolves the version adapter directly from an incoming message payload using this factory instance.
   *
   * @param payload The raw JSON message payload.
   * @returns The resolved version adapter.
   * @throws A2uiValidationError if the payload is missing a valid 'version' string.
   */
  resolveFromPayload(e) {
    const n = Array.isArray(e) ? e[0] : e;
    if (typeof n == "object" && n !== null) {
      if ("messages" in n && Array.isArray(n.messages))
        return this.resolveFromPayload(n.messages);
      if ("version" in n) {
        const i = n.version;
        if (typeof i != "string")
          throw new N(`[VersionAdapterFactory] Message payload is missing a valid 'version' string: 'version' property must be a string, got ${typeof i}.`);
        return this.getAdapter(i);
      }
      if ("beginRendering" in n || "surfaceUpdate" in n || "dataModelUpdate" in n || "deleteSurface" in n)
        return this.getAdapter("v0.8");
    }
    throw new N("[VersionAdapterFactory] Message payload is missing a valid 'version' string.");
  }
  /**
   * Registers a version adapter on the default singleton factory instance.
   *
   * @param adapter Version adapter instance to register.
   */
  static registerAdapter(e) {
    Fn.registerAdapter(e);
  }
  /**
   * Resolves a version adapter for the specified version from the default singleton factory instance.
   *
   * @param version Protocol version string.
   * @return Matching version adapter.
   */
  static getAdapter(e) {
    return Fn.getAdapter(e);
  }
  /**
   * Resolves a version adapter directly from a payload using the default singleton factory instance.
   *
   * @param payload Raw JSON message payload.
   * @returns Resolved version adapter.
   */
  static resolveFromPayload(e) {
    return Fn.resolveFromPayload(e);
  }
  /**
   * Returns the aggregated set of all action keys supported by all registered adapters
   * from the default singleton factory instance.
   *
   * @return A set of all supported action key strings.
   */
  static getAllKnownActions() {
    return Fn.getAllKnownActions();
  }
}
const Fn = new fy();
Nm(() => Fn.getAllKnownActions());
function dc(t) {
  return t === br.name ? br : void 0;
}
function hy(t, e) {
  if (e.catalogId !== void 0)
    throw new N(`System function '${t}' belongs to no catalog and must not name a catalogId.`);
}
function Ud(t) {
  return `Function call '${t}' has a non-string 'catalogId'.`;
}
function Vd(t, e) {
  var n;
  if (((n = t.functions.get(e)) == null ? void 0 : n.allowedCallers) === "agentOnly")
    throw new N(`Function '${e}' cannot be called by renderer (allowedCallers is agentOnly).`);
}
function Ys(t, e, { catalogIsDefault: n }) {
  return t === void 0 ? n : t === e;
}
class Ji {
  /**
   * Initializes a new `PayloadValidator`.
   *
   * @param catalog Catalog whose schemas define what a valid payload is.
   * @param config Validation strictness. When omitted, unknown components and
   *   functions are tolerated.
   */
  constructor(e, n) {
    this.catalog = e, this.config = n, this.enforceIdentifiers = B(e.protocolVersion, "1.0");
  }
  /**
   * Whether unrecognized components and functions are tolerated.
   *
   * An absent config means the caller is not validating at all, so unknown
   * elements pass. This preserves the gate `MessageProcessor` applied before
   * this class existed, and matches Python, whose `validate_components_update`
   * returns early when `config is None`.
   */
  get allowUnknown() {
    return this.config ? this.config.allowUnknownElements ?? !1 : !0;
  }
  /**
   * Validates a single component payload against its catalog definition,
   * including any nested function calls within its properties.
   *
   * @param comp Raw component payload, including its `id` and `component`
   *   envelope keys.
   * @param knownType Component type to assume when the payload omits
   *   `component`, as happens on a partial update to an existing component.
   * @param options Validation options. `skipNestedFunctions` leaves the
   *   function calls in the properties unchecked, as pre-1.0 renderers did
   *   when validation was off.
   * @throws {A2uiValidationError} If the identifier, the component type, any
   *   property, or any nested function call fails validation.
   */
  validateComponent(e, n, i) {
    var h, p;
    const r = e.id;
    if (typeof r != "string" || !r) {
      const y = `Component '${e.component}' is missing an 'id'; entries require a valid string 'id'.`;
      throw new N(y, [{ path: "/id", code: "missing_field", message: y }], "VALIDATION_ERROR", { path: "/id" });
    }
    this.assertIdentifier(r, `Component id '${r}' must be a valid UAX #31 identifier`, !1, "/id");
    const s = e.component, o = typeof s == "string" ? s : n;
    if (!o) {
      const y = `Cannot create component ${r} without a type.`;
      throw new N(y, [{ path: "/component", code: "missing_field", message: y }], "VALIDATION_ERROR", { path: "/component" });
    }
    this.assertIdentifier(o, `Component type '${o}' must be a valid UAX #31 identifier`, !1, "/component");
    const a = this.catalog.components.get(o), c = this.enforceIdentifiers ? Ar(e, Yn(a == null ? void 0 : a.schema)) : { properties: py(e), mixins: {} }, l = c.properties, d = (h = c.mixins.catalogId) == null ? void 0 : h.value, u = typeof d == "string" ? d : void 0;
    if (!a) {
      if (!this.allowUnknown) {
        const y = `Unknown component type '${o}' not found in catalog '${this.catalog.id}'.`;
        throw new N(y, [{ path: "/component", code: "invalid_value", message: y }], "VALIDATION_ERROR", { path: "/component" });
      }
      this.validateEnvelopeMixins(c.mixins, void 0, l, o, r, u), i != null && i.skipNestedFunctions || this.validateNestedFunctions(l, u);
      return;
    }
    this.enforceIdentifiers ? this.validateEnvelopeMixins(c.mixins, Yn(a.schema), l, o, r, u) : this.validateLegacyAccessibility(l, gi(a.schema), o, r);
    const f = a.schema.safeParse(l);
    if (!f.success) {
      const y = f.error.errors.map(jn).join(", "), v = Ki(f.error.issues), w = new Set(v.map((S) => S.path)).size === 1 ? (p = v[0]) == null ? void 0 : p.path : void 0;
      throw new N(`Validation failed for component '${o}' (${r}): ${y}`, v, "VALIDATION_ERROR", { path: w && w !== "/" ? w : void 0 });
    }
    i != null && i.skipNestedFunctions || this.validateNestedFunctions(l, u, "", a.schema);
  }
  /**
   * Validates a pre-1.0 component's `ComponentCommon` `accessibility` when the
   * component schema does not declare it, removing it from `properties`
   * before strict component schema parsing.
   *
   * Below v1.0 `metadata` and `catalogId` are not part of the protocol, so a
   * component carrying them is checked against its own schema like any other
   * property.
   */
  validateLegacyAccessibility(e, n, i, r) {
    if (!("accessibility" in e) || n != null && n.has("accessibility"))
      return;
    const s = e.accessibility;
    delete e.accessibility, this.parseEnvelopeValue(At.optional(), s, "/accessibility", {
      componentType: i,
      id: r
    }), this.validateNestedFunctions(s, void 0, "/accessibility", At);
  }
  /**
   * Validates the v1.0 envelope mixins a component carries.
   *
   * A mixin the component's schema declares with its standard schema (such
   * as `checks` on a `Checkable` component) is put back into `properties`
   * under that schema's key, so the component schema checks it. Any other
   * mixin is checked here: `@metadata` against `ComponentCommon` (including
   * the UAX #31 `extensions` keys), `@catalogId` as a string,
   * `@accessibility` against `AccessibilityAttributes`. `@checks` is
   * rejected on a component that is not checkable.
   *
   * @param mixins The component's envelope mixins.
   * @param layout The component's mixin layout, or `undefined` when the
   *   component type is unknown to the catalog.
   * @param properties The component's own properties, which this may extend.
   * @param componentType The component's type, for error messages.
   * @param id The component's id, for error messages.
   * @param componentCatalogId The catalog the component names, if any.
   * @throws {A2uiValidationError} If a mixin is invalid.
   */
  validateEnvelopeMixins(e, n, i, r, s, o) {
    const a = { componentType: r, id: s };
    for (const [c, l] of Object.entries(e)) {
      const d = `/${l.wireKey}`;
      c === "metadata" && (this.parseEnvelopeValue(Zr.shape["@metadata"], l.value, d, a), uc(d, () => Wn(l.value)));
      const u = n == null ? void 0 : n.schemaKeys.get(c);
      if (u !== void 0) {
        i[u] = l.value;
        continue;
      }
      switch (c) {
        case "catalogId":
          if (typeof l.value != "string") {
            const f = `Component '${s}' has a non-string '${l.wireKey}'.`;
            throw new N(f, [{ path: d, code: "invalid_value", message: f }], "VALIDATION_ERROR", { path: d });
          }
          break;
        case "accessibility":
          this.parseEnvelopeValue(At.optional(), l.value, d, a), this.validateNestedFunctions(l.value, o, d, At);
          break;
        case "checks":
          if (n) {
            const f = `Component '${r}' (${s}) is not checkable and does not accept '${l.wireKey}'.`;
            throw new N(f, [{ path: d, code: "invalid_value", message: f }], "VALIDATION_ERROR", { path: d });
          }
          this.validateNestedFunctions(l.value, o, d);
          break;
      }
    }
  }
  /**
   * Parses an envelope value against its schema.
   *
   * @throws {A2uiValidationError} If the value does not satisfy the schema,
   *   with paths under `path`.
   */
  parseEnvelopeValue(e, n, i, { componentType: r, id: s }) {
    var l;
    const o = e.safeParse(n);
    if (o.success)
      return;
    const a = o.error.errors.map(jn).join(", "), c = Ki(o.error.issues, i);
    throw new N(`Validation failed for component '${r}' (${s}): ${a}`, c, "VALIDATION_ERROR", { path: (l = c[0]) == null ? void 0 : l.path });
  }
  /**
   * Asserts that a v1.0 call's envelope is well formed without consulting its
   * catalog: the function name and all argument keys satisfy UAX #31
   * identifier syntax, and `args`, when present, is an object.
   *
   * @param name Function name to check.
   * @param args Function arguments object whose keys are checked.
   * @throws {A2uiValidationError} If the function name or any argument key is
   *   not a valid UAX #31 identifier, or `args` is not an object.
   */
  assertFunctionIdentifiers(e, n) {
    if (this.assertIdentifier(e, `Function name '${e}' must be a valid UAX #31 identifier`, !0), this.enforceIdentifiers && n !== void 0 && n !== null && (typeof n != "object" || Array.isArray(n)))
      throw new N(`Validation failed for function '${e}': Expected object, received ${Array.isArray(n) ? "array" : typeof n}`);
    if (n && typeof n == "object" && !Array.isArray(n)) {
      const i = Object.keys(n);
      if (i.length > gr)
        throw new N(`Function call '${e}' exceeds maximum allowed arguments count (${gr})`);
      for (const r of i)
        this.assertIdentifier(r, `Function argument '${r}' in function '${e}' must be a valid UAX #31 identifier`);
    }
  }
  /**
   * Recursively walks a component's property values and validates any nested
   * function call objects.
   *
   * From v1.0 a call that runs in this catalog (see `nestedCallRunsInCatalog`)
   * is validated against this catalog. Any other call runs in a catalog this
   * validator cannot see, so only its envelope (name and argument
   * identifiers) is checked; `MessageProcessor` validates it against the
   * catalog it resolves to. A non-string `catalogId` is rejected. Reserved `@`
   * system functions belong to no catalog and are validated fully.
   *
   * @param val Property value or subtree to inspect.
   * @param componentCatalogId The `catalogId` the component names, if any.
   * @throws {A2uiValidationError} If any nested function call fails schema or identifier validation.
   */
  checkNestedCallRecord(e, n, i, r) {
    const s = e.args, o = s !== void 0 ? s : {};
    if (!this.enforceIdentifiers) {
      this.validateFunction(n, o), this.assertPreV10ReturnType(e, n, r);
      return;
    }
    if (n.startsWith("@")) {
      hy(n, e), this.validateFunction(n, o);
      return;
    }
    const a = e.catalogId;
    if (a !== void 0 && typeof a != "string")
      throw new N(Ud(n));
    Ys(a, this.catalog.id, {
      catalogIsDefault: i === void 0
    }) ? (Vd(this.catalog, n), this.validateFunction(n, o)) : this.assertFunctionIdentifiers(n, o);
  }
  /**
   * Validates a pre-1.0 function call's `returnType` against both the catalog
   * function definition and the enclosing typed `Dynamic*` slot schema.
   */
  assertPreV10ReturnType(e, n, i) {
    const r = this.catalog.functions.get(n), s = e.returnType;
    if (s !== void 0 && r && r.returnType !== "any" && s !== r.returnType)
      throw fc(n, r.returnType, String(s));
    const o = $r(i);
    if (!o)
      return;
    const a = s !== void 0 && (typeof s != "string" || !o.has(s)), c = r !== void 0 && r.returnType !== "any" && !o.has(r.returnType);
    if (a || c) {
      const l = String(s !== void 0 ? s : r == null ? void 0 : r.returnType);
      throw fc(n, [...o].join("' | '"), l);
    }
  }
  validateNestedFunctions(e, n, i = "", r) {
    if (Array.isArray(e)) {
      this.validateNestedArray(e, n, i, r);
      return;
    }
    if (typeof e != "object" || e === null)
      return;
    const s = e;
    this.enforceIdentifiers && this.validateRecordDirectives(s, i);
    const o = this.enforceIdentifiers ? s["@call"] : s.call ?? s.function, a = typeof o == "string" && (this.enforceIdentifiers || o.length > 0);
    a && uc(i, () => this.checkNestedCallRecord(s, o, n, r)), this.validateNestedRecordChildren(s, a ? o : void 0, n, i, r);
  }
  validateNestedArray(e, n, i, r) {
    const s = Zd(r);
    for (let o = 0; o < e.length; o++)
      this.validateNestedFunctions(e[o], n, `${i}/${o}`, s);
  }
  validateRecordDirectives(e, n) {
    const i = Object.keys(e);
    _s(n === "" ? i.filter((r) => !jl.has(r)) : i, this.catalog.protocolVersion);
  }
  validateNestedRecordChildren(e, n, i, r, s) {
    const o = n !== void 0 ? this.resolveCallArgsSchema(e, n, i) : void 0, a = n === void 0 ? by(s, e) : void 0;
    for (const [c, l] of Object.entries(e)) {
      const d = n !== void 0 ? c === "args" ? o : void 0 : Nr(a, c, e);
      this.validateNestedFunctions(l, i, `${r}/${c}`, d);
    }
  }
  resolveCallArgsSchema(e, n, i) {
    var s, o, a;
    if (!this.enforceIdentifiers)
      return (s = this.catalog.functions.get(n)) == null ? void 0 : s.schema;
    if (n.startsWith("@"))
      return (o = dc(n)) == null ? void 0 : o.schema;
    const r = e.catalogId;
    if ((r === void 0 || typeof r == "string") && Ys(r, this.catalog.id, {
      catalogIsDefault: i === void 0
    }))
      return (a = this.catalog.functions.get(n)) == null ? void 0 : a.schema;
  }
  /**
   * Validates the arguments of a function call against the catalog definition.
   *
   * @param name Name of the function being called.
   * @param args Arguments supplied by the payload.
   * @returns The parsed arguments object (including any schema defaults).
   * @throws {A2uiValidationError} If the function name, an argument name, or an
   *   argument value fails validation.
   */
  validateFunction(e, n) {
    var s;
    this.assertFunctionIdentifiers(e, n);
    const i = this.enforceIdentifiers && e.startsWith("@") ? dc(e) : this.catalog.functions.get(e);
    if (!i) {
      if (!this.allowUnknown)
        throw new N(`Unrecognized function '${e}'`);
      return n ?? {};
    }
    if (!i.schema) {
      if (n !== void 0 && (typeof n != "object" || n === null || Array.isArray(n)))
        throw new N(`Validation failed for function '${e}': Expected object, received ${Array.isArray(n) ? "array" : typeof n}`, void 0, "VALIDATION_ERROR", { path: "/args" });
      return n ?? {};
    }
    const r = i.schema.safeParse(n ?? {});
    if (!r.success) {
      const o = r.error.errors.map(jn).join(", "), a = Ki(r.error.issues, "/args");
      throw new N(`Validation failed for function '${e}': ${o}`, a, "VALIDATION_ERROR", { path: (s = a[0]) == null ? void 0 : s.path });
    }
    return r.data;
  }
  /**
   * Validates a surface theme against the catalog's theme schema.
   *
   * A catalog that declares no theme schema accepts any theme.
   *
   * @param theme Theme payload supplied on `createSurface`.
   * @returns The parsed theme, which a schema may have defaulted or coerced.
   * @throws {A2uiValidationError} If the theme does not satisfy the schema.
   */
  validateTheme(e) {
    var r;
    const n = this.catalog.themeSchema;
    if (!n)
      return e;
    const i = n.safeParse(e);
    if (!i.success) {
      const s = i.error.errors.map(jn).join(", "), o = Ki(i.error.issues, "/theme");
      throw new N(`Validation failed for theme: ${s}`, o, "VALIDATION_ERROR", { path: ((r = o[0]) == null ? void 0 : r.path) ?? "/theme" });
    }
    return i.data;
  }
  /**
   * Asserts that an identifier is valid if identifier enforcement is enabled.
   *
   * @param name Identifier to check.
   * @param message Error message to use when validation fails.
   * @param allowLeadingAt Whether a leading `@` is permitted.
   * @param path Optional JSON Pointer path for error context.
   * @throws {A2uiValidationError} If identifier enforcement is active and `name` is invalid.
   */
  assertIdentifier(e, n, i = !1, r) {
    if (this.enforceIdentifiers && !ji(e, i))
      throw new N(n, r ? [{ path: r, code: "invalid_value", message: n }] : void 0, "VALIDATION_ERROR", { path: r });
  }
}
function Ki(t, e = "") {
  return t.map((n) => {
    const i = n.path.map((a) => String(a).replace(/~/g, "~0").replace(/\//g, "~1"));
    n.code === "unrecognized_keys" && "keys" in n && Array.isArray(n.keys) && n.keys.length > 0 && i.push(String(n.keys[0]).replace(/~/g, "~0").replace(/\//g, "~1"));
    const r = i.length > 0 ? `/${i.join("/")}` : "", s = `${e}${r}` || "/", o = n.code === "invalid_type" && "received" in n && n.received === "undefined" || n.message === "Required";
    return {
      path: s,
      code: o ? "missing_field" : "invalid_value",
      message: n.message
    };
  });
}
function py(t) {
  const { id: e, component: n, ...i } = t;
  return i;
}
function uc(t, e) {
  try {
    e();
  } catch (n) {
    throw n instanceof N && (n.path = n.path && n.path !== "/" ? `${t}${n.path}` : t), n;
  }
}
function fc(t, e, n) {
  const i = `Validation failed for function '${t}': Expected returnType '${e}', received '${n}'`;
  return new N(i, [{ path: "/returnType", code: "invalid_value", message: i }], "VALIDATION_ERROR", { path: "/returnType" });
}
const my = /^REF:[^|#]*#\/\$defs\/(DynamicString|DynamicNumber|DynamicBoolean|DynamicStringList|DynamicValue)(?:\||$)/, yy = {
  DynamicString: "string",
  DynamicNumber: "number",
  DynamicBoolean: "boolean",
  DynamicStringList: "array",
  DynamicValue: "any"
};
function Hs(t) {
  var n;
  const e = t._def;
  switch (e.typeName) {
    case "ZodOptional":
    case "ZodNullable":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodReadonly":
      return e.innerType;
    case "ZodBranded":
      return e.type;
    case "ZodEffects":
      return e.schema;
    case "ZodPipeline":
      return e.out;
    case "ZodLazy":
      return (n = e.getter) == null ? void 0 : n.call(e);
    default:
      return;
  }
}
function Jr(t) {
  let e = t;
  for (let n = e && Hs(e); n; n = e && Hs(e))
    e = n;
  return e;
}
function Vi(t) {
  for (let e = t; e; e = Hs(e)) {
    const n = e.description, i = typeof n == "string" ? my.exec(n) : null;
    if (i)
      return yy[i[1]];
  }
}
function $r(t) {
  const e = Vi(t);
  if (e !== void 0)
    return e === "any" ? void 0 : /* @__PURE__ */ new Set([e]);
  const n = Jr(t), i = n == null ? void 0 : n._def;
  if ((i == null ? void 0 : i.typeName) === "ZodIntersection" && i.left && i.right)
    return $r(i.left) ?? $r(i.right);
  if (((i == null ? void 0 : i.typeName) === "ZodUnion" || (i == null ? void 0 : i.typeName) === "ZodDiscriminatedUnion") && Array.isArray(i.options))
    return gy(i.options);
}
function gy(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t) {
    if (Vi(n) === "any")
      return;
    const i = $r(n);
    if (i)
      for (const r of i)
        e.add(r);
  }
  return e.size > 0 ? e : void 0;
}
function ea(t) {
  if (t.length !== 0)
    return t.length === 1 ? t[0] : z(t);
}
function Zd(t) {
  const e = Jr(t);
  if (!e)
    return;
  const n = e._def;
  if (n.typeName === "ZodArray")
    return n.type;
  if ((n.typeName === "ZodUnion" || n.typeName === "ZodDiscriminatedUnion") && Array.isArray(n.options) && Vi(t) === void 0) {
    const i = n.options.map((r) => Zd(r)).filter((r) => r !== void 0);
    return ea(i);
  }
}
function Nr(t, e, n) {
  var s;
  const i = Jr(t);
  if (!i)
    return;
  const r = i._def;
  switch (r.typeName) {
    case "ZodObject": {
      const o = (s = r.shape) == null ? void 0 : s.call(r);
      return o && typeof o == "object" ? o[e] : void 0;
    }
    case "ZodRecord":
      return r.valueType;
    case "ZodIntersection":
      return Nr(r.right, e, n) ?? Nr(r.left, e, n);
    case "ZodUnion":
    case "ZodDiscriminatedUnion":
      return vy(t, i, r.options, e, n);
    default:
      return;
  }
}
function Bd(t, e, n) {
  if (!n)
    return e;
  const i = t._def;
  if (i.typeName === "ZodDiscriminatedUnion" && typeof i.discriminator == "string" && i.optionsMap instanceof Map) {
    const s = i.optionsMap.get(n[i.discriminator]);
    return s ? [s] : e;
  }
  const r = e.filter((s) => s.safeParse(n).success);
  return r.length > 0 ? r : e;
}
function by(t, e) {
  const n = Jr(t);
  if (!n || Vi(t) !== void 0)
    return t;
  const i = n._def;
  return (i.typeName === "ZodUnion" || i.typeName === "ZodDiscriminatedUnion") && Array.isArray(i.options) ? ea(Bd(n, i.options, e)) : n;
}
function vy(t, e, n, i, r) {
  if (!Array.isArray(n) || Vi(t) !== void 0)
    return;
  const o = Bd(e, n, r).map((a) => Nr(a, i, r)).filter((a) => a !== void 0);
  return ea(o);
}
class Ay {
  constructor(e, n) {
    if (this.pendingAgentCalls = /* @__PURE__ */ new Map(), this.isDisposed = !1, Array.isArray(e))
      this.catalogs = e, this.outboundListener = n, this.defaultTimeoutMs = 3e4;
    else {
      const i = e ?? {};
      this.catalogs = i.catalogs ?? [], this.outboundListener = i.outboundListener, this.defaultTimeoutMs = i.defaultTimeoutMs ?? 3e4;
    }
  }
  /**
   * Whether this RPC handler has been disposed.
   */
  get disposed() {
    return this.isDisposed;
  }
  /**
   * Executes a remote renderer function requested by the server agent.
   *
   * @param message Inbound callRendererFunction message.
   * @param context DataContext for function execution.
   * @param isUserActivated Whether execution occurs in an active user gesture context.
   * @returns A promise resolving to the renderer function response message.
   */
  async handleCallRendererFunction(e, n, i = !1) {
    var O;
    const r = this.validateInboundMessage(e);
    if (r)
      return await this.emitOutboundResponse(r), r;
    const { version: s, callRendererFunction: o } = e, { surfaceId: a, functionCallId: c, callFunction: l } = o;
    if (a !== void 0 && ((O = n == null ? void 0 : n.surface) == null ? void 0 : O.id) !== a) {
      const I = this.createResponseError(c, ee.INVALID_FUNCTION_CALL, `Surface not found: ${a}`, s);
      return await this.emitOutboundResponse(I), I;
    }
    const d = l["@call"] ?? l.call, { catalogId: u, args: f } = l, h = this.resolveFunctionImplementation(u, d, n, s);
    if ("error" in h) {
      const I = this.createResponseError(c, ee.INVALID_FUNCTION_CALL, h.error, s);
      return await this.emitOutboundResponse(I), I;
    }
    const p = this.checkExecutionPermissions(h.funcImpl, d, i);
    if (p) {
      const I = this.createResponseError(c, ee.INVALID_FUNCTION_CALL, p, s);
      return await this.emitOutboundResponse(I), I;
    }
    const y = this.ensureDataContext(n, h.catalog, c), v = y && h.catalog.id ? xl(y, h.catalog.id, h.catalog) : y, b = this.resolveDynamicArguments(f, v, i);
    if ("error" in b) {
      const I = this.createResponseError(c, ee.EXECUTION_ERROR, b.error, s);
      return await this.emitOutboundResponse(I), I;
    }
    let w;
    try {
      w = await rt(b.args);
    } catch (I) {
      const K = this.createResponseError(c, ee.EXECUTION_ERROR, this.extractErrorMessage(I) || "An error occurred during function execution.", s);
      return await this.emitOutboundResponse(K), K;
    }
    const S = Ge(w);
    if (S) {
      const I = this.createResponseError(c, ee.EXECUTION_ERROR, (S.error === void 0 ? "" : this.extractErrorMessage(S.error)) || "An argument of the function call could not be resolved.", s);
      return await this.emitOutboundResponse(I), I;
    }
    const F = this.parseArguments(h.catalog, h.funcImpl, w, d);
    if ("error" in F) {
      const I = this.createResponseError(c, ee.INVALID_FUNCTION_CALL, F.error, s);
      return await this.emitOutboundResponse(I), I;
    }
    const $ = await this.executeFunctionSafely(h.funcImpl, F.args, v, c, s);
    return await this.emitOutboundResponse($), $;
  }
  /**
   * Processes an inbound agent function response to resolve or reject the matching pending outbound call.
   *
   * @param message Inbound agent function response message.
   */
  handleAgentFunctionResponse(e) {
    if (!e || !e.agentFunctionResponse)
      return;
    const { functionCallId: n, value: i, error: r } = e.agentFunctionResponse, s = this.pendingAgentCalls.get(n);
    if (s)
      if (this.pendingAgentCalls.delete(n), r) {
        const o = r.code ?? ee.UNKNOWN_ERROR, a = r.message ?? "Agent function execution failed";
        s.reject(new Ce(a, o, n, r));
      } else
        s.resolve(i);
  }
  /**
   * Invokes a remote function on the server agent using an options bag.
   *
   * @template T Expected return value type of the agent function.
   * @param surfaceId Identifier of the surface requesting execution.
   * @param call Function call details.
   * @param options Optional invocation options (custom functionCallId, timeoutMs).
   * @returns A promise resolving to the agent function return value.
   * @throws {A2uiRpcError} If the handler is disposed, no listener is configured, the call is invalid or duplicate, or invocation times out or fails.
   */
  callAgentFunction(e, n, i) {
    if (this.isDisposed)
      return Promise.reject(new Ce("RpcHandler has been disposed.", ee.DISPOSED));
    if (!this.outboundListener)
      return Promise.reject(new Ce("Cannot call agent function without outboundListener configured.", ee.NO_LISTENER));
    const r = (n == null ? void 0 : n["@call"]) ?? (n == null ? void 0 : n.call);
    if (!n || !r)
      return Promise.reject(new Ce("Missing or invalid function call name.", ee.INVALID_FUNCTION_CALL));
    const s = i ?? {}, o = s.functionCallId ?? this.generateFunctionCallId(), a = s.timeoutMs ?? this.defaultTimeoutMs;
    if (this.pendingAgentCalls.has(o))
      return Promise.reject(new Ce(`A call with functionCallId '${o}' is already pending.`, ee.DUPLICATE, o));
    const c = {
      functionCallId: o,
      call: n,
      effectiveTimeoutMs: a,
      version: s.version
    };
    return this.dispatchAgentCall(e, c);
  }
  /**
   * Cancels all pending agent function calls originating from the given surface.
   *
   * Each pending call is rejected with an `A2uiRpcError` whose code is
   * `CANCELLED`. `DataContext` does not report such a rejection, so a
   * renderer may call this to reset a surface that it keeps.
   *
   * @param surfaceId Identifier of the surface whose pending calls should be cancelled.
   */
  cancelSurfaceCalls(e) {
    for (const [n, i] of Array.from(this.pendingAgentCalls.entries()))
      i.surfaceId === e && i.reject(new Ce(`Pending calls for surface '${e}' were cancelled.`, ee.CANCELLED, n));
  }
  /**
   * Disposes the RPC handler: cancels all pending agent function calls with a
   * `CANCELLED` error, rejects later calls with `DISPOSED`, and removes the
   * outbound listener.
   *
   * @param reason Optional reason, added to the `CANCELLED` error messages.
   */
  dispose(e) {
    if (this.isDisposed)
      return;
    this.isDisposed = !0, this.outboundListener = void 0;
    const n = e !== void 0 && e.length > 0 ? `: ${e}` : ".";
    for (const [i, r] of Array.from(this.pendingAgentCalls.entries()))
      r.reject(new Ce(`RpcHandler disposed while call '${i}' was pending${n}`, ee.CANCELLED, i));
    this.pendingAgentCalls.clear();
  }
  /**
   * Sends an outbound renderer response message to the outbound listener.
   *
   * @param response Renderer function response message to transmit.
   */
  async emitOutboundResponse(e) {
    if (this.outboundListener)
      try {
        const n = this.outboundListener(e);
        n && typeof n.catch == "function" && await n;
      } catch {
      }
  }
  /**
   * Validates an inbound renderer function call message.
   *
   * @param message Inbound message to validate.
   * @returns An error response if validation fails; otherwise `null`.
   */
  validateInboundMessage(e) {
    var i, r, s;
    if (!e)
      return this.createResponseError("unknown", ee.INVALID_FUNCTION_CALL, "Inbound message is null or undefined.", "unknown");
    const n = e.version;
    return this.isDisposed ? this.createResponseError(((i = e.callRendererFunction) == null ? void 0 : i.functionCallId) ?? "unknown", ee.DISPOSED, "RpcHandler has been disposed.", n) : (r = e.callRendererFunction) != null && r.callFunction ? null : this.createResponseError(((s = e.callRendererFunction) == null ? void 0 : s.functionCallId) ?? "unknown", ee.INVALID_FUNCTION_CALL, "Malformed message: missing callRendererFunction or callFunction.", n);
  }
  /**
   * Resolves the catalog and function implementation for the requested call.
   *
   * @param catalogId Optional catalog identifier specified in the call.
   * @param call Function name to resolve.
   * @param context Optional data context providing a default surface catalog.
   * @param expectedVersion Optional protocol version to check compatibility against.
   * @returns The resolved function implementation and catalog, or an error descriptor.
   */
  resolveFunctionImplementation(e, n, i, r) {
    var a, c, l, d;
    let s;
    if (e) {
      const u = (c = (a = i == null ? void 0 : i.surface) == null ? void 0 : a.availableCatalogs) == null ? void 0 : c.get(e), f = this.catalogs.find((p) => p.id === e), h = (l = u == null ? void 0 : u.functions) == null ? void 0 : l.get(n);
      if (s = typeof (h == null ? void 0 : h.execute) == "function" ? u : f ?? u, !s)
        return { error: `Catalog not found: ${e}` };
    }
    if (!s)
      return { error: "No catalog available for function resolution." };
    if (s.protocolVersion && r && !vt(s.protocolVersion, r))
      return {
        error: `Catalog '${s.id}' specification version (${s.protocolVersion}) does not match message protocol version (${r}).`
      };
    const o = (d = s.functions) == null ? void 0 : d.get(n);
    return o ? { funcImpl: o, catalog: s } : { error: `Function not found: ${n}` };
  }
  /**
   * Ensures a valid DataContext is available for dynamic argument resolution and function execution.
   *
   * @param context Optional context supplied by the caller.
   * @param catalog Resolved target catalog.
   * @param functionCallId Function call identifier for fallback surface naming.
   * @returns A DataContext backed by the caller's surface or an isolated empty fallback surface.
   */
  ensureDataContext(e, n, i) {
    if (e instanceof dt && e.surface)
      return e;
    const r = /* @__PURE__ */ new Map();
    for (const o of this.catalogs)
      n.protocolVersion && o.protocolVersion && vt(n.protocolVersion, o.protocolVersion) && r.set(o.id, o);
    r.set(n.id, n);
    const s = new zs(`_rpc_fallback_${i || "default"}`, n, r);
    return new dt(s, "/");
  }
  /**
   * Resolves dynamic values (`@path` bindings and `@call` expressions) inside function arguments.
   *
   * @param args Raw arguments dictionary from the call payload.
   * @param context DataContext used to evaluate dynamic expressions.
   * @param isUserActivated Whether execution occurs in an active user gesture context.
   * @returns The resolved arguments dictionary, or an error descriptor if expression evaluation fails.
   */
  resolveDynamicArguments(e, n, i) {
    var a;
    if (e === void 0 || typeof e != "object" || e === null || Array.isArray(e))
      return { args: e };
    const r = {};
    let s;
    const o = (a = n.surface) == null ? void 0 : a.onError.subscribe((c) => {
      !s && (c == null ? void 0 : c.code) === "EXPRESSION_ERROR" && (s = c.message || "An error occurred during function execution.");
    });
    try {
      for (const [c, l] of Object.entries(e))
        Object.defineProperty(r, c, {
          value: Uf(n, l, 1, i, {
            allowAgentRouting: !1
          }),
          enumerable: !0,
          writable: !0,
          configurable: !0
        });
    } catch (c) {
      s = this.extractErrorMessage(c) || "An error occurred during function execution.";
    } finally {
      o == null || o.unsubscribe();
    }
    return s ? { error: s } : { args: r };
  }
  /**
   * Verifies caller boundary permissions and user activation requirements for a function.
   *
   * @param funcImpl Function implementation to inspect.
   * @param call Function name being invoked.
   * @param isUserActivated Whether execution occurs within an active user gesture context.
   * @returns An error message if permissions are not satisfied; otherwise `null`.
   */
  checkExecutionPermissions(e, n, i) {
    const r = e.allowedCallers ?? "rendererOnly";
    return r === "rendererOrAgent" || r === "agentOnly" ? e.requiresUserActivation && !i ? `Function '${n}' requires user activation context to execute.` : null : `Function '${n}' cannot be called by agent (allowedCallers is ${r}).`;
  }
  /**
   * Validates and parses function arguments against the catalog function schema.
   *
   * @param catalog Catalog declaring the function.
   * @param _funcImpl Function implementation.
   * @param args Raw argument dictionary.
   * @param call Function name being invoked.
   * @returns Parsed arguments on success, or an error descriptor on validation failure.
   */
  parseArguments(e, n, i, r) {
    try {
      return { args: new Ji(e, { allowUnknownElements: !1 }).validateFunction(r, i) };
    } catch (s) {
      const o = this.extractErrorMessage(s);
      return { error: `Invalid function arguments for '${r}': ${o}` };
    }
  }
  /**
   * Executes a catalog function implementation, catching unhandled exceptions and formatting the response.
   *
   * Unwraps reactive signals and maps any thrown errors to an `EXECUTION_ERROR` response.
   *
   * @param funcImpl Function implementation to execute.
   * @param args Validated function arguments.
   * @param context Data context for function evaluation.
   * @param functionCallId Identifier of the function call.
   * @param version Protocol version for the response message.
   * @returns A promise resolving to the renderer function response message.
   */
  async executeFunctionSafely(e, n, i, r, s) {
    const o = s || "1.0";
    try {
      const a = await Promise.resolve(e.execute(n, i)), c = et(a) ? ye(a) : a;
      return {
        version: o,
        rendererFunctionResponse: {
          functionCallId: r,
          value: c !== void 0 ? c : null
        }
      };
    } catch (a) {
      const c = this.extractErrorMessage(a);
      return {
        version: o,
        rendererFunctionResponse: {
          functionCallId: r,
          error: {
            code: ee.EXECUTION_ERROR,
            message: c || "An error occurred during function execution."
          }
        }
      };
    }
  }
  /**
   * Generates a unique function call identifier.
   *
   * @returns A unique call identifier string.
   */
  generateFunctionCallId() {
    var n;
    if (typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function")
      return globalThis.crypto.randomUUID();
    const e = Math.random().toString(36).substring(2, 15).padEnd(13, "0");
    return `call-${Date.now()}-${e}`;
  }
  /**
   * Dispatches an outbound agent function call and registers a pending promise with timeout handling.
   *
   * @template T Expected return value type.
   * @param surfaceId Identifier of the surface initiating the call.
   * @param callInfo Normalized agent call parameters.
   * @returns A promise resolving to the agent function return value.
   */
  dispatchAgentCall(e, n) {
    const { functionCallId: i, call: r, effectiveTimeoutMs: s, version: o } = n;
    return new Promise((a, c) => {
      let l;
      const d = () => {
        l && (clearTimeout(l), l = void 0), this.pendingAgentCalls.delete(i);
      }, u = (r["@call"] ?? r.call) || "unknown";
      l = this.createTimeoutTimer(i, u, s, d, c), this.pendingAgentCalls.set(i, {
        surfaceId: e,
        resolve: (f) => {
          d(), a(f);
        },
        reject: (f) => {
          d(), c(f);
        }
      }), this.sendOutboundMessage(e, i, r, o, d, c);
    });
  }
  /**
   * Creates a timeout timer for a pending agent function call.
   *
   * @param functionCallId Identifier of the pending function call.
   * @param callName Name of the function being called.
   * @param timeoutMs Duration in milliseconds before timeout expiry.
   * @param cleanup Teardown callback to invoke when the timer fires.
   * @param reject Rejection callback to reject the pending promise with a `TIMEOUT` error.
   * @returns The timer handle, or `undefined` if timeout is disabled.
   */
  createTimeoutTimer(e, n, i, r, s) {
    if (!(i <= 0))
      return setTimeout(() => {
        this.pendingAgentCalls.delete(e) && (r(), s(new Ce(`Agent function call '${n}' timed out after ${i}ms.`, ee.TIMEOUT, e)));
      }, i);
  }
  /**
   * Transmits an outbound callAgentFunction message to the registered outbound listener.
   *
   * @param surfaceId Identifier of the surface initiating the call.
   * @param functionCallId Identifier of the function call.
   * @param call Function call specification.
   * @param version Optional protocol version string.
   * @param cleanup Teardown callback invoked on failure.
   * @param reject Rejection callback invoked if transmission throws or rejects.
   */
  sendOutboundMessage(e, n, i, r, s, o) {
    const { call: a, "@call": c, ...l } = i, d = { "@call": c ?? a, ...l }, u = {
      version: r || "1.0",
      callAgentFunction: {
        surfaceId: e,
        functionCallId: n,
        callFunction: d
      }
    };
    try {
      const f = this.outboundListener(u);
      f && typeof f.catch == "function" && f.catch((h) => {
        s(), o(h);
      });
    } catch (f) {
      s(), o(f);
    }
  }
  /**
   * Extracts a human-readable message string from an unknown error value.
   *
   * @param err Unknown error caught in a try/catch block.
   * @returns Formatted error message string.
   */
  extractErrorMessage(e) {
    return e instanceof Error ? e.message : String(e);
  }
  /**
   * Constructs a renderer function error response message.
   *
   * @param functionCallId Identifier of the function call that failed.
   * @param code RPC error code or string category.
   * @param message Human-readable error description.
   * @param version Protocol version string.
   * @returns Formatted renderer function response message containing the error.
   */
  createResponseError(e, n, i, r) {
    return {
      version: r || "1.0",
      rendererFunctionResponse: {
        functionCallId: e,
        error: { code: n, message: i }
      }
    };
  }
}
function wy(t, e) {
  const n = Se(e);
  if (!n)
    return;
  const i = {
    name: t.name,
    surfaceId: t.surfaceId,
    sourceComponentId: t.sourceComponentId,
    timestamp: t.timestamp,
    context: t.context,
    ...t.userMessage !== void 0 ? { userMessage: t.userMessage } : {},
    ...t.catalogId !== void 0 ? { catalogId: t.catalogId } : {},
    ...t.metadata !== void 0 ? { metadata: t.metadata } : {}
  };
  if (B(n, "1.0"))
    return {
      version: "1.0",
      action: i
    };
  if (n === "0.9" || n === "0.9.1")
    return {
      version: n === "0.9.1" ? "v0.9.1" : "v0.9",
      action: i
    };
}
class ta {
  /**
   * Initializes a new `MessageProcessor` instance.
   *
   * The processor keeps its own copy of `catalogs`, which `addCatalog` adds
   * to; the array passed in is not changed.
   *
   * @param catalogs List of available component catalogs.
   * @param actionHandler Global handler for actions dispatched from all surfaces.
   * @param options Configuration options for the processor.
   * @throws {RangeError} If `options.maxAgentCallCacheEntries` isn't a positive integer.
   * @throws {A2uiValidationError} If `options.unifiedOutbound` is true without `options.outboundListener`.
   */
  constructor(e, n, i) {
    this.actionHandler = n, this.disposed = !1, this.graphBounds = /* @__PURE__ */ new WeakMap();
    const r = i == null ? void 0 : i.maxAgentCallCacheEntries;
    if (r !== void 0 && (typeof r != "number" || !Number.isInteger(r) || r < 1))
      throw new RangeError("maxAgentCallCacheEntries must be a positive integer.");
    if (i != null && i.unifiedOutbound && !(i != null && i.outboundListener))
      throw new N("unifiedOutbound requires an outboundListener in MessageProcessorOptions.");
    this.maxAgentCallCacheEntries = r, this.registeredCatalogs = [...e], this.model = new Sm(), this.adapterRegistry = (i == null ? void 0 : i.adapterRegistry) ?? Fn, this.defaultVersion = i == null ? void 0 : i.version, this.errorHandler = i == null ? void 0 : i.errorHandler, this.reportErrorsOnly = (i == null ? void 0 : i.reportErrorsOnly) ?? !1, this.outboundListener = i == null ? void 0 : i.outboundListener, this.unifiedOutbound = !!(i != null && i.unifiedOutbound), this.rpc = new Ay({
      catalogs: this.registeredCatalogs,
      outboundListener: i == null ? void 0 : i.outboundListener,
      defaultTimeoutMs: i == null ? void 0 : i.defaultTimeoutMs
    }), this.hasOutboundListener = !!(i != null && i.outboundListener), this.validationConfig = i != null && i.validationConfig ? hc(i.validationConfig) : void 0, this.unifiedOutbound && this.model.onAction.subscribe((s) => {
      this.forwardAction(s);
    }), this.actionHandler && this.model.onAction.subscribe(this.actionHandler), this.model.onSurfaceDeleted.subscribe((s) => {
      this.rpc.cancelSurfaceCalls(s);
    });
  }
  /** The catalogs the processor holds, in priority order. */
  get catalogs() {
    return [...this.registeredCatalogs];
  }
  /**
   * Adds a catalog to the ones this processor holds.
   *
   * `createSurface` messages, renderer function calls and
   * `getRendererCapabilities` see the catalog from this call on. Surfaces
   * created before the call keep the catalogs they were created with.
   *
   * @param catalog The catalog to add.
   * @throws {A2uiCatalogError} If the processor already holds a catalog with
   *     the same id.
   */
  addCatalog(e) {
    if (this.registeredCatalogs.some((n) => n.id === e.id))
      throw new te(`Catalog already registered: ${e.id}`);
    this.registeredCatalogs.push(e);
  }
  /**
   * Invokes a remote function on the server agent using an options bag.
   *
   * @param surfaceId The ID of the surface requesting execution.
   * @param call The function call details.
   * @param options Optional invocation options (custom functionCallId, timeoutMs).
   * @returns A promise resolving to the agent function return value.
   */
  callAgentFunction(e, n, i) {
    return this.rpc.callAgentFunction(e, n, i);
  }
  /**
   * Disposes the MessageProcessor, tearing down active surfaces and rejecting pending RPC calls.
   */
  dispose() {
    this.disposed = !0, this.model.dispose(), this.rpc.dispose();
  }
  /**
   * Generates the renderer capabilities object for the current processor.
   *
   * @param options Configuration for capability generation.
   * @returns The capabilities object.
   */
  getRendererCapabilities(e) {
    const n = (e == null ? void 0 : e.versions) ?? (e != null && e.version ? [e.version] : void 0);
    if (!n || n.length === 0)
      throw new N("At least one protocol version must be provided in CapabilitiesOptions to generate renderer capabilities.");
    const i = {};
    for (const r of n) {
      const s = {
        supportedCatalogIds: this.registeredCatalogs.map((a) => a.id)
      }, o = e != null && e.includeInlineCatalogs ? this.registeredCatalogs.map((a) => oi(r, "1.0") >= 0 ? this.generateInlineCatalog(a) : this.generateV09InlineCatalog(a, (e == null ? void 0 : e.componentEnvelopeRef) ?? "common_types.json#/$defs/ComponentCommon")) : void 0;
      o && (s.inlineCatalogs = o), i[r] = s;
    }
    return i;
  }
  /**
   * Generates the client/renderer capabilities object for the current processor.
   *
   * @deprecated Use `getRendererCapabilities` instead.
   * @param options Configuration for capability generation. Defaults to
   *   `{versions: ['v0.9']}`, the only version the pre-1.0 method knew.
   * @returns The capabilities object.
   */
  getClientCapabilities(e) {
    const n = e != null && e.versions && e.versions.length > 0 ? e.versions : [(e == null ? void 0 : e.version) ?? "v0.9"];
    return this.getRendererCapabilities({ ...e, versions: n });
  }
  /**
   * Generates a v1.0 inline catalog: the catalog's `toJson()` document with the
   * `catalogId` and bare semantic version `protocolVersion` that
   * `catalog_definition.json` requires, whatever the source document declared.
   *
   * @param catalog The catalog instance to serialize.
   * @returns The inline catalog document.
   */
  generateInlineCatalog(e) {
    const n = e.toJson();
    n.catalogId = e.id;
    const i = typeof n.protocolVersion == "string" ? n.protocolVersion : Se(e.protocolVersion) ?? e.protocolVersion;
    return n.protocolVersion = i.trim().replace(/^[vV](?=\d)/, ""), n;
  }
  /**
   * Generates a backwards-compatible inline catalog representation for v0.8/v0.9/v0.9.1.
   *
   * @param catalog The catalog instance to serialize.
   * @param componentEnvelopeRef Reference URI for the component base envelope.
   * @returns Pre-1.0 inline catalog object with array-based functions and flat theme properties.
   */
  generateV09InlineCatalog(e, n = "common_types.json#/$defs/ComponentCommon") {
    const i = {};
    for (const [o, a] of e.components.entries()) {
      let c = {}, l = [];
      if (a.schema && typeof a.schema == "object" && "safeParse" in a.schema) {
        const h = Bt(a.schema, {
          target: "jsonSchema2019-09",
          $refStrategy: "none",
          override: qt
        });
        zt(h, void 0, { stripAdditionalProperties: !0 }), c = h.properties || {}, l = Array.isArray(h.required) ? h.required.filter((p) => p !== "component" && p !== "id") : [];
      }
      const { component: d, id: u, ...f } = c;
      i[o] = {
        allOf: [
          { $ref: n },
          {
            properties: {
              component: { const: o },
              ...f
            },
            required: ["component", ...l]
          }
        ]
      };
    }
    const r = [];
    for (const o of e.functions.values()) {
      let a = { type: "object", properties: {} };
      if (o.schema && typeof o.schema == "object" && "safeParse" in o.schema) {
        const c = Bt(o.schema, {
          target: "jsonSchema2019-09",
          $refStrategy: "none",
          override: qt
        });
        zt(c, void 0, { stripAdditionalProperties: !0 }), a = c;
      }
      r.push({
        name: o.name,
        ...o.description ? { description: o.description } : {},
        returnType: o.returnType,
        parameters: a
      });
    }
    let s;
    if (e.themeSchema) {
      const o = Bt(e.themeSchema, {
        target: "jsonSchema2019-09",
        $refStrategy: "none",
        override: qt
      });
      zt(o, void 0, { stripAdditionalProperties: !0 }), s = o.properties || void 0;
    }
    return {
      catalogId: e.id,
      ...Object.keys(i).length > 0 ? { components: i } : {},
      ...r.length > 0 ? { functions: r } : {},
      ...s ? { theme: s } : {}
    };
  }
  /**
   * Serializes active surface data models configured for client-to-agent reporting.
   *
   * If version is provided, returns data models only for surfaces compatible with that version.
   * If version is omitted:
   *   - Automatically derives the protocol version from the active surface(s) with sendDataModel.
   *   - If active surfaces have conflicting protocol versions, throws A2uiValidationError.
   *
   * @param version Optional target protocol version to filter surfaces.
   * @returns Serialized data model payload, or undefined if no matching surfaces exist.
   */
  getRendererDataModel(e) {
    const n = Array.from(this.model.surfacesMap.values()).filter((o) => o.sendDataModel);
    if (n.length === 0)
      return;
    if (e !== void 0) {
      const o = {};
      for (const a of n) {
        const c = a.protocolVersion;
        (!c || vt(c, e)) && (o[a.id] = a.dataModel.get("/"));
      }
      return Object.keys(o).length === 0 ? void 0 : {
        version: e,
        surfaces: o
      };
    }
    const i = /* @__PURE__ */ new Set();
    for (const o of n)
      if (o.protocolVersion) {
        const a = Se(o.protocolVersion), c = a ? oi(a, "1.0") >= 0 ? a : `v${a}` : o.protocolVersion;
        i.add(c);
      }
    if (i.size > 1)
      throw new N(`Multiple protocol versions detected among active surfaces: ${Array.from(i).sort().join(", ")}. Specify a target protocol version in getRendererDataModel(version).`);
    const r = i.size === 1 ? i.values().next().value : "1.0", s = {};
    for (const o of n)
      s[o.id] = o.dataModel.get("/");
    return {
      version: r,
      surfaces: s
    };
  }
  /**
   * Aggregates active client/renderer data models.
   *
   * @deprecated Use `getRendererDataModel` instead.
   * @param version Optional target protocol version to format data models for.
   * @returns Serialized data model payload, or undefined if no matching surfaces exist.
   */
  getClientDataModel(e) {
    return this.getRendererDataModel(e);
  }
  /**
   * Resolves a relative path against a context path.
   *
   * @deprecated Use `DataModel.resolvePath` instead.
   * @param path The path to resolve.
   * @param contextPath The base path (optional).
   * @returns The resolved absolute path.
   */
  resolvePath(e, n) {
    return pr.resolvePath(e, n);
  }
  /**
   * Gets a read-only map of active surfaces managed by this processor.
   *
   * @returns Map of surface models keyed by surface identifier.
   */
  getSurfaces() {
    return this.model.surfacesMap;
  }
  /**
   * Retrieves an active surface by its ID.
   *
   * @param id The surface ID.
   * @returns The matching surface model, or undefined if not found.
   */
  getSurface(e) {
    return this.model.getSurface(e);
  }
  /**
   * Subscribes to surface creation events.
   *
   * @param handler Callback invoked when a surface is created.
   * @returns A subscription object to unsubscribe.
   */
  onSurfaceCreated(e) {
    return this.model.onSurfaceCreated.subscribe(e);
  }
  /**
   * Subscribes to surface deletion events.
   *
   * @param handler Callback invoked when a surface is deleted.
   * @returns A subscription object to unsubscribe.
   */
  onSurfaceDeleted(e) {
    return this.model.onSurfaceDeleted.subscribe(e);
  }
  /**
   * Processes a list of messages, a message wrapper, or raw operations synchronously.
   *
   * @param messages The messages or operations to process.
   * @param context Contextual execution options.
   */
  processMessages(e, n) {
    this.withValidationConfig(n, () => {
      const i = $n(Array.isArray(e) ? e[0] : e, this.defaultVersion);
      let r = i;
      try {
        const s = this.prepareOperations(e, (o) => {
          r = o;
        });
        for (const o of s)
          r = this.contextFromOperation(o, i), this.processOperation(o, n);
      } catch (s) {
        if (this.handleProcessingError(s, r), !this.reportErrorsOnly)
          throw s;
      }
    });
  }
  /**
   * Processes one or more messages, catching any validation or processing errors
   * and returning them as spec-compliant outbound `RendererErrorMessage` objects instead
   * of throwing.
   *
   * @param messages Array of messages or single message payload to process.
   * @param context Optional execution context.
   * @returns Array of `RendererErrorMessage` envelopes produced by failed messages.
   */
  processMessagesWithErrors(e, n) {
    return this.withValidationConfig(n, () => {
      const i = Array.isArray(e) ? e : [e], r = [];
      for (const s of i) {
        const o = $n(s, this.defaultVersion);
        let a = o;
        try {
          const c = this.prepareOperations(s, (l) => {
            a = l;
          });
          for (const l of c)
            a = this.contextFromOperation(l, o), this.processOperation(l, n);
        } catch (c) {
          r.push(this.handleProcessingError(c, a));
        }
      }
      return r;
    });
  }
  /**
   * Asynchronously processes messages, executing RPC calls and returning all produced responses.
   *
   * @param messages The messages or operations to process.
   * @param context Contextual execution options.
   * @returns Array of rendererFunctionResponse messages produced during execution.
   */
  async processMessagesAsync(e, n) {
    const i = $n(Array.isArray(e) ? e[0] : e, this.defaultVersion);
    let r = i;
    try {
      const s = this.withValidationConfig(n, () => this.prepareOperations(e, (a) => {
        r = a;
      })), o = [];
      for (const a of s) {
        r = this.contextFromOperation(a, i);
        const c = await this.processOperationAsync(a, n);
        c && o.push(c);
      }
      return o;
    } catch (s) {
      if (this.handleProcessingError(s, r), !this.reportErrorsOnly)
        throw s;
      return [];
    }
  }
  contextFromOperation(e, n) {
    var c;
    const i = e.envelopeContext ?? n, r = "surfaceId" in e && e.surfaceId ? e.surfaceId : i.surfaceId, s = "functionCallId" in e && e.functionCallId ? e.functionCallId : i.functionCallId, o = "version" in e ? e.version : void 0, a = r ? (c = this.model.getSurface(r)) == null ? void 0 : c.protocolVersion : void 0;
    return {
      surfaceId: r,
      functionCallId: s,
      actionType: e.type,
      version: o ?? a ?? i.version ?? this.defaultVersion
    };
  }
  handleProcessingError(e, n) {
    var l;
    const i = Ks(e, n), r = {
      code: i.error.code,
      message: i.error.message,
      surfaceId: i.error.surfaceId,
      details: e instanceof N ? e.details : void 0
    }, s = i.error.surfaceId ? this.model.getSurface(i.error.surfaceId) : void 0;
    s ? s.dispatchError(r) : this.model.emitError(r), (l = this.errorHandler) == null || l.call(this, i);
    const o = n.actionType === "beginRendering" || n.actionType === "surfaceUpdate" || n.actionType === "dataModelUpdate", a = n.version ?? (o ? "v0.8" : this.fallbackWireVersion()), c = a === n.version ? i : Ks(e, { ...n, version: a });
    return this.unifiedOutbound && oi(c.version, "0.8") !== 0 && this.invokeOutboundListener(c), i;
  }
  fallbackWireVersion() {
    return this.defaultVersion && Se(this.defaultVersion) ? this.defaultVersion : this.registeredCatalogs.length > 0 && this.registeredCatalogs.every((i) => i.protocolVersion !== void 0 && oi(i.protocolVersion, "0.8") === 0) ? "v0.8" : this.registeredCatalogs.length > 0 && this.registeredCatalogs.every((i) => i.protocolVersion !== void 0 && B(i.protocolVersion, "1.0")) ? "1.0" : "v0.9";
  }
  forwardAction(e) {
    var s;
    if (this.disposed || !this.outboundListener)
      return;
    const i = ((s = this.model.getSurface(e.surfaceId)) == null ? void 0 : s.protocolVersion) ?? this.fallbackWireVersion(), r = wy(e, i);
    r && this.invokeOutboundListener(r);
  }
  invokeOutboundListener(e) {
    if (!(this.disposed || !this.outboundListener))
      try {
        const n = this.outboundListener(e);
        n && typeof n.catch == "function" && n.catch(() => {
        });
      } catch {
      }
  }
  extractSingleMessageOperations(e) {
    const n = $n(e, this.defaultVersion);
    let i;
    try {
      i = this.adapterRegistry.resolveFromPayload(e);
    } catch (o) {
      if (this.isImplicitV09Payload(e)) {
        const a = this.catalogs.some((c) => c.protocolVersion === "0.9.1" || c.protocolVersion === "v0.9.1");
        i = this.adapterRegistry.getAdapter(a ? "v0.9.1" : "v0.9");
      } else
        throw o;
    }
    const r = i.extractOperations(e, this.validationConfig), s = n.version;
    for (const o of r)
      s && Se(s) && ("version" in o && o.version || (o.version = s)), o.envelopeContext = n;
    return r;
  }
  /**
   * Runs `fn` under the validation config of `context`, if it has one.
   *
   * `fn` must be synchronous: the config of a call is in effect only until
   * `fn` returns, so an asynchronous call applies it around each synchronous
   * step.
   */
  withValidationConfig(e, n) {
    const i = e == null ? void 0 : e.validationConfig;
    if (!i)
      return n();
    const r = this.validationConfig;
    this.validationConfig = hc(i);
    try {
      return n();
    } finally {
      this.validationConfig = r;
    }
  }
  prepareSingleItem(e, n) {
    var i;
    return n == null || n($n(e, this.defaultVersion)), this.validationConfig && bm(e), (i = this.validationConfig) != null && i.targetVersion && this.validateTargetVersion(e), ey(e) ? [e] : this.extractSingleMessageOperations(e);
  }
  prepareOperations(e, n) {
    return !e || Array.isArray(e) && e.length === 0 ? [] : Array.isArray(e) ? e.flatMap((i) => this.prepareSingleItem(i, n)) : this.prepareSingleItem(e, n);
  }
  /**
   * Whether `messages` is a v0.9 payload that omits its `version`.
   *
   * Pre-1.0 renderers accepted such payloads, and agents written against them
   * still send them. The fallback applies only when every registered catalog
   * is pre-1.0 and validation is off, so a processor that handles v1.0
   * traffic keeps rejecting unversioned messages.
   */
  isImplicitV09Payload(e) {
    if (this.validationConfig || this.catalogs.length === 0 || this.catalogs.some((i) => B(i.protocolVersion, "1.0")))
      return !1;
    let n = Array.isArray(e) ? e[0] : e;
    return typeof n == "object" && n !== null && "messages" in n && Array.isArray(n.messages) && (n = n.messages[0]), typeof n != "object" || n === null || "version" in n ? !1 : ["createSurface", "updateComponents", "updateDataModel", "deleteSurface"].some((i) => i in n);
  }
  validateTargetVersion(e) {
    var r;
    const n = (r = this.validationConfig) == null ? void 0 : r.targetVersion;
    if (!n)
      return;
    const i = (s) => {
      if (typeof s == "object" && s !== null && "version" in s) {
        const o = s.version;
        if (o) {
          const a = Se(o) ?? o, c = Se(n) ?? n;
          if (a !== c)
            throw new N(`Message version '${o}' does not match expected target version '${n}'`);
        }
      }
    };
    if (Array.isArray(e))
      for (const s of e)
        i(s);
    else
      i(e);
  }
  applyStateOperation(e) {
    var n;
    if ((n = this.validationConfig) != null && n.allowedMessages && !this.validationConfig.allowedMessages.includes(e.type))
      throw new N(`Operation '${e.type}' is not permitted by ValidationConfig.allowedMessages`);
    switch (e.type) {
      case "createSurface":
        this.processCreateSurfaceOp(e);
        break;
      case "deleteSurface":
        this.processDeleteSurfaceOp(e);
        break;
      case "updateComponents":
        this.processUpdateComponentsOp(e);
        break;
      case "updateDataModel":
        this.processUpdateDataModelOp(e);
        break;
      case "agentFunctionResponse":
        this.rpc.handleAgentFunctionResponse({
          version: e.version ?? "1.0",
          agentFunctionResponse: {
            functionCallId: e.functionCallId,
            value: e.value,
            error: e.error
          }
        });
        break;
    }
  }
  /**
   * Resolves the DataContext for an inbound RPC callRendererFunction operation.
   *
   * @param op Operation containing optional surface, catalog, and function call identifiers.
   * @returns A DataContext attached to the requested surface, an isolated fallback surface when surfaceId is omitted, or undefined if surfaceId is not found.
   */
  resolveRpcDataContext(e) {
    if (e.surfaceId !== void 0) {
      const s = this.model.surfacesMap.get(e.surfaceId);
      return s ? new dt(s, "/") : void 0;
    }
    const n = e.catalogId ? this.registeredCatalogs.find((s) => s.id === e.catalogId) : void 0;
    if (!n)
      return;
    const i = `_rpc_fallback_${e.functionCallId || "default"}`, r = /* @__PURE__ */ new Map();
    for (const s of this.registeredCatalogs)
      n != null && n.protocolVersion && s.protocolVersion && vt(n.protocolVersion, s.protocolVersion) && r.set(s.id, s);
    return n && r.set(n.id, n), new dt(new zs(i, n, r, void 0, void 0, void 0, void 0, void 0, void 0, this.maxAgentCallCacheEntries), "/");
  }
  /**
   * Processes a single canonical internal operation.
   *
   * @param op The internal operation to execute.
   * @param context Contextual execution options.
   */
  processOperation(e, n) {
    if (e.type === "callRendererFunction") {
      const i = this.resolveRpcDataContext(e), r = (n == null ? void 0 : n.isUserActivated) ?? e.isUserActivated ?? !1, s = {
        version: e.version ?? "1.0",
        callRendererFunction: {
          ...e.surfaceId !== void 0 ? { surfaceId: e.surfaceId } : {},
          functionCallId: e.functionCallId,
          callFunction: {
            "@call": e.call,
            catalogId: e.catalogId,
            args: e.args
          }
        }
      };
      this.rpc.handleCallRendererFunction(s, i, r).catch((o) => {
        console.error(`Unhandled error in callRendererFunction (${e.call}):`, o);
      });
      return;
    }
    this.withValidationConfig(n, () => this.applyStateOperation(e));
  }
  async processOperationAsync(e, n) {
    if (e.type === "callRendererFunction") {
      const i = this.resolveRpcDataContext(e), r = (n == null ? void 0 : n.isUserActivated) ?? e.isUserActivated ?? !1, s = {
        version: e.version ?? "1.0",
        callRendererFunction: {
          ...e.surfaceId !== void 0 ? { surfaceId: e.surfaceId } : {},
          functionCallId: e.functionCallId,
          callFunction: {
            "@call": e.call,
            catalogId: e.catalogId,
            args: e.args
          }
        }
      };
      return await this.rpc.handleCallRendererFunction(s, i, r);
    }
    return this.withValidationConfig(n, () => this.applyStateOperation(e)), null;
  }
  validateSurfaceTheme(e, n, i) {
    if (!e || !(n != null && n.themeSchema))
      return e;
    try {
      return new Ji(n, this.validationConfig).validateTheme(e);
    } catch (r) {
      if (r instanceof N) {
        const s = Array.isArray(r.details) ? r.details.map((o) => typeof o == "object" && o !== null ? { ...o, surfaceId: i } : o) : r.details;
        throw new N(r.message.replace(/^Validation failed for theme:/, `Validation failed for theme on surface '${i}':`), s, r.code, { path: r.path, surfaceId: i });
      }
      throw r;
    }
  }
  processCreateSurfaceOp(e) {
    const { surfaceId: n, catalogId: i, theme: r, sendDataModel: s, components: o, dataModel: a } = e, c = e.version, l = i === void 0 && c !== void 0 && B(c, "1.0"), d = l ? void 0 : Sy(this.registeredCatalogs, i, c);
    if (!d && !l)
      throw i !== void 0 ? new te(`Catalog not found: ${i}`, "CATALOG_ERROR", { surfaceId: n }) : new te(`No default catalog available for surface '${n}'.`, "CATALOG_ERROR", { surfaceId: n });
    if (d != null && d.protocolVersion && c && !vt(d.protocolVersion, c)) {
      const y = `Surface '${n}' catalog '${i ?? d.id}' specification version (${d.protocolVersion}) does not match message protocol version (${c}).`;
      throw B(c, "1.0") ? new te(y, "CATALOG_ERROR", { surfaceId: n }) : new N(y, void 0, "VALIDATION_ERROR", { surfaceId: n });
    }
    if (this.model.getSurface(n))
      throw new Mt(`Surface ${n} already exists.`, void 0, "INTEGRITY_ERROR", { surfaceId: n });
    const u = this.validateSurfaceTheme(r, d, n), f = c ?? (d == null ? void 0 : d.protocolVersion), h = new Map(this.registeredCatalogs.filter((y) => vt(y.protocolVersion, f)).map((y) => [y.id, y])), p = new zs(n, d, h, u, s ?? !1, void 0, e.rootId ?? "root", e.metadata, f, this.maxAgentCallCacheEntries);
    this.hasOutboundListener && B(p.protocolVersion, "1.0") && (p.agentFunctionCaller = (y) => this.model.getSurface(n) === p ? this.rpc.callAgentFunction(n, y, { version: p.protocolVersion }) : Promise.reject(new Ce(`Pending calls for surface '${n}' were cancelled.`, ee.CANCELLED))), this.model.addSurface(p);
    try {
      if (a)
        for (const [y, v] of Object.entries(a)) {
          const w = `/${y.replace(/~/g, "~0").replace(/\//g, "~1")}`;
          try {
            if (y === "") {
              const F = { ...p.dataModel.get("/") ?? {} };
              v === void 0 || v === null && B(p.protocolVersion, "1.0") ? delete F[""] : F[""] = v, p.dataModel.set("/", F);
            } else
              p.dataModel.set(w, v);
          } catch (S) {
            throw S instanceof Ie && !S.surfaceId && (S.surfaceId = n), S;
          }
        }
      o && o.length > 0 && this.processUpdateComponentsOp({
        type: "updateComponents",
        surfaceId: n,
        components: o
      });
    } catch (y) {
      throw this.model.deleteSurface(n), y;
    }
  }
  processDeleteSurfaceOp(e) {
    e.surfaceId && this.model.deleteSurface(e.surfaceId);
  }
  validateComponentProperties(e, n) {
    var c;
    const { id: i, component: r } = e;
    if (typeof i != "string" || !i)
      throw new N(`Component '${r}' is missing an 'id'; entries require a valid string 'id'.`);
    const s = this.resolveComponentCatalog(e, n);
    if (B(n.protocolVersion, "1.0")) {
      const { mixins: l } = Ar(e, this.componentLayout(e, n, s));
      Wn((c = l.metadata) == null ? void 0 : c.value);
    }
    const o = n.componentsModel.get(i), a = !this.validationConfig && !B(n.protocolVersion, "1.0");
    new Ji(s, this.validationConfig).validateComponent(this.componentPayloadForValidation(e, n, s), o == null ? void 0 : o.type, { skipNestedFunctions: a }), !a && this.validateNestedFunctionCalls(e, n, s);
  }
  /**
   * Builds the component payload handed to `PayloadValidator`, telling it
   * which catalog the component is in.
   *
   * From v1.0 a function call that names no `catalogId` runs in the surface
   * default catalog. The validator takes a component that names no
   * `catalogId` to be in the surface default, so the payload names the
   * component's catalog only when that catalog is another one; the validator
   * then leaves those calls to `validateNestedFunctionCalls`, which checks
   * them against the surface default. Whether the payload itself wrote a
   * `catalogId` doesn't matter: a component naming the surface default is in
   * it all the same.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @param componentCatalog Catalog the component resolved to.
   * @returns The payload to validate.
   */
  componentPayloadForValidation(e, n, i) {
    if (!B(n.protocolVersion, "1.0"))
      return e;
    const r = this.componentCatalogId(e, n);
    if (r !== void 0 && typeof r != "string")
      return e;
    const s = Yt("catalogId"), { [s]: o, ...a } = e;
    return e[s] === void 0 && r !== void 0 && delete a.catalogId, i !== n.defaultCatalog && (a[s] = i.id), a;
  }
  /**
   * Returns the catalog a v1.0 component object names: its `@catalogId`, or
   * else a legacy bare `catalogId` that the component's schema in the
   * surface's default catalog doesn't declare as its own property.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @returns The catalog the component names, or `undefined` if it names
   *   none or the surface is below v1.0, which has no per-component catalog.
   */
  componentCatalogId(e, n) {
    if (!B(n.protocolVersion, "1.0"))
      return;
    const i = e[Yt("catalogId")];
    if (i !== void 0)
      return i;
    const r = e.catalogId;
    return r === void 0 || this.componentLayout(e, n, n.defaultCatalog).customKeys.has("catalogId") ? void 0 : r;
  }
  /**
   * Returns how a component's schema declares the envelope mixins.
   *
   * A legacy bare `catalogId` that routed the component, because its schema
   * in the surface's default catalog doesn't declare one, is the mixin here
   * too, even if the schema in `catalog` declares a `catalogId` property.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @param catalog Catalog the component resolves to, if known.
   * @returns The component's mixin layout.
   */
  componentLayout(e, n, i) {
    const r = Yn(this.componentSchema(e, n, i));
    return i === n.defaultCatalog ? r : Ml(r, e, this.componentSchema(e, n, n.defaultCatalog));
  }
  /** Returns the schema of a component's type in `catalog`, if any. */
  componentSchema(e, n, i) {
    var a, c;
    const { id: r, component: s } = e, o = typeof s == "string" && s ? s : typeof r == "string" ? (a = n.componentsModel.get(r)) == null ? void 0 : a.type : void 0;
    return o ? (c = i == null ? void 0 : i.components.get(o)) == null ? void 0 : c.schema : void 0;
  }
  /**
   * Resolves the catalog that defines a component in an update.
   *
   * The component uses the catalog it names, and otherwise the surface's
   * default catalog. Below v1.0 only, an existing component updated without a
   * new type keeps its catalog; from v1.0 every update is a full replacement
   * and resolves afresh.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @returns The catalog that defines the component.
   * @throws {A2uiCatalogError} If the named catalog is unknown or speaks an
   *   incompatible protocol version, or if the component names no catalog and
   *   the surface has no default catalog.
   */
  resolveComponentCatalog(e, n) {
    const { id: i, component: r } = e, s = `Component '${i}'`, o = B(n.protocolVersion, "1.0"), a = this.componentCatalogId(e, n);
    if (typeof a == "string")
      return this.resolveSurfaceItemCatalog(n, a, s);
    if (!o) {
      const c = typeof i == "string" ? n.componentsModel.get(i) : void 0;
      if (c && (typeof r != "string" || !r || r === c.type))
        return c.catalog;
    }
    return this.resolveSurfaceItemCatalog(n, void 0, s);
  }
  /**
   * Validates each v1.0 function call nested in a component against the
   * catalog it resolves to on the surface.
   *
   * Each call resolves on its own, by the `catalogId` it names or else to
   * the surface's default catalog, whatever catalog an enclosing call or the
   * component names, so a call may run in a catalog other than the
   * component's. This pass resolves every call's catalog and checks the
   * calls that run outside the component's catalog: the renderer makes them,
   * so they may not call an `agentOnly` function, and their arguments must
   * match the function's definition. Component validation, which runs first
   * and walks every nested call, has already checked the others, as decided
   * by `nestedCallRunsInCatalog`.
   * Reserved `@` system functions belong to no catalog and are validated by
   * `PayloadValidator`; their arguments are still walked here.
   *
   * Catalog resolution runs even without a `validationConfig`, so a call no
   * catalog on the surface can run is always rejected before state changes.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @param componentCatalog Catalog the component resolved to.
   * @throws {A2uiCatalogError} If a call's catalog cannot be resolved.
   * @throws {A2uiValidationError} If a call fails validation against the
   *   catalog it resolves to.
   */
  validateSingleNestedCall(e, n, i, r, s) {
    const o = e.catalogId;
    if (o !== void 0 && typeof o != "string")
      throw new N(Ud(n), void 0, "VALIDATION_ERROR", { path: s || void 0, surfaceId: i.id });
    const a = this.resolveNestedCallCatalog(i, o, n, s);
    Ys(o, r.id, {
      catalogIsDefault: r === i.defaultCatalog
    }) || this.validateExternalCatalogFunction(a, n, e.args, i.id, s);
  }
  resolveNestedCallCatalog(e, n, i, r) {
    try {
      return this.resolveSurfaceItemCatalog(e, n, `Function call '${i}'`);
    } catch (s) {
      throw s instanceof Pe && (s.surfaceId = e.id, r && (s.path = r)), s;
    }
  }
  validateExternalCatalogFunction(e, n, i, r, s) {
    try {
      B(e.protocolVersion, "1.0") && Vd(e, n), new Ji(e, this.validationConfig).validateFunction(n, i ?? {});
    } catch (o) {
      throw o instanceof Pe && (o.surfaceId = r, s && (o.path = o.path && o.path !== "/" ? `${s}${o.path}` : s)), o;
    }
  }
  validateNestedFunctionCalls(e, n, i) {
    if (!B(n.protocolVersion, "1.0"))
      return;
    const r = (a, c) => {
      if (Array.isArray(a)) {
        for (let u = 0; u < a.length; u++)
          r(a[u], `${c}/${u}`);
        return;
      }
      if (typeof a != "object" || a === null)
        return;
      const l = a, d = l["@call"];
      typeof d == "string" && !d.startsWith("@") && this.validateSingleNestedCall(l, d, n, i, c);
      for (const [u, f] of Object.entries(l))
        r(f, `${c}/${u}`);
    }, { properties: s, mixins: o } = Ar(e, this.componentLayout(e, n, i));
    for (const [a, c] of Object.entries(s))
      r(c, `/${a}`);
    for (const a of [o.accessibility, o.checks])
      a && r(a.value, `/${a.wireKey}`);
  }
  /**
   * Resolves the catalog an item on a surface uses: the catalog it names, or
   * else the surface's default catalog.
   *
   * Delegates to `SurfaceModel.resolveCatalog`, which `DataContext` also uses
   * at runtime, so validation and execution share one rule and one set of
   * error messages. It first reports a catalog the processor knows yet the
   * surface cannot use because its protocol version differs.
   *
   * @param surface Surface the item belongs to.
   * @param catalogId Catalog the item names, if any.
   * @param subject Description of the item for error messages.
   * @returns The catalog the item resolves to.
   * @throws {A2uiCatalogError} If the item's catalog cannot be resolved.
   */
  resolveSurfaceItemCatalog(e, n, i) {
    if (n !== void 0 && !e.availableCatalogs.has(n)) {
      const r = this.registeredCatalogs.find((s) => s.id === n);
      if (r && !vt(r.protocolVersion, e.protocolVersion))
        throw new te(`${i} names catalog '${n}', whose specification version (${r.protocolVersion}) does not match surface '${e.id}' version (${e.protocolVersion}).`);
    }
    return e.resolveCatalog(n, i);
  }
  applyComponentUpdate(e, n) {
    const { id: i, component: r } = e;
    if (typeof i != "string")
      return;
    const s = this.resolveComponentCatalog(e, n), o = jo(e, n.protocolVersion, this.componentSchema(e, n, s), { defaultCatalogSchema: this.componentSchema(e, n, n.defaultCatalog) }), a = o.properties, c = Cy(o.metadata), l = n.componentsModel.get(i);
    if (l) {
      const d = typeof r == "string" ? r : l.type;
      if (d !== l.type || l.catalog.id !== s.id) {
        n.componentsModel.removeComponent(i);
        const u = new vi(i, d, a, s, c);
        n.componentsModel.addComponent(u);
      } else
        hr(() => {
          l.applyUpdate(a, c);
        });
    } else {
      if (typeof r != "string" || !r)
        throw new N(`Cannot create component ${i} without a type.`);
      const d = new vi(i, r, a, s, c);
      n.componentsModel.addComponent(d);
    }
  }
  rebaseComponentValidationError(e, n, i) {
    if (e instanceof Pe && (e.surfaceId || (e.surfaceId = i), e instanceof N && (e.path = e.path && e.path !== "/" ? `/components/${n}${e.path}` : `/components/${n}`, Array.isArray(e.details))))
      for (const r of e.details)
        typeof r == "object" && r !== null && !("surfaceId" in r) && (r.surfaceId = i);
  }
  validateComponentsBatch(e, n) {
    const i = /* @__PURE__ */ new Set();
    for (let r = 0; r < e.components.length; r++) {
      const s = e.components[r];
      if (s && typeof s == "object" && typeof s.id == "string") {
        if (i.has(s.id))
          throw new Mt(`Duplicate component ID: '${s.id}'`, [s.id], "INTEGRITY_ERROR", { surfaceId: e.surfaceId, path: `/components/${r}/id` });
        i.add(s.id);
      }
      try {
        this.validateComponentProperties(s, n);
      } catch (o) {
        throw this.rebaseComponentValidationError(o, r, e.surfaceId), o;
      }
    }
  }
  validateSurfaceComponentGraph(e, n) {
    try {
      return Om(n, e.components, this.validationConfig, (i, r) => this.resolveComponentCatalog(i, r), this.graphBounds);
    } catch (i) {
      throw i instanceof Pe && !i.surfaceId && (i.surfaceId = e.surfaceId), i;
    }
  }
  processUpdateComponentsOp(e) {
    if (!e.surfaceId)
      return;
    const n = this.model.getSurface(e.surfaceId);
    if (!n)
      throw new Mt(`Surface not found for message: ${e.surfaceId}`, void 0, "INTEGRITY_ERROR", { surfaceId: e.surfaceId });
    this.validateComponentsBatch(e, n);
    const i = this.validateSurfaceComponentGraph(e, n);
    hr(() => {
      for (const r of e.components)
        this.applyComponentUpdate(r, n);
    }), i && Tm(n.componentsModel, i, this.graphBounds);
  }
  processUpdateDataModelOp(e) {
    if (!e.surfaceId)
      return;
    const n = this.model.getSurface(e.surfaceId);
    if (!n)
      throw new Mt(`Surface not found for message: ${e.surfaceId}`, void 0, "INTEGRITY_ERROR", { surfaceId: e.surfaceId });
    if (e.path !== void 0 && e.path !== "" && (!e.path.startsWith("/") || !Id.test(e.path))) {
      const s = `Invalid path syntax: '${e.path}' (path must be a valid RFC 6901 JSON Pointer starting with '/')`;
      throw new N(s, [{ path: "/path", code: "invalid_value", message: s, surfaceId: e.surfaceId }], "VALIDATION_ERROR", { path: "/path", surfaceId: e.surfaceId });
    }
    const i = e.path || "/", r = e.value;
    try {
      n.dataModel.set(i, r);
    } catch (s) {
      throw s instanceof Ie && !s.surfaceId && (s.surfaceId = e.surfaceId), s;
    }
  }
}
function Cy(t) {
  if (t && typeof t == "object" && !Array.isArray(t))
    return t;
}
function Sy(t, e, n) {
  return e !== void 0 ? t.find((i) => i.id === e) : t.find((i) => n ? vt(i.protocolVersion, n) : !0) ?? t[0];
}
function hc(t) {
  return {
    allowOrphanComponents: !1,
    allowDanglingReferences: !1,
    allowMissingRoot: !1,
    allowUnknownElements: !1,
    ...t
  };
}
class xy {
  /**
   * Initializes a new `ComponentContext` instance.
   *
   * @param surface The surface model the component belongs to.
   * @param componentId The ID of the component.
   * @param dataModelBasePath The base path for data model access (default: '/').
   * @param parentDataContext Optional parent DataContext in the component tree.
   * @param index Optional explicit collection iteration index.
   */
  constructor(e, n, i = "/", r, s) {
    const o = e.componentsModel.get(n);
    if (!o)
      throw new xi(`Component not found: ${n}`);
    this.componentModel = o, this.surfaceComponents = e.componentsModel, this.theme = e.theme, this.dataContext = new dt(e, i, s, r), this._actionDispatcher = (a, c) => e.dispatchAction(a, this.componentModel.id, c);
  }
  /**
   * Dispatches an action from the component.
   *
   * @param action The action to dispatch.
   * @param metadata Optional metadata envelope to attach to the outbound action.
   * @returns A promise that resolves when action dispatching completes.
   */
  dispatchAction(e, n) {
    return this._actionDispatcher(e, n);
  }
}
const Le = Object.freeze({ type: "STATIC" });
function ke(t) {
  switch (t.type) {
    case "STATIC":
      return !1;
    case "DYNAMIC":
    case "ACTION":
    case "STRUCTURAL":
    case "CHECKABLE":
      return !0;
    case "ARRAY":
      return !!t.templateFallback || ke(t.element);
    case "OBJECT":
      return t.catchall !== void 0 && ke(t.catchall) || Object.values(t.shape).some(ke);
  }
}
const Iy = {}, _y = /* @__PURE__ */ new WeakMap(), Oy = /* @__PURE__ */ new WeakMap();
function qd(t, e) {
  const n = e ?? Iy;
  let i = t.get(n);
  return i || (i = /* @__PURE__ */ new WeakMap(), t.set(n, i)), i;
}
function Jt(t, e) {
  return e && e.type !== "STATIC" ? { type: "OBJECT", shape: t, catchall: e } : { type: "OBJECT", shape: t };
}
function Ty(t) {
  if (t)
    return B(t, "1.0") ? Po : B(t, "0.9") ? Mo : Fo;
}
function Js(t, e, n) {
  var s, o, a;
  const i = { ...e };
  for (const [c, l] of zo(t, n))
    if (l.kind === "single")
      ((s = i[c]) == null ? void 0 : s.type) === "DYNAMIC" && (i[c] = Le);
    else if (l.kind === "list" && ((o = i[c]) == null ? void 0 : o.type) !== "STRUCTURAL") {
      const d = i[c];
      i[c] = (d == null ? void 0 : d.type) === "ARRAY" && ke(d.element) ? { type: "ARRAY", element: d.element, templateFallback: !0 } : { type: "STRUCTURAL" };
    } else l.kind === "nested" && (!Object.hasOwn(i, c) || ((a = i[c]) == null ? void 0 : a.type) === "STATIC") && (i[c] = { type: "STRUCTURAL" });
  const r = Me(At, /* @__PURE__ */ new Set(), n);
  return Object.hasOwn(i, "accessibility") || (i.accessibility = r), Object.hasOwn(i, hn) || (i[hn] = r), Object.hasOwn(i, Gs) || (i[Gs] = { type: "CHECKABLE" }), i;
}
const hn = "@accessibility", Gs = "@checks";
function Ry(t, e) {
  if (!t)
    return { type: "STATIC" };
  const n = qd(_y, e), i = n.get(t);
  if (i)
    return i;
  const r = Me(t, /* @__PURE__ */ new Set(), e), s = r.type === "OBJECT" ? Jt(Js(t, r.shape, e), r.catchall) : r;
  return n.set(t, s), s;
}
function zd(t, e) {
  if (!t)
    return Jt(Js(void 0, {}, e));
  const n = qd(Oy, e), i = n.get(t);
  if (i)
    return i;
  const r = Ry(t, e), s = r.type === "OBJECT" ? r : Jt(Js(t, {}, e));
  return n.set(t, s), s;
}
function Xe(t, e = /* @__PURE__ */ new Set()) {
  var i, r;
  const n = k(t);
  if (n.firstRefDefName)
    return n.firstRefDefName;
  for (const s of n.traversed)
    if (e.has(s))
      return "";
  if (((r = (i = n.schema) == null ? void 0 : i._def) == null ? void 0 : r.typeName) === "ZodPipeline") {
    const s = new Set(e);
    for (const c of n.traversed)
      s.add(c);
    const o = n.schema._def, a = Xe(o.in, s);
    if (a)
      return a;
    if (!k(o.in).hasTransform)
      return Xe(o.out, s);
  }
  return "";
}
function ki(t, e, n = /* @__PURE__ */ new Set()) {
  var r, s;
  const i = k(t);
  if (i.refs.has(e))
    return !0;
  for (const o of i.traversed)
    if (n.has(o))
      return !1;
  if (((s = (r = i.schema) == null ? void 0 : r._def) == null ? void 0 : s.typeName) === "ZodPipeline") {
    const o = new Set(n);
    for (const c of i.traversed)
      o.add(c);
    const a = i.schema._def;
    if (ki(a.in, e, o))
      return !0;
    if (!k(a.in).hasTransform)
      return ki(a.out, e, o);
  }
  return !1;
}
function mt(t, e, n = /* @__PURE__ */ new Set()) {
  var r, s;
  const i = k(t);
  for (const o of i.traversed)
    if (n.has(o))
      return !1;
  if (((s = (r = i.schema) == null ? void 0 : r._def) == null ? void 0 : s.typeName) === "ZodPipeline") {
    const o = new Set(n);
    for (const l of i.traversed)
      o.add(l);
    const a = i.schema._def;
    return mt(a.in, e, o) ? !0 : !k(a.in).hasTransform || fd(a.in) ? mt(a.out, e, o) : !1;
  }
  return e(i.schema);
}
function Kd(t, e) {
  var i;
  if (ki(t, "component-id"))
    return !0;
  const n = Xe(t);
  return n === "ComponentId" || n === "Child" || !!(n && ((i = e == null ? void 0 : e.childRefNames) != null && i.has(n)));
}
function ky(t, e) {
  const n = (e == null ? void 0 : e.firstRefDefName) || Xe(t);
  return n === "Checkable" || n === "CheckRule" ? !0 : mt(t, (i) => {
    var r;
    return ((r = i == null ? void 0 : i._def) == null ? void 0 : r.typeName) === "ZodArray" ? Xe(i._def.type) === "CheckRule" : !1;
  });
}
function Ey(t) {
  return Xe(t) === "Action" ? !0 : mt(t, (e) => {
    var r;
    if (((r = e == null ? void 0 : e._def) == null ? void 0 : r.typeName) !== "ZodObject")
      return !1;
    const n = e.shape, i = Object.keys(n);
    return i.length === 1 && (i[0] === "event" || i[0] === "functionCall");
  });
}
function ls(t, e) {
  const n = Xe(t);
  return n === "DataBinding" || n === "FunctionCall" || n.startsWith("Dynamic") ? !0 : mt(t, (i) => {
    var o;
    if (((o = i == null ? void 0 : i._def) == null ? void 0 : o.typeName) !== "ZodObject")
      return !1;
    const r = i.shape, s = ht(i) || Object.values(r).some((a) => Kd(a, e));
    return (Object.hasOwn(r, "@path") || Object.hasOwn(r, "path") || Object.hasOwn(r, "@call") || Object.hasOwn(r, "call")) && !s;
  });
}
function Wd(t, e) {
  var i;
  const n = Xe(t);
  return ki(t, "child-list") || n === "ChildList" || n && ((i = e == null ? void 0 : e.childListRefNames) != null && i.has(n)) ? !0 : mt(t, (r) => ht(r));
}
function Yd(t) {
  return mt(t, (e) => {
    var n;
    return ((n = e == null ? void 0 : e._def) == null ? void 0 : n.typeName) === "ZodArray";
  });
}
function $y(t, e) {
  return mt(t, (n) => {
    var r;
    if (((r = n == null ? void 0 : n._def) == null ? void 0 : r.typeName) !== "ZodObject")
      return !1;
    const i = n.shape;
    return Object.values(i).some((s) => Kd(s, e));
  });
}
function Ny(t, e) {
  return t === "DataBinding" || t === "FunctionCall" ? !0 : t.startsWith("Dynamic") && e !== "ZodObject" && e !== "ZodArray";
}
function Dy(t) {
  return mt(t, (e) => {
    var i;
    const n = (i = e == null ? void 0 : e._def) == null ? void 0 : i.typeName;
    return n === "ZodBoolean" || n === "ZodNull" || n === "ZodUndefined";
  });
}
function Ei(t, e = /* @__PURE__ */ new Set()) {
  var i, r, s, o;
  const n = [];
  for (const a of t) {
    const c = k(a);
    let l = !1;
    for (const u of c.traversed)
      if (e.has(u)) {
        l = !0;
        break;
      }
    if (l)
      continue;
    const d = new Set(e);
    for (const u of c.traversed)
      d.add(u);
    if (!c.firstRefDefName && c.refs.size === 0) {
      const u = Ne(c.schema);
      if (u) {
        n.push(...Ei(u, d));
        continue;
      }
      if (((r = (i = c.schema) == null ? void 0 : i._def) == null ? void 0 : r.typeName) === "ZodPipeline") {
        const f = c.schema._def, h = k(f.in), p = (o = (s = h.schema) == null ? void 0 : s._def) == null ? void 0 : o.typeName;
        if (!h.hasTransform && (p === "ZodAny" || p === "ZodUnknown")) {
          n.push(...Ei([f.out], d));
          continue;
        }
      }
    }
    n.push(a);
  }
  return n;
}
function jy(t) {
  return mt(t, (e) => {
    var n;
    return ((n = e == null ? void 0 : e._def) == null ? void 0 : n.typeName) === "ZodBoolean";
  });
}
function Fy(t, e) {
  const n = Ei(t);
  if (n.some(Ey))
    return { type: "ACTION" };
  if (n.some((i) => ls(i, e))) {
    const i = n.filter((c) => ls(c, e)), r = n.filter((c) => !ls(c, e)), s = i.some((c) => {
      const l = Xe(c);
      return l.startsWith("Dynamic") && l !== "DynamicBoolean";
    }), o = i.some((c) => Xe(c) === "DynamicBoolean" || Jo(c)) || r.some(jy);
    return !s && o && r.every(Dy) ? { type: "DYNAMIC", isBoolean: !0 } : { type: "DYNAMIC" };
  }
  if (n.some((i) => Wd(i, e)) || n.some(Yd) && n.some((i) => $y(i, e)))
    return { type: "STRUCTURAL" };
}
function pc(t, e) {
  return t === Le ? Le : t.type === "STATIC" ? e : t.type === "OBJECT" || t.type === "ARRAY" || t.type === "DYNAMIC" ? pn(t, e) : t;
}
const mc = {
  ACTION: 5,
  CHECKABLE: 4,
  STRUCTURAL: 3,
  ARRAY: 2,
  OBJECT: 2,
  DYNAMIC: 1,
  STATIC: 0
};
function pn(t, e) {
  if (t.type === "STATIC" && e.type === "STATIC")
    return t === Le || e === Le ? Le : { type: "STATIC" };
  if (t.type === "STATIC")
    return e;
  if (e.type === "STATIC")
    return t;
  if (t.type === "OBJECT" && e.type === "OBJECT") {
    const n = /* @__PURE__ */ new Set([...Object.keys(t.shape), ...Object.keys(e.shape)]), i = {};
    for (const s of n) {
      const o = Object.hasOwn(t.shape, s), a = Object.hasOwn(e.shape, s);
      let c;
      o && a ? c = pn(t.shape[s], e.shape[s]) : o ? c = e.catchall ? pc(t.shape[s], e.catchall) : t.shape[s] : a && (c = t.catchall ? pc(e.shape[s], t.catchall) : e.shape[s]), c !== void 0 && (i[s] = c);
    }
    const r = t.catchall && e.catchall ? pn(t.catchall, e.catchall) : t.catchall ?? e.catchall;
    return Jt(i, r);
  }
  if (t.type === "ARRAY" && e.type === "ARRAY") {
    const n = pn(t.element, e.element);
    return t.templateFallback && e.templateFallback ? { type: "ARRAY", element: n, templateFallback: !0 } : { type: "ARRAY", element: n };
  }
  return t.type === "DYNAMIC" && e.type === "DYNAMIC" ? t.isBoolean || e.isBoolean ? { type: "DYNAMIC", isBoolean: !0 } : { type: "DYNAMIC" } : !ke(t) && ke(e) ? e : !ke(e) && ke(t) ? t : mc[e.type] > mc[t.type] ? e : t;
}
function $i(t, e) {
  if (t.type === e.type) {
    if (t.type === "OBJECT" && e.type === "OBJECT")
      return Hd([t, e]);
    if (t.type === "ARRAY" && e.type === "ARRAY") {
      const n = $i(t.element, e.element);
      return t.templateFallback || e.templateFallback ? { type: "ARRAY", element: n, templateFallback: !0 } : { type: "ARRAY", element: n };
    }
    return t.type === "DYNAMIC" && e.type === "DYNAMIC" ? t.isBoolean && e.isBoolean ? { type: "DYNAMIC", isBoolean: !0 } : { type: "DYNAMIC" } : t === Le || e === Le ? Le : t;
  }
  return t.type === "STRUCTURAL" && e.type === "ARRAY" ? ke(e.element) ? { type: "ARRAY", element: e.element, templateFallback: !0 } : { type: "STRUCTURAL" } : t.type === "ARRAY" && e.type === "STRUCTURAL" ? ke(t.element) ? { type: "ARRAY", element: t.element, templateFallback: !0 } : { type: "STRUCTURAL" } : t.type === "STATIC" ? e.type === "DYNAMIC" ? { type: "DYNAMIC" } : e : e.type === "STATIC" ? t.type === "DYNAMIC" ? { type: "DYNAMIC" } : t : { type: "STATIC" };
}
function Hd(t) {
  const e = /* @__PURE__ */ new Set();
  for (const r of t)
    for (const s of Object.keys(r.shape))
      e.add(s);
  const n = {};
  for (const r of e) {
    let s, o = !1;
    for (const a of t)
      if (Object.hasOwn(a.shape, r)) {
        const c = a.shape[r];
        c === Le && (o = !0), s = s === void 0 ? c : $i(s, c);
      }
    s !== void 0 && (n[r] = s.type === "STATIC" && o ? Le : s);
  }
  let i;
  if (t.some((r) => r.catchall !== void 0))
    for (const r of t) {
      const s = r.catchall ?? { type: "STATIC" };
      i = i === void 0 ? s : $i(i, s);
    }
  return Jt(n, i);
}
function tt(t, e, n = /* @__PURE__ */ new Set()) {
  var a, c, l, d;
  if (!t)
    return !0;
  const i = k(t);
  for (const u of i.traversed)
    if (n.has(u))
      return !0;
  const r = new Set(n);
  for (const u of i.traversed)
    r.add(u);
  const s = i.schema;
  switch ((a = s == null ? void 0 : s._def) == null ? void 0 : a.typeName) {
    case "ZodObject": {
      const u = s.shape;
      if (Object.hasOwn(u, e))
        return !0;
      const f = s._def;
      return f.unknownKeys === "passthrough" ? !0 : !!(f.catchall && ((c = f.catchall._def) == null ? void 0 : c.typeName) !== "ZodNever");
    }
    case "ZodIntersection": {
      const u = s._def;
      return tt(u.left, e, r) && tt(u.right, e, r);
    }
    case "ZodPipeline": {
      const u = s._def, f = k(u.in);
      return f.hasTransform ? (!(((d = (l = f.schema) == null ? void 0 : l._def) == null ? void 0 : d.typeName) === "ZodObject") || tt(u.in, e, r)) && tt(u.out, e, r) : tt(u.in, e, r) && tt(u.out, e, r);
    }
    case "ZodUnion":
    case "ZodDiscriminatedUnion":
      return (Ne(s) ?? []).some((f) => tt(f, e, r));
    default:
      return !0;
  }
}
function yc(t, e = /* @__PURE__ */ new Set()) {
  return tt(t, "__a2ui_unknown_key_probe__", e);
}
function gc(t) {
  var n;
  if (!t)
    return;
  const e = k(t).schema;
  return ((n = e == null ? void 0 : e._def) == null ? void 0 : n.typeName) === "ZodArray" ? e._def.type : void 0;
}
function Xs(t, e, n, i, r = !1) {
  if (t.type === "OBJECT") {
    const s = {};
    for (const [a, c] of Object.entries(t.shape))
      (r || tt(e, a, i)) && tt(n, a, i) && (s[a] = c);
    const o = t.catchall && (r || yc(e, i)) && yc(n, i) ? t.catchall : void 0;
    return Jt(s, o);
  }
  if (t.type === "ARRAY") {
    const s = Xs(t.element, gc(e), gc(n), i, r);
    return t.templateFallback ? { type: "ARRAY", element: s, templateFallback: !0 } : { type: "ARRAY", element: s };
  }
  return t;
}
function My(t, e, n, i) {
  const r = k(t), s = Me(t, n, i), o = Me(e, n, i);
  if (r.hasTransform) {
    if (!fd(t) && !ke(s))
      return s;
    const a = s.type === "OBJECT" || s.type === "ARRAY" || !ke(s) ? pn(s, o) : s;
    return Xs(a, t, e, n, !0);
  }
  return Xs(pn(s, o), t, e, n);
}
function Py(t, e, n) {
  const i = Ei(t).filter((o) => {
    var c, l;
    const a = (l = (c = k(o).schema) == null ? void 0 : c._def) == null ? void 0 : l.typeName;
    return a !== "ZodNull" && a !== "ZodUndefined";
  });
  if (i.length === 0)
    return { type: "STATIC" };
  const r = i.map((o) => Me(o, e, n));
  if (r.every((o) => o.type === "OBJECT"))
    return Hd(r);
  const s = r.filter((o) => o.type === "ARRAY");
  if (s.length > 0 && r.every((o) => o.type === "ARRAY" || o.type === "STATIC")) {
    const o = s.slice(1).reduce((a, c) => $i(a, c), s[0]);
    return ke(o) ? o : { type: "STATIC" };
  }
  return { type: "STATIC" };
}
function Ly(t, e, n) {
  const i = {};
  for (const [r, s] of Object.entries(t)) {
    const o = Me(s, e, n);
    i[r] = o.type === "STATIC" && Yp(r, s, n) ? Le : o;
  }
  return i;
}
function Me(t, e = /* @__PURE__ */ new Set(), n, i = !1) {
  var u, f;
  if (!t)
    return { type: "STATIC" };
  const r = k(t);
  for (const h of r.traversed)
    if (e.has(h))
      return { type: "STATIC" };
  const s = new Set(e);
  for (const h of r.traversed)
    s.add(h);
  const o = r.firstRefDefName || Xe(t);
  if (ky(t, r))
    return { type: "CHECKABLE" };
  if (o === "Action")
    return { type: "ACTION" };
  const a = r.schema;
  if (!(a != null && a._def))
    return { type: "STATIC" };
  const c = Ne(a), l = (r.refs.has("child-list") || ki(t, "child-list") || o === "ChildList" || !!(o && ((u = n == null ? void 0 : n.childListRefNames) != null && u.has(o)))) && Pt(t, n);
  if (!c && l)
    return { type: "STRUCTURAL" };
  const d = a._def.typeName;
  if (Ny(o, d))
    return Jo(t) || o === "DynamicBoolean" ? { type: "DYNAMIC", isBoolean: !0 } : { type: "DYNAMIC" };
  if (d === "ZodPipeline") {
    const h = a._def, p = My(h.in, h.out, s, n);
    return p.type === "STRUCTURAL" && !Pt(a, n) ? { type: "STATIC" } : p;
  }
  if (d === "ZodIntersection") {
    const h = a._def, p = pn(Me(h.left, s, n, i), Me(h.right, s, n, i));
    return p.type === "STRUCTURAL" && !Pt(a, n) ? { type: "STATIC" } : p;
  }
  if (c) {
    const h = Fy(c, n) ?? (l ? { type: "STRUCTURAL" } : void 0);
    if (h) {
      if (h.type === "STRUCTURAL") {
        const p = Ei(c);
        let y;
        for (const v of p)
          if (!Wd(v, n) && Yd(v)) {
            const b = Me(v, s, n);
            b.type === "ARRAY" && (y = y === void 0 ? b.element : $i(y, b.element));
          }
        if (y && ke(y))
          return { type: "ARRAY", element: y, templateFallback: !0 };
      }
      return h;
    }
    return Py(c, s, n);
  }
  if (d === "ZodArray")
    return {
      type: "ARRAY",
      element: Me(a._def.type, s, n, !0)
    };
  if (d === "ZodRecord") {
    const h = a._def.valueType;
    return Jt({}, h ? Me(h, s, n) : void 0);
  }
  if (d === "ZodObject") {
    if (!i && ht(a))
      return { type: "STRUCTURAL" };
    const h = a.shape, p = a._def.catchall, y = p && ((f = p._def) == null ? void 0 : f.typeName) !== "ZodNever" ? Me(p, s, n) : void 0;
    return Jt(Ly(h, s, n), y);
  }
  return { type: "STATIC" };
}
function bc(t, e) {
  if (!t || typeof t != "object")
    return {};
  const { [Gs]: n, ...i } = t;
  return e && hn in i && (i.accessibility = i[hn]), i;
}
const vc = 1e4;
function Gi(t) {
  return Array.isArray(t) ? t.length > vc ? t.slice(0, vc) : t : [];
}
class Uy {
  /**
   * Creates a new binder for the given component context and schema.
   *
   * @param context Component context providing state and event dispatching.
   * @param schema Zod schema defining the component properties.
   * @param options Optional child-reference analysis options overriding protocol-version defaults.
   */
  constructor(e, n, i) {
    var s, o, a, c, l, d, u;
    this.dataListeners = [], this.propsListeners = [], this.currentProps = {}, this.isConnected = !1, this.actionClosures = /* @__PURE__ */ new Map(), this.context = e;
    const r = i ?? Ty(((o = (s = e.componentModel) == null ? void 0 : s.catalog) == null ? void 0 : o.protocolVersion) ?? ((c = (a = e.dataContext) == null ? void 0 : a.surface) == null ? void 0 : c.protocolVersion) ?? ((u = (d = (l = e.dataContext) == null ? void 0 : l.surface) == null ? void 0 : d.defaultCatalog) == null ? void 0 : u.protocolVersion));
    this.behaviorTree = zd(n, r), this.mirrorsAccessibility = !Yn(n).customKeys.has("accessibility"), this.resolveInitialProps();
  }
  resolveInitialProps() {
    const e = this.context.componentModel.properties, n = this.resolveAndBind(e, this.behaviorTree, [], !0);
    this.currentProps = bc(n, this.mirrorsAccessibility);
  }
  connect() {
    var n;
    if (this.isConnected)
      return;
    this.isConnected = !0;
    const e = (n = this.context.componentModel.onUpdated) == null ? void 0 : n.subscribe(() => {
      this.rebuildAllBindings();
    });
    this.compUnsub = e ? () => e.unsubscribe() : void 0, this.rebuildAllBindings();
  }
  rebuildAllBindings() {
    this.dataListeners.forEach((i) => i()), this.dataListeners = [];
    const e = this.context.componentModel.properties;
    this.currentProps = {}, this.prevActionClosures = this.actionClosures, this.actionClosures = /* @__PURE__ */ new Map();
    let n;
    try {
      n = this.resolveAndBind(e, this.behaviorTree, [], !1);
    } finally {
      this.prevActionClosures = void 0;
    }
    this.currentProps = bc(n, this.mirrorsAccessibility), this.notify();
  }
  bindDynamicValue(e, n, i, r) {
    const s = r ? Et : (a) => a, o = this.context.dataContext.subscribeDynamicValue(e, (a) => {
      this.updateDeepValue(n, s(a)), this.notify();
    });
    return i ? o.unsubscribe() : this.dataListeners.push(() => o.unsubscribe()), s(o.value);
  }
  /**
   * Synchronously evaluates dynamic expressions within a nested object tree.
   *
   * Traverses objects and arrays, resolving JSON pointer paths and function calls
   * against the current data context without creating persistent reactive subscriptions.
   *
   * @param val Raw value, nested object, or dynamic expression to evaluate.
   * @param depth Current recursion depth, bounded by MAX_DYNAMIC_VALUE_DEPTH.
   * @returns Evaluated data structure with dynamic expressions resolved.
   */
  resolveDeepSync(e, n = 0) {
    if (typeof e != "object" || e === null)
      return e;
    if (n > ai)
      return;
    if ("path" in e || "call" in e || "@path" in e || "@call" in e)
      return this.context.dataContext.resolveDynamicValue(e, n);
    if (Array.isArray(e))
      return e.map((r) => this.resolveDeepSync(r, n + 1));
    const i = {};
    for (const [r, s] of Object.entries(e))
      i[r] = this.resolveDeepSync(s, n + 1);
    return i;
  }
  bindAction(e, n) {
    var o;
    const i = n.join("/"), r = this.actionClosures.get(i) ?? ((o = this.prevActionClosures) == null ? void 0 : o.get(i));
    if (r && Qs(r.raw, e))
      return this.actionClosures.set(i, r), r.closure;
    const s = async (a) => {
      if (!e || typeof e != "object")
        return;
      const c = e;
      if (!!(c.functionCall && typeof c.functionCall == "object") || "call" in c || "@call" in c) {
        await this.context.dataContext.resolveAction(e, {
          userActivation: !0
        });
        return;
      }
      let d = this.context.dataContext.resolveAction(e, { userActivation: !0 });
      me(d) && (d = await d), d !== void 0 && await this.context.dispatchAction(d, a == null ? void 0 : a.metadata);
    };
    return this.actionClosures.set(i, { raw: e, closure: s }), s;
  }
  mapTemplateChildren(e, n, i) {
    const r = Gi(e), s = this.context.dataContext.nested(i);
    return r.map((o, a) => ({
      id: n,
      basePath: s.nested(String(a)).path
    }));
  }
  bindStructuralTemplate(e, n, i) {
    if (!e || typeof e != "object" || Array.isArray(e))
      return e;
    const r = e, s = typeof r.path == "string" ? r.path : void 0, o = typeof r.componentId == "string" ? r.componentId : void 0;
    if (!s || !o)
      return e;
    const c = this.context.dataContext.atLeastV10 ? { "@path": s } : { path: s }, l = this.context.dataContext.subscribeDynamicValue(c, (d) => {
      const u = this.mapTemplateChildren(d, o, s);
      this.updateDeepValue(n, u), this.notify();
    });
    return i ? l.unsubscribe() : this.dataListeners.push(() => l.unsubscribe()), this.mapTemplateChildren(l.value, o, s);
  }
  extractValidationResult(e, n, i = "Validation failed") {
    if (typeof e == "object" && e !== null && "valid" in e) {
      const r = e, s = r.message, o = r.severity === "warning" || r.severity === "info" ? r.severity : "error", a = typeof r.code == "string" ? r.code : void 0, c = n !== void 0 ? n : s != null ? String(s) : i;
      return {
        valid: !!r.valid,
        message: c,
        ...a !== void 0 ? { code: a } : {},
        severity: o
      };
    }
    return {
      valid: !!e,
      message: n ?? i,
      severity: "error"
    };
  }
  bindCheckable(e, n, i, r) {
    const s = Array.isArray(e) ? e : [], o = s.map(() => ({
      valid: !0,
      message: "",
      severity: "error"
    })), a = () => {
      const u = o.filter((h) => !h.valid && h.severity === "error").map((h) => h.message), f = o.filter((h) => !h.valid);
      return {
        isValid: u.length === 0,
        validationErrors: u,
        validationResults: f
      };
    }, c = n.slice(0, -1), l = () => {
      const u = a();
      this.updateDeepValue([...c, "isValid"], u.isValid), this.updateDeepValue([...c, "validationErrors"], u.validationErrors), this.updateDeepValue([...c, "validationResults"], u.validationResults);
    }, d = () => {
      l(), this.notify();
    };
    if (s.forEach((u, f) => {
      const h = typeof u == "object" && u !== null ? u : void 0, p = h && h.condition !== void 0 ? h.condition : u, y = typeof (h == null ? void 0 : h.message) == "string" ? h.message : void 0, v = this.isPathBoundCondition(p) ? void 0 : y, b = y ?? "Validation failed";
      if (o[f].message = b, this.context.dataContext.atLeastV10) {
        this.bindCheckCondition(p, i, (S) => {
          o[f] = S;
        }, d, v, b);
        return;
      }
      const w = this.context.dataContext.subscribeDynamicValue(p, (S) => {
        o[f] = this.extractValidationResult(S, v, b), d();
      });
      i ? w.unsubscribe() : this.dataListeners.push(() => w.unsubscribe()), o[f] = this.extractValidationResult(w.value, v, b);
    }), r) {
      const u = a();
      r.isValid = u.isValid, r.validationErrors = u.validationErrors, r.validationResults = u.validationResults;
    }
    return e;
  }
  /**
   * Binds the condition of one check rule on a v1.0 surface.
   *
   * While the condition waits on an asynchronous call, such as a function
   * call routed to the agent, the rule is pending and counts as valid. When
   * the call settles the rule is evaluated; if the call failed the rule is
   * invalid. Either way subscribers are notified.
   *
   * @param condition The rule's condition.
   * @param isSync Whether the binding is resolved once, without subscriptions.
   * @param setResult Stores the rule's result.
   * @param onUpdate Recomputes the validation state and notifies subscribers.
   * @param explicitMessage Message that overrides the one the condition returns.
   * @param fallbackMessage Message used when the condition returns none.
   */
  bindCheckCondition(e, n, i, r, s, o) {
    var h;
    const a = Zf(this.context.dataContext, e);
    let c = !n, l;
    const d = (p, y) => {
      l = p;
      const v = rt(p);
      me(v) ? (i({ valid: !0, message: o, severity: "error" }), Promise.resolve(v).then((b) => {
        !c || l !== p || (i(this.checkResultOf(b, s, o)), r());
      }, () => {
        !c || l !== p || (i({ valid: !1, message: o, severity: "error" }), r());
      })) : i(this.checkResultOf(v, s, o)), y && r();
    };
    if (n) {
      d(ne(a), !1), (h = a.unsubscribe) == null || h.call(a);
      return;
    }
    let u = !0;
    const f = Ft(() => {
      const p = ye(a);
      u || d(p, !0);
    });
    u = !1, d(ne(a), !1), this.dataListeners.push(() => {
      var p;
      c = !1, f(), (p = a.unsubscribe) == null || p.call(a);
    });
  }
  /** The result of a check rule whose condition settled to `value`. */
  checkResultOf(e, n, i) {
    return Ge(e) ? { valid: !1, message: i, severity: "error" } : this.extractValidationResult(e, n, i);
  }
  /** Whether a check condition is a data binding rather than a function call. */
  isPathBoundCondition(e) {
    if (typeof e != "object" || e === null)
      return !1;
    const n = e;
    return this.context.dataContext.atLeastV10 ? typeof n["@path"] == "string" && !("@call" in n) : typeof n.path == "string" && !("call" in n);
  }
  getWritableBindingPath(e) {
    if (!e || typeof e != "object" || Array.isArray(e))
      return;
    const n = e, i = this.context.dataContext.atLeastV10 ? "@path" : "path", r = n[i];
    if (typeof r == "string" && (this.context.dataContext.atLeastV10 || !Object.hasOwn(n, "componentId")))
      return r;
  }
  bindObject(e, n, i, r, s) {
    const o = {};
    for (const [a, c] of Object.entries(e)) {
      const l = Object.hasOwn(n, a) ? n[a] : s ?? { type: "STATIC" };
      o[a] = this.resolveAndBind(c, l, [...i, a], r, o);
    }
    for (const [a, c] of Object.entries(n))
      if (c.type === "DYNAMIC") {
        const l = `set${a.charAt(0).toUpperCase() + a.slice(1)}`, d = e[a];
        o[l] = (u) => {
          const f = this.getWritableBindingPath(d);
          f !== void 0 && this.context.dataContext.set(f, u);
        };
      }
    if ((s == null ? void 0 : s.type) === "DYNAMIC") {
      for (const [a, c] of Object.entries(e))
        if (!Object.hasOwn(n, a) && a.length > 0) {
          const l = this.getWritableBindingPath(c);
          if (l !== void 0) {
            const d = `set${a.charAt(0).toUpperCase() + a.slice(1)}`;
            Object.hasOwn(e, d) || (o[d] = (u) => {
              this.context.dataContext.set(l, u);
            });
          }
        }
    }
    return o;
  }
  resolveAndBind(e, n, i, r, s) {
    if (e === void 0 || e === null && !(n.type === "DYNAMIC" && n.isBoolean))
      return e;
    switch (n.type) {
      case "DYNAMIC":
        return this.bindDynamicValue(e, i, r, n.isBoolean);
      case "ACTION":
        return typeof e != "object" || Array.isArray(e) ? e : this.bindAction(e, i);
      case "STRUCTURAL":
        return this.bindStructuralTemplate(e, i, r);
      case "CHECKABLE":
        return Array.isArray(e) ? this.bindCheckable(e, i, r, s) : e;
      case "STATIC":
        return e;
      case "ARRAY":
        return Array.isArray(e) ? e.map((o, a) => this.resolveAndBind(o, n.element, [...i, a.toString()], r)) : n.templateFallback ? this.bindStructuralTemplate(e, i, r) : e;
      case "OBJECT":
        return typeof e != "object" || Array.isArray(e) ? e : this.bindObject(e, n.shape, i, r, n.catchall);
    }
  }
  updateDeepValue(e, n) {
    const i = this.cloneAndUpdate(this.currentProps, e, n);
    this.mirrorsAccessibility && e[0] === hn && hn in i && (i.accessibility = i[hn]), this.currentProps = i;
  }
  cloneAndUpdate(e, n, i) {
    if (n.length === 0)
      return i;
    const [r, ...s] = n;
    if (Array.isArray(e)) {
      const o = [...e];
      return o[Number(r)] = this.cloneAndUpdate(o[Number(r)], s, i), o;
    } else {
      const o = typeof e == "object" && e !== null ? e : {};
      return {
        ...o,
        [r]: this.cloneAndUpdate(o[r], s, i)
      };
    }
  }
  /**
   * Disposes all active data subscriptions and detaches component listeners.
   */
  dispose() {
    this.actionClosures.clear(), this.isConnected && (this.isConnected = !1, this.dataListeners.forEach((e) => e()), this.dataListeners = [], this.compUnsub && (this.compUnsub(), this.compUnsub = void 0));
  }
  notify() {
    this.propsListeners.forEach((e) => e(this.currentProps));
  }
  /**
   * Subscribes to prop change notifications.
   *
   * @param listener Callback invoked whenever resolved properties update.
   * @returns A subscription object to unsubscribe.
   */
  subscribe(e) {
    return this.propsListeners.length === 0 && this.connect(), this.propsListeners.push(e), {
      unsubscribe: () => {
        this.propsListeners = this.propsListeners.filter((n) => n !== e), this.propsListeners.length === 0 && this.dispose();
      }
    };
  }
  /**
   * Current snapshot of resolved component properties.
   */
  get snapshot() {
    return this.currentProps;
  }
}
function Qs(t, e) {
  if (Object.is(t, e))
    return !0;
  if (typeof t != "object" || typeof e != "object" || t === null || e === null)
    return !1;
  if (Array.isArray(t) || Array.isArray(e))
    return !Array.isArray(t) || !Array.isArray(e) || t.length !== e.length ? !1 : t.every((r, s) => Qs(r, e[s]));
  const n = Object.keys(t), i = Object.keys(e);
  return n.length !== i.length ? !1 : n.every((r) => Object.prototype.hasOwnProperty.call(e, r) && Qs(t[r], e[r]));
}
class It {
  /**
   * Creates a new `ResolvedBinding` instance.
   *
   * @param value The resolved snapshot value.
   */
  constructor(e) {
    this.value = e;
  }
}
class Jd extends It {
  /**
   * Creates a new `WritableBinding` instance.
   *
   * @param value Current snapshot value.
   * @param set Setter callback to update the underlying model.
   * @param path Authored data path.
   */
  constructor(e, n, i) {
    super(e), this.set = n, this.path = i;
  }
}
function ci(t) {
  return t instanceof Jd;
}
function Vy(t, e) {
  return ci(t) !== ci(e) || ci(t) && ci(e) && t.path !== e.path ? !1 : eo(t.value, e.value);
}
function eo(t, e) {
  if (Object.is(t, e))
    return !0;
  if (Array.isArray(t) && Array.isArray(e))
    return t.length === e.length && t.every((n, i) => eo(n, e[i]));
  if (Ac(t) && Ac(e)) {
    const n = Object.keys(t), i = Object.keys(e);
    return n.length === i.length && n.every((r) => r in e && eo(t[r], e[r]));
  }
  return !1;
}
function Ac(t) {
  if (typeof t != "object" || t === null)
    return !1;
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
const wc = Symbol.for("a2ui.nodeId");
function Zy() {
  const t = globalThis, e = (t[wc] ?? 0) + 1;
  return t[wc] = e, `a2ui-n${e}`;
}
const Cc = "Placeholder";
function _t(t) {
  return t instanceof li;
}
class li {
  /**
   * Creates a new `MutableComponentNode` instance.
   *
   * @param instanceId Unique instance identifier in the tree.
   * @param componentId The component ID from the payload.
   * @param type The component type name.
   * @param dataPath Data model scope path.
   * @param initialProps Initial resolved properties.
   * @param impl Optional catalog component definition.
   * @param context The context the node is bound with; absent on placeholders.
   * @param state Initial resolution state.
   * @param metadata Optional read-only reactive metadata signal.
   */
  constructor(e, n, i, r, s, o, a, c = "resolved", l = Lt(() => {
  })) {
    this.id = Zy(), this._onDestroyed = new De(), this.onDestroyed = this._onDestroyed, this.cleanups = [], this._disposed = !1, this.instanceId = e, this.componentId = n, this.type = i, this.dataPath = r, this.props = ve(s), this.impl = o, this.context = a, this.state = c, this.metadata = l;
  }
  /** Whether this node has been disposed. */
  get disposed() {
    return this._disposed;
  }
  /** Whether this node is an unresolved placeholder. */
  get isPlaceholder() {
    return this.state !== "resolved";
  }
  /**
   * Registers teardown work to run when this node is disposed.
   *
   * @param cleanup Teardown callback.
   */
  addCleanup(e) {
    this.cleanups.push(e);
  }
  /**
   * Serializes the resolved tree for debugging and headless assertions.
   *
   * @returns Serialized JSON-compatible representation.
   */
  toJSON() {
    if (this.isPlaceholder)
      return { id: this.componentId, type: this.type, state: this.state };
    const e = {
      id: this.componentId,
      type: this.type
    }, n = ne(this.props);
    for (const [r, s] of Object.entries(n))
      e[r] = Xi(s);
    const i = ne(this.metadata);
    return i !== void 0 && (e.metadata = i), e;
  }
  /**
   * Replaces resolved properties, emitting only when a shallow comparison detects a change.
   *
   * @param next Next property dictionary.
   */
  setProps(e) {
    if (this._disposed)
      return;
    const n = ne(this.props);
    By(n, e) || se(this.props, e);
  }
  /**
   * Tears down this node by running cleanups and firing destruction events.
   *
   * This operation is idempotent.
   */
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this.cleanups)
        try {
          e();
        } catch (n) {
          console.error(`ComponentNode cleanup error (${this.instanceId}):`, n);
        }
      this.cleanups = [], this._onDestroyed.emit(), this._onDestroyed.dispose();
    }
  }
}
function Xi(t) {
  if (_t(t))
    return t.toJSON();
  if (t instanceof It)
    return Xi(t.value);
  if (typeof t == "function")
    return "<Action>";
  if (Array.isArray(t))
    return t.map(Xi);
  if (t && typeof t == "object") {
    const e = {};
    for (const [n, i] of Object.entries(t))
      e[n] = Xi(i);
    return e;
  }
  return t;
}
function By(t, e) {
  if (Object.is(t, e))
    return !0;
  const n = Object.keys(t), i = Object.keys(e);
  if (n.length !== i.length)
    return !1;
  for (const r of n)
    if (!Object.is(t[r], e[r]))
      return !1;
  return !0;
}
const qy = "root", to = "/", ds = /* @__PURE__ */ new Map();
class zy {
  /**
   * Creates a new `NodeResolver` instance.
   *
   * Each component resolves against the catalog its model was bound to, so a
   * surface without a default catalog (allowed from v1.0) renders as long as
   * its components name their catalogs.
   *
   * @param surface Surface model to observe.
   * @param catalog The surface's default catalog. Defaults to
   *   `surface.defaultCatalog`, which may be `undefined`.
   * @throws {A2uiStateError} If the catalog instance differs from the surface's catalog.
   */
  constructor(e, n = e.defaultCatalog ?? e.catalog) {
    var r, s, o;
    this.records = /* @__PURE__ */ new Map(), this.nodesByEdge = /* @__PURE__ */ new Map(), this.nodesByComponentId = /* @__PURE__ */ new Map(), this.pendingParents = /* @__PURE__ */ new Map(), this.dispatchedErrors = /* @__PURE__ */ new Map(), this.modelSubs = [], this._disposed = !1;
    const i = e.defaultCatalog ?? e.catalog;
    if (n !== i)
      throw new xi("NodeResolver requires the same catalog instance its surface was constructed with.");
    this.surface = e, this.rootId = e.rootId ?? qy, this.rootNode = ve(void 0), (r = e.componentsModel) != null && r.onCreated && this.modelSubs.push(e.componentsModel.onCreated.subscribe((a) => this.onComponentCreated(a))), (s = e.componentsModel) != null && s.onDeleted && this.modelSubs.push(e.componentsModel.onDeleted.subscribe((a) => this.onComponentDeleted(a))), (o = e.componentsModel) != null && o.get(this.rootId) && this.buildRoot();
  }
  /**
   * Dispatches once per (code, component, path) for as long as the condition
   * persists: the record is cleared when the component is deleted, when a
   * node for the pair resolves, or when a cyclic stand-in's edge goes away,
   * so a condition that is fixed and later reintroduced reports again.
   */
  dispatchOnce(e, n, i, r) {
    var a, c;
    let s = this.dispatchedErrors.get(n);
    s || (s = /* @__PURE__ */ new Map(), this.dispatchedErrors.set(n, s));
    let o = s.get(i);
    o || (o = /* @__PURE__ */ new Set(), s.set(i, o)), !o.has(e) && (o.add(e), (c = (a = this.surface).dispatchError) == null || c.call(a, { code: e, message: r }));
  }
  clearDispatched(e, n) {
    const i = this.dispatchedErrors.get(e);
    i != null && i.delete(n) && i.size === 0 && this.dispatchedErrors.delete(e);
  }
  /** Total count of live nodes in the tree, including placeholders. */
  get activeNodeCount() {
    return this.records.size;
  }
  /** Whether this resolver has been disposed. */
  get disposed() {
    return this._disposed;
  }
  /**
   * Tears down the entire node tree and disconnects model event listeners.
   *
   * This operation is idempotent.
   */
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this.modelSubs)
        e.unsubscribe();
      this.modelSubs.length = 0;
      for (const e of [...this.records.keys()])
        this.disposeNode(e);
      this.pendingParents.clear(), this.dispatchedErrors.clear(), this.rootRecord = void 0, se(this.rootNode, void 0);
    }
  }
  /** No-op while a root record exists; root deletion clears it so a re-sent root rebuilds. */
  buildRoot() {
    if (this.rootRecord)
      return;
    const e = `>${Ye(this.rootId)}>${Ye(this.rootId)}@/`, n = this.createNode(this.rootId, to, e, void 0);
    this.rootRecord = this.records.get(n), se(this.rootNode, n);
  }
  onComponentCreated(e) {
    if (this._disposed)
      return;
    if (e.id === this.rootId) {
      const i = this.surface.componentsModel.get(this.rootId);
      this.rootRecord && this.rootRecord.componentModel !== i && (this.disposeNode(this.rootRecord.node), this.rootRecord = void 0, i || se(this.rootNode, void 0)), i && this.buildRoot();
    }
    const n = this.pendingParents.get(e.id);
    if (n) {
      this.pendingParents.delete(e.id);
      for (const i of n) {
        const r = this.records.get(i);
        r && !i.disposed && this.materialize(r);
      }
    }
  }
  onComponentDeleted(e) {
    if (this._disposed)
      return;
    this.dispatchedErrors.delete(e);
    const n = this.surface.componentsModel.get(e), i = this.nodesByComponentId.get(e);
    if (!i)
      return;
    const r = /* @__PURE__ */ new Set();
    let s = !1;
    for (const o of [...i]) {
      const a = this.records.get(o);
      a && (a.parent ? r.add(a.parent) : s = !0);
    }
    s && this.rootRecord && (n ? this.rootRecord.componentModel !== n && (this.disposeNode(this.rootRecord.node), this.rootRecord = void 0, this.buildRoot()) : (this.disposeNode(this.rootRecord.node), this.rootRecord = void 0, se(this.rootNode, void 0)));
    for (const o of r) {
      const a = this.records.get(o);
      a && !o.disposed && this.materialize(a);
    }
  }
  /**
   * Creates a node for one (componentId, dataPath) edge. A missing component
   * definition yields a placeholder node and registers the parent for a
   * refresh when the definition arrives.
   */
  createNode(e, n, i, r, s = 1) {
    var h, p;
    const o = this.surface.componentsModel.get(e);
    if (!o) {
      const y = this.registerNode(new li(Wi(e, n, s), e, Cc, n, {}, void 0, void 0, "pending"), { edgeKey: i, parent: r, occurrence: s, refFields: ds });
      return r && this.registerPendingParent(e, r), y.node;
    }
    const a = this.catalogFor(o), c = (h = a == null ? void 0 : a.components) == null ? void 0 : h.get(o.type);
    if (!c)
      return this.dispatchOnce("UNKNOWN_COMPONENT_TYPE", e, n, a ? `Component '${e}' has type '${o.type}', which is not in catalog '${a.id}'.` : `Component '${e}' has type '${o.type}', and neither the component nor surface '${this.surface.id}' defines a catalog.`), this.registerNode(new li(Wi(e, n, s), e, o.type, n, {}, void 0, void 0, "unknown-type", Lt(() => o.metadataSignal ? ye(o.metadataSignal) : o.metadata)), { edgeKey: i, parent: r, occurrence: s, refFields: ds, componentModel: o }).node;
    this.clearDispatched(e, n);
    const l = new xy(this.surface, e, n, (p = r == null ? void 0 : r.context) == null ? void 0 : p.dataContext), d = B(a == null ? void 0 : a.protocolVersion, "1.0") ? Po : B(a == null ? void 0 : a.protocolVersion, "0.9") ? Mo : Fo, u = new Uy(l, c.schema, d), f = this.registerNode(new li(Wi(e, n, s), e, o.type, n, {}, c, l, "resolved", Lt(() => o.metadataSignal ? ye(o.metadataSignal) : o.metadata)), {
      edgeKey: i,
      parent: r,
      occurrence: s,
      refFields: zo(c.schema, d),
      behavior: zd(c.schema, d),
      componentModel: o,
      binder: u
    });
    return f.binderSub = u.subscribe((y) => {
      f.lastBinderProps = y, this.materialize(f);
    }), f.lastBinderProps = u.snapshot, this.materialize(f), f.node;
  }
  /**
   * Returns the catalog a component model resolves against: the catalog bound
   * on the model when set, falling back to the surface's default catalog when
   * `model.catalog` is `undefined` (for example on components constructed with
   * the pre-1.0 3-argument `ComponentModel` overload or partial test stand-ins).
   *
   * @param model Component model to resolve.
   * @returns The catalog to look up `model.type` in, or `undefined` when neither
   *   the component nor the surface defines one.
   */
  catalogFor(e) {
    return e.catalog ?? this.surface.defaultCatalog ?? this.surface.catalog;
  }
  registerNode(e, n) {
    const i = {
      node: e,
      edgeKey: n.edgeKey,
      parent: n.parent,
      occurrence: n.occurrence,
      refFields: n.refFields,
      behavior: n.behavior,
      componentModel: n.componentModel,
      binder: n.binder,
      childEdges: /* @__PURE__ */ new Map()
    };
    this.records.set(e, i), this.nodesByEdge.set(n.edgeKey, e);
    let r = this.nodesByComponentId.get(e.componentId);
    return r || (r = /* @__PURE__ */ new Set(), this.nodesByComponentId.set(e.componentId, r)), r.add(e), i;
  }
  /**
   * Returns the node for a child edge, reusing the cached node when the edge
   * is unchanged and replacing it (placeholder upgrade or downgrade, id
   * change, type change) when it is not.
   */
  childNode(e, n, i, r, s = 1) {
    var a, c, l;
    const o = this.nodesByEdge.get(i);
    if (this.isCyclic(e, n, r))
      return o && !o.disposed && o.isPlaceholder && ((a = this.records.get(o)) == null ? void 0 : a.occurrence) === s ? o : (o && !o.disposed && this.disposeNode(o), this.dispatchOnce("CYCLIC_REFERENCE", e, n, `Component '${e}' at '${n}' is referenced by one of its own descendants; rendering a placeholder instead.`), this.registerNode(new li(Wi(e, n, s), e, Cc, n, {}, void 0, void 0, "cyclic"), { edgeKey: i, parent: r, occurrence: s, refFields: ds }).node);
    if (o && !o.disposed) {
      const d = this.surface.componentsModel.get(e), u = d ? (l = (c = this.catalogFor(d)) == null ? void 0 : c.components) == null ? void 0 : l.get(d.type) : void 0, f = this.records.get(o);
      if (o.componentId === e && o.dataPath === n && (f == null ? void 0 : f.occurrence) === s && (o.isPlaceholder ? d === void 0 && o.state === "pending" || d !== void 0 && u === void 0 && o.state === "unknown-type" && (f == null ? void 0 : f.componentModel) === d : d !== void 0 && o.type === d.type && (f == null ? void 0 : f.componentModel) === d))
        return o.state === "pending" && this.registerPendingParent(e, r), o;
      this.disposeNode(o);
    }
    return this.createNode(e, n, i, r, s);
  }
  /** Registers a parent to be refreshed when `componentId` arrives. */
  registerPendingParent(e, n) {
    let i = this.pendingParents.get(e);
    i || (i = /* @__PURE__ */ new Set(), this.pendingParents.set(e, i)), i.add(n);
  }
  /** True when (componentId, dataPath) already appears in the parent chain. */
  isCyclic(e, n, i) {
    var r;
    for (let s = i; s; s = (r = this.records.get(s)) == null ? void 0 : r.parent)
      if (s.componentId === e && s.dataPath === n)
        return !0;
    return !1;
  }
  /**
   * Rebuilds a node's resolved props from its binder output: child reference
   * properties become live `ComponentNode`s, children this parent no longer
   * references are disposed, and unchanged values keep reference identity so
   * the shallow comparison in `MutableComponentNode.setProps` stays exact.
   */
  materialize(e) {
    var d, u;
    if (e.node.disposed)
      return;
    const n = e.lastBinderProps ?? ((d = e.binder) == null ? void 0 : d.snapshot) ?? {}, i = (u = e.componentModel) == null ? void 0 : u.properties, r = i ? Gd(n, i, e.behavior) : { ...n }, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = (f, h, p) => {
      const y = `${Ye(h)}@${Ye(p)}`, v = (o.get(y) ?? 0) + 1;
      o.set(y, v);
      const b = `${e.edgeKey}>${f}>${y}#${v}`, w = this.childNode(h, p, b, e.node, v);
      return s.set(b, w), w;
    };
    for (const [f, h] of e.refFields)
      switch (h.kind) {
        case "single": {
          const p = r[f];
          typeof p == "string" && p && (r[f] = a(Ye(f), p, e.node.dataPath));
          break;
        }
        case "list": {
          const p = r[f];
          if (!Array.isArray(p))
            break;
          const y = Gi(p), v = Ye(f);
          r[f] = y.map((b) => {
            if (typeof b == "string" && b)
              return a(v, b, e.node.dataPath);
            if (b && typeof b == "object" && !Array.isArray(b)) {
              const w = b;
              if (typeof w.id == "string" && typeof w.basePath == "string")
                return a(v, w.id, w.basePath);
              if (typeof w.componentId == "string" && w.componentId)
                return a(v, w.componentId, e.node.dataPath);
            }
            return b;
          });
          break;
        }
        case "nested": {
          const p = r[f], y = Ye(f);
          if (typeof p == "string" && p) {
            r[f] = a(y, p, e.node.dataPath);
            break;
          }
          if (!Array.isArray(p))
            break;
          const v = i == null ? void 0 : i[f], b = v !== void 0 && !Array.isArray(v), w = Gi(p);
          r[f] = w.map((S, F) => {
            if (typeof S == "string" && S)
              return a(y, S, e.node.dataPath);
            if (!S || typeof S != "object" || Array.isArray(S))
              return S;
            const $ = S;
            if (b)
              return typeof $.id == "string" && typeof $.basePath == "string" ? a(y, $.id, $.basePath) : S;
            if (!Array.from(h.keys).some((ue) => Object.hasOwn($, ue)))
              return S;
            const I = { ...$ };
            let K = !1;
            for (const ue of h.keys) {
              const ae = I[ue], Q = `${y}[${F}].${Ye(ue)}`;
              if (typeof ae == "string" && ae)
                I[ue] = a(Q, ae, e.node.dataPath), K = !0;
              else if (Array.isArray(ae)) {
                const Xr = Gi(ae);
                let qi = !1;
                const Bu = Xr.map(($t) => {
                  if (typeof $t == "string" && $t)
                    return qi = !0, a(Q, $t, e.node.dataPath);
                  if ($t && typeof $t == "object" && !Array.isArray($t)) {
                    const tn = $t;
                    if (typeof tn.id == "string" && typeof tn.basePath == "string")
                      return qi = !0, a(Q, tn.id, tn.basePath);
                    if (typeof tn.componentId == "string" && tn.componentId)
                      return qi = !0, a(Q, tn.componentId, e.node.dataPath);
                  }
                  return $t;
                });
                qi && (I[ue] = Bu, K = !0);
              }
            }
            return K ? I : S;
          });
          break;
        }
      }
    for (const [f, h] of e.childEdges)
      if (!s.has(f) && (this.disposeNode(h), h.isPlaceholder && ![...s.values()].some((y) => y.isPlaceholder && y.componentId === h.componentId))) {
        const y = this.pendingParents.get(h.componentId);
        y && (y.delete(e.node), y.size === 0 && this.pendingParents.delete(h.componentId));
      }
    e.childEdges = s;
    const c = e.behavior && e.node.context ? no(r, e.behavior, i ?? {}, e.node.context.dataContext) : r, l = ne(e.node.props);
    for (const f of Object.keys(c))
      c[f] = io(l[f], c[f]);
    r.accessibility !== void 0 && r.accessibility === r["@accessibility"] && (c.accessibility = c["@accessibility"]), e.node.setProps(c);
  }
  /** Disposes a node and, through parent-scoped ownership, its subtree. */
  disposeNode(e) {
    var r;
    if (e.disposed)
      return;
    const n = this.records.get(e);
    if (n) {
      for (const s of n.childEdges.values())
        this.disposeNode(s);
      n.childEdges.clear(), (r = n.binderSub) == null || r.unsubscribe(), n.binderSub = void 0, this.nodesByEdge.get(n.edgeKey) === e && this.nodesByEdge.delete(n.edgeKey), this.records.delete(e);
    }
    const i = this.nodesByComponentId.get(e.componentId);
    i && (i.delete(e), i.size === 0 && this.nodesByComponentId.delete(e.componentId));
    for (const [s, o] of this.pendingParents)
      o.delete(e), o.size === 0 && this.pendingParents.delete(s);
    e.state === "cyclic" && this.clearDispatched(e.componentId, e.dataPath), e.dispose();
  }
}
const Ky = {
  "~": "~0",
  "#": "~1",
  "[": "~2",
  "]": "~3",
  ">": "~4",
  "@": "~5"
};
function Ye(t) {
  return t.replace(/[~#[\]>@]/g, (e) => Ky[e]);
}
function Wi(t, e, n) {
  const i = e.replace(/\/+$/, "") || to, r = e === to ? Ye(t) : `${Ye(t)}-[${Ye(i)}]`;
  return n > 1 ? `${r}#${n}` : r;
}
function no(t, e, n, i) {
  var r;
  if (_t(t))
    return t;
  switch (e.type) {
    case "DYNAMIC": {
      const s = i.atLeastV10 ? "@path" : "path", o = n && typeof n == "object" && !Array.isArray(n) ? n : void 0, a = o && typeof o[s] == "string" && !("componentId" in o) ? o[s] : void 0;
      return a === void 0 ? new It(t) : new Jd(t, (c) => i.set(a, c), a);
    }
    case "ARRAY": {
      if (!Array.isArray(t))
        return t;
      const s = Array.isArray(n) ? n : [];
      return t.map((o, a) => no(o, e.element, s[a], i));
    }
    case "OBJECT": {
      if (!t || typeof t != "object" || Array.isArray(t))
        return t;
      const s = n && typeof n == "object" && !Array.isArray(n) ? n : {}, o = /* @__PURE__ */ new Set();
      for (const [c, l] of Object.entries(e.shape))
        l.type === "DYNAMIC" && o.add(`set${c.charAt(0).toUpperCase()}${c.slice(1)}`);
      if (((r = e.catchall) == null ? void 0 : r.type) === "DYNAMIC") {
        for (const c of Object.keys(s))
          if (!Object.hasOwn(e.shape, c) && c.length > 0) {
            const l = `set${c.charAt(0).toUpperCase()}${c.slice(1)}`;
            Object.hasOwn(s, l) || o.add(l);
          }
      }
      const a = {};
      for (const [c, l] of Object.entries(t)) {
        if (o.has(c))
          continue;
        const d = Object.hasOwn(e.shape, c) ? e.shape[c] : e.catchall ?? { type: "STATIC" };
        a[c] = no(l, d, s[c], i);
      }
      for (const [c, l] of Object.entries(e.shape))
        l.type === "DYNAMIC" && !Object.hasOwn(a, c) && (a[c] = new It(void 0));
      return a;
    }
    default:
      return t;
  }
}
function io(t, e) {
  if (Object.is(t, e))
    return e;
  if (t instanceof It && e instanceof It)
    return Vy(t, e) ? t : e;
  if (_t(t) || _t(e))
    return e;
  if (Array.isArray(t) && Array.isArray(e) && t.length === e.length) {
    let n = !0;
    const i = e.map((r, s) => {
      const o = io(t[s], r);
      return Object.is(o, t[s]) || (n = !1), o;
    });
    return n ? t : i;
  }
  if (Dr(t) && Dr(e)) {
    const n = Object.keys(t), i = Object.keys(e);
    if (n.length === i.length) {
      let r = !0;
      const s = {};
      for (const o of i) {
        const a = io(t[o], e[o]);
        s[o] = a, (!Object.hasOwn(t, o) || !Object.is(a, t[o])) && (r = !1);
      }
      return r ? t : s;
    }
  }
  return e;
}
function Dr(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || _t(t))
    return !1;
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
const Wy = /* @__PURE__ */ new Set(["isValid", "validationErrors", "validationResults"]);
function Gd(t, e, n) {
  const i = (n == null ? void 0 : n.type) === "OBJECT" ? n.shape : void 0, r = (n == null ? void 0 : n.type) === "OBJECT" ? n.catchall : void 0;
  let s = !1;
  const o = /* @__PURE__ */ new Set();
  if (i)
    for (const [c, l] of Object.entries(i))
      l.type === "DYNAMIC" ? o.add(`set${c.charAt(0).toUpperCase()}${c.slice(1)}`) : l.type === "CHECKABLE" && Object.hasOwn(e, c) && e[c] !== void 0 && e[c] !== null && (s = !0);
  if (r)
    for (const c of Object.keys(e))
      i && Object.hasOwn(i, c) || (r.type === "DYNAMIC" && c.length > 0 ? o.add(`set${c.charAt(0).toUpperCase()}${c.slice(1)}`) : r.type === "CHECKABLE" && e[c] !== void 0 && e[c] !== null && (s = !0));
  const a = {};
  for (const [c, l] of Object.entries(t)) {
    if (!Object.hasOwn(e, c)) {
      (o.has(c) || s && Wy.has(c)) && (a[c] = l);
      continue;
    }
    const d = i && Object.hasOwn(i, c) ? i[c] : r;
    a[c] = Xd(l, e[c], d);
  }
  return Object.hasOwn(t, "accessibility") && !Object.hasOwn(e, "accessibility") && Object.hasOwn(a, "@accessibility") && (a.accessibility = a["@accessibility"]), a;
}
function Xd(t, e, n) {
  if (e == null)
    return e;
  if ((n == null ? void 0 : n.type) === "STRUCTURAL" && Array.isArray(e))
    return [...e];
  if ((!n || n.type === "OBJECT" || n.type === "STATIC") && Dr(t) && Dr(e))
    return Gd(t, e, n);
  if ((!n || n.type === "ARRAY" || n.type === "STATIC") && Array.isArray(t) && Array.isArray(e)) {
    const i = (n == null ? void 0 : n.type) === "ARRAY" ? n.element : void 0;
    return t.slice(0, e.length).map((r, s) => Xd(r, e[s], i));
  }
  return t;
}
const Sc = 1e4, xc = 1e3, Yy = /^[+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;
class Ni {
  /**
   * Parses an input string into an array of DynamicValues.
   *
   * If the input contains no interpolation placeholders, returns the raw string as a single literal.
   *
   * @param input Raw string to parse.
   * @param depth Current recursion depth.
   * @returns An array of parsed dynamic values and literals.
   */
  parse(e, n = 0) {
    if (n > Ni.MAX_DEPTH)
      throw new Z("Max recursion depth reached in parse");
    if (e && e.length > Sc)
      throw new Z(`Expression template length (${e.length}) exceeds maximum limit (${Sc})`);
    if (!e)
      return [];
    if (!e.includes("${"))
      return [e];
    const i = [], r = new Ic(e);
    for (; !r.isAtEnd(); ) {
      if (i.length >= xc)
        throw new Z(`Expression parts count exceeds maximum limit (${xc})`);
      if (r.matches("${")) {
        r.advance(2);
        const s = this.extractInterpolationContent(r), o = this.parseExpression(s, n + 1);
        o !== null && i.push(o);
      } else if (r.peek() === "\\" && r.peek(1) === "$" && r.peek(2) === "{")
        r.advance(), i.push("${"), r.advance(2);
      else {
        const s = r.pos;
        for (; !r.isAtEnd() && !(r.matches("${") || r.peek() === "\\" && r.peek(1) === "$" && r.peek(2) === "{"); )
          r.advance();
        i.push(r.input.substring(s, r.pos));
      }
    }
    return i.filter((s) => s !== null && s !== "");
  }
  extractInterpolationContent(e) {
    const n = e.pos;
    let i = 1;
    for (; !e.isAtEnd() && i > 0; ) {
      const r = e.advance();
      if (r === "{")
        i++;
      else if (r === "}")
        i--;
      else if (r === "'" || r === '"') {
        const s = r;
        for (; !e.isAtEnd(); ) {
          const o = e.advance();
          if (o === "\\")
            e.advance();
          else if (o === s)
            break;
        }
      }
    }
    if (i > 0)
      throw new Z("Unclosed interpolation: missing '}'");
    return e.input.substring(n, e.pos - 1);
  }
  /**
   * Parses a single expression string into a DynamicValue.
   *
   * Unlike `parse()`, which handles mixed literal text and interpolations,
   * this assumes the entire string is a single expression (e.g., as found inside `${...}`).
   *
   * @param expr The expression string to parse.
   * @param depth The current recursion depth.
   * @returns The resolved DynamicValue.
   */
  parseExpression(e, n = 0) {
    if (e = e.trim(), !e)
      return "";
    const i = new Ic(e), r = this.parseExpressionInternal(i, n);
    if (!i.isAtEnd())
      throw new Z(`Unexpected characters at end of expression: '${i.input.substring(i.pos)}'`);
    return r;
  }
  parseExpressionInternal(e, n) {
    if (n > Ni.MAX_DEPTH)
      throw new Z("Max recursion depth reached in parse");
    if (e.skipWhitespace(), e.isAtEnd())
      return "";
    if (e.matches("${")) {
      e.advance(2);
      const r = this.extractInterpolationContent(e);
      return this.parseExpression(r, n + 1);
    }
    if (e.matchesString("'") || e.matchesString('"'))
      return this.parseStringLiteral(e);
    if (this.isNumberStart(e))
      return this.parseNumberLiteral(e);
    if (e.matchesKeyword("true"))
      return !0;
    if (e.matchesKeyword("false"))
      return !1;
    if (e.matchesKeyword("null"))
      return "";
    const i = this.scanPathOrIdentifier(e);
    if (e.skipWhitespace(), e.peek() === "(")
      return this.parseFunctionCall(i, e, n);
    if (i.startsWith("@"))
      throw new Z(`Expected '(' after function name '${i}'`);
    return i ? { path: i } : "";
  }
  scanPathOrIdentifier(e) {
    const n = e.pos;
    if (e.peek() === "@") {
      const i = e.peek(1);
      if (!i || !/[A-Za-z_]/.test(i))
        throw new Z("Invalid identifier starting with '@' in expression");
      for (e.advance(); !e.isAtEnd(); ) {
        const r = e.peek();
        if (/[A-Za-z0-9_]/.test(r))
          e.advance();
        else
          break;
      }
      return e.input.substring(n, e.pos);
    }
    for (; !e.isAtEnd(); ) {
      const i = e.peek();
      if (ro(i) || i === "/" || i === "." || i === "-")
        e.advance();
      else
        break;
    }
    return e.input.substring(n, e.pos);
  }
  parseFunctionCall(e, n, i) {
    n.match("("), n.skipWhitespace();
    const r = {};
    for (; !n.isAtEnd() && n.peek() !== ")"; ) {
      const s = this.scanIdentifier(n);
      if (n.skipWhitespace(), !n.match(":"))
        throw new Z(`Expected ':' after argument name '${s}' in function '${e}'`);
      n.skipWhitespace(), Object.defineProperty(r, s, {
        value: this.parseExpressionInternal(n, i + 1),
        enumerable: !0,
        writable: !0,
        configurable: !0
      }), n.skipWhitespace(), n.peek() === "," && (n.advance(), n.skipWhitespace());
    }
    if (!n.match(")"))
      throw new Z(`Expected ')' after function arguments for '${e}'`);
    return { call: e, args: r, returnType: "any" };
  }
  scanIdentifier(e) {
    const n = e.pos;
    for (; !e.isAtEnd() && ro(e.peek()); )
      e.advance();
    return e.input.substring(n, e.pos);
  }
  parseStringLiteral(e) {
    const n = e.advance();
    let i = "", r = !1;
    for (; !e.isAtEnd(); ) {
      const s = e.advance();
      if (s === "\\") {
        if (e.isAtEnd())
          break;
        const o = e.advance();
        o === "n" ? i += `
` : o === "t" ? i += "	" : o === "r" ? i += "\r" : i += o;
      } else if (s === n) {
        r = !0;
        break;
      } else
        i += s;
    }
    if (!r)
      throw new Z(`Unclosed string literal: missing closing ${n}`);
    return i;
  }
  /**
   * Whether the scanner is at the start of a number literal: a digit, a `.`
   * followed by a digit, or a `-` or `+` sign followed by either of those.
   *
   * The grammar has no arithmetic operators, so a sign here can only belong to
   * a literal. A `-` or `.` inside a path such as `a-1` or `a.5` never reaches
   * this check, because the path scanner consumes it as part of the token.
   */
  isNumberStart(e) {
    let n = 0;
    return (e.peek() === "-" || e.peek() === "+") && (n = 1), this.isDigit(e.peek(n)) ? !0 : e.peek(n) === "." && this.isDigit(e.peek(n + 1));
  }
  parseNumberLiteral(e) {
    const n = e.pos;
    for ((e.peek() === "-" || e.peek() === "+") && e.advance(); !e.isAtEnd() && (this.isDigit(e.peek()) || e.peek() === "."); )
      e.advance();
    this.skipExponent(e);
    const i = e.input.substring(n, e.pos);
    if (!Yy.test(i))
      throw new Z(`Invalid number literal: '${i}'`);
    const r = Number(i);
    if (!Number.isFinite(r))
      throw new Z(`Number literal is out of range: '${i}'`);
    return r === 0 ? 0 : r;
  }
  /**
   * Consumes an exponent suffix (`e` or `E`, an optional sign, then digits)
   * if one is present.
   *
   * A malformed exponent such as `1e` or `1e+` is still consumed, so that
   * `parseNumberLiteral` reports it as an invalid literal instead of leaving
   * trailing characters behind.
   */
  skipExponent(e) {
    if (!(e.isAtEnd() || e.peek() !== "e" && e.peek() !== "E"))
      for (e.advance(), !e.isAtEnd() && (e.peek() === "+" || e.peek() === "-") && e.advance(); !e.isAtEnd() && this.isDigit(e.peek()); )
        e.advance();
  }
  isDigit(e) {
    return e >= "0" && e <= "9";
  }
}
Ni.MAX_DEPTH = 100;
const Hy = new RegExp("^\\p{XID_Continue}$", "u");
function ro(t) {
  return Array.from(t).length !== 1 ? !1 : Hy.test(t);
}
let Ic = class {
  constructor(e) {
    this.input = e, this.pos = 0;
  }
  isAtEnd() {
    return this.pos >= this.input.length;
  }
  peek(e = 0) {
    const n = this.pos + e;
    if (n >= this.input.length)
      return "\0";
    const i = this.input.codePointAt(n);
    return i === void 0 ? "\0" : String.fromCodePoint(i);
  }
  advance(e) {
    const n = e ?? (this.peek() === "\0" ? 1 : this.peek().length), i = this.input.substring(this.pos, this.pos + n);
    return this.pos += n, i;
  }
  match(e) {
    return this.peek() === e ? (this.advance(), !0) : !1;
  }
  matches(e) {
    return !!this.input.startsWith(e, this.pos);
  }
  matchesString(e) {
    return this.peek() === e;
  }
  matchesKeyword(e) {
    if (this.input.startsWith(e, this.pos)) {
      const n = this.peek(e.length);
      if (!ro(n))
        return this.advance(e.length), !0;
    }
    return !1;
  }
  skipWhitespace() {
    for (; !this.isAtEnd() && /\s/.test(this.peek()); )
      this.advance();
  }
};
const so = 256, Jy = 4096;
class V extends Error {
  constructor(e, n = !1) {
    super(e), this.name = "RegexSyntaxError", this.unsupported = n;
  }
}
const Je = { start: 55296, end: 57343 }, oo = 1114111, Yi = 65535, Qd = [{ start: 48, end: 57 }], eu = [
  { start: 48, end: 57 },
  { start: 65, end: 90 },
  { start: 95, end: 95 },
  { start: 97, end: 122 }
], tu = [
  { start: 9, end: 13 },
  { start: 32, end: 32 },
  { start: 160, end: 160 },
  { start: 5760, end: 5760 },
  { start: 8192, end: 8202 },
  { start: 8232, end: 8233 },
  { start: 8239, end: 8239 },
  { start: 8287, end: 8287 },
  { start: 12288, end: 12288 },
  { start: 65279, end: 65279 }
], Gy = [
  { start: 10, end: 10 },
  { start: 13, end: 13 },
  { start: 8232, end: 8233 }
], Xy = /* @__PURE__ */ new Set([
  94,
  // ^
  36,
  // $
  92,
  // \
  46,
  // .
  42,
  // *
  43,
  // +
  63,
  // ?
  40,
  // (
  41,
  // )
  91,
  // [
  93,
  // ]
  123,
  // {
  125,
  // }
  124,
  // |
  47
  // /
]), Qy = /* @__PURE__ */ new Map([
  [116, 9],
  // \t
  [110, 10],
  // \n
  [118, 11],
  // \v
  [102, 12],
  // \f
  [114, 13]
  // \r
]);
function nu(t) {
  if (t.start > t.end)
    return [];
  if (t.end < Je.start || t.start > Je.end)
    return [t];
  const e = [];
  return t.start < Je.start && e.push({ start: t.start, end: Je.start - 1 }), t.end > Je.end && e.push({ start: Je.end + 1, end: t.end }), e;
}
function Hn(t) {
  const e = t.flatMap(nu);
  if (e.length <= 1)
    return e;
  e.sort((i, r) => i.start - r.start || i.end - r.end);
  const n = [e[0]];
  for (let i = 1; i < e.length; i++) {
    const r = n[n.length - 1], s = e[i];
    s.start <= r.end + 1 ? n[n.length - 1] = { start: r.start, end: Math.max(r.end, s.end) } : n.push(s);
  }
  return n;
}
function Zi(t) {
  const e = Hn([...t, Je]), n = [];
  let i = 0;
  for (const r of e)
    r.start > i && n.push({ start: i, end: r.start - 1 }), i = r.end + 1;
  return i <= oo && n.push({ start: i, end: oo }), n.flatMap(nu);
}
const eg = Zi(Qd), tg = Zi(eu), ng = Zi(tu), ig = Zi(Gy), rg = /* @__PURE__ */ new Map([
  [100, Qd],
  // \d
  [68, eg],
  // \D
  [119, eu],
  // \w
  [87, tg],
  // \W
  [115, tu],
  // \s
  [83, ng]
  // \S
]);
function iu(t, e) {
  let n = 0, i = 0;
  for (; n < t.length && i < e.length; )
    if (t[n].end < e[i].start)
      n++;
    else if (e[i].end < t[n].start)
      i++;
    else
      return !0;
  return !1;
}
function na(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    if (i >= 55296 && i <= 56319 && n + 1 < t.length) {
      const r = t.charCodeAt(n + 1);
      r >= 56320 && r <= 57343 && n++;
    }
    e++;
  }
  return e;
}
function sg(t) {
  const e = [];
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    if (i >= 55296 && i <= 56319) {
      const r = n + 1 < t.length ? t.charCodeAt(n + 1) : 0;
      if (r < 56320 || r > 57343)
        throw new V("Lone high surrogate in pattern", !0);
      e.push(65536 + (i - 55296 << 10) + (r - 56320)), n++;
    } else {
      if (i >= 56320 && i <= 57343)
        throw new V("Lone low surrogate in pattern", !0);
      e.push(i);
    }
  }
  return e;
}
class og {
  constructor(e) {
    this.cps = e, this.pos = 0;
  }
  eof() {
    return this.pos >= this.cps.length;
  }
  peek(e = 0) {
    return this.cps[this.pos + e];
  }
  next() {
    if (this.pos >= this.cps.length)
      throw new V("Unexpected end of pattern", !1);
    return this.cps[this.pos++];
  }
  eat(e) {
    return this.cps[this.pos] === e ? (this.pos++, !0) : !1;
  }
}
function ao(t) {
  return t !== void 0 && t >= 48 && t <= 57;
}
function ru(t) {
  return t === void 0 ? -1 : t >= 48 && t <= 57 ? t - 48 : t >= 65 && t <= 70 ? t - 65 + 10 : t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function su(t, e) {
  let n = 0;
  for (let i = 0; i < e; i++) {
    const r = ru(t.peek());
    if (r < 0)
      throw new V("Invalid hexadecimal escape", !1);
    t.next(), n = n << 4 | r;
  }
  return n;
}
function ag(t) {
  if (!t.eat(123)) {
    const i = su(t, 4);
    if (i >= Je.start && i <= Je.end)
      throw new V("Surrogate code point escape is not supported", !0);
    return i;
  }
  let e = 0, n = 0;
  for (; !t.eof() && t.peek() !== 125; ) {
    const i = ru(t.peek());
    if (i < 0)
      throw new V("Invalid braced Unicode escape", !1);
    if (t.next(), e = e * 16 + i, n++, e > oo)
      throw new V("Unicode escape exceeds U+10FFFF", !1);
  }
  if (n === 0 || !t.eat(125))
    throw new V("Malformed braced Unicode escape", !1);
  if (e >= Je.start && e <= Je.end)
    throw new V("Surrogate code point escape is not supported", !0);
  return e;
}
function cg(t, e) {
  if (e === 48) {
    if (ao(t.peek()))
      throw new V("Octal escape is not supported", !0);
    return 0;
  }
  if (e >= 49 && e <= 57)
    throw new V("Backreference or octal escape is not supported", !0);
  return e === 120 ? su(t, 2) : e === 117 ? ag(t) : null;
}
function ou(t, e) {
  if (t.eof())
    throw new V("Trailing backslash in pattern", !1);
  const n = t.next();
  if (n === 98)
    return e ? { kind: "single", cp: 8 } : { kind: "anchor", anchor: "wordBoundary" };
  if (n === 66) {
    if (e)
      throw new V("\\B is not supported inside a character class", !0);
    return { kind: "anchor", anchor: "notWordBoundary" };
  }
  const i = rg.get(n);
  if (i !== void 0)
    return { kind: "ranges", ranges: i };
  const r = Qy.get(n);
  if (r !== void 0)
    return { kind: "single", cp: r };
  const s = cg(t, n);
  if (s !== null)
    return { kind: "single", cp: s };
  if (Xy.has(n) || e && n === 45)
    return { kind: "single", cp: n };
  throw new V("Unsupported escape sequence", !0);
}
function _c(t) {
  const e = t.peek();
  if (e === 92) {
    t.next();
    const i = ou(t, !0);
    if (i.kind === "single")
      return { single: i.cp, ranges: [{ start: i.cp, end: i.cp }] };
    if (i.kind === "ranges")
      return { ranges: i.ranges };
    throw new V("Assertions are not valid in a character class", !0);
  }
  if (e === 91)
    throw new V("Nested character class is not supported", !0);
  if (e === 38 && t.peek(1) === 38)
    throw new V("Character class intersection is not supported", !0);
  const n = t.next();
  return { single: n, ranges: [{ start: n, end: n }] };
}
function lg(t) {
  const e = _c(t);
  if (t.peek() !== 45 || t.peek(1) === 93)
    return e.ranges;
  if (t.next(), t.peek() === 45)
    throw new V("Character class subtraction is not supported", !0);
  const n = _c(t);
  if (e.single === void 0 || n.single === void 0)
    throw new V("Character class escape cannot form a range", !1);
  if (e.single > n.single)
    throw new V("Character class range out of order", !1);
  return [{ start: e.single, end: n.single }];
}
function dg(t) {
  const e = t.eat(94), n = [];
  for (; !t.eof() && t.peek() !== 93; )
    n.push(...lg(t));
  if (!t.eat(93))
    throw new V("Unclosed character class", !1);
  if (n.length === 0)
    throw new V("Empty character class", !1);
  const i = Hn(n);
  return {
    kind: "charSet",
    ranges: e ? Zi(i) : i
  };
}
function Oc(t) {
  if (!ao(t.peek()))
    return null;
  let e = 0;
  for (; ao(t.peek()); )
    e = e * 10 + (t.next() - 48);
  return e;
}
function ug(t) {
  const e = Oc(t);
  if (e === null)
    throw new V("Malformed brace quantifier", !0);
  if (e > Yi)
    throw new V(`Quantifier lower bound ${e} exceeds ${Yi}`, !1);
  if (t.eat(125))
    return { min: e, max: e };
  if (!t.eat(44))
    throw new V("Malformed brace quantifier", !0);
  if (t.eat(125))
    return { min: e, max: null };
  const n = Oc(t);
  if (n === null || !t.eat(125))
    throw new V("Malformed brace quantifier", !0);
  if (n > Yi)
    throw new V(`Quantifier upper bound ${n} exceeds ${Yi}`, !1);
  if (n < e)
    throw new V("Quantifier minimum exceeds maximum", !1);
  return { min: e, max: n };
}
function au(t) {
  return t === 42 || t === 43 || t === 63 || t === 123;
}
function fg(t, e) {
  const n = t.next();
  let i = 0, r = null;
  if (n === 42)
    i = 0, r = null;
  else if (n === 43)
    i = 1, r = null;
  else if (n === 63)
    i = 0, r = 1;
  else {
    const o = ug(t);
    i = o.min, r = o.max;
  }
  const s = t.eat(63);
  if (au(t.peek()))
    throw new V("Possessive or chained quantifiers are not supported", !0);
  return { kind: "repeat", child: e, min: i, max: r, lazy: s };
}
function hg(t) {
  if (!t.eat(63)) {
    const i = co(t);
    if (!t.eat(41))
      throw new V("Unclosed group", !1);
    return { kind: "group", capturing: !0, child: i };
  }
  const e = t.peek();
  if (e !== 58 && e !== 61 && e !== 33)
    throw new V("Unsupported group extension", !0);
  t.next();
  const n = co(t);
  if (!t.eat(41))
    throw new V("Unclosed group", !1);
  return e === 58 ? { kind: "group", capturing: !1, child: n } : { kind: "lookahead", negated: e === 33, child: n };
}
function pg(t) {
  const e = t.next();
  if (e === 94)
    return { kind: "anchor", anchor: "start" };
  if (e === 36)
    return { kind: "anchor", anchor: "end" };
  if (e === 46)
    return { kind: "charSet", ranges: ig };
  if (e === 91)
    return dg(t);
  if (e === 40)
    return hg(t);
  if (e === 92) {
    const n = ou(t, !1);
    return n.kind === "anchor" ? { kind: "anchor", anchor: n.anchor } : n.kind === "ranges" ? { kind: "charSet", ranges: n.ranges } : { kind: "charSet", ranges: [{ start: n.cp, end: n.cp }] };
  }
  if (e === 123 || e === 125 || e === 93)
    throw new V("Unescaped brace or bracket is not supported", !0);
  if (e === 42 || e === 43 || e === 63)
    throw new V("Nothing to repeat", !1);
  return { kind: "charSet", ranges: [{ start: e, end: e }] };
}
function mg(t) {
  const e = pg(t);
  if (!au(t.peek()))
    return e;
  if (e.kind === "anchor" || e.kind === "lookahead")
    throw new V("Quantifier on an assertion is not supported", !0);
  return fg(t, e);
}
function Tc(t) {
  const e = [];
  for (; !t.eof() && t.peek() !== 124 && t.peek() !== 41; )
    e.push(mg(t));
  return e.length === 0 ? { kind: "empty" } : e.length === 1 ? e[0] : { kind: "concat", items: e };
}
function co(t) {
  const e = [Tc(t)];
  for (; t.eat(124); )
    e.push(Tc(t));
  return e.length === 1 ? e[0] : { kind: "alt", branches: e };
}
function yg(t) {
  const e = new og(sg(t)), n = co(e);
  if (!e.eof())
    throw new V("Unmatched closing parenthesis", !1);
  return n;
}
function jr(t) {
  let e = t;
  for (; e.kind === "group"; )
    e = e.child;
  return e;
}
function Mn(t) {
  switch (t.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return !0;
    case "charSet":
      return !1;
    case "group":
      return Mn(t.child);
    case "repeat":
      return t.min === 0 || Mn(t.child);
    case "concat":
      return t.items.every(Mn);
    case "alt":
      return t.branches.some(Mn);
  }
}
function di(t) {
  switch (t.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return [];
    case "charSet":
      return t.ranges;
    case "group":
      return di(t.child);
    case "repeat":
      return t.max === 0 ? [] : di(t.child);
    case "alt":
      return Hn(t.branches.flatMap(di));
    case "concat": {
      const e = [];
      for (const n of t.items)
        if (e.push(...di(n)), !Mn(n))
          break;
      return Hn(e);
    }
  }
}
function Pn(t) {
  switch (t.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return [];
    case "charSet":
      return t.ranges;
    case "group":
      return Pn(t.child);
    case "repeat":
      return t.max === 0 ? [] : Pn(t.child);
    case "concat":
      return Hn(t.items.flatMap(Pn));
    case "alt":
      return Hn(t.branches.flatMap(Pn));
  }
}
function ui(t) {
  switch (t.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return !1;
    case "group":
    case "lookahead":
      return ui(t.child);
    case "repeat":
      return t.max === null || ui(t.child);
    case "concat":
      return t.items.some(ui);
    case "alt":
      return t.branches.some(ui);
  }
}
function fi(t) {
  switch (t.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return !1;
    case "group":
    case "lookahead":
      return fi(t.child);
    case "repeat":
      return (t.max === null || t.max > 1) && ui(t.child) ? !0 : fi(t.child);
    case "concat":
      return t.items.some(fi);
    case "alt":
      return t.branches.some(fi);
  }
}
function gg(t) {
  const e = t.map((n) => di(jr(n)));
  for (let n = 0; n < e.length; n++)
    for (let i = n + 1; i < e.length; i++)
      if (iu(e[n], e[i]))
        return !0;
  return !1;
}
function hi(t) {
  switch (t.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return !1;
    case "group":
    case "lookahead":
      return hi(t.child);
    case "repeat": {
      const e = jr(t.child);
      return t.max === null && e.kind === "alt" && gg(e.branches) ? !0 : hi(t.child);
    }
    case "concat":
      return t.items.some(hi);
    case "alt":
      return t.branches.some(hi);
  }
}
function bg(t) {
  for (let e = 0; e < t.length; e++) {
    const n = jr(t[e]);
    if (n.kind !== "repeat" || n.max !== null)
      continue;
    const i = Pn(n.child);
    for (let r = e + 1; r < t.length; r++) {
      const s = jr(t[r]);
      if (s.kind === "repeat" && s.max === null && iu(i, Pn(s.child)))
        return !0;
      if (!Mn(t[r]))
        break;
    }
  }
  return !1;
}
function Qi(t) {
  switch (t.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return !1;
    case "group":
    case "lookahead":
    case "repeat":
      return Qi(t.child);
    case "concat":
      return bg(t.items) || t.items.some(Qi);
    case "alt":
      return t.branches.some(Qi);
  }
}
function vg(t, e) {
  return na(t) > so ? "PATTERN_TOO_LONG" : fi(e) ? "NESTED_QUANTIFIER" : hi(e) ? "OVERLAPPING_ALTERNATION" : Qi(e) ? "ADJACENT_OVERLAP" : null;
}
function Ag(t) {
  if (na(t) > so)
    return {
      ok: !1,
      reason: "PATTERN_TOO_LONG",
      detail: `Pattern exceeds maximum length of ${so} code points`
    };
  let e;
  try {
    e = yg(t);
  } catch (i) {
    if (i instanceof V)
      return {
        ok: !1,
        reason: "UNSUPPORTED_SYNTAX",
        detail: i.message
      };
    throw i;
  }
  const n = vg(t, e);
  return n !== null ? {
    ok: !1,
    reason: n,
    detail: `Unsafe regex pattern (${n})`
  } : { ok: !0, tree: e };
}
const be = Eo("Weight", L().describe("The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.")), wg = {
  name: "Text",
  schema: A(m({
    text: U.describe("REF:#/$defs/DynamicString|The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."),
    variant: R(["caption", "body"]).default("body").describe("A hint for the base text style.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Cg = {
  name: "Image",
  schema: A(m({
    url: U.describe("REF:#/$defs/DynamicString|The URL of the image to display."),
    description: U.describe("REF:#/$defs/DynamicString|Accessibility text for the image.").optional(),
    fit: R(["contain", "cover", "fill", "none", "scaleDown"]).default("fill").describe("Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.").optional(),
    variant: R(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).default("mediumFeature").describe("A hint for the image size and style.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Sg = {
  name: "Icon",
  schema: A(m({
    name: z([
      R([
        "accountCircle",
        "add",
        "arrowBack",
        "arrowForward",
        "attachFile",
        "calendarToday",
        "call",
        "camera",
        "check",
        "close",
        "delete",
        "download",
        "edit",
        "event",
        "error",
        "fastForward",
        "favorite",
        "favoriteOff",
        "folder",
        "help",
        "home",
        "info",
        "locationOn",
        "lock",
        "lockOpen",
        "mail",
        "menu",
        "moreVert",
        "moreHoriz",
        "notificationsOff",
        "notifications",
        "pause",
        "payment",
        "person",
        "phone",
        "photo",
        "play",
        "print",
        "refresh",
        "rewind",
        "search",
        "send",
        "settings",
        "share",
        "shoppingCart",
        "skipNext",
        "skipPrevious",
        "star",
        "starHalf",
        "starOff",
        "stop",
        "upload",
        "visibility",
        "visibilityOff",
        "volumeDown",
        "volumeMute",
        "volumeOff",
        "volumeUp",
        "warning"
      ]),
      A(m({
        svgPath: U.describe("REF:#/$defs/DynamicString")
      }), { closure: "additionalProperties" }),
      Qe.describe("REF:#/$defs/DataBinding")
    ]).describe("The name of the icon to display."),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, xg = {
  name: "Video",
  schema: A(m({
    url: U.describe("REF:#/$defs/DynamicString|The URL of the video to display."),
    posterUrl: U.describe("REF:#/$defs/DynamicString|The URL of the poster image to display before the video plays.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Ig = {
  name: "AudioPlayer",
  schema: A(m({
    url: U.describe("REF:#/$defs/DynamicString|The URL of the audio to be played."),
    description: U.describe("REF:#/$defs/DynamicString|A description of the audio, such as a title or summary.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, _g = {
  name: "Row",
  schema: A(m({
    children: Fi.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    justify: R(["center", "end", "spaceAround", "spaceBetween", "spaceEvenly", "start", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.").optional(),
    align: R(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').").optional(),
    weight: be.optional()
  }).describe("A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.").strict(), { mixins: [] })
}, Og = {
  name: "Column",
  schema: A(m({
    children: Fi.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    justify: R(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.").optional(),
    align: R(["center", "end", "start", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.").optional(),
    weight: be.optional()
  }).describe("A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.").strict(), { mixins: [] })
}, Tg = {
  name: "List",
  schema: A(m({
    children: Fi.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list."),
    direction: R(["vertical", "horizontal"]).default("vertical").describe("The direction in which the list items are laid out.").optional(),
    align: R(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Rg = {
  name: "Card",
  schema: A(m({
    child: Cn.describe("REF:#/$defs/Child|The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, kg = {
  name: "Tabs",
  schema: A(m({
    tabs: D(A(m({
      title: U.describe("REF:#/$defs/DynamicString|The tab title."),
      child: Cn.describe("REF:#/$defs/Child|The ID of the child component.")
    }), { closure: "additionalProperties" })).min(1).describe("An array of objects, where each object defines a tab with a title and a child component."),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Eg = {
  name: "Modal",
  schema: A(m({
    trigger: Cn.describe("REF:#/$defs/Child|The ID of the component that opens the modal when interacted with (e.g., a button)."),
    content: Cn.describe("REF:#/$defs/Child|The ID of the component to be displayed inside the modal."),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, $g = {
  name: "Divider",
  schema: A(m({
    axis: R(["horizontal", "vertical"]).default("horizontal").describe("The orientation of the divider.").optional(),
    weight: be.optional()
  }).strict(), { mixins: [] })
}, Ng = {
  name: "Button",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    child: Cn.describe("REF:#/$defs/Child|The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."),
    variant: R(["default", "primary", "borderless"]).default("default").describe("A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.").optional(),
    action: To.describe("REF:#/$defs/Action"),
    weight: be.optional()
  }).strict(), { mixins: ["Checkable"] })
}, Dg = {
  name: "TextField",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    label: U.describe("REF:#/$defs/DynamicString|The text label for the input field."),
    value: U.describe("REF:#/$defs/DynamicString|The value of the text field."),
    placeholder: U.describe("REF:#/$defs/DynamicString|The placeholder text for the input field.").optional(),
    variant: R(["longText", "number", "shortText", "obscured"]).default("shortText").describe("The type of input field to display.").optional(),
    weight: be.optional()
  }).strict(), { mixins: ["Checkable"] })
}, jg = {
  name: "CheckBox",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    label: U.describe("REF:#/$defs/DynamicString|The text to display next to the checkbox."),
    value: Ot.describe("REF:#/$defs/DynamicBoolean|The current state of the checkbox (true for checked, false for unchecked)."),
    weight: be.optional()
  }).strict(), { mixins: ["Checkable"] })
}, Fg = {
  name: "ChoicePicker",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    label: U.describe("REF:#/$defs/DynamicString|The label for the group of options.").optional(),
    variant: R(["multipleSelection", "mutuallyExclusive"]).default("mutuallyExclusive").describe("A hint for how the choice picker should be displayed and behave.").optional(),
    options: D(A(m({
      label: U.describe("REF:#/$defs/DynamicString|The text to display for this option."),
      value: g().describe("The stable value associated with this option.")
    }), { closure: "additionalProperties" })).describe("The list of available options to choose from."),
    value: Oo.describe("REF:#/$defs/DynamicStringList|The list of currently selected values. This should be bound to a string array in the data model."),
    displayStyle: R(["checkbox", "chips"]).default("checkbox").describe("The display style of the component.").optional(),
    filterable: G().default(!1).describe("If true, displays a search input to filter the options.").optional(),
    weight: be.optional()
  }).describe("A component that allows selecting one or more options from a list.").strict(), { mixins: ["Checkable"] })
}, Mg = {
  name: "Slider",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    label: U.describe("REF:#/$defs/DynamicString|The label for the slider.").optional(),
    min: L().default(0).describe("The minimum value of the slider.").optional(),
    max: L().describe("The maximum value of the slider."),
    value: lt.describe("REF:#/$defs/DynamicNumber|The current value of the slider."),
    steps: L().int().min(1).describe("The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values.").optional(),
    weight: be.optional()
  }).strict(), { mixins: ["Checkable"], required: ["value", "max"] })
}, Pg = {
  name: "DateTimeInput",
  schema: A(m({
    "@checks": D(Tt.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    value: U.describe("REF:#/$defs/DynamicString|The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."),
    enableDate: G().default(!1).describe("If true, allows the user to select a date.").optional(),
    enableTime: G().default(!1).describe("If true, allows the user to select a time.").optional(),
    min: A(U.describe("REF:#/$defs/DynamicString|The minimum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    max: A(U.describe("REF:#/$defs/DynamicString|The maximum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    label: U.describe("REF:#/$defs/DynamicString|The text label for the input field.").optional(),
    weight: be.optional()
  }).strict(), { mixins: ["Checkable"] })
}, Lg = {
  name: "required",
  returnType: "validationResult",
  description: "Checks that the value is not null, undefined, or empty.",
  schema: A(m({
    value: ge().refine((t) => t !== void 0, "Required").describe("The value to check.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Ug = {
  name: "regex",
  returnType: "validationResult",
  description: "Checks that the value matches a regular expression string.",
  schema: A(m({
    value: U.describe("REF:#/$defs/DynamicString"),
    pattern: g().describe("The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Vg = {
  name: "length",
  returnType: "validationResult",
  description: "Checks string length constraints.",
  schema: A(m({
    value: U.describe("REF:#/$defs/DynamicString"),
    min: L().int().min(0).describe("The minimum allowed length.").optional(),
    max: L().int().min(0).describe("The maximum allowed length.").optional()
  }).strict().refine((t) => t.min !== void 0 || t.max !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
}, Zg = {
  name: "numeric",
  returnType: "validationResult",
  description: "Checks numeric range constraints.",
  schema: A(m({
    value: lt.describe("REF:#/$defs/DynamicNumber"),
    min: L().describe("The minimum allowed value.").optional(),
    max: L().describe("The maximum allowed value.").optional()
  }).strict().refine((t) => t.min !== void 0 || t.max !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
}, Bg = {
  name: "email",
  returnType: "validationResult",
  description: "Checks that the value is a valid email address.",
  schema: A(m({
    value: U.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
}, qg = {
  name: "formatString",
  returnType: "string",
  description: "Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.",
  schema: A(m({
    value: U.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
}, zg = {
  name: "formatNumber",
  returnType: "string",
  description: "Formats a number with the specified grouping and decimal precision.",
  schema: A(m({
    value: lt.describe("REF:#/$defs/DynamicNumber|The number to format."),
    decimals: lt.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    grouping: Ot.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { closure: "unevaluatedProperties" })
}, Kg = {
  name: "formatCurrency",
  returnType: "string",
  description: "Formats a number as a currency string.",
  schema: A(m({
    value: lt.describe("REF:#/$defs/DynamicNumber|The monetary amount."),
    currency: U.describe("REF:#/$defs/DynamicString|The ISO 4217 currency code (e.g., 'USD', 'EUR')."),
    decimals: lt.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    grouping: Ot.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { required: ["currency", "value"], closure: "unevaluatedProperties" })
}, Wg = {
  name: "formatDate",
  returnType: "string",
  description: "Formats a timestamp into a string using a pattern.",
  schema: A(m({
    value: zr.describe("REF:#/$defs/DynamicValue|The date to format."),
    format: U.describe(`REF:#/$defs/DynamicString|A Unicode TR35 date pattern string.

Token Reference:
- Year: 'yy' (26), 'yyyy' (2026)
- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)
- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)
- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM
- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time
- Minute: 'mm' (00-59)
- Second: 'ss' (00-59)
- Period: 'a' (AM/PM)

Examples:
- 'MMM dd, yyyy' -> 'Jan 16, 2026'
- 'HH:mm' -> '14:30' (Military)
- 'h:mm a' -> '2:30 PM'
- 'EEEE, d MMMM' -> 'Friday, 16 January'`)
  }).strict(), { required: ["format", "value"], closure: "unevaluatedProperties" })
}, Yg = {
  name: "pluralize",
  returnType: "string",
  description: "Returns a localized string based on the Common Locale Data Repository (CLDR) plural category of the count (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.",
  schema: A(m({
    value: lt.describe("REF:#/$defs/DynamicNumber|The numeric value used to determine the plural category."),
    zero: U.describe("REF:#/$defs/DynamicString|String for the 'zero' category (e.g., 0 items).").optional(),
    one: U.describe("REF:#/$defs/DynamicString|String for the 'one' category (e.g., 1 item).").optional(),
    two: U.describe("REF:#/$defs/DynamicString|String for the 'two' category (used in Arabic, Welsh, etc.).").optional(),
    few: U.describe("REF:#/$defs/DynamicString|String for the 'few' category (e.g., small groups in Slavic languages).").optional(),
    many: U.describe("REF:#/$defs/DynamicString|String for the 'many' category (e.g., large groups in various languages).").optional(),
    other: U.describe("REF:#/$defs/DynamicString|The default/fallback string (used for general plural cases).")
  }).strict(), { closure: "unevaluatedProperties" })
}, Hg = {
  name: "openUrl",
  returnType: "void",
  requiresUserActivation: !0,
  description: "Opens the specified URL in a browser or handler (requires user activation). This function has no return value.",
  schema: A(m({
    url: z([
      A(g().refine((t) => t.trim().length > 0 && !/\s/.test(t.trim()), "Invalid URI"), { keywords: { format: "uri" } }),
      Qe.describe("REF:#/$defs/DataBinding"),
      qe.describe("REF:#/$defs/FunctionCall")
    ]).describe("The URL to open.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Jg = {
  name: "and",
  returnType: "boolean",
  description: "Performs a logical AND operation on a list of boolean values.",
  schema: A(m({
    values: D(Ot.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Gg = {
  name: "or",
  returnType: "boolean",
  description: "Performs a logical OR operation on a list of boolean values.",
  schema: A(m({
    values: D(Ot.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Xg = {
  name: "not",
  returnType: "boolean",
  description: "Performs a logical NOT operation on a boolean value.",
  schema: A(m({
    value: Ot.describe("REF:#/$defs/DynamicBoolean|The boolean value to negate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Qg = Lg, eb = Ug, tb = Vg, nb = Zg, ib = Bg, Bi = "en-US";
function Gr(t) {
  return Bi;
}
function rb(t) {
  if (t == null)
    return "";
  if (typeof t == "object")
    try {
      return JSON.stringify(t) ?? String(t);
    } catch {
      return String(t);
    }
  return String(t);
}
function cu(t) {
  let e = !0;
  return (t == null || typeof t == "string" && t === "" || Array.isArray(t) && t.length === 0) && (e = !1), {
    valid: e,
    ...e ? {} : { message: "This field is required." }
  };
}
const sb = 256, nn = /* @__PURE__ */ new Map();
function ob(t) {
  const e = nn.get(t);
  if (e !== void 0)
    return nn.delete(t), nn.set(t, e), e;
  const n = Ag(t);
  if (!n.ok)
    throw new Z(`Invalid or unsafe regex pattern (${n.reason}): ${t}`, "regex");
  let i;
  try {
    i = new RegExp(t, "u");
  } catch (r) {
    throw new Z(`Invalid regex pattern (UNSUPPORTED_SYNTAX): ${t}`, "regex", r);
  }
  if (nn.size >= sb) {
    const r = nn.keys().next().value;
    r !== void 0 && nn.delete(r);
  }
  return nn.set(t, i), i;
}
function lu(t, e) {
  const n = ob(e), i = String(t ?? "");
  if (na(i) > Jy)
    return {
      valid: !1,
      message: "Value exceeds the maximum length for pattern matching."
    };
  const r = n.test(i);
  return {
    valid: r,
    ...r ? {} : { message: "Value does not match required pattern." }
  };
}
function du(t, e, n) {
  let i = 0;
  (typeof t == "string" || Array.isArray(t)) && (i = t.length);
  let r = !0, s;
  return e !== void 0 && !isNaN(e) && i < e ? (r = !1, s = `Minimum length is ${e}.`) : n !== void 0 && !isNaN(n) && i > n && (r = !1, s = `Maximum length is ${n}.`), {
    valid: r,
    ...s ? { message: s } : {}
  };
}
function uu(t, e, n) {
  const i = Number(t);
  if (isNaN(i))
    return { valid: !1, message: "Value must be a valid number." };
  let r = !0, s;
  return e !== void 0 && !isNaN(e) && i < e ? (r = !1, s = `Minimum value is ${e}.`) : n !== void 0 && !isNaN(n) && i > n && (r = !1, s = `Maximum value is ${n}.`), {
    valid: r,
    ...s ? { message: s } : {}
  };
}
const ab = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
function fu(t) {
  const e = typeof t == "string" && ab.test(t);
  return {
    valid: e,
    ...e ? {} : {
      code: "INVALID_EMAIL",
      severity: "error",
      message: "Please enter a valid email address (e.g. user@example.com)."
    }
  };
}
const Rc = /* @__PURE__ */ new Map();
function cb(t, e, n) {
  const i = `${t}:${e ?? "undef"}:${n ?? "true"}`;
  let r = Rc.get(i);
  return r || (r = new Intl.NumberFormat(t, {
    minimumFractionDigits: e,
    maximumFractionDigits: e,
    useGrouping: n
  }), Rc.set(i, r)), r;
}
const kc = /* @__PURE__ */ new Map();
function lb(t, e, n, i) {
  const r = `${t}:${e}:${n ?? "undef"}:${i ?? "true"}`;
  let s = kc.get(r);
  return s || (s = new Intl.NumberFormat(t, {
    style: "currency",
    currency: e,
    minimumFractionDigits: n,
    maximumFractionDigits: n,
    useGrouping: i
  }), kc.set(r, s)), s;
}
const db = "USD", Ec = /* @__PURE__ */ new Map();
function ub(t, e, n) {
  const i = `${t}:${e ?? "undef"}:${n ?? "true"}`;
  let r = Ec.get(i);
  return r || (r = new Intl.NumberFormat(t, {
    style: "currency",
    currency: db,
    currencyDisplay: "code",
    minimumFractionDigits: e,
    maximumFractionDigits: e,
    useGrouping: n
  }), Ec.set(i, r)), r;
}
const $c = /* @__PURE__ */ new Map();
function fb(t) {
  let e = $c.get(t);
  if (!e) {
    const n = (s, o) => {
      const a = new Intl.DateTimeFormat(t, { ...s, timeZone: "UTC" });
      return o.map((c) => a.format(c));
    }, i = Array.from({ length: 12 }, (s, o) => new Date(Date.UTC(2021, o, 15))), r = Array.from({ length: 7 }, (s, o) => new Date(Date.UTC(2021, 2, 1 + o)));
    e = {
      monthsLong: n({ month: "long" }, i),
      monthsShort: n({ month: "short" }, i),
      weekdaysLong: n({ weekday: "long" }, r),
      weekdaysShort: n({ weekday: "short" }, r)
    }, $c.set(t, e);
  }
  return e;
}
const hb = /yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a/g, pb = /(?:Z|[+-]\d{2}:?\d{2})$/, mb = /^([+-]?\d{4,6})-(\d{2})-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2}))?)?)?/;
function yb(t) {
  const e = pb.test(t), n = new Date(e ? t : `${t}Z`);
  if (isNaN(n.getTime()))
    return null;
  let i = 0;
  const r = /([+-])(\d{2}):?(\d{2})$/.exec(t);
  r && (i = (r[1] === "-" ? -1 : 1) * (Number(r[2]) * 60 + Number(r[3])));
  const s = new Date(n.getTime() + i * 6e4);
  return gb(t, s) ? { shifted: s, instant: n } : null;
}
function gb(t, e) {
  const n = mb.exec(t);
  if (!n)
    return !1;
  const i = (r) => n[r] === void 0 ? void 0 : Number(n[r]);
  return i(1) === e.getUTCFullYear() && i(2) === e.getUTCMonth() + 1 && i(3) === e.getUTCDate() && (i(4) ?? e.getUTCHours()) === e.getUTCHours() && (i(5) ?? e.getUTCMinutes()) === e.getUTCMinutes() && (i(6) ?? e.getUTCSeconds()) === e.getUTCSeconds();
}
const Nc = /* @__PURE__ */ new Map();
function bb(t) {
  let e = Nc.get(t);
  return e || (e = new Intl.PluralRules(t), Nc.set(t, e)), e;
}
const ia = Et;
function vb(t, e = Et) {
  if (!Array.isArray(t) || t.length < 2)
    throw new Z("and requires at least 2 values", "and");
  return t.every(e);
}
function Ab(t, e = Et) {
  if (!Array.isArray(t) || t.length < 2)
    throw new Z("or requires at least 2 values", "or");
  return t.some(e);
}
function wb(t, e = Et) {
  return !e(t);
}
function Dc(t, e, n) {
  Object.defineProperty(t, e, { value: n, enumerable: !0, writable: !0, configurable: !0 });
}
function er(t, e) {
  if (Array.isArray(t))
    return t.map((o) => er(o, e));
  if (typeof t != "object" || t === null)
    return t;
  if (typeof t.path == "string" && t.componentId === void 0 && t["@path"] === void 0)
    return { "@path": t.path };
  const n = typeof t.call == "string", i = typeof t["@call"] == "string", r = n && !i ? t.call : i ? t["@call"] : void 0;
  if (r !== void 0) {
    const o = {};
    if (t.args && typeof t.args == "object" && !Array.isArray(t.args))
      for (const [c, l] of Object.entries(t.args))
        Dc(o, c, er(l, e));
    const a = t.catalogId !== void 0 && t.catalogId !== null ? t.catalogId : e !== void 0 && !r.startsWith("@") ? e : void 0;
    return a !== void 0 ? { "@call": r, args: o, catalogId: a } : { "@call": r, args: o };
  }
  const s = {};
  for (const [o, a] of Object.entries(t))
    Dc(s, o, er(a, e));
  return s;
}
function Cb(t, e) {
  var c, l, d;
  const i = new Ni().parse(t);
  if (i.length === 0)
    return "";
  const r = typeof e.atLeastV10 == "boolean" ? e.atLeastV10 : B(((c = e.surface) == null ? void 0 : c.protocolVersion) ?? ((d = (l = e.surface) == null ? void 0 : l.defaultCatalog) == null ? void 0 : d.protocolVersion), "1.0"), s = r ? qf(e) : void 0, o = r ? Bf(e) : e, a = i.map((u) => {
    if (typeof u != "object" || u === null || Array.isArray(u))
      return u;
    const f = r ? er(u, s) : u;
    return o.resolveSignal(f);
  });
  return Lt(() => a.map((u) => rb(et(u) ? ye(u) : u)).join(""));
}
function Sb(t, e, n, i = Bi) {
  return isNaN(t) ? "" : cb(i, e, n).format(t);
}
function xb(t, e, n = 2, i, r = Bi) {
  if (isNaN(t))
    return "";
  const s = String(e).toUpperCase();
  try {
    return lb(r, s, n, i).format(t);
  } catch {
    return ub(r, n, i).formatToParts(t).map((o) => o.type === "currency" ? s : o.value).join("");
  }
}
function Ib(t, e = "yyyy-MM-dd", n = Bi) {
  if (!t)
    return "";
  const i = yb(String(t));
  if (!i)
    return "";
  const { shifted: r, instant: s } = i, o = e || "yyyy-MM-dd";
  if (o === "ISO")
    return s.toISOString();
  const a = fb(n), c = (r.getUTCDay() + 6) % 7, l = r.getUTCHours(), d = l % 12 || 12;
  return o.replace(hb, (u) => {
    switch (u) {
      case "yyyy":
        return String(r.getUTCFullYear());
      case "yy":
        return String(r.getUTCFullYear()).slice(-2);
      case "MMMM":
        return a.monthsLong[r.getUTCMonth()];
      case "MMM":
        return a.monthsShort[r.getUTCMonth()];
      case "MM":
        return String(r.getUTCMonth() + 1).padStart(2, "0");
      case "M":
        return String(r.getUTCMonth() + 1);
      case "EEEE":
        return a.weekdaysLong[c];
      case "E":
        return a.weekdaysShort[c];
      case "dd":
        return String(r.getUTCDate()).padStart(2, "0");
      case "d":
        return String(r.getUTCDate());
      case "HH":
        return String(l).padStart(2, "0");
      case "H":
        return String(l);
      case "hh":
        return String(d).padStart(2, "0");
      case "h":
        return String(d);
      case "mm":
        return String(r.getUTCMinutes()).padStart(2, "0");
      case "ss":
        return String(r.getUTCSeconds()).padStart(2, "0");
      case "a":
        return l < 12 ? "AM" : "PM";
      default:
        return u;
    }
  });
}
function _b(t, e, n = Bi) {
  let i;
  return t === 0 && e.zero !== void 0 ? i = "zero" : t === 1 && e.one !== void 0 ? i = "one" : t === 2 && e.two !== void 0 ? i = "two" : i = bb(n).select(t), String(e[i] ?? e.other ?? "");
}
function Ob(t) {
  const e = typeof t == "string" ? t : void 0;
  if (!e || typeof window > "u" || typeof window.open != "function")
    return;
  const n = typeof window < "u" && typeof window.location < "u" && window.location.href ? window.location.href : void 0;
  let i;
  try {
    i = n ? new URL(e, n) : new URL(e);
  } catch (r) {
    throw new Z(`Invalid URL specified: ${e}`, "openUrl", r);
  }
  if (i.protocol !== "https:" && i.protocol !== "http:" && i.protocol !== "mailto:" && i.protocol !== "tel:")
    throw new Z(`Unsupported URL scheme: ${i.protocol}`, "openUrl");
  window.open(i.href, "_blank", "noopener,noreferrer");
}
function hu(t, { truthy: e = Et } = {}) {
  return J(t, (n) => vb(n.values, e));
}
function pu(t, { truthy: e = Et } = {}) {
  return J(t, (n) => Ab(n.values, e));
}
function mu(t, { truthy: e = Et } = {}) {
  return J(t, (n) => wb(n.value, e));
}
function yu(t) {
  return J(t, (e, n) => Cb(e.value, n));
}
function gu(t, e) {
  const n = Gr();
  return J(t, (i) => Sb(i.value, i.decimals, i.grouping, n));
}
function bu(t, e) {
  const n = Gr();
  return J(t, (i) => xb(i.value, i.currency, i.decimals ?? 2, i.grouping, n));
}
function vu(t, e) {
  const n = Gr();
  return J(t, (i) => Ib(i.value, i.format, n));
}
function Au(t, e) {
  const n = Gr();
  return J(t, (i) => _b(i.value, i, n));
}
function wu(t) {
  return J(t, (e) => Ob(e.url));
}
const Tb = J(Qg, (t) => cu(t.value)), Rb = J(eb, (t) => lu(t.value, t.pattern)), kb = J(tb, (t) => du(t.value, t.min, t.max)), Eb = J(nb, (t) => uu(t.value, t.min, t.max)), $b = J(ib, (t) => fu(t.value)), Nb = [
  Tb,
  Rb,
  kb,
  Eb,
  $b
], Db = hu(Jg, { truthy: ia }), jb = pu(Gg, { truthy: ia }), Fb = mu(Xg, { truthy: ia }), Mb = yu(qg);
function Cu(t) {
  return gu(zg);
}
Cu();
function Su(t) {
  return bu(Kg);
}
Su();
function xu(t) {
  return vu(Wg);
}
xu();
function Iu(t) {
  return Au(Yg);
}
Iu();
const Pb = wu(Hg);
function Lb(t) {
  return [
    ...Nb,
    Mb,
    Cu(),
    Su(),
    xu(),
    Iu(),
    Pb,
    Db,
    jb,
    Fb,
    ko
  ];
}
const _u = Lb(), Ub = {
  name: "Text",
  schema: A(m({
    text: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The text content to display. This can be a literal string or a reference to a value in the data model ('path', e.g., '/doc/title'). While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."), { closure: "additionalProperties" }),
    usageHint: R(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).describe("A hint for the base text style. One of:\n- `h1`: Largest heading.\n- `h2`: Second largest heading.\n- `h3`: Third largest heading.\n- `h4`: Fourth largest heading.\n- `h5`: Fifth largest heading.\n- `caption`: Small text for captions.\n- `body`: Standard body text.").optional()
  }).strict(), { mixins: [] })
}, Vb = {
  name: "Image",
  schema: A(m({
    url: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The URL of the image to display. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/thumbnail/url')."), { closure: "additionalProperties" }),
    altText: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The alt text for the image. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/thumbnail/altText')."), { closure: "additionalProperties" }).optional(),
    fit: R(["contain", "cover", "fill", "none", "scale-down"]).describe("Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.").optional(),
    usageHint: R(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).describe("A hint for the image size and style. One of:\n- `icon`: Small square icon.\n- `avatar`: Circular avatar image.\n- `smallFeature`: Small feature image.\n- `mediumFeature`: Medium feature image.\n- `largeFeature`: Large feature image.\n- `header`: Full-width, full bleed, header image.").optional()
  }).strict(), { mixins: [] })
}, Zb = {
  name: "Icon",
  schema: A(m({
    name: A(m({
      literalString: R([
        "accountCircle",
        "add",
        "arrowBack",
        "arrowForward",
        "attachFile",
        "calendarToday",
        "call",
        "camera",
        "check",
        "close",
        "delete",
        "download",
        "edit",
        "event",
        "error",
        "favorite",
        "favoriteOff",
        "folder",
        "help",
        "home",
        "info",
        "locationOn",
        "lock",
        "lockOpen",
        "mail",
        "menu",
        "moreVert",
        "moreHoriz",
        "notificationsOff",
        "notifications",
        "payment",
        "person",
        "phone",
        "photo",
        "print",
        "refresh",
        "search",
        "send",
        "settings",
        "share",
        "shoppingCart",
        "star",
        "starHalf",
        "starOff",
        "upload",
        "visibility",
        "visibilityOff",
        "warning"
      ]).optional(),
      path: g().optional()
    }).describe("The name of the icon to display. This can be a literal string or a reference to a value in the data model ('path', e.g. '/form/submit')."), { closure: "additionalProperties" })
  }).strict(), { mixins: [] })
}, Bb = {
  name: "Video",
  schema: A(m({
    url: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The URL of the video to display. This can be a literal string or a reference to a value in the data model ('path', e.g. '/video/url')."), { closure: "additionalProperties" })
  }).strict(), { mixins: [] })
}, qb = {
  name: "AudioPlayer",
  schema: A(m({
    url: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The URL of the audio to be played. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/song/url')."), { closure: "additionalProperties" }),
    description: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("A description of the audio, such as a title or summary. This can be a literal string or a reference to a value in the data model ('path', e.g. '/song/title')."), { closure: "additionalProperties" }).optional()
  }).strict(), { mixins: [] })
}, zb = {
  name: "Row",
  schema: A(m({
    children: A(m({
      explicitList: D(g()).optional(),
      template: A(m({
        componentId: g(),
        dataBinding: g()
      }).describe("A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children."), { closure: "additionalProperties" }).optional()
    }).describe("Defines the children. Use 'explicitList' for a fixed set of children, or 'template' to generate children from a data list."), { closure: "additionalProperties" }),
    distribution: R(["center", "end", "spaceAround", "spaceBetween", "spaceEvenly", "start"]).describe("Defines the arrangement of children along the main axis (horizontally). This corresponds to the CSS 'justify-content' property.").optional(),
    alignment: R(["start", "center", "end", "stretch"]).describe("Defines the alignment of children along the cross axis (vertically). This corresponds to the CSS 'align-items' property.").optional()
  }).strict(), { mixins: [] })
}, Kb = {
  name: "Column",
  schema: A(m({
    children: A(m({
      explicitList: D(g()).optional(),
      template: A(m({
        componentId: g(),
        dataBinding: g()
      }).describe("A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children."), { closure: "additionalProperties" }).optional()
    }).describe("Defines the children. Use 'explicitList' for a fixed set of children, or 'template' to generate children from a data list."), { closure: "additionalProperties" }),
    distribution: R(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"]).describe("Defines the arrangement of children along the main axis (vertically). This corresponds to the CSS 'justify-content' property.").optional(),
    alignment: R(["center", "end", "start", "stretch"]).describe("Defines the alignment of children along the cross axis (horizontally). This corresponds to the CSS 'align-items' property.").optional()
  }).strict(), { mixins: [] })
}, Wb = {
  name: "List",
  schema: A(m({
    children: A(m({
      explicitList: D(g()).optional(),
      template: A(m({
        componentId: g(),
        dataBinding: g()
      }).describe("A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children."), { closure: "additionalProperties" }).optional()
    }).describe("Defines the children. Use 'explicitList' for a fixed set of children, or 'template' to generate children from a data list."), { closure: "additionalProperties" }),
    direction: R(["vertical", "horizontal"]).describe("The direction in which the list items are laid out.").optional(),
    alignment: R(["start", "center", "end", "stretch"]).describe("Defines the alignment of children along the cross axis.").optional()
  }).strict(), { mixins: [] })
}, Yb = {
  name: "Card",
  schema: A(m({
    child: g().describe("The ID of the component to be rendered inside the card.")
  }).strict(), { mixins: [] })
}, Hb = {
  name: "Tabs",
  schema: A(m({
    tabItems: D(A(m({
      title: A(m({
        literalString: g().optional(),
        path: g().optional()
      }).describe("The tab title. Defines the value as either a literal value or a path to data model value (e.g. '/options/title')."), { closure: "additionalProperties" }),
      child: g()
    }), { closure: "additionalProperties" })).describe("An array of objects, where each object defines a tab with a title and a child component.")
  }).strict(), { mixins: [] })
}, Jb = {
  name: "Divider",
  schema: A(m({
    axis: R(["horizontal", "vertical"]).describe("The orientation of the divider.").optional()
  }).strict(), { mixins: [] })
}, Gb = {
  name: "Modal",
  schema: A(m({
    entryPointChild: g().describe("The ID of the component that opens the modal when interacted with (e.g., a button)."),
    contentChild: g().describe("The ID of the component to be displayed inside the modal.")
  }).strict(), { mixins: [] })
}, Xb = {
  name: "Button",
  schema: A(m({
    child: g().describe("The ID of the component to display in the button, typically a Text component."),
    primary: G().describe("Indicates if this button should be styled as the primary action.").optional(),
    action: A(m({
      name: g(),
      context: D(A(m({
        key: g(),
        value: A(m({
          path: g().optional(),
          literalString: g().optional(),
          literalNumber: L().optional(),
          literalBoolean: G().optional()
        }).describe("Defines the value to be included in the context as either a literal value or a path to a data model value (e.g. '/user/name')."), { closure: "additionalProperties" })
      }), { closure: "additionalProperties" })).optional()
    }).describe("The client-side action to be dispatched when the button is clicked. It includes the action's name and an optional context payload."), { closure: "additionalProperties" })
  }).strict(), { mixins: [] })
}, Qb = {
  name: "CheckBox",
  schema: A(m({
    label: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The text to display next to the checkbox. Defines the value as either a literal value or a path to data model ('path', e.g. '/option/label')."), { closure: "additionalProperties" }),
    value: A(m({
      literalBoolean: G().optional(),
      path: g().optional()
    }).describe("The current state of the checkbox (true for checked, false for unchecked). This can be a literal boolean ('literalBoolean') or a reference to a value in the data model ('path', e.g. '/filter/open')."), { closure: "additionalProperties" })
  }).strict(), { mixins: [] })
}, ev = {
  name: "TextField",
  schema: A(m({
    label: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The text label for the input field. This can be a literal string or a reference to a value in the data model ('path, e.g. '/user/name')."), { closure: "additionalProperties" }),
    text: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The value of the text field. This can be a literal string or a reference to a value in the data model ('path', e.g. '/user/name')."), { closure: "additionalProperties" }).optional(),
    textFieldType: R(["date", "longText", "number", "shortText", "obscured"]).describe("The type of input field to display.").optional(),
    validationRegexp: g().describe("A regular expression used for client-side validation of the input.").optional()
  }).strict(), { mixins: [] })
}, tv = {
  name: "DateTimeInput",
  schema: A(m({
    value: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The selected date and/or time value in ISO 8601 format. This can be a literal string ('literalString') or a reference to a value in the data model ('path', e.g. '/user/dob')."), { closure: "additionalProperties" }),
    enableDate: G().describe("If true, allows the user to select a date.").optional(),
    enableTime: G().describe("If true, allows the user to select a time.").optional()
  }).strict(), { mixins: [] })
}, nv = {
  name: "MultipleChoice",
  schema: A(m({
    selections: A(m({
      literalArray: D(g()).optional(),
      path: g().optional()
    }).describe("The currently selected values for the component. This can be a literal array of strings or a path to an array in the data model('path', e.g. '/hotel/options')."), { closure: "additionalProperties" }),
    options: D(A(m({
      label: A(m({
        literalString: g().optional(),
        path: g().optional()
      }).describe("The text to display for this option. This can be a literal string or a reference to a value in the data model (e.g. '/option/label')."), { closure: "additionalProperties" }),
      value: g().describe("The value to be associated with this option when selected.")
    }), { closure: "additionalProperties" })).describe("An array of available options for the user to choose from."),
    maxAllowedSelections: L().int().describe("The maximum number of options that the user is allowed to select.").optional(),
    variant: R(["checkbox", "chips"]).describe("The display style of the component.").optional(),
    filterable: G().describe("If true, displays a search input to filter the options.").optional()
  }).strict(), { mixins: [] })
}, iv = {
  name: "Slider",
  schema: A(m({
    label: A(m({
      literalString: g().optional(),
      path: g().optional()
    }).describe("The label for the slider. This can be a literal string or a reference to a value in the data model ('path')."), { closure: "additionalProperties" }).optional(),
    value: A(m({
      literalNumber: L().optional(),
      path: g().optional()
    }).describe("The current value of the slider. This can be a literal number ('literalNumber') or a reference to a value in the data model ('path', e.g. '/restaurant/cost')."), { closure: "additionalProperties" }),
    minValue: L().describe("The minimum value of the slider.").optional(),
    maxValue: L().describe("The maximum value of the slider.").optional()
  }).strict(), { mixins: [] })
};
A(m({
  font: g().describe("The primary font for the UI.").optional(),
  primaryColor: g().regex(new RegExp("^#[0-9a-fA-F]{6}$")).describe("The primary UI color as a hexadecimal code (e.g., '#00BFFF').").optional()
}).strict(), { closure: "none" });
const rv = [
  Ub,
  Vb,
  Zb,
  Bb,
  qb,
  zb,
  Kb,
  Wb,
  Yb,
  Hb,
  Jb,
  Gb,
  Xb,
  Qb,
  ev,
  tv,
  nv,
  iv
], q = Eo("CatalogComponentCommon", m({
  weight: L().describe("The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.").optional()
}));
Eo("theme", m({
  primaryColor: g().regex(new RegExp("^#[0-9a-fA-F]{6}$")).describe("The primary brand color used for highlights (e.g., primary buttons, active borders). Renderers may generate variants of this color for different contexts. Format: Hexadecimal code (e.g., '#00BFFF').").optional(),
  iconUrl: A(g().refine((t) => t.trim().length > 0 && !/\s/.test(t.trim()), "Invalid URI").describe("A URL for an image that identifies the agent or tool associated with the surface."), { keywords: { format: "uri" } }).optional(),
  agentDisplayName: g().describe("Text to be displayed next to the surface to identify the agent or tool that created it.").optional()
}), { keywords: { additionalProperties: !0 } });
const sv = {
  name: "Text",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    text: Y.describe("REF:#/$defs/DynamicString|The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."),
    variant: R(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).default("body").describe("A hint for the base text style.").optional()
  }).strict(), { mixins: ["ComponentCommon", q] })
}, ov = {
  name: "Image",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    url: Y.describe("REF:#/$defs/DynamicString|The URL of the image to display."),
    description: Y.describe("REF:#/$defs/DynamicString|Accessibility text for the image.").optional(),
    fit: R(["contain", "cover", "fill", "none", "scaleDown"]).default("fill").describe("Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.").optional(),
    variant: R(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).default("mediumFeature").describe("A hint for the image size and style.").optional()
  }).strict(), { mixins: ["ComponentCommon", q] })
}, av = {
  name: "Icon",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    name: z([
      R([
        "accountCircle",
        "add",
        "arrowBack",
        "arrowForward",
        "attachFile",
        "calendarToday",
        "call",
        "camera",
        "check",
        "close",
        "delete",
        "download",
        "edit",
        "event",
        "error",
        "fastForward",
        "favorite",
        "favoriteOff",
        "folder",
        "help",
        "home",
        "info",
        "locationOn",
        "lock",
        "lockOpen",
        "mail",
        "menu",
        "moreVert",
        "moreHoriz",
        "notificationsOff",
        "notifications",
        "pause",
        "payment",
        "person",
        "phone",
        "photo",
        "play",
        "print",
        "refresh",
        "rewind",
        "search",
        "send",
        "settings",
        "share",
        "shoppingCart",
        "skipNext",
        "skipPrevious",
        "star",
        "starHalf",
        "starOff",
        "stop",
        "upload",
        "visibility",
        "visibilityOff",
        "volumeDown",
        "volumeMute",
        "volumeOff",
        "volumeUp",
        "warning"
      ]),
      A(m({
        svgPath: g()
      }), { closure: "additionalProperties" }),
      Qt.describe("REF:#/$defs/DataBinding")
    ]).describe("The name of the icon to display.")
  }).strict(), { mixins: ["ComponentCommon", q] })
}, cv = {
  name: "Video",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    url: Y.describe("REF:#/$defs/DynamicString|The URL of the video to display.")
  }).strict(), { mixins: ["ComponentCommon", q] })
}, lv = {
  name: "AudioPlayer",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    url: Y.describe("REF:#/$defs/DynamicString|The URL of the audio to be played."),
    description: Y.describe("REF:#/$defs/DynamicString|A description of the audio, such as a title or summary.").optional()
  }).strict(), { mixins: ["ComponentCommon", q] })
}, dv = {
  name: "Row",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    children: Li.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    justify: R(["center", "end", "spaceAround", "spaceBetween", "spaceEvenly", "start", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.").optional(),
    align: R(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').").optional()
  }).describe("A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.").strict(), { mixins: ["ComponentCommon", q] })
}, uv = {
  name: "Column",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    children: Li.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    justify: R(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.").optional(),
    align: R(["center", "end", "start", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.").optional()
  }).describe("A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.").strict(), { mixins: ["ComponentCommon", q] })
}, fv = {
  name: "List",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    children: Li.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list."),
    direction: R(["vertical", "horizontal"]).default("vertical").describe("The direction in which the list items are laid out.").optional(),
    align: R(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis.").optional(),
    listStyle: R(["ordered", "unordered", "none"]).describe("The style of the list (ordered, unordered, or none).").optional()
  }).strict(), { mixins: ["ComponentCommon", q] })
}, hv = {
  name: "Card",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    child: ut.describe("REF:#/$defs/ComponentId|The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID.")
  }).strict(), { mixins: ["ComponentCommon", q] })
}, pv = {
  name: "Tabs",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    tabs: D(A(m({
      title: Y.describe("REF:#/$defs/DynamicString|The tab title."),
      child: ut.describe("REF:#/$defs/ComponentId|The ID of the child component.")
    }), { closure: "additionalProperties" })).min(1).describe("An array of objects, where each object defines a tab with a title and a child component.")
  }).strict(), { mixins: ["ComponentCommon", q] })
}, mv = {
  name: "Modal",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    trigger: ut.describe("REF:#/$defs/ComponentId|The ID of the component that opens the modal when interacted with (e.g., a button)."),
    content: ut.describe("REF:#/$defs/ComponentId|The ID of the component to be displayed inside the modal.")
  }).strict(), { mixins: ["ComponentCommon", q] })
}, yv = {
  name: "Divider",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    axis: R(["horizontal", "vertical"]).default("horizontal").describe("The orientation of the divider.").optional()
  }).strict(), { mixins: ["ComponentCommon", q] })
}, gv = {
  name: "Button",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    child: ut.describe("REF:#/$defs/ComponentId|The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."),
    variant: R(["default", "primary", "borderless"]).default("default").describe("A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.").optional(),
    action: No.describe("REF:#/$defs/Action")
  }).strict(), { mixins: ["ComponentCommon", q, "Checkable"] })
}, bv = {
  name: "TextField",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    label: Y.describe("REF:#/$defs/DynamicString|The text label for the input field."),
    value: Y.describe("REF:#/$defs/DynamicString|The value of the text field.").optional(),
    variant: R(["longText", "number", "shortText", "obscured"]).default("shortText").describe("The type of input field to display.").optional(),
    validationRegexp: g().describe("A regular expression used for client-side validation of the input.").optional()
  }).strict(), { mixins: ["ComponentCommon", q, "Checkable"] })
}, vv = {
  name: "CheckBox",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    label: Y.describe("REF:#/$defs/DynamicString|The text to display next to the checkbox."),
    value: Rt.describe("REF:#/$defs/DynamicBoolean|The current state of the checkbox (true for checked, false for unchecked).")
  }).strict(), { mixins: ["ComponentCommon", q, "Checkable"] })
}, Av = {
  name: "ChoicePicker",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    label: Y.describe("REF:#/$defs/DynamicString|The label for the group of options.").optional(),
    variant: R(["multipleSelection", "mutuallyExclusive"]).default("mutuallyExclusive").describe("A hint for how the choice picker should be displayed and behave.").optional(),
    options: D(A(m({
      label: Y.describe("REF:#/$defs/DynamicString|The text to display for this option."),
      value: g().describe("The stable value associated with this option.")
    }), { closure: "additionalProperties" })).describe("The list of available options to choose from."),
    value: $o.describe("REF:#/$defs/DynamicStringList|The list of currently selected values. This should be bound to a string array in the data model."),
    displayStyle: R(["checkbox", "chips"]).default("checkbox").describe("The display style of the component.").optional(),
    filterable: G().default(!1).describe("If true, displays a search input to filter the options.").optional()
  }).describe("A component that allows selecting one or more options from a list.").strict(), { mixins: ["ComponentCommon", q, "Checkable"] })
}, wv = {
  name: "Slider",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    label: Y.describe("REF:#/$defs/DynamicString|The label for the slider.").optional(),
    min: L().default(0).describe("The minimum value of the slider.").optional(),
    max: L().describe("The maximum value of the slider."),
    value: xt.describe("REF:#/$defs/DynamicNumber|The current value of the slider.")
  }).strict(), {
    mixins: ["ComponentCommon", q, "Checkable"],
    required: ["value", "max"]
  })
}, Cv = {
  name: "DateTimeInput",
  schema: A(m({
    ...q.shape,
    accessibility: de.describe("REF:#/$defs/AccessibilityAttributes").optional(),
    checks: D(kt.describe("REF:#/$defs/CheckRule")).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
    value: Y.describe("REF:#/$defs/DynamicString|The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."),
    enableDate: G().default(!1).describe("If true, allows the user to select a date.").optional(),
    enableTime: G().default(!1).describe("If true, allows the user to select a time.").optional(),
    min: A(Y.describe("REF:#/$defs/DynamicString|The minimum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    max: A(Y.describe("REF:#/$defs/DynamicString|The maximum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    label: Y.describe("REF:#/$defs/DynamicString|The text label for the input field.").optional()
  }).strict(), { mixins: ["ComponentCommon", q, "Checkable"] })
}, Sv = {
  name: "required",
  returnType: "boolean",
  description: "Checks that the value is not null, undefined, or empty.",
  schema: A(m({
    value: ge().refine((t) => t !== void 0, "Required").describe("The value to check.")
  }).strict(), { closure: "additionalProperties" })
}, xv = {
  name: "regex",
  returnType: "boolean",
  description: "Checks that the value matches a regular expression string.",
  schema: A(m({
    value: Y.describe("REF:#/$defs/DynamicString"),
    pattern: g().describe("The regex pattern to match against.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Iv = {
  name: "length",
  returnType: "boolean",
  description: "Checks string length constraints.",
  schema: A(m({
    value: Y.describe("REF:#/$defs/DynamicString"),
    min: L().int().min(0).describe("The minimum allowed length.").optional(),
    max: L().int().min(0).describe("The maximum allowed length.").optional()
  }).strict().refine((t) => t.min !== void 0 || t.max !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
}, _v = {
  name: "numeric",
  returnType: "boolean",
  description: "Checks numeric range constraints.",
  schema: A(m({
    value: xt.describe("REF:#/$defs/DynamicNumber"),
    min: L().describe("The minimum allowed value.").optional(),
    max: L().describe("The maximum allowed value.").optional()
  }).strict().refine((t) => t.min !== void 0 || t.max !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
}, Ov = {
  name: "email",
  returnType: "boolean",
  description: "Checks that the value is a valid email address.",
  schema: A(m({
    value: Y.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
}, Tv = {
  name: "formatString",
  returnType: "string",
  description: "Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and client-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.",
  schema: A(m({
    value: Y.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
}, Rv = {
  name: "formatNumber",
  returnType: "string",
  description: "Formats a number with the specified grouping and decimal precision.",
  schema: A(m({
    value: xt.describe("REF:#/$defs/DynamicNumber|The number to format."),
    decimals: xt.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    grouping: Rt.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { closure: "unevaluatedProperties" })
}, kv = {
  name: "formatCurrency",
  returnType: "string",
  description: "Formats a number as a currency string.",
  schema: A(m({
    value: xt.describe("REF:#/$defs/DynamicNumber|The monetary amount."),
    currency: Y.describe("REF:#/$defs/DynamicString|The ISO 4217 currency code (e.g., 'USD', 'EUR')."),
    decimals: xt.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    grouping: Rt.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { required: ["currency", "value"], closure: "unevaluatedProperties" })
}, Ev = {
  name: "formatDate",
  returnType: "string",
  description: "Formats a timestamp into a string using a pattern.",
  schema: A(m({
    value: Pi.describe("REF:#/$defs/DynamicValue|The date to format."),
    format: Y.describe(`REF:#/$defs/DynamicString|A Unicode TR35 date pattern string.

Token Reference:
- Year: 'yy' (26), 'yyyy' (2026)
- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)
- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)
- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM
- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time
- Minute: 'mm' (00-59)
- Second: 'ss' (00-59)
- Period: 'a' (AM/PM)

Examples:
- 'MMM dd, yyyy' -> 'Jan 16, 2026'
- 'HH:mm' -> '14:30' (Military)
- 'h:mm a' -> '2:30 PM'
- 'EEEE, d MMMM' -> 'Friday, 16 January'`)
  }).strict(), { required: ["format", "value"], closure: "unevaluatedProperties" })
}, $v = {
  name: "pluralize",
  returnType: "string",
  description: "Returns a localized string based on the Common Locale Data Repository (CLDR) plural category of the count (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.",
  schema: A(m({
    value: xt.describe("REF:#/$defs/DynamicNumber|The numeric value used to determine the plural category."),
    zero: Y.describe("REF:#/$defs/DynamicString|String for the 'zero' category (e.g., 0 items).").optional(),
    one: Y.describe("REF:#/$defs/DynamicString|String for the 'one' category (e.g., 1 item).").optional(),
    two: Y.describe("REF:#/$defs/DynamicString|String for the 'two' category (used in Arabic, Welsh, etc.).").optional(),
    few: Y.describe("REF:#/$defs/DynamicString|String for the 'few' category (e.g., small groups in Slavic languages).").optional(),
    many: Y.describe("REF:#/$defs/DynamicString|String for the 'many' category (e.g., large groups in various languages).").optional(),
    other: Y.describe("REF:#/$defs/DynamicString|The default/fallback string (used for general plural cases).")
  }).strict(), { closure: "unevaluatedProperties" })
}, Nv = {
  name: "openUrl",
  returnType: "void",
  description: "Opens the specified URL in a browser or handler. This function has no return value.",
  schema: A(m({
    url: A(g().refine((t) => t.trim().length > 0 && !/\s/.test(t.trim()), "Invalid URI").describe("The URL to open."), { keywords: { format: "uri" } })
  }).strict(), { closure: "additionalProperties" })
}, Dv = {
  name: "and",
  returnType: "boolean",
  description: "Performs a logical AND operation on a list of boolean values.",
  schema: A(m({
    values: D(Rt.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, jv = {
  name: "or",
  returnType: "boolean",
  description: "Performs a logical OR operation on a list of boolean values.",
  schema: A(m({
    values: D(Rt.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Fv = {
  name: "not",
  returnType: "boolean",
  description: "Performs a logical NOT operation on a boolean value.",
  schema: A(m({
    value: Rt.describe("REF:#/$defs/DynamicBoolean|The boolean value to negate.")
  }).strict(), { closure: "unevaluatedProperties" })
}, Ze = () => Pr((t) => t === null ? void 0 : t, Kc.number()), Jn = () => Pr((t) => t == null ? void 0 : String(t), g()), Fr = () => ge().refine((t) => t !== void 0, "Required"), Mv = {
  name: "add",
  returnType: "number",
  schema: m({ a: Ze(), b: Ze() })
}, Pv = {
  name: "subtract",
  returnType: "number",
  schema: m({ a: Ze(), b: Ze() })
}, Lv = {
  name: "multiply",
  returnType: "number",
  schema: m({ a: Ze(), b: Ze() })
}, Uv = {
  name: "divide",
  returnType: "number",
  schema: m({ a: Ze(), b: Ze() })
}, Vv = {
  name: "equals",
  returnType: "boolean",
  schema: m({ a: Fr(), b: Fr() })
}, Zv = {
  name: "not_equals",
  returnType: "boolean",
  schema: m({ a: Fr(), b: Fr() })
}, Bv = {
  name: "greater_than",
  returnType: "boolean",
  schema: m({ a: Ze(), b: Ze() })
}, qv = {
  name: "less_than",
  returnType: "boolean",
  schema: m({ a: Ze(), b: Ze() })
}, zv = {
  name: "contains",
  returnType: "boolean",
  schema: m({ string: Jn(), substring: Jn() })
}, Kv = {
  name: "starts_with",
  returnType: "boolean",
  schema: m({ string: Jn(), prefix: Jn() })
}, Wv = {
  name: "ends_with",
  returnType: "boolean",
  schema: m({ string: Jn(), suffix: Jn() })
}, Yv = J(Mv, (t) => t.a + t.b), Hv = J(Pv, (t) => t.a - t.b), Jv = J(Lv, (t) => t.a * t.b), Gv = J(Uv, (t) => {
  const e = Number(t.a), n = Number(t.b);
  return Number.isNaN(e) || Number.isNaN(n) ? NaN : n === 0 ? 1 / 0 : e / n;
}), Xv = J(Vv, (t) => t.a === t.b), Qv = J(Zv, (t) => t.a !== t.b), eA = J(Bv, (t) => t.a > t.b), tA = J(qv, (t) => t.a < t.b), nA = J(zv, (t) => t.string.includes(t.substring)), iA = J(Kv, (t) => t.string.startsWith(t.prefix)), rA = J(Wv, (t) => t.string.endsWith(t.suffix)), sA = [
  Yv,
  Hv,
  Jv,
  Gv,
  Xv,
  Qv,
  eA,
  tA,
  nA,
  iA,
  rA
], oA = hu(Dv), aA = pu(jv), cA = mu(Fv), lA = J(Sv, (t) => cu(t.value).valid), dA = J(xv, (t) => lu(t.value, t.pattern).valid), uA = J(Iv, (t) => du(t.value, t.min, t.max).valid), fA = J(_v, (t) => uu(t.value, t.min, t.max).valid), hA = J(Ov, (t) => fu(t.value).valid), pA = yu(Tv);
function Ou(t) {
  return gu(Rv);
}
Ou();
function Tu(t) {
  return bu(kv);
}
Tu();
function Ru(t) {
  return vu(Ev);
}
Ru();
function ku(t) {
  return Au($v);
}
ku();
const mA = wu(Nv);
function Eu(t) {
  return [
    lA,
    dA,
    uA,
    fA,
    hA,
    pA,
    Ou(),
    Tu(),
    Ru(),
    ku(),
    mA,
    oA,
    aA,
    cA
  ];
}
Eu();
function yA(t) {
  return [...sA, ...Eu()];
}
const $u = yA(), ra = "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json", Nu = "https://a2ui.org/specification/v0_9/catalogs/basic/catalog.json", Du = "https://a2ui.org/specification/v0_8/standard_catalog_definition.json", gA = [
  wg,
  Cg,
  Sg,
  xg,
  Ig,
  _g,
  Og,
  Tg,
  Rg,
  kg,
  Eg,
  $g,
  Ng,
  Dg,
  jg,
  Fg,
  Mg,
  Pg
], bA = [
  sv,
  ov,
  av,
  cv,
  lv,
  dv,
  uv,
  fv,
  hv,
  pv,
  mv,
  yv,
  gv,
  bv,
  vv,
  Av,
  wv,
  Cv
];
function sa() {
  return [
    new Ee(ra, "1.0", gA, _u),
    new Ee(Nu, "v0.9", bA, $u),
    new Ee(Du, "0.8", rv, [])
  ];
}
function vA(t) {
  return t === ra || t === Nu || t === Du;
}
function AA(t) {
  const e = t === "1.0" ? Sl : Dl;
  return m({
    child: e.ComponentIdSchema.optional(),
    children: e.ChildListSchema.optional(),
    action: e.ActionSchema.optional()
  }).catchall(z([e.DynamicValueSchema, ge()]));
}
function wA(t, e, n) {
  const i = AA(e === "v0.8" ? "v0.9" : e), r = n.map((s) => ({ name: s, schema: i }));
  return new Ee(
    t,
    e === "v0.8" ? "0.8" : e,
    r,
    e === "1.0" ? _u : $u
  );
}
function oa(t) {
  const e = t;
  if (t instanceof Ee || typeof e.id == "string" && e.components instanceof Map)
    return t;
  const n = t, i = String(n.catalogId ?? n.$id ?? "");
  if (!i) throw new Error("A catalog definition must have a catalogId");
  const r = String(n.protocolVersion ?? "1.0");
  return Ee.fromJson(n, r, i);
}
function jc(t) {
  const e = t.version;
  return e === "1.0" || typeof e == "string" && e.startsWith("1.") ? "1.0" : e === "v0.9" || e === "0.9" || e === "v0.9.1" ? "v0.9" : "surfaceUpdate" in t || "beginRendering" in t || "dataModelUpdate" in t ? "v0.8" : "v0.9";
}
const ju = Symbol("x-card client catalog");
function WA(t) {
  return Object.assign({}, t, { [ju]: !0 });
}
function Un(t) {
  return !!t && typeof t == "object" && (t[ju] === !0 || "definition" in t && !!t.definition && typeof t.definition == "object");
}
function Fu(t) {
  const e = t.definition.catalogId ?? t.definition.$id;
  if (typeof e != "string" || !e)
    throw new Error("A client catalog definition must have a catalogId");
  return e;
}
function Mu(t) {
  var c;
  const e = Fu(t), n = String(t.definition.protocolVersion ?? "1.0"), i = Ee.fromJson(t.definition, n, e), r = [...i.functions.values()].map((l) => {
    var u;
    const d = (u = t.functions) == null ? void 0 : u[l.name];
    return d ? J(
      {
        name: l.name,
        returnType: l.returnType,
        schema: l.schema,
        allowedCallers: l.allowedCallers,
        requiresUserActivation: l.requiresUserActivation,
        description: l.description
      },
      (f, h, p) => {
        var y;
        return d(f, {
          surfaceId: (y = h.surface) == null ? void 0 : y.id,
          dataContext: h,
          abortSignal: p
        });
      }
    ) : l;
  }), s = [...i.components.values()], o = i.withEntries(s, r), a = /* @__PURE__ */ new Map();
  for (const l of o.components.values())
    a.set(l, (c = t.components) == null ? void 0 : c[l.name]);
  return { catalog: o, components: a };
}
const Te = (t) => t !== null && typeof t == "object" && !Array.isArray(t), CA = "x-card:compat";
function us(t) {
  for (const e of [
    "createSurface",
    "updateComponents",
    "updateDataModel",
    "deleteSurface",
    "surfaceUpdate",
    "dataModelUpdate",
    "beginRendering",
    "callRendererFunction"
  ])
    if (Te(t[e]) && typeof t[e].surfaceId == "string")
      return t[e].surfaceId;
}
function SA(t) {
  const e = nr(0), n = nr(
    /* @__PURE__ */ new Map()
  );
  let i, r = [];
  const s = /* @__PURE__ */ new Map(), o = (b) => {
    var w;
    return (w = t.onMessage()) == null ? void 0 : w(b);
  };
  async function a(b) {
    const w = b.callAgentFunction, S = t.onAgentFunction(), F = i, $ = (O) => {
      F === i && F.processMessages({
        version: "1.0",
        agentFunctionResponse: {
          functionCallId: w.functionCallId,
          ...O
        }
      });
    };
    if (!S) {
      $({
        error: { code: "NOT_ALLOWED", message: "No agent function handler" }
      });
      return;
    }
    try {
      const O = await S(
        w.surfaceId,
        w.callFunction,
        w.functionCallId
      );
      if (F !== i) return;
      if (Array.isArray(O))
        for (const I of O) p(I);
      else Te(O) && Te(O.agentFunctionResponse) ? p(O) : Te(O) && ("value" in O || "error" in O) ? $(O) : $({ value: O ?? null });
    } catch (O) {
      $({
        error: {
          code: "EXECUTION_ERROR",
          message: O instanceof Error ? O.message : String(O)
        }
      });
    }
  }
  function c(b) {
    var w;
    if (Te(b.action)) {
      if (t.disabled()) return;
      const S = b.action, F = `${S.surfaceId}|${S.sourceComponentId}`, $ = s.get(F);
      $ && (s.delete(F), S.context = { ...S.context ?? {}, ...$ });
      const O = jc(b), I = i.getSurface(S.surfaceId), K = {
        name: S.name,
        surfaceId: S.surfaceId,
        context: S.context ?? {},
        sourceComponentId: S.sourceComponentId,
        timestamp: S.timestamp,
        userMessage: S.userMessage,
        version: O,
        message: b,
        dataModel: I != null && I.sendDataModel ? y(O) : void 0
      };
      (w = t.onAction()) == null || w(K);
      return;
    }
    if (Te(b.callAgentFunction)) {
      a(b);
      return;
    }
    o(b);
  }
  function l() {
    const b = /* @__PURE__ */ new Map(), w = (t.catalogs() ?? []).flatMap(($) => {
      try {
        if (Un($)) {
          const O = Mu($);
          return O.components.forEach((I, K) => b.set(K, I)), [O.catalog];
        }
        return [oa($)];
      } catch (O) {
        return console.error("[x-card] invalid catalog", O), [];
      }
    });
    n.value = b;
    const S = new Set(w.map(($) => $.id)), F = [
      ...w,
      ...sa().filter(($) => !S.has($.id))
    ];
    i = new ta(F, void 0, {
      outboundListener: ($) => c($),
      unifiedOutbound: !0,
      reportErrorsOnly: !0,
      errorHandler: () => {
      }
    }), r = [
      i.onSurfaceCreated(() => la(e)),
      i.onSurfaceDeleted(() => la(e))
    ], e.value += 1;
  }
  function d(b, w) {
    i.catalogs.some((S) => S.id === b) || vA(b) || i.addCatalog(
      wA(b, w, t.componentNames())
    );
  }
  function u(b, w) {
    if (w === "v0.8" || !Te(b.updateComponents) && !Te(b.updateDataModel)) return;
    const S = us(b);
    if (!S || i.getSurface(S)) return;
    const F = `${CA}:${w}`;
    d(F, w), i.processMessages({
      version: w === "1.0" ? "1.0" : "v0.9",
      createSurface: { surfaceId: S, catalogId: F }
    });
  }
  const f = /* @__PURE__ */ new Map();
  function h(b) {
    const w = us(b);
    return !w || Te(b.beginRendering) || i.getSurface(w) ? !1 : (f.set(w, [...f.get(w) ?? [], b]), !0);
  }
  function p(b) {
    if (!Te(b)) return;
    const w = jc(b);
    if (w === "v0.8" && h(b)) return;
    if (Te(b.createSurface) && typeof b.createSurface.catalogId == "string" && d(b.createSurface.catalogId, w), w === "v0.8" && Te(b.beginRendering) && b.beginRendering.catalogId && d(String(b.beginRendering.catalogId), w), u(b, w), Te(b.callRendererFunction)) {
      i.processMessagesAsync(b).then(($) => {
        for (const O of $)
          o(O);
      });
      return;
    }
    i.processMessages(b);
    const S = Te(b.beginRendering) ? us(b) : void 0, F = S ? f.get(S) : void 0;
    if (S && F) {
      f.delete(S);
      for (const $ of F) p($);
    }
  }
  function y(b) {
    try {
      return i.getRendererDataModel(
        b === "v0.8" ? "v0.8" : b
      );
    } catch {
      return;
    }
  }
  l();
  async function v(b) {
    return await i.processMessagesAsync(b);
  }
  return {
    surfaces: e,
    clientComponents: n,
    callRendererFunction: v,
    getSurface: (b) => i.getSurface(b),
    process(b) {
      for (const w of b) p(w);
    },
    reset() {
      r.forEach((b) => b.unsubscribe()), i.dispose(), l();
    },
    dispose() {
      r.forEach((b) => b.unsubscribe()), i.dispose();
    },
    getDataModel: y,
    addActionContext(b, w, S) {
      s.set(`${b}|${w}`, S);
    }
  };
}
const xA = { class: "ant-x-card-box" }, IA = /* @__PURE__ */ po({
  name: "AXCardBox",
  __name: "Box",
  props: {
    commands: null,
    components: null,
    onAction: { type: Function },
    onAgentFunction: { type: Function },
    onMessage: { type: Function },
    catalogs: null,
    fallbackComponent: { type: Function },
    disabled: { type: Boolean },
    markdown: { type: Function },
    catalogOptions: null
  },
  setup(t, { expose: e }) {
    const n = t, i = dn(() => {
      const l = {};
      for (const [d, u] of Object.entries(n.components || {}))
        l[d] = fs(u);
      return l;
    }), r = SA({
      componentNames: () => Object.keys(n.components || {}),
      catalogs: () => n.catalogs,
      onAction: () => n.onAction,
      onAgentFunction: () => n.onAgentFunction,
      onMessage: () => n.onMessage,
      disabled: () => !!n.disabled
    });
    let s = 0, o;
    function a(l) {
      const d = l ?? [];
      (d.length < s || o !== void 0 && s > 0 && d[0] !== o[0]) && (r.reset(), s = 0), d.length > s && r.process(d.slice(s)), s = d.length, o = d;
    }
    hs(() => n.commands, a, { immediate: !0, deep: !1 });
    const c = (l) => (l ?? []).map((d) => Un(d) ? JSON.stringify([
      d.definition,
      Object.keys(d.components ?? {}),
      Object.keys(d.functions ?? {})
    ]) : typeof d.id == "string" && "components" in d ? `catalog:${d.id}` : JSON.stringify(d)).join("|");
    return hs(
      () => c(n.catalogs),
      () => {
        r.reset(), s = 0, a(n.commands);
      }
    ), mo(() => r.dispose()), Lc(
      yo,
      dn(() => ({
        state: r,
        components: i.value,
        clientComponents: r.clientComponents.value,
        fallback: n.fallbackComponent ? fs(n.fallbackComponent) : void 0,
        disabled: !!n.disabled,
        markdown: n.markdown
      }))
    ), e({
      /** Whether one of this Box's surfaces has the id. */
      hasSurface: (l) => !!r.getSurface(l),
      /**
       * Runs an agent's `callRendererFunction` against this Box's surfaces and
       * catalogs; resolves with the `rendererFunctionResponse` messages.
       */
      callRendererFunction: (l) => r.callRendererFunction(l)
    }), (l, d) => (zu(), qu("div", xA, [
      Ku(l.$slots, "default")
    ]));
  }
}), _A = 100;
function Pu(t) {
  if (!t || typeof t != "object") return !1;
  const e = Object.getPrototypeOf(t);
  return e === Object.prototype || e === null;
}
function Mr(t, e, n) {
  return _t(e) ? (n.set(e.id, e), e.dataPath !== t.dataPath ? { id: e.id, basePath: e.dataPath } : e.id) : e instanceof It ? Mr(t, e.value, n) : Array.isArray(e) ? e.map((i) => Mr(t, i, n)) : Pu(e) ? Lu(t, e, n) : e;
}
function Lu(t, e, n) {
  const i = {};
  for (const [r, s] of Object.entries(e))
    s instanceof It ? (i[r] = Mr(t, s.value, n), i[`set${r.charAt(0).toUpperCase()}${r.slice(1)}`] = ci(
      s
    ) ? s.set : () => {
    }) : i[r] = Mr(t, s, n);
  return i;
}
function OA(t) {
  const e = [], n = t.children;
  if (Array.isArray(n))
    for (const i of n) _t(i) && e.push(i);
  return _t(t.child) && e.push(t.child), e;
}
const TA = [
  "literalString",
  "literalNumber",
  "literalBoolean",
  "literalArray"
];
function lo(t, e) {
  if (_t(t) || t instanceof It || typeof t == "function")
    return t;
  if (Array.isArray(t)) return t.map((s) => lo(s, e));
  if (!Pu(t)) return t;
  const n = Object.keys(t), i = n.find((s) => TA.includes(s));
  if (i && (n.length === 1 || n.length === 2 && "path" in t)) {
    if ("path" in t && e) {
      const s = ye(e.getSignal(String(t.path)));
      if (s !== void 0) return s;
    }
    return t[i];
  }
  if (n.length === 1 && typeof t.path == "string")
    return e ? ye(e.getSignal(t.path)) : void 0;
  const r = {};
  for (const [s, o] of Object.entries(t))
    r[s] = lo(o, e);
  return r;
}
function RA(t, e) {
  const n = t == null ? void 0 : t.props;
  return Array.isArray(n) ? n.includes(e) : !!n && typeof n == "object" && e in n;
}
const Uu = po({
  name: "AXCardNode",
  props: {
    node: { type: Object, required: !0 },
    depth: { type: Number, default: 0 }
  },
  setup(t) {
    var h, p;
    const e = Uc(yo, null), n = t.node, i = nr(ne(n.props) ?? {}), r = () => {
      var y;
      return (y = n.context) == null ? void 0 : y.dataContext.surface;
    }, s = String(((h = r()) == null ? void 0 : h.protocolVersion) ?? "").replace(/^v/, "") === "0.8", o = Ft(() => {
      var v;
      const y = ye(n.props) ?? {};
      i.value = s ? lo(y, (v = r()) == null ? void 0 : v.dataModel) : y;
    });
    mo(() => o());
    let a = /* @__PURE__ */ new Map();
    const c = dn(() => {
      const y = /* @__PURE__ */ new Map(), v = Lu(n, i.value, y);
      return a = y, v;
    }), l = (y) => ps(Uu, {
      node: y,
      depth: t.depth + 1,
      key: y.instanceId
    });
    function d(y) {
      if (!y) return null;
      c.value;
      const v = typeof y == "string" ? y : y.id, b = a.get(v);
      if (b) return l(b);
      const w = typeof y == "string" ? n.dataPath : y.basePath;
      for (const S of a.values())
        if (S.componentId === v && S.dataPath === w)
          return l(S);
      return null;
    }
    Lc(Yu, {
      node: n,
      surface: (p = n.context) == null ? void 0 : p.dataContext.surface,
      buildChild: d,
      disabled: dn(() => !!(e != null && e.value.disabled)),
      markdown: dn(() => e == null ? void 0 : e.value.markdown)
    });
    const u = (y, v) => {
      var S, F;
      const b = i.value.action, w = (F = (S = n.context) == null ? void 0 : S.dataContext.surface) == null ? void 0 : F.id;
      return v && Object.keys(v).length && w && e && e.value.state.addActionContext(w, n.componentId, v), typeof b == "function" ? b() : void 0;
    }, f = (y, v) => {
      var b;
      (b = n.context) == null || b.dataContext.set(y, v);
    };
    return () => {
      if (t.depth > _A || n.state !== "resolved") return null;
      const y = (e == null ? void 0 : e.value.components) ?? {}, v = e == null ? void 0 : e.value.clientComponents, w = (n.impl && (v != null && v.has(n.impl)) ? v.get(n.impl) : Object.prototype.hasOwnProperty.call(y, n.type) ? y[n.type] : void 0) ?? (e == null ? void 0 : e.value.fallback);
      if (!w)
        return process.env.NODE_ENV === "development" && console.warn(
          `Component "${n.type}" is not registered. It will not be rendered.`
        ), null;
      const S = { ...c.value };
      for (const O of ["child", "children"])
        O in S && !RA(w, O) && delete S[O];
      const F = OA(i.value), $ = fs(Wu(w));
      return ps(
        $,
        { ...S, onAction: u, onDataChange: f },
        { default: () => F.map(l) }
      );
    };
  }
}), kA = po({
  name: "AXCard",
  props: {
    id: { type: String, required: !0 }
  },
  setup(t) {
    const e = Uc(yo, null), n = dn(() => {
      const s = e == null ? void 0 : e.value;
      if (s)
        return s.state.surfaces.value, s.state.getSurface(t.id);
    }), i = nr();
    let r;
    return hs(
      n,
      (s) => {
        if (r == null || r(), r = void 0, i.value = void 0, !s) return;
        const o = new zy(s, s.defaultCatalog), a = Ft(() => {
          i.value = ye(o.rootNode);
        });
        r = () => {
          a(), o.dispose();
        };
      },
      { immediate: !0 }
    ), mo(() => r == null ? void 0 : r()), () => {
      const s = i.value;
      return s ? ps(Uu, { node: s, key: s.instanceId }) : null;
    };
  }
});
function Fc(t, e = []) {
  for (const n of e) {
    if (n.required && (t == null || String(t).trim() === ""))
      return n.message || "This field is required";
    if (typeof t == "string") {
      if (n.minLength != null && t.length < n.minLength)
        return n.message || `Must be at least ${n.minLength} characters`;
      if (n.maxLength != null && t.length > n.maxLength)
        return n.message || `Must be at most ${n.maxLength} characters`;
      if (n.pattern && !(typeof n.pattern == "string" ? new RegExp(n.pattern) : n.pattern).test(t))
        return n.message || "Invalid format";
    }
    if (n.validator) {
      const i = n.validator(t);
      if (i) return i;
    }
  }
}
function YA(t) {
  const e = da(t.initialValue ?? ""), n = da();
  return {
    value: e,
    error: n,
    setValue: (s) => {
      var o;
      e.value = s, n.value = Fc(s, t.rules), (o = t.onDataChange) == null || o.call(t, t.path, s);
    },
    validate: () => (n.value = Fc(e.value, t.rules), !n.value),
    valid: dn(() => !n.value)
  };
}
const HA = "2.12.0";
function JA(t = [], e = {}) {
  if (Array.isArray(e)) {
    const s = t.filter((c) => !Un(c)).map((c) => oa(c)), o = new Set(s.map((c) => c.id)), a = new ta([
      ...s,
      ...sa().filter((c) => !o.has(c.id))
    ]);
    try {
      return a.getRendererCapabilities({ versions: e });
    } finally {
      a.dispose();
    }
  }
  const n = [ra], i = [];
  for (const s of t) {
    const o = Un(s) ? Fu(s) : String(
      s.id ?? s.catalogId ?? s.$id ?? ""
    );
    o && !n.includes(o) && n.push(o), e.inlineCatalogs && Un(s) && i.push(s.definition);
  }
  const r = { supportedCatalogIds: n };
  return i.length && (r.inlineCatalogs = i), { "1.0": r };
}
function Vu() {
  const t = /* @__PURE__ */ new Map();
  return {
    register(e) {
      const n = e.$id || e.catalogId;
      if (n)
        return t.set(n, e), n;
    },
    get(e) {
      return t.get(e);
    },
    has(e) {
      return t.has(e);
    },
    set(e, n) {
      t.set(e, n);
    },
    clear() {
      t.clear();
    }
  };
}
const aa = Vu(), uo = Vu();
function GA(t) {
  aa.register(t);
}
const EA = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]), $A = 5, NA = 3e4, DA = 5 * 1024 * 1024, jA = /* @__PURE__ */ new Set([
  "localhost",
  "metadata.google.internal",
  "metadata.goog",
  "instance-data",
  "instance-data.ec2.internal"
]);
function Zu() {
  var t;
  return typeof window > "u" && typeof process < "u" && !!((t = process.versions) != null && t.node);
}
function Di(t) {
  return t.replace(/^\[|\]$/g, "").toLowerCase().split("%")[0];
}
function ca(t) {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(t);
}
function fo(t) {
  if (t === "168.63.129.16") return !0;
  const e = t.split(".").map(Number);
  if (e.length !== 4 || e.some((s) => !Number.isInteger(s) || s < 0 || s > 255))
    return !0;
  const [n, i, r] = e;
  return n === 0 || n === 10 || n === 127 || n === 100 && i >= 64 && i <= 127 || n === 169 && i === 254 || n === 172 && i >= 16 && i <= 31 || n === 192 && i === 168 || n === 192 && i === 0 && r === 0 || n === 192 && i === 0 && r === 2 || n === 198 && (i === 18 || i === 19) || n === 198 && i === 51 && r === 100 || n === 203 && i === 0 && r === 113 || n >= 224;
}
function FA(t) {
  const e = t.match(/(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (e && t.includes(":")) return e[1];
  const n = t.match(/::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (n) {
    const i = parseInt(n[1], 16), r = parseInt(n[2], 16);
    return `${i >> 8}.${i & 255}.${r >> 8}.${r & 255}`;
  }
}
function MA(t) {
  let e = t;
  const n = e.match(/(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (n) {
    const c = n[1].split(".").map(Number);
    if (c.length !== 4 || c.some((u) => !Number.isInteger(u) || u < 0 || u > 255))
      return;
    const l = (c[0] << 8 | c[1]).toString(16), d = (c[2] << 8 | c[3]).toString(16);
    e = e.slice(0, -n[1].length) + `${l}:${d}`;
  }
  const i = e.split("::");
  if (i.length > 2) return;
  const r = i[0] ? i[0].split(":") : [], s = i.length === 2 && i[1] ? i[1].split(":") : [], o = 8 - r.length - s.length;
  if (o < 0 || i.length === 2 && o < 1 || i.length === 1 && o !== 0 || ![...r, ...s].every((c) => /^[0-9a-f]{1,4}$/i.test(c)))
    return;
  const a = [...r, ...Array(o).fill("0"), ...s];
  if (a.length === 8)
    return a.map((c) => parseInt(c, 16));
}
function PA(t) {
  const e = FA(t);
  if (e) return fo(e);
  if (t === "::" || t === "::1") return !0;
  const n = MA(t);
  if (n && n[0] === 100 && n[1] === 65435) {
    if (n[2] === 1) return !0;
    if (n[2] === 0) {
      const i = `${n[6] >> 8}.${n[6] & 255}.${n[7] >> 8}.${n[7] & 255}`;
      return fo(i);
    }
  }
  return !!(t.startsWith("fc") || t.startsWith("fd") || t.startsWith("fe") || t.startsWith("ff") || t.startsWith("2001:db8"));
}
function Mc(t) {
  const e = Di(t);
  return ca(e) ? fo(e) : e.includes(":") ? PA(e) : !1;
}
function LA(t) {
  const e = t.toLowerCase();
  return jA.has(e) || e === "ip6-localhost" || e === "ip6-loopback" || e.endsWith(".localhost") || e.endsWith(".local") || e.endsWith(".localdomain") || e.endsWith(".internal");
}
function UA(t, e) {
  if (!(e != null && e.length)) return !1;
  const n = Di(t.hostname), i = t.host.toLowerCase(), r = t.origin.toLowerCase();
  return e.some((s) => {
    const o = s.trim().toLowerCase();
    if (!o) return !1;
    if (o.includes("://"))
      try {
        return new URL(o).origin.toLowerCase() === r;
      } catch {
        return !1;
      }
    if (o.startsWith("*.")) {
      const a = o.slice(2);
      return n === a || n.endsWith(`.${a}`);
    }
    return n === Di(o) || i === o;
  });
}
async function ho(t, e) {
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new Error(`Invalid catalog URL "${t}".`);
  }
  if (n.protocol !== "http:" && n.protocol !== "https:")
    throw new Error(
      `Unsupported catalog URL "${t}". Only http:// and https:// catalogs can be loaded.`
    );
  if (e != null && e.allowInternalHosts || UA(n, e == null ? void 0 : e.allowedHosts))
    return { url: n };
  const i = Di(n.hostname);
  if (LA(i) || Mc(i))
    throw new Error(
      `Blocked catalog URL "${t}": internal or private hosts are not allowed.`
    );
  if (ca(i))
    return { url: n, address: i, family: 4 };
  if (i.includes(":"))
    return { url: n, address: i, family: 6 };
  if (!Zu())
    return { url: n };
  try {
    const o = await (await import("node:dns/promises")).lookup(i, { all: !0, verbatim: !0 });
    if (!o.length || o.some(
      (c) => Mc(c.address)
    ))
      throw new Error(
        `Blocked catalog URL "${t}": host resolves to a private address.`
      );
    const a = o[0];
    return { url: n, address: a.address, family: a.family };
  } catch (r) {
    throw r instanceof Error && r.message.startsWith("Blocked catalog URL") ? r : new Error(`Unable to resolve catalog host "${i}".`);
  }
}
async function tr(t) {
  var e, n;
  try {
    await ((n = (e = t.body) == null ? void 0 : e.cancel) == null ? void 0 : n.call(e));
  } catch {
  }
}
function VA(t, e, n) {
  const i = t.protocol === "https:", r = {
    method: "GET",
    headers: {
      accept: "application/json",
      "accept-encoding": "identity"
    }
  };
  if (e) {
    r.lookup = (o, a, c) => {
      const l = n ?? (e.includes(":") ? 6 : 4);
      a != null && a.all ? c(null, [{ address: e, family: l }]) : c(null, e, l);
    };
    const s = Di(t.hostname);
    i && !ca(s) && !s.includes(":") && (r.servername = s);
  }
  return r;
}
async function ZA(t, e) {
  var c;
  const i = t.url.protocol === "https:" ? "node:https" : "node:http", r = await import(
    /* @vite-ignore */
    i
  ), s = r.request ?? ((c = r.default) == null ? void 0 : c.request);
  if (typeof s != "function")
    throw new Error(`Unable to load the Node ${i} transport.`);
  const o = (e == null ? void 0 : e.requestTimeoutMs) ?? NA, a = (e == null ? void 0 : e.maxResponseBytes) ?? DA;
  return new Promise((l, d) => {
    var w;
    let u, f = !1, h;
    const p = () => {
      u !== void 0 && (clearTimeout(u), u = void 0);
    }, y = (S) => {
      f || (f = !0, p(), d(S));
    }, v = VA(
      t.url,
      t.address,
      t.family
    ), b = s(t.url, v, (S) => {
      const F = S.statusCode ?? 0;
      f = !0, l({
        ok: F >= 200 && F < 300,
        status: F,
        statusText: S.statusMessage ?? "",
        url: t.url.toString(),
        headers: {
          get($) {
            var I;
            const O = (I = S.headers) == null ? void 0 : I[$.toLowerCase()];
            return Array.isArray(O) ? O[0] ?? null : O ?? null;
          }
        },
        body: {
          cancel: async () => {
            p(), S.on("error", () => {
            }), S.destroy();
          }
        },
        json: () => new Promise(($, O) => {
          const I = [];
          let K = 0, ue = !1;
          const ae = (Q) => {
            ue || (ue = !0, h = void 0, p(), Q());
          };
          h = (Q) => ae(() => O(Q)), S.on("data", (Q) => {
            if (!ue) {
              if (K += Q.length, K > a) {
                ae(() => {
                  O(
                    new Error(
                      `Catalog response exceeds the maximum size of ${a} bytes.`
                    )
                  );
                }), S.destroy();
                return;
              }
              I.push(Q);
            }
          }), S.on("end", () => {
            ae(() => {
              try {
                $(
                  JSON.parse(Buffer.concat(I).toString("utf8"))
                );
              } catch (Q) {
                O(Q);
              }
            });
          }), S.on("error", (Q) => {
            ae(() => O(Q));
          });
        })
      });
    });
    u = setTimeout(() => {
      const S = new Error(
        `Catalog request timed out after ${o}ms.`
      );
      h == null || h(S), b.destroy(S);
    }, o), (w = u.unref) == null || w.call(u), b.on("error", y), b.end();
  });
}
async function Pc(t, e, n) {
  return await e(t, {
    redirect: n ? "manual" : "follow"
  });
}
async function BA(t, e) {
  const n = e == null ? void 0 : e.fetch, i = Zu();
  let r = t;
  for (let s = 0; s <= $A; s += 1) {
    const o = n ? await Pc(r.url.toString(), n, i) : i ? await ZA(r, e) : await Pc(r.url.toString(), fetch, !1);
    if (o.url && o.url !== r.url.toString() && await ho(o.url, e), i && EA.has(o.status)) {
      const a = o.headers.get("location");
      if (!a)
        throw await tr(o), new Error(
          `Catalog redirect from ${r.url} is missing a Location header.`
        );
      let c;
      try {
        c = await ho(
          new URL(a, r.url).toString(),
          e
        );
      } catch (l) {
        throw await tr(o), l;
      }
      await tr(o), r = c;
      continue;
    }
    return o;
  }
  throw new Error(
    `Too many redirects while loading catalog from ${t.url}.`
  );
}
async function XA(t, e) {
  const n = e == null ? void 0 : e.registry, i = n == null ? void 0 : n.get(t);
  if (i)
    return i;
  const r = aa.get(t);
  if (r)
    return r;
  if (!n) {
    const o = uo.get(t);
    if (o)
      return o;
  }
  if (t.startsWith("local://"))
    return console.warn(
      `Local catalog "${t}" not registered. Use registerCatalog() to register it.`
    ), {
      $id: t,
      components: {}
    };
  const s = await ho(t, e);
  try {
    const o = await BA(s, e);
    if (!o.ok)
      throw await tr(o), new Error(
        `Failed to load catalog from ${t}: ${o.statusText}`
      );
    const a = await o.json();
    return (n ?? uo).set(t, a), a;
  } catch (o) {
    throw console.error("Error loading catalog:", o), o;
  }
}
function QA(t, e, n) {
  var r;
  const i = (r = t.components) == null ? void 0 : r[e];
  if (!i)
    return console.warn(`Component "${e}" not found in catalog`), !1;
  if (i.required) {
    for (const s of i.required)
      if (!(s in n))
        return console.warn(
          `Missing required field "${s}" for component "${e}"`
        ), !1;
  }
  return !0;
}
function ew() {
  aa.clear(), uo.clear();
}
async function tw(t, e) {
  const n = t.map(
    (c) => Un(c) ? Mu(c).catalog : oa(c)
  ), i = new Set(n.map((c) => c.id)), r = new ta([
    ...n,
    ...sa().filter((c) => !i.has(c.id))
  ]), s = e.callRendererFunction ?? {}, { surfaceId: o, ...a } = s;
  try {
    return await r.processMessagesAsync({
      ...e,
      callRendererFunction: a
    });
  } finally {
    r.dispose();
  }
}
const nw = { Card: kA, Box: IA };
export {
  Du as BASIC_CATALOG_V0_8_ID,
  Nu as BASIC_CATALOG_V0_9_ID,
  ra as BASIC_CATALOG_V1_0_ID,
  IA as Box,
  kA as Card,
  nw as XCard,
  ew as clearCatalogCache,
  Vu as createCatalogRegistry,
  WA as defineClientCatalog,
  JA as getRendererCapabilities,
  Un as isClientCatalog,
  XA as loadCatalog,
  GA as registerCatalog,
  tw as runRendererFunction,
  YA as useXCardField,
  sw as useXCardNode,
  QA as validateComponent,
  Fc as validateFieldValue,
  HA as version
};
