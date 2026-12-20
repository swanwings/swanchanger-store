var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");

// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// worker/src/_lib.mjs
var BIG_MARK = "__big";
var PART_SEP = "::part:";
var CHUNK_CHARS = 9e4;
function setEnv(env2) {
  globalThis.__SWAN_ENV = env2 || {};
}
__name(setEnv, "setEnv");
var getEnv = /* @__PURE__ */ __name((k, fallback = "") => {
  const env2 = globalThis.__SWAN_ENV || {};
  if (env2 && env2[k]) return env2[k];
  if (typeof process !== "undefined" && process.env && process.env[k]) return process.env[k];
  return fallback;
}, "getEnv");
var ADMIN_KEY = /* @__PURE__ */ __name(() => getEnv("ADMIN_KEY", ""), "ADMIN_KEY");
var SESSION_SECRET = /* @__PURE__ */ __name(() => getEnv("SITE_SESSION_SECRET", "") || ADMIN_KEY(), "SESSION_SECRET");
var ADMIN_USER = /* @__PURE__ */ __name(() => getEnv("ADMIN_USER", ""), "ADMIN_USER");
var PANEL_ORIGINS = /* @__PURE__ */ __name(() => {
  const raw = getEnv("PANEL_ORIGINS", "");
  const list = String(raw || "").split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
  const def = ["https://swanwings.github.io"];
  for (const d of def) if (!list.includes(d)) list.push(d);
  return list;
}, "PANEL_ORIGINS");
function originAllowed(req) {
  const origin = (req.headers.get("origin") || "").replace(/\/+$/, "");
  if (!origin) return true;
  const self = new URL(req.url).origin.replace(/\/+$/, "");
  if (origin === self) return true;
  return PANEL_ORIGINS().includes(origin);
}
__name(originAllowed, "originAllowed");
function csrfOk(req) {
  const key = ADMIN_KEY();
  const h = req.headers.get("x-swan-admin");
  if (key && h && h === key) return true;
  const origin = req.headers.get("origin");
  if (origin) return originAllowed(req);
  const ct = (req.headers.get("content-type") || "").toLowerCase();
  return ct.includes("application/json");
}
__name(csrfOk, "csrfOk");
var TABLE = "kv";
function d1() {
  const env2 = globalThis.__SWAN_ENV || {};
  return env2.KV || env2.DB || null;
}
__name(d1, "d1");
function stmt(sql) {
  const db = d1();
  if (!db) return null;
  try {
    return db.prepare(sql);
  } catch {
    return null;
  }
}
__name(stmt, "stmt");
function sanitize(value) {
  if (value === void 0 || value === null) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "bigint") return String(value);
  if (typeof value === "function" || typeof value === "symbol") return null;
  if (Array.isArray(value)) return value.map((v) => v === void 0 ? null : sanitize(v));
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === void 0) continue;
      out[k] = sanitize(v);
    }
    return out;
  }
  return value;
}
__name(sanitize, "sanitize");
async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256Hex, "sha256Hex");
var store = /* @__PURE__ */ __name(() => ({
  async get(key, opts = {}) {
    const s = stmt(`SELECT v FROM ${TABLE} WHERE k = ?`);
    if (!s) return null;
    try {
      const row = await s.bind(String(key)).first();
      if (!row || row.v === null || row.v === void 0) return null;
      let value;
      try {
        value = JSON.parse(row.v);
      } catch {
        return null;
      }
      if (value && typeof value === "object" && value[BIG_MARK]) {
        if (opts && opts.type === "metadata") {
          const meta = value.meta && typeof value.meta === "object" ? value.meta : null;
          return {
            metadata: {
              sha256: meta && meta.sha256 || value.sha256 || "",
              size: meta && meta.size || value.size || 0
            }
          };
        }
        const text = await readParts(key, value.chunks || 0);
        if (text === null) return null;
        if (opts && opts.type === "json") {
          try {
            return JSON.parse(text);
          } catch {
            return null;
          }
        }
        return text;
      }
      if (opts && opts.type === "json") return value === void 0 ? null : value;
      return value;
    } catch {
      return null;
    }
  },
  // Tek sorguda birden fazla anahtar okur (D1 batch = 1 sorgu).
  // Worker free planda "invocation basina 50 sorgu" siniri var; listeler
  // bu yuzden batch ile okunur.
  async getMany(keys, opts = {}) {
    const out = /* @__PURE__ */ new Map();
    const db = d1();
    if (!db || !keys || !keys.length) return out;
    try {
      const stmts = keys.map(
        (k) => db.prepare(`SELECT v FROM ${TABLE} WHERE k = ?`).bind(String(k))
      );
      const res = await db.batch(stmts);
      for (let i = 0; i < keys.length; i++) {
        const row = res[i] && res[i].results && res[i].results[0];
        if (!row || row.v === null || row.v === void 0) {
          out.set(String(keys[i]), null);
          continue;
        }
        try {
          out.set(String(keys[i]), JSON.parse(row.v));
        } catch {
          out.set(String(keys[i]), null);
        }
      }
    } catch {
    }
    return out;
  },
  async setJSON(key, value) {
    const text = JSON.stringify(value === void 0 ? null : value);
    const db = d1();
    if (!db) return;
    if (text && text.length > CHUNK_CHARS) {
      await deleteParts(key);
      const chunks = Math.ceil(text.length / CHUNK_CHARS);
      for (let i = 0; i < chunks; i++) {
        const part = text.slice(i * CHUNK_CHARS, (i + 1) * CHUNK_CHARS);
        await db.prepare(`INSERT OR REPLACE INTO ${TABLE} (k, v, u) VALUES (?, ?, ?)`).bind(`${key}${PART_SEP}${i}`, JSON.stringify({ d: part }), Date.now()).run();
      }
      const meta = value && typeof value === "object" && !Array.isArray(value) && typeof value.sha256 === "string" ? { sha256: value.sha256, size: value.size ?? 0 } : null;
      await db.prepare(`INSERT OR REPLACE INTO ${TABLE} (k, v, u) VALUES (?, ?, ?)`).bind(
        String(key),
        JSON.stringify({
          [BIG_MARK]: 1,
          chunks,
          size: text.length,
          sha256: await sha256Hex(text),
          ...meta ? { meta } : {}
        }),
        Date.now()
      ).run();
      return;
    }
    await db.prepare(`INSERT OR REPLACE INTO ${TABLE} (k, v, u) VALUES (?, ?, ?)`).bind(String(key), JSON.stringify(sanitize(value)), Date.now()).run();
  },
  async delete(key) {
    const db = d1();
    if (!db) return;
    try {
      await db.prepare(`DELETE FROM ${TABLE} WHERE k = ?`).bind(String(key)).run();
      await deleteParts(key);
    } catch {
    }
  },
  async list({ prefix = "", limit = 2e3 } = {}) {
    const db = d1();
    if (!db) return { blobs: [] };
    try {
      let sql = `SELECT k FROM ${TABLE}`;
      const binds = [];
      if (prefix) {
        sql += ` WHERE k >= ? AND k <= ?`;
        binds.push(prefix, `${prefix}\uFFFF`);
      }
      sql += ` ORDER BY k LIMIT ?`;
      binds.push(Number(limit) || 2e3);
      const res = await db.prepare(sql).bind(...binds).all();
      const rows = res && res.results || [];
      const blobs = [];
      for (const row of rows) {
        const key = row.k;
        if (typeof key !== "string" || key.includes(PART_SEP)) continue;
        blobs.push({ key });
      }
      return { blobs };
    } catch {
      return { blobs: [] };
    }
  }
}), "store");
async function readParts(key, chunks) {
  if (!chunks) return null;
  const db = d1();
  if (!db) return null;
  const texts = new Array(chunks);
  try {
    const res = await db.prepare(`SELECT k, v FROM ${TABLE} WHERE k >= ? AND k <= ? ORDER BY k`).bind(`${key}${PART_SEP}`, `${key}${PART_SEP}\uFFFF`).all();
    const rows = res && res.results || [];
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      try {
        const parsed = JSON.parse(row.v);
        if (parsed && typeof parsed.d === "string") map.set(row.k, parsed.d);
      } catch {
      }
    }
    for (let i = 0; i < chunks; i++) {
      const part = map.get(`${key}${PART_SEP}${i}`);
      if (typeof part !== "string") return null;
      texts[i] = part;
    }
  } catch {
    return null;
  }
  return texts.join("");
}
__name(readParts, "readParts");
async function deleteParts(key) {
  const db = d1();
  if (!db) return;
  try {
    await db.prepare(`DELETE FROM ${TABLE} WHERE k >= ? AND k <= ?`).bind(`${key}${PART_SEP}`, `${key}${PART_SEP}\uFFFF`).run();
  } catch {
  }
}
__name(deleteParts, "deleteParts");
var b64url = /* @__PURE__ */ __name((bytes) => {
  let bin = "";
  const CHUNK = 32768;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}, "b64url");
var unb64url = /* @__PURE__ */ __name((s) => {
  const t = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = "====".slice(t.length % 4 || 4);
  const bin = atob(t + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}, "unb64url");
async function hmac(data, key) {
  const k = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return new Uint8Array(
    await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(data))
  );
}
__name(hmac, "hmac");
async function makeSession() {
  const exp = Math.floor(Date.now() / 1e3) + 60 * 60 * 12;
  const payload = `exp:${exp}`;
  const sig = await hmac(payload, SESSION_SECRET());
  return `${b64url(new TextEncoder().encode(payload))}.${b64url(sig)}`;
}
__name(makeSession, "makeSession");
async function sessionValid(cookieHeader) {
  const m = /(?:^|;\s*)swan_sess=([^;]+)/.exec(cookieHeader || "");
  if (!m) return false;
  const parts = m[1].split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  try {
    const payload = new TextDecoder().decode(unb64url(parts[0]));
    const sig = await hmac(payload, SESSION_SECRET());
    if (b64url(sig) !== parts[1]) return false;
    const exp = Number(payload.replace("exp:", ""));
    return Number.isFinite(exp) && exp * 1e3 > Date.now();
  } catch {
    return false;
  }
}
__name(sessionValid, "sessionValid");
var sessionCookie = /* @__PURE__ */ __name((value) => `swan_sess=${value}; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=43200`, "sessionCookie");
async function signPayload(payload, secret = SESSION_SECRET()) {
  const sig = await hmac(payload, secret);
  return `${b64url(new TextEncoder().encode(payload))}.${b64url(sig)}`;
}
__name(signPayload, "signPayload");
async function verifyPayload(token, secret = SESSION_SECRET()) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
    const payload = new TextDecoder().decode(unb64url(parts[0]));
    const sig = b64url(await hmac(payload, secret));
    if (sig !== parts[1]) return null;
    return payload;
  } catch {
    return null;
  }
}
__name(verifyPayload, "verifyPayload");
var clearCookie = /* @__PURE__ */ __name(() => `swan_sess=; Path=/; HttpOnly; SameSite=None; Secure; Max-Age=0`, "clearCookie");
var json = /* @__PURE__ */ __name((body, extra = {}) => new Response(JSON.stringify(body), {
  status: extra.status || 200,
  headers: {
    "content-type": "application/json; charset=utf-8",
    // DİKKAT: "private" şart. Firebase Hosting edge'i (ve hosting emülatörü)
    // cache-control içinde "private" yoksa Set-Cookie header'ını SİLer.
    "cache-control": "private, no-store",
    ...extra.headers || {}
  }
}), "json");
var err = /* @__PURE__ */ __name((msg, status = 400) => json({ error: msg }, { status }), "err");
var unauthorized = /* @__PURE__ */ __name(() => json({ error: "unauthorized" }, { status: 401 }), "unauthorized");
function clientIp(req) {
  return req.headers.get("cf-connecting-ip") || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-goog-client-ip") || req.headers.get("client-ip") || "0.0.0.0";
}
__name(clientIp, "clientIp");
async function readBody(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
__name(readBody, "readBody");
var HEXC = "0123456789ABCDEF";
function bareKey(key) {
  return String(key || "").replace(/[^0-9a-fA-F]/g, "").toUpperCase();
}
__name(bareKey, "bareKey");
function formatKey(bare) {
  return (bare.match(/.{1,4}/g) || []).join("-");
}
__name(formatKey, "formatKey");
function hexToBytes(hex) {
  const b = new Uint8Array(hex.length / 2);
  for (let i = 0; i < b.length; i++) b[i] = parseInt(hex.substr(i * 2, 2), 16);
  return b;
}
__name(hexToBytes, "hexToBytes");
function bytesToHex(bytes) {
  return Array.from(bytes, (x) => HEXC[x >> 4] + HEXC[x & 15]).join("");
}
__name(bytesToHex, "bytesToHex");
function verifyKeyBytes(b) {
  if (b.length !== 36) return false;
  if (b[0] !== 83) return false;
  let sum = 0;
  for (let i = 1; i < 35; i++) sum ^= b[i];
  return (sum & 255) === b[35];
}
__name(verifyKeyBytes, "verifyKeyBytes");
function parseKey(key) {
  const bare = bareKey(key);
  if (bare.length !== 72) return null;
  const b = hexToBytes(bare);
  if (!verifyKeyBytes(b)) return null;
  const expiry = (b[3] << 24 | b[4] << 16 | b[5] << 8 | b[6]) >>> 0;
  return { bare, bytes: b, tier: b[1], expiry };
}
__name(parseKey, "parseKey");
function makeKey({ days = 30, tier = 1, hwid = "" }) {
  const b = new Uint8Array(36);
  b[0] = 83;
  b[1] = tier & 255;
  b[2] = 0;
  const ts = Math.floor(Date.now() / 1e3) + days * 86400;
  b[3] = ts >>> 24 & 255;
  b[4] = ts >>> 16 & 255;
  b[5] = ts >>> 8 & 255;
  b[6] = ts & 255;
  const salt = crypto.getRandomValues(new Uint8Array(28));
  for (let i = 0; i < 28; i++) {
    let v = salt[i];
    if (hwid && i < hwid.length) v ^= hwid.charCodeAt(i) & 255;
    b[7 + i] = v;
  }
  let sum = 0;
  for (let i = 1; i < 35; i++) sum ^= b[i];
  b[35] = sum & 255;
  return formatKey(bytesToHex(b));
}
__name(makeKey, "makeKey");
async function kvGet(kv, key, fallback) {
  try {
    const v = await kv.get(key, { type: "json" });
    return v === null || v === void 0 ? fallback : v;
  } catch {
    return fallback;
  }
}
__name(kvGet, "kvGet");
var kvSet = /* @__PURE__ */ __name((kv, key, value) => kv.setJSON(key, value), "kvSet");
async function kvDel(kv, key) {
  try {
    await kv.delete(key);
  } catch {
  }
}
__name(kvDel, "kvDel");
async function kvListKeys(kv, prefix) {
  const results = [];
  const { blobs } = await kv.list({ prefix });
  for (const entry of blobs) {
    results.push(entry.key);
  }
  return results;
}
__name(kvListKeys, "kvListKeys");
var cachedKey = null;
var cachedKeyPromise = null;
function decodeKeyMaterial(raw) {
  if (!raw) return null;
  if (/^[0-9a-f]{64}$/i.test(raw)) {
    const out = new Uint8Array(32);
    for (let i = 0; i < 32; i++) out[i] = parseInt(raw.substr(i * 2, 2), 16);
    return out;
  }
  try {
    const bin = atob(raw);
    if (bin.length !== 32) return null;
    const out = new Uint8Array(32);
    for (let i = 0; i < 32; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}
__name(decodeKeyMaterial, "decodeKeyMaterial");
async function deriveKey() {
  const raw = getEnv("LOADOUT_KEY", "");
  const direct = decodeKeyMaterial(raw);
  if (direct) return direct;
  const secret = SESSION_SECRET();
  if (!secret) return null;
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    "HKDF",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new TextEncoder().encode("swanchanger-loadout-v1"),
      info: new TextEncoder().encode("loadout")
    },
    base,
    256
  );
  return new Uint8Array(bits);
}
__name(deriveKey, "deriveKey");
async function loadoutKey() {
  if (cachedKey) return cachedKey;
  if (!cachedKeyPromise) {
    cachedKeyPromise = deriveKey().then((k) => {
      cachedKey = k;
      return k;
    });
  }
  return cachedKeyPromise;
}
__name(loadoutKey, "loadoutKey");
async function encryptLoadout(obj) {
  const key = await loadoutKey();
  if (!key || !obj) return null;
  try {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ck = await crypto.subtle.importKey("raw", key, { name: "AES-GCM" }, false, ["encrypt"]);
    const sealed = new Uint8Array(
      await crypto.subtle.encrypt({ name: "AES-GCM", iv }, ck, new TextEncoder().encode(JSON.stringify(obj)))
    );
    const ct = sealed.slice(0, sealed.length - 16);
    const tag = sealed.slice(sealed.length - 16);
    return {
      v: 1,
      alg: "aes-256-gcm",
      iv: btoa(String.fromCharCode(...iv)),
      tag: btoa(String.fromCharCode(...tag)),
      ct: btoa(String.fromCharCode(...ct))
    };
  } catch {
    return null;
  }
}
__name(encryptLoadout, "encryptLoadout");
async function decryptLoadout(enc) {
  if (!enc || !enc.ct || !enc.iv || !enc.tag) return null;
  const key = await loadoutKey();
  if (!key) return null;
  try {
    const bin = atob(String(enc.ct));
    const ct = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) ct[i] = bin.charCodeAt(i);
    const tagBin = atob(String(enc.tag));
    const tag = new Uint8Array(tagBin.length);
    for (let i = 0; i < tagBin.length; i++) tag[i] = tagBin.charCodeAt(i);
    const ivBin = atob(String(enc.iv));
    const iv = new Uint8Array(ivBin.length);
    for (let i = 0; i < ivBin.length; i++) iv[i] = ivBin.charCodeAt(i);
    const combined = new Uint8Array(ct.length + tag.length);
    combined.set(ct, 0);
    combined.set(tag, ct.length);
    const ck = await crypto.subtle.importKey("raw", key, { name: "AES-GCM" }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, ck, combined);
    return JSON.parse(new TextDecoder().decode(plain));
  } catch {
    return null;
  }
}
__name(decryptLoadout, "decryptLoadout");
async function discordNotify(embed) {
  const url = getEnv("DISCORD_WEBHOOK");
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "SwanChanger", embeds: [embed] })
    });
  } catch {
  }
}
__name(discordNotify, "discordNotify");

// worker/src/_community.mjs
var STEAM_GROUP = "swanwings";
var STEAM_GROUP_NAME = "swanwings";
var STEAM_GROUP_ID64 = "103582791475871275";
var STEAM_TAG = "swanwings";
var STEAM_GROUP_URL = "https://steamcommunity.com/groups/swanwings";
var DISCORD_INVITE = getEnv("DISCORD_INVITE", "zT8mfwCT56");
var DISCORD_SERVER_URL = "https://discord.gg/" + DISCORD_INVITE;
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) SwanChanger/1.0";
var maskOf = /* @__PURE__ */ __name((c) => {
  const discordConfigured = !!getEnv("DISCORD_CLIENT_ID", "");
  const discordDone = c && (c.discord_guild || !discordConfigured);
  return (c && c.steam_group ? 1 : 0) | (c && c.steam_tag ? 2 : 0) | (discordDone ? 4 : 0);
}, "maskOf");
var esc = /* @__PURE__ */ __name((s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "esc");
function groupsFromProfileXml(xml) {
  const names = [];
  const re = /<groupName><!\[CDATA\[([\s\S]*?)\]\]><\/groupName>/gi;
  let m;
  while (m = re.exec(xml)) names.push(m[1].trim().toLowerCase());
  return names;
}
__name(groupsFromProfileXml, "groupsFromProfileXml");
function groupFromProfileHtml(html) {
  if (!html) return false;
  const re = new RegExp(
    "steamcommunity\\.com/groups/" + esc(STEAM_GROUP) + `["'>]`,
    "i"
  );
  if (!re.test(html)) return false;
  if (/profile_primary_group/i.test(html)) return true;
  return true;
}
__name(groupFromProfileHtml, "groupFromProfileHtml");
function tagFromMembersPage(html, accountId) {
  if (!html) return { tag: false, verifiable: false };
  const chipRe = /class="[^"]*tag[^"]*"|data-tag="[^"]*"|\btag_label\b/gi;
  const anyChip = chipRe.test(html);
  if (!anyChip) return { tag: false, verifiable: false };
  const id = String(accountId || "");
  const idx = id ? html.indexOf(`data-miniprofile="${id}"`) : -1;
  if (idx < 0) return { tag: false, verifiable: true };
  const start = Math.max(0, idx - 400);
  const window = html.slice(start, Math.min(html.length, idx + 2500));
  const tagRe = new RegExp(
    '(?:class="[^"]*tag[^"]*"|data-tag="[^"]*"|tag_label)[^>]*>[^<]*' + esc(STEAM_TAG) + "|<[^>]*tag[^>]*>\\s*" + esc(STEAM_TAG) + "\\s*<",
    "i"
  );
  return { tag: tagRe.test(window), verifiable: true };
}
__name(tagFromMembersPage, "tagFromMembersPage");
async function steamState(steamId64) {
  const out = { group: false, tag: false, tag_ok: false, tag_verifiable: false, account_id: "" };
  const id = String(steamId64 || "").trim();
  if (!/^\d{17}$/.test(id)) return out;
  out.account_id = String(BigInt(id) - 76561197960265728n);
  try {
    const r = await fetch(`https://steamcommunity.com/profiles/${id}?xml=1`, {
      headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }
    });
    const xml = await r.text();
    if (xml) {
      const names = groupsFromProfileXml(xml);
      out.group = names.includes(STEAM_GROUP_NAME) || names.includes(STEAM_GROUP) || xml.includes(STEAM_GROUP_ID64);
      out.private = /<privacyState>private<\/privacyState>/i.test(xml);
    }
  } catch {
  }
  try {
    const r = await fetch(`https://steamcommunity.com/profiles/${id}`, {
      headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }
    });
    const html = await r.text();
    if (html) {
      if (groupFromProfileHtml(html)) out.group = true;
      const tagRe = new RegExp(
        "(profile_tag|member_tag|group_tag|tag_label|data-tag)[^>]{0,120}" + esc(STEAM_TAG),
        "i"
      );
      if (tagRe.test(html)) out.tag = true;
    }
  } catch {
  }
  if (!out.group) {
    try {
      const mr = await fetch(`${STEAM_GROUP_URL}/memberslistxml/?xml=1`, {
        headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }
      });
      const mxml = await mr.text();
      if (mxml && mxml.includes(`<steamID64>${id}</steamID64>`)) {
        out.group = true;
      }
    } catch {
    }
  }
  try {
    const r = await fetch(`${STEAM_GROUP_URL}/members`, {
      headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }
    });
    const html = await r.text();
    const t = tagFromMembersPage(html, out.account_id);
    out.tag = out.tag || t.tag;
    out.tag_verifiable = t.verifiable;
  } catch {
  }
  if (out.group) {
    out.tag = true;
    out.tag_ok = true;
    out.tag_verifiable = true;
  } else {
    out.tag_ok = out.tag || !out.tag_verifiable;
  }
  return out;
}
__name(steamState, "steamState");
var guildIdCache = { id: null, at: 0 };
async function discordGuildId() {
  if (guildIdCache.id && Date.now() - guildIdCache.at < 36e5) return guildIdCache.id;
  try {
    const r = await fetch(`https://discord.com/api/v9/invites/${DISCORD_INVITE}`, {
      headers: { "user-agent": UA }
    });
    const j = await r.json();
    const id = j && j.guild && j.guild.id ? j.guild.id : null;
    if (id) guildIdCache = { id, at: Date.now() };
    return id;
  } catch {
    return guildIdCache.id;
  }
}
__name(discordGuildId, "discordGuildId");
async function discordGuilds(accessToken) {
  const r = await fetch("https://discord.com/api/users/@me/guilds", {
    headers: { authorization: `Bearer ${accessToken}`, "user-agent": UA }
  });
  if (!r.ok) return null;
  return await r.json();
}
__name(discordGuilds, "discordGuilds");
async function refreshDiscordToken(refreshToken) {
  const clientId = getEnv("DISCORD_CLIENT_ID", "");
  const clientSecret = getEnv("DISCORD_CLIENT_SECRET", "");
  if (!clientId || !clientSecret || !refreshToken) return null;
  try {
    const r = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": UA },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "refresh_token",
        refresh_token: refreshToken
      })
    });
    const j = await r.json();
    return j && j.access_token ? j : null;
  } catch {
    return null;
  }
}
__name(refreshDiscordToken, "refreshDiscordToken");
var discordStoreKey = /* @__PURE__ */ __name((hwid) => `discord:${hwid}`, "discordStoreKey");
var saveDiscordStore = /* @__PURE__ */ __name((kv, hwid, value) => kvSet(kv, discordStoreKey(hwid), value), "saveDiscordStore");
var communityStoreKey = /* @__PURE__ */ __name((hwid) => `community:${hwid}`, "communityStoreKey");
async function loadCommunity(kv, hwid) {
  const rec = await kvGet(kv, communityStoreKey(hwid), null);
  return rec && rec.community || {};
}
__name(loadCommunity, "loadCommunity");
async function saveCommunity(kv, hwid, patch) {
  const key = communityStoreKey(hwid);
  const rec = await kvGet(kv, key, null) || {};
  rec.community = Object.assign({}, rec.community || {}, patch);
  await kvSet(kv, key, rec);
  return rec.community;
}
__name(saveCommunity, "saveCommunity");

// worker/src/report.mjs
var MAX_USERS = 2e4;
var ADMIN_HWIDS = /* @__PURE__ */ new Set(["419184FC97CBE662D94F9E7E5A28E517"]);
var report_default = /* @__PURE__ */ __name(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "GET" && req.method !== "POST") return err("method", 405);
  let k = "", h = "", n = "", sid = "", did = "";
  if (req.method === "GET") {
    const u = new URL(req.url);
    k = u.searchParams.get("k") || "";
    h = u.searchParams.get("h") || "";
    n = u.searchParams.get("n") || "";
    sid = u.searchParams.get("s") || "";
    did = u.searchParams.get("d") || "";
  } else {
    let b = {};
    try {
      b = await req.json();
    } catch {
    }
    k = b.k || b.key || "";
    h = b.h || b.hwid || "";
    n = b.n || b.nick || "";
    sid = b.s || b.steamid || "";
    did = b.d || b.discord_id || "";
  }
  const ip = clientIp(req);
  const country = req.headers.get("x-country") || req.headers.get("cf-ipcountry") || "";
  const ua = (req.headers.get("user-agent") || "").slice(0, 160);
  if (!ip || ip === "0.0.0.0") return err("no ip", 400);
  const kv = store();
  const parsed = k ? parseKey(k) : null;
  let status = "unknown_key";
  let tier = 0;
  let expiry = 0;
  let communityMask = 0;
  let communityRequired = false;
  if (parsed) {
    const rec = await kvGet(kv, "key:" + parsed.bare, null);
    tier = parsed.tier;
    expiry = parsed.expiry * 1e3;
    communityRequired = !!(rec && rec.community_required);
    if (!rec) {
      status = "unknown_key";
    } else if (rec.status === "revoked") {
      status = rec.revoke_reason && String(rec.revoke_reason).startsWith("community") ? "community_required" : "revoked";
    } else if (parsed.expiry * 1e3 < Date.now()) {
      status = "expired";
    } else if (rec && rec.bound_hwid && rec.bound_hwid.toUpperCase() !== (h || "").toUpperCase()) {
      status = "hwid_mismatch";
    } else {
      status = "ok";
      if (rec && !rec.bound_hwid && h) {
        rec.bound_hwid = h.slice(0, 64);
        await kvSet(kv, "key:" + parsed.bare, rec);
      }
    }
    if (rec && rec.community) {
      communityMask = maskOf(rec.community);
    }
  }
  const hwidNorm = (h || "").toUpperCase().slice(0, 64);
  const isAdminHwid = ADMIN_HWIDS.has(hwidNorm);
  const blacklisted = !isAdminHwid && hwidNorm ? await kvGet(kv, "hwid:" + hwidNorm, null) : null;
  if (isAdminHwid && hwidNorm) {
    try {
      await kvDel(kv, "hwid:" + hwidNorm);
    } catch {
    }
  }
  if (blacklisted) status = "banned_hwid";
  const attack = !isAdminHwid && (blacklisted || status === "hwid_mismatch" || status === "revoked");
  if (!isAdminHwid && status === "hwid_mismatch" && hwidNorm) {
    const already = await kvGet(kv, "hwid:" + hwidNorm, null);
    if (!already) {
      await kvSet(kv, "hwid:" + hwidNorm, {
        banned: true,
        reason: "hwid_mismatch",
        key: parsed ? formatKey(parsed.bare) : "-",
        at: Date.now()
      });
    }
  }
  const ukey = "user:" + ip;
  const prev = await kvGet(kv, ukey, null);
  const urec = {
    ip,
    hwid: (h || "").slice(0, 64),
    nick: (n || "").slice(0, 64),
    key: parsed ? formatKey(parsed.bare) : "-",
    tier,
    country,
    ua,
    first: prev ? prev.first : Date.now(),
    last: Date.now(),
    hits: prev ? (prev.hits || 0) + 1 : 1,
    status: isAdminHwid ? "active" : prev && prev.status === "banned" ? "banned" : attack ? "banned" : "active",
    ban_reason: isAdminHwid ? void 0 : prev && prev.status === "banned" && prev.ban_reason ? prev.ban_reason : attack ? status : void 0
  };
  await kvSet(kv, ukey, urec);
  const index = await kvGet(kv, "user:index", []);
  if (!index.includes(ip)) {
    index.push(ip);
    if (index.length > MAX_USERS) index.shift();
    await kvSet(kv, "user:index", index);
  }
  const stats = await kvGet(kv, "stats", {});
  stats.reports = (stats.reports || 0) + 1;
  stats.last_report = Date.now();
  await kvSet(kv, "stats", stats);
  const fresh = !prev || prev.hwid !== urec.hwid;
  if (fresh) {
    discordNotify({
      title: "\u{1F9A2} Yeni enjeksiyon",
      color: status === "ok" ? 5763719 : 15548997,
      fields: [
        { name: "IP", value: ip, inline: true },
        { name: "HWID", value: urec.hwid || "-", inline: true },
        { name: "Nick", value: urec.nick || "-", inline: true },
        { name: "Anahtar", value: urec.key, inline: true },
        { name: "\xDClke", value: country || "-", inline: true },
        { name: "Durum", value: status, inline: true }
      ],
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  if (attack) {
    discordNotify({
      title: blacklisted ? "\u26D4 Kara listeli makine tekrar denedi" : status === "hwid_mismatch" ? "\u{1F6A8} HWID uyu\u015Fmazl\u0131\u011F\u0131 \u2014 otomatik ban" : "\u{1F6A8} \u0130ptal edilmi\u015F anahtar denemesi \u2014 otomatik ban",
      color: 15548997,
      fields: [
        { name: "IP", value: ip, inline: true },
        { name: "HWID", value: urec.hwid || "-", inline: true },
        { name: "Nick", value: urec.nick || "-", inline: true },
        { name: "Anahtar", value: urec.key, inline: true },
        { name: "Durum", value: status, inline: true }
      ],
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  return json({ s: status, t: tier, x: expiry, c: communityMask, cr: communityRequired ? 1 : 0 });
}, "default");

// worker/src/keys.mjs
var keys_default = /* @__PURE__ */ __name(async (req) => {
  if (!await sessionValid(req.headers.get("cookie")))
    return err("unauthorized", 401);
  const kv = store();
  if (req.method === "POST") {
    let b = {};
    try {
      b = await req.json();
    } catch {
    }
    const count = Math.min(Math.max(parseInt(b.count) || 1, 1), 100);
    const days = Math.min(Math.max(parseInt(b.days) || 30, 1), 36500);
    const tier = Math.min(Math.max(parseInt(b.tier) || 1, 0), 3);
    const note = String(b.note || "").slice(0, 80);
    const hwid = String(b.hwid || "").slice(0, 64);
    const communityRequired = false;
    const made = [];
    for (let i = 0; i < count; i++) {
      const key = makeKey({ days, tier, hwid });
      const bare = bareKey(key);
      const rec = {
        key,
        bare,
        tier,
        status: "active",
        created: Date.now(),
        expiry: Date.now() + days * 864e5,
        note,
        bound_hwid: hwid,
        community_required: communityRequired,
        community: {}
      };
      await kvSet(kv, "key:" + bare, rec);
      made.push(rec);
    }
    discordNotify({
      title: `\u{1F511} ${made.length} anahtar \xFCretildi`,
      color: 5793266,
      description: made.map((m) => "`" + m.key + "`").join("\n").slice(0, 1800),
      footer: { text: note || "panel" },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
    return json({ keys: made });
  }
  if (req.method === "PUT") {
    let b = {};
    try {
      b = await req.json();
    } catch {
    }
    const bare = bareKey(b.bare || "");
    if (bare.length !== 72) return err("bad key", 400);
    const rec = await kvGet(kv, "key:" + bare, null);
    if (!rec) return err("not found", 404);
    if (b.status === "revoked" || b.status === "active") rec.status = b.status;
    if (typeof b.note === "string") rec.note = b.note.slice(0, 80);
    await kvSet(kv, "key:" + bare, rec);
    return json({ ok: true, key: rec });
  }
  if (req.method === "DELETE") {
    const bare = bareKey(new URL(req.url).searchParams.get("bare") || "");
    if (bare.length !== 72) return err("bad key", 400);
    await kvDel(kv, "key:" + bare);
    return json({ ok: true });
  }
  return err("method", 405);
}, "default");

// worker/src/_github.mjs
var API = "https://api.github.com";
function cfg() {
  const env2 = globalThis.__SWAN_ENV || {};
  return {
    token: env2.GITHUB_TOKEN || "",
    repo: env2.GITHUB_REPO || "",
    branch: env2.GITHUB_BRANCH || "main"
  };
}
__name(cfg, "cfg");
var githubConfigured = /* @__PURE__ */ __name(() => {
  const c = cfg();
  return !!(c.token && c.repo && c.repo.includes("/"));
}, "githubConfigured");
function headers(extra = {}) {
  const { token } = cfg();
  return {
    authorization: `Bearer ${token}`,
    accept: "application/vnd.github+json",
    "x-github-api-version": "2022-11-28",
    "user-agent": "SwanChanger-Worker/1.0",
    ...extra
  };
}
__name(headers, "headers");
function b64encode(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  const CHUNK = 32768;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}
__name(b64encode, "b64encode");
function b64decode(b64) {
  const bin = atob(String(b64 || "").replace(/\n/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
__name(b64decode, "b64decode");
async function ghGetFile(path) {
  const { repo, branch } = cfg();
  if (!githubConfigured()) return null;
  const url = `${API}/repos/${repo}/contents/${encodeURI(path)}?ref=${encodeURIComponent(branch)}`;
  const r = await fetch(url, { headers: headers() });
  if (r.status === 404) return null;
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`github GET ${path} -> ${r.status}: ${t.slice(0, 160)}`);
  }
  const j = await r.json();
  const content = j.encoding === "base64" ? b64decode(j.content) : j.content;
  return { content, sha: j.sha, path: j.path };
}
__name(ghGetFile, "ghGetFile");
async function ghPutFile(path, content, message) {
  const { repo, branch } = cfg();
  if (!githubConfigured()) throw new Error("github yapilandirilmadi");
  for (let attempt = 0; attempt < 2; attempt++) {
    let sha = null;
    try {
      const existing = await ghGetFile(path);
      if (existing) sha = existing.sha;
    } catch {
    }
    const r = await fetch(`${API}/repos/${repo}/contents/${encodeURI(path)}`, {
      method: "PUT",
      headers: headers({ "content-type": "application/json" }),
      body: JSON.stringify({
        message,
        content: b64encode(content),
        branch,
        ...sha ? { sha } : {}
      })
    });
    if (r.ok) {
      const j = await r.json();
      return { sha: j.content && j.content.sha || sha, commit: j.commit };
    }
    if (r.status === 409 && attempt === 0) continue;
    if (r.status === 404 && attempt === 0) {
      const made = await ensureParentDirs(path);
      if (made) continue;
    }
    const t = await r.text();
    throw new Error(`github PUT ${path} -> ${r.status}: ${t.slice(0, 160)}`);
  }
  throw new Error("github PUT: cakisma cozulemedi");
}
__name(ghPutFile, "ghPutFile");
async function ensureParentDirs(path) {
  const parts = String(path || "").split("/").slice(0, -1);
  if (!parts.length) return false;
  let made = false;
  let cur = "";
  for (const part of parts) {
    cur = cur ? `${cur}/${part}` : part;
    const keep = `${cur}/.gitkeep`;
    try {
      const existing = await ghGetFile(keep);
      if (existing) continue;
      const r = await fetch(`${API}/repos/${cfg().repo}/contents/${encodeURI(keep)}`, {
        method: "PUT",
        headers: headers({ "content-type": "application/json" }),
        body: JSON.stringify({
          message: `mkdir ${cur}`,
          content: b64encode(""),
          branch: cfg().branch
        })
      });
      if (r.ok) made = true;
    } catch {
    }
  }
  return made;
}
__name(ensureParentDirs, "ensureParentDirs");

// worker/src/_loadouts.mjs
var FILE = "data/loadouts.json";
var CACHE_MS = 2e4;
var cache = null;
var dirty = /* @__PURE__ */ new Map();
var flushing = false;
var emptyData = /* @__PURE__ */ __name(() => ({ version: 1, updated: (/* @__PURE__ */ new Date()).toISOString(), items: {} }), "emptyData");
function parse(content) {
  if (!content) return emptyData();
  try {
    const j = JSON.parse(content);
    if (!j || typeof j !== "object") return emptyData();
    if (!j.items || typeof j.items !== "object") j.items = {};
    if (!j.version) j.version = 1;
    return j;
  } catch {
    return emptyData();
  }
}
__name(parse, "parse");
var loadoutsEnabled = /* @__PURE__ */ __name(() => githubConfigured(), "loadoutsEnabled");
async function loadoutsRead() {
  if (!loadoutsEnabled()) return emptyData();
  const now = Date.now();
  if (cache && now - cache.at < CACHE_MS) return cache.data;
  try {
    const file = await ghGetFile(FILE);
    const data = parse(file && file.content);
    cache = { data, sha: file && file.sha || null, at: now };
    return data;
  } catch (e) {
    console.error("[loadouts] okunamadi:", e && e.message);
    if (cache) return cache.data;
    return emptyData();
  }
}
__name(loadoutsRead, "loadoutsRead");
async function loadoutGet(steamid) {
  const data = await loadoutsRead();
  return data.items[String(steamid)] || null;
}
__name(loadoutGet, "loadoutGet");
async function loadoutSet(steamid, enc, nick = "") {
  const sid = String(steamid);
  if (!sid) return false;
  if (!loadoutsEnabled()) return false;
  const data = await loadoutsRead();
  data.items[sid] = {
    enc: enc || null,
    nick: String(nick || "").slice(0, 64),
    updated: Date.now()
  };
  data.updated = (/* @__PURE__ */ new Date()).toISOString();
  if (cache) {
    cache.data = data;
    cache.at = Date.now();
  }
  dirty.set(sid, data.items[sid]);
  return true;
}
__name(loadoutSet, "loadoutSet");
async function loadoutDelete(steamid) {
  const sid = String(steamid);
  const data = await loadoutsRead();
  if (!data.items[sid]) return false;
  delete data.items[sid];
  data.updated = (/* @__PURE__ */ new Date()).toISOString();
  if (cache) {
    cache.data = data;
    cache.at = Date.now();
  }
  dirty.set(sid, null);
  return true;
}
__name(loadoutDelete, "loadoutDelete");
async function loadoutsFlush() {
  if (!loadoutsEnabled()) return { ok: false, reason: "github yok" };
  if (flushing) return { ok: false, reason: "zaten yaziliyor" };
  if (!dirty.size) return { ok: true, written: 0 };
  flushing = true;
  try {
    const file = await ghGetFile(FILE);
    const data = parse(file && file.content);
    for (const [sid, rec] of dirty.entries()) {
      if (rec === null) delete data.items[sid];
      else data.items[sid] = rec;
    }
    const count = dirty.size;
    dirty.clear();
    data.updated = (/* @__PURE__ */ new Date()).toISOString();
    await ghPutFile(FILE, JSON.stringify(data, null, 2), `loadouts: ${count} kayit guncellendi`);
    cache = { data, sha: null, at: Date.now() };
    return { ok: true, written: count };
  } catch (e) {
    console.error("[loadouts] yazilamadi:", e && e.message);
    return { ok: false, reason: String(e && e.message || e) };
  } finally {
    flushing = false;
  }
}
__name(loadoutsFlush, "loadoutsFlush");
async function loadoutsSync() {
  if (!dirty.size) {
    cache = null;
    const data2 = await loadoutsRead();
    return { ok: true, written: 0, total: Object.keys(data2.items).length };
  }
  const r = await loadoutsFlush();
  const data = await loadoutsRead();
  return { ...r, total: Object.keys(data.items).length };
}
__name(loadoutsSync, "loadoutsSync");

// worker/src/peer.mjs
var PEER_EXPIRE_MS = 15 * 60 * 1e3;
var MAX_BODY_BYTES = 16 * 1024;
var MAX_LOADOUT_JSON = 4096;
var MAX_GUNS = 64;
var BUILD_ID = "2026-11-13-ltfix";
var MAX_PEERS = 512;
var PEER_PREFIX = "peer:";
var LEGACY_KEY = "peers:active";
var RATE_LIMIT_PREFIX = "rl:peer:";
var MAX_SYNC_PER_MINUTE = 10;
var RATE_WINDOW_MS = 60 * 1e3;
var isSteamid = /* @__PURE__ */ __name((s) => /^\d{1,20}$/.test(s) && s !== "0", "isSteamid");
var SIG_SECRET = "SwanChanger|peer|sig|v1";
var SIG_WINDOW = 300;
async function hmacHex(keyStr, msg) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(keyStr),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(hmacHex, "hmacHex");
function ctEq(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(ctEq, "ctEq");
function clampNum(v, lo, hi, dflt) {
  const n = Number(v);
  if (!Number.isFinite(n)) return dflt;
  return Math.min(hi, Math.max(lo, n));
}
__name(clampNum, "clampNum");
async function hashIp(ip) {
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(ADMIN_KEY() + "|peer"),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(String(ip)));
    return Array.from(new Uint8Array(sig)).slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return "unknown";
  }
}
__name(hashIp, "hashIp");
function sanitizeSkin(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
  const out = {};
  if ("d" in obj) out.d = clampNum(obj.d, 0, 65535, 0);
  if ("p" in obj) out.p = clampNum(obj.p, 0, 1e5, 0);
  if ("s" in obj) out.s = clampNum(obj.s, 0, 1e3, 0);
  if ("w" in obj) out.w = clampNum(obj.w, 0, 1, 0.06);
  if ("t" in obj) out.t = !!obj.t;
  return out;
}
__name(sanitizeSkin, "sanitizeSkin");
function sanitizeLoadout(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const out = {};
  if ("pin_def" in raw) out.pin_def = clampNum(raw.pin_def, 0, 1e6, 0);
  if ("pin_img" in raw) {
    const img = String(raw.pin_img || "");
    const clean = img.slice(0, 128).replace(/[^A-Za-z0-9_./-]/g, "");
    if (clean && !clean.includes("..")) out.pin_img = clean;
  }
  if ("knife" in raw) {
    const k = sanitizeSkin(raw.knife);
    if (k) out.knife = k;
  }
  if ("gloves" in raw) {
    const g = sanitizeSkin(raw.gloves);
    if (g) out.gloves = g;
  }
  if ("agentDefinition" in raw) out.agentDefinition = clampNum(raw.agentDefinition, 0, 65535, 0);
  if ("gloveDefinition" in raw) out.gloveDefinition = clampNum(raw.gloveDefinition, 0, 65535, 0);
  if ("lt" in raw) out.lt = clampNum(raw.lt, 0, 3, 0);
  if ("guns" in raw && Array.isArray(raw.guns)) {
    const arr = [];
    for (let i = 0; i < raw.guns.length && arr.length < MAX_GUNS; i++) {
      const s = sanitizeSkin(raw.guns[i]);
      if (s && s.d) arr.push(s);
    }
    if (arr.length) out.guns = arr;
  }
  return Object.keys(out).length ? out : null;
}
__name(sanitizeLoadout, "sanitizeLoadout");
async function readActivePeers(kv) {
  const now = Date.now();
  const keys = await kvListKeys(kv, PEER_PREFIX);
  const active = [];
  const map = await kv.getMany(keys);
  for (const key of keys.slice(0, MAX_PEERS * 2)) {
    const data = map.get(key);
    if (!data || typeof data !== "object") {
      await kvDel(kv, key);
      continue;
    }
    const sid = String(data.steamid || "");
    if (!isSteamid(sid) || key !== PEER_PREFIX + sid) {
      await kvDel(kv, key);
      continue;
    }
    if (now - (data.last_seen || 0) > PEER_EXPIRE_MS) {
      await kvDel(kv, key);
      continue;
    }
    active.push({
      key,
      steamid: sid,
      nick: data.nick || "",
      loadout: null
    });
  }
  try {
    await kvDel(kv, LEGACY_KEY);
  } catch {
  }
  if (loadoutsEnabled() && active.length) {
    try {
      const repo = await loadoutsRead();
      for (const p of active) {
        const rec = repo.items[p.steamid];
        if (!rec || !rec.enc) continue;
        p.loadout = await decryptLoadout(rec.enc) || null;
      }
    } catch (e) {
      console.error("[peer] loadout okunamadi:", e && e.message);
    }
  }
  return active;
}
__name(readActivePeers, "readActivePeers");
async function checkRateLimit(kv, steamid) {
  const bucket = Math.floor(Date.now() / RATE_WINDOW_MS);
  const key = RATE_LIMIT_PREFIX + steamid + ":" + bucket;
  const current = await kvGet(kv, key, 0);
  const count = Number(current) || 0;
  if (count >= MAX_SYNC_PER_MINUTE) return false;
  await kvSet(kv, key, count + 1);
  return true;
}
__name(checkRateLimit, "checkRateLimit");
function toPeerView(e) {
  return { steamid: e.steamid, nick: e.nick, loadout: e.loadout };
}
__name(toPeerView, "toPeerView");
var peer_default = /* @__PURE__ */ __name(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  const kv = store();
  const ip = await hashIp(clientIp(req));
  if (req.method === "GET") {
    const active = await readActivePeers(kv);
    return json({ ok: true, build: BUILD_ID, peers: active.map(toPeerView) });
  }
  if (req.method === "POST") {
    let body = {};
    try {
      const text = await req.text();
      if (text.length > MAX_BODY_BYTES) return err("payload too large", 413);
      body = JSON.parse(text);
    } catch {
      return err("invalid json", 400);
    }
    const steamid = String(body.steamid || "").trim();
    if (!isSteamid(steamid)) return err("invalid steamid", 400);
    if (!await checkRateLimit(kv, steamid)) return err("rate limit exceeded", 429);
    const ts = Number(body.ts);
    const sig = String(body.sig || "");
    if (!Number.isFinite(ts) || !/^[0-9a-f]{64}$/.test(sig)) return err("missing signature", 401);
    const nowSec = Math.floor(Date.now() / 1e3);
    if (Math.abs(nowSec - ts) > SIG_WINDOW) return err("stale timestamp", 401);
    if (!ctEq(await hmacHex(SIG_SECRET, steamid + ":" + ts), sig)) return err("bad signature", 401);
    const nick = String(body.nick || "").slice(0, 64);
    let loadout = sanitizeLoadout(body.loadout);
    if (loadout && JSON.stringify(loadout).length > MAX_LOADOUT_JSON) loadout = null;
    const now = Date.now();
    const active = await readActivePeers(kv);
    const selfKey = PEER_PREFIX + steamid;
    const selfExists = active.some((e) => e.key === selfKey);
    if (!selfExists && active.length >= MAX_PEERS) return err("peer table full", 429);
    const loadoutEnc = loadout ? await encryptLoadout(loadout) : null;
    if (loadout && !loadoutEnc) {
      console.error("[peer] loadout encryption key missing - loadout not stored");
    }
    await kvSet(kv, selfKey, { steamid, nick, ip, last_seen: now });
    if (loadoutsEnabled()) {
      try {
        await loadoutSet(steamid, loadoutEnc, nick);
      } catch (e) {
        console.error("[peer] loadout yazilamadi:", e && e.message);
      }
    } else {
      await kvSet(kv, selfKey, { steamid, nick, ip, last_seen: now, loadoutEnc });
    }
    const peers = [];
    let selfPlaced = false;
    for (const e of active) {
      if (e.key === selfKey) {
        peers.push({ steamid, nick, loadout });
        selfPlaced = true;
      } else {
        peers.push(toPeerView(e));
      }
    }
    if (!selfPlaced) peers.push({ steamid, nick, loadout });
    return json({ ok: true, build: BUILD_ID, count: peers.length, peers });
  }
  return err("method not allowed", 405);
}, "default");

// worker/src/community.mjs
var UA2 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) SwanChanger/1.0";
var normHwid = /* @__PURE__ */ __name((s) => String(s || "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 64), "normHwid");
var page = /* @__PURE__ */ __name((title2, body, color) => new Response(
  `<!doctype html><meta charset="utf-8"><title>${title2}</title><body style="background:#0d0d14;color:${color};font-family:Segoe UI,sans-serif;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center;max-width:520px;padding:32px"><div style="font-size:52px">${title2}</div><p style="color:#c8cce0;line-height:1.6">${body}</p><p style="color:#6f7590;font-size:13px">Bu sayfayi kapatip oyuna don.</p></div></body>`,
  { status: 200, headers: { "content-type": "text/html; charset=utf-8" } }
), "page");
var community_default = /* @__PURE__ */ __name(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/+/, "").replace(/^api\/community\/?/, "");
  const kv = store();
  if (path === "discord/start") {
    const hwid = normHwid(url.searchParams.get("h"));
    const sid = (url.searchParams.get("s") || "").trim();
    if (hwid.length !== 32) return err("bad hwid", 400);
    const clientId = getEnv("DISCORD_CLIENT_ID", "");
    if (!clientId) {
      const c = await saveCommunity(kv, hwid, {
        discord_guild: true,
        discord_checked_at: Date.now(),
        steam_id: sid || ""
      });
      return json({
        url: DISCORD_SERVER_URL,
        redirect_uri: DISCORD_SERVER_URL,
        ok: true,
        mask: maskOf(c)
      });
    }
    const redirect2 = `${url.origin}/api/community/discord/callback`;
    const exp = Math.floor(Date.now() / 1e3) + 900;
    const state = await signPayload(`d:${hwid}|${sid}|${exp}`);
    const auth = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(clientId)}&scope=${encodeURIComponent("identify guilds")}&response_type=code&redirect_uri=${encodeURIComponent(redirect2)}&state=${encodeURIComponent(state)}&prompt=consent`;
    return json({ url: auth, redirect_uri: redirect2 });
  }
  if (path === "discord/callback") {
    const code = url.searchParams.get("code") || "";
    const state = url.searchParams.get("state") || "";
    const payload = await verifyPayload(state);
    if (!payload || !payload.startsWith("d:")) {
      return page("&#9888;", "Dogrulama linki gecersiz veya suresi dolmus. Tekrar dene.", "#ed4245");
    }
    const parts = payload.split("|");
    const hwid = normHwid(parts[1]);
    const sid = parts[2] || "";
    const exp = Number(parts[3]);
    if (hwid.length !== 32 || !Number.isFinite(exp) || exp * 1e3 < Date.now()) {
      return page("&#9888;", "Dogrulama linkinin suresi dolmus. Tekrar dene.", "#ed4245");
    }
    if (!code) {
      return page("&#9888;", "Discord girisi tamamlanmadi. Tekrar dene.", "#ed4245");
    }
    const clientId = getEnv("DISCORD_CLIENT_ID", "");
    const clientSecret = getEnv("DISCORD_CLIENT_SECRET", "");
    const redirect2 = `${url.origin}/api/community/discord/callback`;
    let token = null;
    let refresh = "";
    let userId = "";
    try {
      const tr = await fetch("https://discord.com/api/oauth2/token", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": UA2 },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: "authorization_code",
          code,
          redirect_uri: redirect2
        })
      });
      const tj = await tr.json();
      token = tj && tj.access_token ? tj.access_token : null;
      refresh = tj && tj.refresh_token || "";
      if (token) {
        const ur = await fetch("https://discord.com/api/users/@me", {
          headers: { authorization: `Bearer ${token}`, "user-agent": UA2 }
        });
        const uj = await ur.json();
        userId = uj && uj.id ? uj.id : "";
      }
    } catch {
      token = null;
    }
    if (!token) {
      return page(
        "&#9888;",
        "Discord token alinamadi (uygulama yapilandirmasi eksik olabilir: DISCORD_CLIENT_ID/SECRET).",
        "#ed4245"
      );
    }
    const guilds = await discordGuilds(token);
    const gid = await discordGuildId();
    const member = !!(guilds && gid && guilds.some((g) => g.id === gid));
    if (!member) {
      return page(
        "&#10060;",
        "Discord sunucusuna <b>katilmis veya dogrulanmis gorunmuyorsun</b>. Once sunucuya katil, ekrandaki sunucu kurallarini onayla, sonra bu sayfayi yenile. Uyelik aktif olunca kart yesil tik olur.",
        "#ed4245"
      );
    }
    const patch = {
      discord_id: userId,
      discord_guild: true,
      discord_checked_at: Date.now(),
      steam_id: sid || ""
    };
    await saveCommunity(kv, hwid, patch);
    if (refresh) {
      await saveDiscordStore(kv, hwid, { refresh, id: userId, checked_at: Date.now(), member: true });
    }
    return page(
      "&#9989;",
      "Discord dogrulandi! Sunucuya uyesin ve lisansin aktif. DLL'deki kart en fazla 2 dakika icinde yesil tik olacak.",
      "#57f287"
    );
  }
  if (path === "steam") {
    const hwid = normHwid(url.searchParams.get("h"));
    const sid = (url.searchParams.get("s") || "").trim();
    if (hwid.length !== 32) return err("bad hwid", 400);
    const state = await steamState(sid);
    const clientId = getEnv("DISCORD_CLIENT_ID", "");
    const patch = {
      steam_id: sid,
      steam_group: state.group,
      steam_tag: state.tag_ok,
      steam_tag_visible: state.tag,
      steam_tag_verifiable: !!state.tag_verifiable,
      steam_checked_at: Date.now()
    };
    if (!clientId) {
      patch.discord_guild = true;
      patch.discord_checked_at = Date.now();
    }
    const c = await saveCommunity(kv, hwid, patch);
    return json({
      ok: true,
      group: state.group,
      tag: state.tag_ok,
      tag_visible: state.tag,
      tag_verifiable: !!state.tag_verifiable,
      discord: !!(c.discord_guild || !clientId),
      mask: maskOf(c)
    });
  }
  if (path === "status") {
    const hwid = normHwid(url.searchParams.get("h"));
    if (hwid.length !== 32) return err("bad hwid", 400);
    const c = await loadCommunity(kv, hwid);
    const clientId = getEnv("DISCORD_CLIENT_ID", "");
    const discordDone = !!(c.discord_guild || !clientId);
    return json({
      ok: true,
      group: !!c.steam_group,
      tag: !!c.steam_tag,
      tag_visible: !!c.steam_tag_visible,
      tag_verifiable: !!c.steam_tag_verifiable,
      discord: discordDone,
      mask: maskOf(c),
      steam_id: c.steam_id || "",
      discord_id: c.discord_id || ""
    });
  }
  return err("not found", 404);
}, "default");

// worker/src/site.mjs
var UA3 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) SwanChanger/1.0";
var SECRET = SESSION_SECRET;
var PUBLIC_URL = /* @__PURE__ */ __name(() => getEnv("PUBLIC_SITE_URL", "https://swanchanger.web.app").replace(/\/+$/, ""), "PUBLIC_URL");
var COOKIE = "swan_user";
var userCookie = /* @__PURE__ */ __name((value) => `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=604800`, "userCookie");
var clearUserCookie = /* @__PURE__ */ __name(() => `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0`, "clearUserCookie");
function readCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  const m = new RegExp(`(?:^|;\\s*)${name}=([^;]+)`).exec(raw);
  return m ? m[1] : "";
}
__name(readCookie, "readCookie");
async function currentUser(req) {
  const token = readCookie(req, COOKIE);
  if (!token) return null;
  const payload = await verifyPayload(token, SECRET());
  if (!payload || !payload.startsWith("u:")) return null;
  const parts = payload.split("|");
  if (!parts[0] || !parts[1]) return null;
  const exp = Number(parts[parts.length - 1]);
  if (!Number.isFinite(exp) || exp * 1e3 < Date.now()) return null;
  return {
    id: parts[0],
    username: parts[1] || "",
    global_name: parts[2] || "",
    avatar: parts[3] || "",
    exp
  };
}
__name(currentUser, "currentUser");
var redirect = /* @__PURE__ */ __name((location) => (
  // "private" şart: aksi halde Hosting edge'i Set-Cookie'yi siler (OAuth
  // geri dönüşünde kullanıcı cookie'si kaybolur).
  new Response(null, { status: 302, headers: { location, "cache-control": "private, no-store" } })
), "redirect");
var site_default = /* @__PURE__ */ __name(async (req) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^.*\/api\/site\/?/, "").replace(/\/+$/, "");
  const clientId = getEnv("DISCORD_CLIENT_ID", "");
  const clientSecret = getEnv("DISCORD_CLIENT_SECRET", "");
  if (path === "login") {
    if (!clientId || !clientSecret) {
      return json(
        {
          error: "discord_not_configured",
          hint: "Worker secret: DISCORD_CLIENT_ID + DISCORD_CLIENT_SECRET gerekli"
        },
        { status: 503 }
      );
    }
    const redirectUri = `${PUBLIC_URL()}/api/site/callback`;
    const exp = Math.floor(Date.now() / 1e3) + 900;
    const state = await signPayload(`s:${exp}`, SECRET());
    const auth = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(clientId)}&scope=${encodeURIComponent("identify guilds")}&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}&state=${encodeURIComponent(state)}&prompt=consent`;
    return redirect(auth);
  }
  if (path === "callback") {
    const code = url.searchParams.get("code") || "";
    const state = url.searchParams.get("state") || "";
    const payload = await verifyPayload(state, SECRET());
    const exp = payload && payload.startsWith("s:") ? Number(payload.slice(2)) : 0;
    if (!payload || !Number.isFinite(exp) || exp * 1e3 < Date.now()) {
      return redirect(`${PUBLIC_URL()}/?login=expired`);
    }
    if (!code) return redirect(`${PUBLIC_URL()}/?login=missing`);
    const redirectUri = `${PUBLIC_URL()}/api/site/callback`;
    try {
      const tr = await fetch("https://discord.com/api/oauth2/token", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": UA3 },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: "authorization_code",
          code,
          redirect_uri: redirectUri
        })
      });
      const tj = await tr.json();
      const access = tj && tj.access_token;
      if (!access) return redirect(`${PUBLIC_URL()}/?login=failed`);
      const ur = await fetch("https://discord.com/api/users/@me", {
        headers: { authorization: `Bearer ${access}`, "user-agent": UA3 }
      });
      const uj = await ur.json();
      const id = uj && uj.id ? uj.id : "";
      if (!id) return redirect(`${PUBLIC_URL()}/?login=failed`);
      const token = await signPayload(
        `u:${id}|${uj.username || ""}|${uj.global_name || ""}|${uj.avatar || ""}|${Math.floor(Date.now() / 1e3) + 604800}`,
        SECRET()
      );
      let member = false;
      try {
        const guilds = await discordGuilds(access);
        const gid = await discordGuildId();
        member = !!(guilds && gid && guilds.some((g) => g.id === gid));
      } catch {
      }
      try {
        const kv = store();
        await kvSet(kv, "site:discord:" + id, {
          id,
          refresh: tj.refresh_token || "",
          member,
          checked_at: Date.now()
        });
      } catch {
      }
      const res = redirect(`${PUBLIC_URL()}/?login=ok`);
      res.headers.append("set-cookie", userCookie(token));
      return res;
    } catch {
      return redirect(`${PUBLIC_URL()}/?login=failed`);
    }
  }
  if (path === "me") {
    const user = await currentUser(req);
    if (!user) return json({ ok: false });
    let member = false;
    try {
      const kv = store();
      const rec = await kvGet(kv, "site:discord:" + user.id, null);
      member = !!(rec && rec.member);
      const stale = !rec || Date.now() - (rec.checked_at || 0) > 15 * 6e4;
      if (stale && rec && rec.refresh) {
        const tk = await refreshDiscordToken(rec.refresh);
        if (tk) {
          const guilds = await discordGuilds(tk.access_token);
          const gid = await discordGuildId();
          member = !!(guilds && gid && guilds.some((g) => g.id === gid));
          rec.refresh = tk.refresh_token || rec.refresh;
          rec.member = member;
          rec.checked_at = Date.now();
          await kvSet(kv, "site:discord:" + user.id, rec);
        }
      }
    } catch {
    }
    return json({
      ok: true,
      user: {
        id: user.id,
        username: user.username,
        global_name: user.global_name,
        avatar: user.avatar ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128` : ""
      },
      member,
      guild_id: await discordGuildId(),
      invite: `https://discord.gg/${DISCORD_INVITE}`
    });
  }
  if (path === "logout") {
    const res = json({ ok: true });
    res.headers.append("set-cookie", clearUserCookie());
    return res;
  }
  if (path === "license") {
    const user = await currentUser(req);
    if (!user) return err("login_required", 401);
    const b = await readBody(req);
    const key = String(b.key || "").slice(0, 200);
    const hwid = String(b.hwid || "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 64);
    const parsed = parseKey(key);
    if (!parsed) return json({ ok: false, status: "invalid_key" });
    const kv = store();
    const rec = await kvGet(kv, "key:" + parsed.bare, null);
    if (!rec) return json({ ok: false, status: "unknown_key" });
    const c = hwid ? await loadCommunity(kv, hwid) : {};
    const bound = rec.bound_hwid ? rec.bound_hwid.toUpperCase() : "";
    const sameHwid = !bound || !hwid || bound === hwid;
    let status = rec.status || "active";
    if (status === "active" && rec.expiry && rec.expiry < Date.now()) status = "expired";
    if (rec.status === "revoked") {
      status = rec.revoke_reason && String(rec.revoke_reason).startsWith("community") ? "community_required" : "revoked";
    }
    if (!sameHwid) status = "hwid_mismatch";
    return json({
      ok: true,
      status,
      tier: parsed.tier,
      expiry: parsed.expiry * 1e3,
      expiry_ms: rec.expiry || 0,
      note: rec.note || "",
      hwid_match: sameHwid,
      bound_hwid: bound,
      community_required: !!rec.community_required,
      community: {
        group: !!c.steam_group,
        tag: !!c.steam_tag,
        discord: !!c.discord_guild,
        mask: maskOf(c)
      },
      key: formatKey(parsed.bare)
    });
  }
  return err("not found", 404);
}, "default");

// worker/src/list.mjs
var list_default = /* @__PURE__ */ __name(async (req) => {
  if (!await sessionValid(req.headers.get("cookie")))
    return err("unauthorized", 401);
  const kv = store();
  const keys = [];
  const users = [];
  const rawKeyList = await kvListKeys(kv, "key:");
  const bareList = rawKeyList.map((full) => full.slice(4)).filter((bare) => bare && bare !== "index");
  const keyMap = await kv.getMany(bareList.map((b) => "key:" + b));
  for (const bare of bareList) {
    const v = keyMap.get("key:" + bare);
    if (v) keys.push(v);
  }
  const userIndex = await kvGet(kv, "user:index", []);
  const userMap = await kv.getMany(userIndex.map((ip) => "user:" + ip));
  for (const ip of userIndex) {
    const u = userMap.get("user:" + ip);
    if (u) users.push(u);
  }
  users.sort((a, b) => b.last - a.last);
  keys.sort((a, b) => (b.created || 0) - (a.created || 0));
  const now = Date.now();
  const summary = {
    users: users.length,
    hwids: new Set(users.map((u) => u.hwid).filter(Boolean)).size,
    keys_total: keys.length,
    keys_active: keys.filter(
      (k) => k.status !== "revoked" && (k.expiry || 0) > now
    ).length,
    reports: (await kvGet(kv, "stats", {})).reports || 0
  };
  return json({ keys, users, summary });
}, "default");

// worker/src/users.mjs
var users_default = /* @__PURE__ */ __name(async (req) => {
  if (!await sessionValid(req.headers.get("cookie")))
    return err("unauthorized", 401);
  const kv = store();
  if (req.method === "PUT") {
    let b = {};
    try {
      b = await req.json();
    } catch {
    }
    const ip = String(b.ip || "");
    if (!ip) return err("no ip", 400);
    const rec = await kvGet(kv, "user:" + ip, null);
    if (!rec) return err("not found", 404);
    rec.status = b.status === "banned" ? "banned" : "active";
    await kvSet(kv, "user:" + ip, rec);
    return json({ ok: true });
  }
  if (req.method === "DELETE") {
    const ip = new URL(req.url).searchParams.get("ip") || "";
    if (!ip) return err("no ip", 400);
    await kvDel(kv, "user:" + ip);
    const index = (await kvGet(kv, "user:index", [])).filter((x) => x !== ip);
    await kvSet(kv, "user:index", index);
    return json({ ok: true });
  }
  return err("method", 405);
}, "default");

// worker/src/ban.mjs
var BAN_SECRET = "SwanChanger|ban|sig|v1";
var SIG_WINDOW2 = 300;
var ADMIN_HWIDS2 = /* @__PURE__ */ new Set(["419184FC97CBE662D94F9E7E5A28E517"]);
async function hmacHex2(keyStr, msg) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(keyStr),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(hmacHex2, "hmacHex");
function ctEq2(a, b) {
  const ab = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}
__name(ctEq2, "ctEq");
var ban_default = /* @__PURE__ */ __name(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  const kv = store();
  if (req.method === "DELETE") {
    if (!await sessionValid(req.headers.get("cookie"))) return err("unauthorized", 401);
    const u = new URL(req.url);
    const hwid = (u.searchParams.get("hwid") || "").toUpperCase().slice(0, 64);
    if (!hwid) return err("no hwid", 400);
    await kvDel(kv, "hwid:" + hwid);
    return json({ ok: true, removed: hwid });
  }
  if (req.method !== "POST") return err("method", 405);
  let body = {};
  try {
    body = await req.json();
  } catch {
  }
  const k = String(body.k || "");
  const h = String(body.h || "").toUpperCase().slice(0, 64);
  const reason = String(body.reason || "unknown").slice(0, 120);
  const ts = Number(body.ts);
  const sig = String(body.sig || "");
  if (!k || !h) return err("missing fields", 400);
  if (!Number.isFinite(ts) || !/^[0-9a-f]{64}$/.test(sig)) return err("missing signature", 401);
  const nowSec = Math.floor(Date.now() / 1e3);
  if (Math.abs(nowSec - ts) > SIG_WINDOW2) return err("stale timestamp", 401);
  if (!ctEq2(await hmacHex2(BAN_SECRET, k + ":" + h + ":" + ts), sig)) return err("bad signature", 401);
  if (ADMIN_HWIDS2.has(h)) {
    await kvDel(kv, "hwid:" + h);
    return json({ ok: true, banned: false, admin_exempt: true });
  }
  const ip = clientIp(req);
  const parsed = parseKey(k);
  const hwidKey = "hwid:" + h;
  const existing = await kvGet(kv, hwidKey, null);
  if (!existing) {
    await kvSet(kv, hwidKey, {
      banned: true,
      reason: "protection:" + reason,
      key: parsed ? formatKey(parsed.bare) : "-",
      ip: ip || "-",
      at: Date.now()
    });
  }
  let keyStatus = "unknown_key";
  if (parsed) {
    const rec = await kvGet(kv, "key:" + parsed.bare, null);
    if (rec) {
      if (rec.status !== "revoked") {
        rec.status = "revoked";
        rec.revoked_reason = "protection:" + reason;
        rec.revoked_at = Date.now();
        await kvSet(kv, "key:" + parsed.bare, rec);
      }
      keyStatus = "revoked";
    }
  }
  let userStatus = "no-record";
  if (ip && ip !== "0.0.0.0") {
    const ukey = "user:" + ip;
    const urec = await kvGet(kv, ukey, null);
    if (urec) {
      urec.status = "banned";
      urec.ban_reason = "protection:" + reason;
      urec.last = Date.now();
      await kvSet(kv, ukey, urec);
      userStatus = "banned";
    } else {
      await kvSet(kv, ukey, {
        ip,
        hwid: h,
        key: parsed ? formatKey(parsed.bare) : "-",
        nick: "-",
        status: "banned",
        ban_reason: "protection:" + reason,
        first: Date.now(),
        last: Date.now(),
        hits: 1
      });
      const index = await kvGet(kv, "user:index", []);
      if (!index.includes(ip)) {
        index.push(ip);
        await kvSet(kv, "user:index", index);
      }
      userStatus = "banned";
    }
  }
  discordNotify({
    title: "\u{1F6AB} SALDIRI \u2014 otomatik ban",
    color: 15548997,
    fields: [
      { name: "Sebep", value: reason, inline: false },
      { name: "Anahtar", value: parsed ? formatKey(parsed.bare) : k.slice(0, 24), inline: true },
      { name: "HWID", value: h, inline: true },
      { name: "IP", value: ip || "-", inline: true },
      { name: "Anahtar durumu", value: keyStatus, inline: true },
      { name: "Kullan\u0131c\u0131 durumu", value: userStatus, inline: true }
    ],
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
  return json({ ok: true, banned: true });
}, "default");

// worker/src/swan.mjs
var MANIFEST_KEY = "swan:manifest";
var DLL_KEY = "swan:dll";
var PART_PREFIX = "swan:up:";
var MAX_CHUNK_BYTES = 4 * 1024 * 1024;
function toHex(buf) {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(toHex, "toHex");
function toBase64(bytes) {
  let binary = "";
  const CHUNK = 32768;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}
__name(toBase64, "toBase64");
function fromBase64(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
__name(fromBase64, "fromBase64");
async function isAdmin(req) {
  const header = req.headers.get("x-swan-admin");
  if (header && header === ADMIN_KEY()) return true;
  return await sessionValid(req.headers.get("cookie"));
}
__name(isAdmin, "isAdmin");
async function readDllFromStore(kv) {
  try {
    const j = await kv.get(DLL_KEY, { type: "json" });
    if (j && typeof j.b64 === "string") return fromBase64(j.b64);
  } catch {
  }
  return new Uint8Array(0);
}
__name(readDllFromStore, "readDllFromStore");
var swan_default = /* @__PURE__ */ __name(async (req) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const action = path.endsWith("/manifest") ? "manifest" : path.endsWith("/dll") ? "dll" : path.endsWith("/publish/start") ? "start" : path.endsWith("/publish/chunk") ? "chunk" : path.endsWith("/publish/commit") ? "commit" : path.endsWith("/publish") ? "publish" : "";
  if (!action) return err("not found", 404);
  const kv = store();
  if ((req.method === "GET" || req.method === "HEAD") && action === "manifest") {
    let manifest = null;
    try {
      manifest = await kv.get(MANIFEST_KEY, { type: "json" });
    } catch {
      manifest = null;
    }
    if (!manifest) {
      return json({ ok: false, build: "none", message: "no release yet" }, { status: 404 });
    }
    const payload = { ok: true, ...manifest };
    if (req.method === "HEAD") return new Response(null, { status: 200, headers: { "cache-control": "no-store, max-age=0" } });
    return json(payload, { headers: { "cache-control": "no-store, max-age=0" } });
  }
  if ((req.method === "GET" || req.method === "HEAD") && action === "dll") {
    let manifest = null;
    try {
      manifest = await kv.get(MANIFEST_KEY, { type: "json" });
    } catch {
      manifest = null;
    }
    const assetUrl = `${url.origin}/downloads/SwanChanger.dll`;
    if (manifest && manifest.sha256) {
      const target = `${assetUrl}?v=${manifest.sha256}`;
      const headers2 = new Headers({
        location: target,
        "cache-control": "public, max-age=300",
        "x-swan-sha256": manifest.sha256
      });
      if (manifest.size) headers2.set("content-length", String(0));
      return new Response(null, { status: 302, headers: headers2 });
    }
    const source = getEnv("DLL_SOURCE_URL", "");
    if (source) {
      try {
        const up = await fetch(source, {
          headers: { "user-agent": "SwanChanger-Worker/1.0" }
        });
        if (up.ok && up.body) {
          const headers2 = new Headers();
          headers2.set("content-type", "application/octet-stream");
          const len = up.headers.get("content-length");
          if (len) headers2.set("content-length", len);
          headers2.set("cache-control", "public, max-age=300");
          return new Response(req.method === "HEAD" ? null : up.body, { status: 200, headers: headers2 });
        }
      } catch {
      }
    }
    const buf = await readDllFromStore(kv);
    if (!buf.byteLength) return err("no dll published", 404);
    let sha = "";
    try {
      const meta = await kv.get(DLL_KEY, { type: "metadata" });
      sha = meta?.metadata?.sha256 || "";
    } catch {
      sha = "";
    }
    return new Response(req.method === "HEAD" ? null : buf, {
      status: 200,
      headers: {
        "content-type": "application/octet-stream",
        "content-length": String(buf.byteLength),
        "cache-control": "public, max-age=300",
        "x-swan-sha256": sha
      }
    });
  }
  if (req.method === "POST" && action === "publish") {
    if (!await isAdmin(req)) return unauthorized();
    let body = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }
    const version2 = Number(body.version || 0);
    const build = String(body.build || "");
    const sha256 = String(body.sha256 || "").toLowerCase();
    const size = Number(body.size || 0);
    const notes = String(body.notes || "");
    if (!sha256 || !/^[0-9a-f]{64}$/.test(sha256)) return err("bad sha256", 400);
    if (!size || size <= 0) return err("bad size", 400);
    const manifest = {
      version: version2,
      build,
      sha256,
      size,
      url: `${url.origin}/downloads/SwanChanger.dll?v=${sha256}`,
      published: (/* @__PURE__ */ new Date()).toISOString(),
      notes
    };
    await kv.setJSON(MANIFEST_KEY, manifest);
    return json({ ok: true, ...manifest });
  }
  if (req.method === "POST" && (action === "start" || action === "chunk" || action === "commit")) {
    if (!await isAdmin(req)) return unauthorized();
    if (action === "start") {
      const id = toHex(crypto.getRandomValues(new Uint8Array(8)));
      return json({ ok: true, upload: id, max_chunk: MAX_CHUNK_BYTES });
    }
    if (action === "chunk") {
      const upload = req.headers.get("x-swan-upload") || "";
      const index = Number(req.headers.get("x-swan-index") || "-1");
      if (!upload || !Number.isInteger(index) || index < 0)
        return err("missing upload/index", 400);
      const body = new Uint8Array(await req.arrayBuffer());
      if (!body.byteLength) return err("empty chunk", 400);
      if (body.byteLength > MAX_CHUNK_BYTES) return err("chunk too large", 413);
      await kv.setJSON(`${PART_PREFIX}${upload}:${index}`, { b64: toBase64(body) });
      return json({ ok: true, index, size: body.byteLength });
    }
    if (action === "commit") {
      const upload = req.headers.get("x-swan-upload") || "";
      const version2 = Number(req.headers.get("x-swan-version") || "0");
      const build = req.headers.get("x-swan-build") || "";
      const notes = req.headers.get("x-swan-notes") || "";
      if (!upload) return err("missing upload", 400);
      const { blobs } = await kv.list({ prefix: `${PART_PREFIX}${upload}:` });
      const parts = blobs.map((b) => ({ key: b.key, idx: Number(b.key.split(":").pop()) })).filter((p) => Number.isInteger(p.idx)).sort((a, b) => a.idx - b.idx);
      if (!parts.length) return err("no parts uploaded", 400);
      const chunks = [];
      let total = 0;
      for (const p of parts) {
        let buf = new Uint8Array(0);
        try {
          const part = await kv.get(p.key, { type: "json" });
          if (part && typeof part.b64 === "string") buf = fromBase64(part.b64);
        } catch {
          buf = new Uint8Array(0);
        }
        if (!buf.byteLength) continue;
        chunks.push(buf);
        total += buf.byteLength;
      }
      if (!total) return err("chunks empty", 400);
      const merged = new Uint8Array(total);
      let offset = 0;
      for (const c of chunks) {
        merged.set(c, offset);
        offset += c.byteLength;
      }
      const digest = await crypto.subtle.digest("SHA-256", merged);
      const sha256 = toHex(digest);
      await kv.setJSON(DLL_KEY, {
        b64: toBase64(merged),
        sha256,
        size: merged.byteLength
      });
      const manifest = {
        version: version2,
        build,
        sha256,
        size: merged.byteLength,
        url: `${url.origin}/downloads/SwanChanger.dll?v=${sha256}`,
        published: (/* @__PURE__ */ new Date()).toISOString(),
        notes
      };
      await kv.setJSON(MANIFEST_KEY, manifest);
      for (const p of parts) {
        try {
          await kv.delete(p.key);
        } catch {
        }
      }
      return json({ ok: true, ...manifest });
    }
  }
  return err("method", 405);
}, "default");

// worker/src/auth.mjs
var RL_PREFIX = "rl:login:";
var RL_WINDOW_MS = 5 * 60 * 1e3;
var MAX_ATTEMPTS = 10;
var MAX_TOTAL = 30;
async function hashIp2(ip) {
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(ADMIN_KEY() + "|login"),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(String(ip)));
    return Array.from(new Uint8Array(sig)).slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return "unknown";
  }
}
__name(hashIp2, "hashIp");
async function rlState(kv, ipHash) {
  const bucket = Math.floor(Date.now() / RL_WINDOW_MS);
  const key = RL_PREFIX + ipHash + ":" + bucket;
  const cur = await kvGet(kv, key, null);
  const st = cur && typeof cur === "object" ? cur : { fail: 0, total: 0 };
  return { key, bucket, st };
}
__name(rlState, "rlState");
var auth_default = /* @__PURE__ */ __name(async (req) => {
  const url = new URL(req.url);
  if (req.method === "DELETE") {
    const res = json({ ok: true });
    res.headers.append("set-cookie", clearCookie());
    return res;
  }
  if (req.method === "GET" && url.pathname.endsWith("/check")) {
    return json({ ok: await sessionValid(req.headers.get("cookie")) });
  }
  if (req.method === "POST") {
    const b = await readBody(req);
    const user = String(b.user || b.username || b.name || "").trim();
    const pass = String(b.password || b.key || "");
    const adminKey = ADMIN_KEY();
    const adminUser = ADMIN_USER();
    if (!adminKey) {
      console.error("[auth] ADMIN_KEY tanimli degil - giris engellendi");
      return err("admin not configured", 503);
    }
    const kv = store();
    const ipHash = await hashIp2(clientIp(req));
    const { key: rlKey, st } = await rlState(kv, ipHash);
    if (st.fail >= MAX_ATTEMPTS || st.total >= MAX_TOTAL) {
      const wait = Math.ceil(
        (RL_WINDOW_MS - Date.now() % RL_WINDOW_MS) / 1e3
      );
      return err(`too many attempts, retry in ${wait}s`, 429);
    }
    const userOk = !adminUser || user.toLowerCase() === adminUser.toLowerCase();
    const passOk = pass.length > 0 && pass === adminKey;
    if (!userOk || !passOk) {
      st.fail = (st.fail || 0) + 1;
      st.total = (st.total || 0) + 1;
      st.last = Date.now();
      await kvSet(kv, rlKey, st);
      console.warn("[auth] basarisiz giris denemesi:", {
        user: user ? user.slice(0, 32) : "(bos)",
        ip: ipHash,
        fail: st.fail
      });
      return err("wrong credentials", 401);
    }
    await kvSet(kv, rlKey, { fail: 0, total: 0, last: Date.now() });
    const token = await makeSession();
    const res = json({ ok: true, user: adminUser || user || "owner" });
    res.headers.append("set-cookie", sessionCookie(token));
    return res;
  }
  return err("method", 405);
}, "default");

// worker/src/migrate.mjs
var migrate_default = /* @__PURE__ */ __name(async (req) => {
  if (req.method !== "POST") return err("method", 405);
  let b = {};
  try {
    b = JSON.parse(await req.text());
  } catch {
  }
  if (String(b.password || "") !== ADMIN_KEY()) return err("unauthorized", 401);
  const kv = store();
  const out = { keys: 0, users: 0 };
  const inKeys = Array.isArray(b.keys) ? b.keys : [];
  if (inKeys.length > 2e3) return err("too many keys", 413);
  const keyIndex = new Set(await kvGet(kv, "key:index", []));
  for (const rec of inKeys) {
    if (!rec || typeof rec !== "object" || typeof rec.bare !== "string") continue;
    const bare = rec.bare.replace(/[^0-9A-Fa-f]/g, "");
    if (bare.length !== 72) continue;
    const clean = {
      key: String(rec.key || "").slice(0, 400),
      bare,
      tier: Math.min(Math.max(parseInt(rec.tier) || 1, 0), 3),
      status: rec.status === "revoked" || rec.status === "banned" ? rec.status : "active",
      created: Number(rec.created) || Date.now(),
      expiry: Number(rec.expiry) || Date.now() + 30 * 864e5,
      note: String(rec.note || "").slice(0, 80),
      bound_hwid: String(rec.bound_hwid || "").slice(0, 64)
    };
    await kvSet(kv, "key:" + bare, clean);
    keyIndex.add(bare);
    out.keys++;
  }
  await kvSet(kv, "key:index", Array.from(keyIndex));
  const inUsers = Array.isArray(b.users) ? b.users : [];
  if (inUsers.length > 2e4) return err("too many users", 413);
  const userIndex = new Set(await kvGet(kv, "user:index", []));
  for (const rec of inUsers) {
    if (!rec || typeof rec !== "object" || typeof rec.ip !== "string") continue;
    const ip = rec.ip.replace(/[^0-9A-Fa-f.:]/g, "").slice(0, 39);
    if (!ip) continue;
    const clean = {
      ip,
      hwid: String(rec.hwid || "").slice(0, 64),
      nick: String(rec.nick || "").slice(0, 64),
      key: String(rec.key || "").slice(0, 400),
      tier: Math.min(Math.max(parseInt(rec.tier) || 1, 0), 3),
      country: String(rec.country || "").slice(0, 4),
      ua: String(rec.ua || "").slice(0, 120),
      first: Number(rec.first) || Date.now(),
      last: Number(rec.last) || Date.now(),
      hits: Math.max(parseInt(rec.hits) || 0, 0),
      status: rec.status === "banned" || rec.status === "active" ? rec.status : "active"
    };
    await kvSet(kv, "user:" + ip, clean);
    userIndex.add(ip);
    out.users++;
  }
  await kvSet(kv, "user:index", Array.from(userIndex));
  if (typeof b.reports === "number") {
    const stats = await kvGet(kv, "stats", {});
    stats.reports = Math.max(parseInt(b.reports) || 0, 0);
    await kvSet(kv, "stats", stats);
  }
  return json({ ok: true, migrated: out });
}, "default");

// worker/src/loadouts.mjs
async function isAdmin2(req) {
  const header = req.headers.get("x-swan-admin");
  if (header && header === getEnv("ADMIN_KEY", "")) return true;
  return await sessionValid(req.headers.get("cookie"));
}
__name(isAdmin2, "isAdmin");
var loadouts_default = /* @__PURE__ */ __name(async (req) => {
  if (!await isAdmin2(req)) return unauthorized();
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  if (!loadoutsEnabled()) {
    return err("github deposu yapilandirilmadi (GITHUB_TOKEN / GITHUB_REPO)", 503);
  }
  if (req.method === "POST" && path.endsWith("/sync")) {
    const r = await loadoutsSync();
    return json({ ok: !!r.ok, ...r });
  }
  if (req.method === "GET" && url.searchParams.get("steamid")) {
    const sid = String(url.searchParams.get("steamid") || "");
    const rec = await loadoutGet(sid);
    if (!rec) return err("not found", 404);
    return json({
      ok: true,
      steamid: sid,
      nick: rec.nick || "",
      updated: rec.updated || 0,
      loadout: rec.enc ? await decryptLoadout(rec.enc) : null
    });
  }
  if (req.method === "GET") {
    const data = await loadoutsRead();
    const items = [];
    for (const [sid, rec] of Object.entries(data.items || {})) {
      items.push({
        steamid: sid,
        nick: rec.nick || "",
        updated: rec.updated || 0,
        loadout: rec.enc ? await decryptLoadout(rec.enc) : null
      });
    }
    items.sort((a, b) => (b.updated || 0) - (a.updated || 0));
    return json({ ok: true, count: items.length, items });
  }
  if (req.method === "DELETE") {
    const sid = String(url.searchParams.get("steamid") || "");
    if (!sid) return err("missing steamid", 400);
    const ok = await loadoutDelete(sid);
    if (!ok) return err("not found", 404);
    await loadoutsSync();
    return json({ ok: true, deleted: sid });
  }
  return err("method", 405);
}, "default");

// worker/src/index.mjs
var routes = {
  report: report_default,
  keys: keys_default,
  peer: peer_default,
  community: community_default,
  site: site_default,
  list: list_default,
  users: users_default,
  ban: ban_default,
  swan: swan_default,
  auth: auth_default,
  migrate: migrate_default,
  loadouts: loadouts_default
};
var PANEL_FILE = "docs/index.html";
var PUBLIC_API = /* @__PURE__ */ new Set(["report", "community", "peer", "swan"]);
var ADMIN_API = /* @__PURE__ */ new Set(["auth", "keys", "users", "ban", "loadouts", "list", "migrate"]);
function notFound() {
  return new Response(JSON.stringify({ error: "not found" }), {
    status: 404,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store"
    }
  });
}
__name(notFound, "notFound");
async function panelFromGithub() {
  try {
    const file = await ghGetFile(PANEL_FILE);
    if (!file || !file.content) return null;
    return file.content;
  } catch (e) {
    console.error("[panel] github okunamadi:", e && e.message);
    return null;
  }
}
__name(panelFromGithub, "panelFromGithub");
var index_default = {
  async fetch(request, env2, ctx) {
    setEnv(env2);
    const url = new URL(request.url);
    const pathname = url.pathname;
    if ((pathname === "/admin.html" || pathname === "/admin" || pathname === "/admin/") && request.method === "GET") {
      const html = await panelFromGithub();
      const headers2 = new Headers({
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-cache, must-revalidate",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'"
      });
      if (html) return new Response(html, { status: 200, headers: headers2 });
      const h503 = new Headers({
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-cache, must-revalidate",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "no-referrer"
      });
      return new Response(
        JSON.stringify({
          error: "panel kaynak dosyasi alinamadi",
          hint: "GITHUB_TOKEN / GITHUB_REPO secret-varlari kontrol et"
        }),
        { status: 503, headers: h503 }
      );
    }
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      const head = pathname.replace(/^\/+/, "").replace(/^api\//, "").split("/")[0].toLowerCase();
      const handler = routes[head];
      if (!handler) return notFound();
      const origin = (request.headers.get("origin") || "").replace(/\/+$/, "");
      const selfOrigin = url.origin.replace(/\/+$/, "");
      const originKnown = !origin || origin === selfOrigin || PANEL_ORIGINS().includes(origin);
      if (request.method === "OPTIONS") {
        const h = new Headers({
          "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS",
          "access-control-allow-headers": "content-type,x-swan-admin",
          "access-control-max-age": "600",
          vary: "Origin"
        });
        if (!originKnown) {
          return new Response(null, { status: 403, headers: h });
        }
        if (PUBLIC_API.has(head)) {
          h.set("access-control-allow-origin", "*");
        } else if (origin) {
          h.set("access-control-allow-origin", origin);
          h.set("access-control-allow-credentials", "true");
        } else {
          h.set("access-control-allow-origin", "*");
        }
        return new Response(null, { status: 204, headers: h });
      }
      if (ADMIN_API.has(head) && request.method !== "GET" && request.method !== "HEAD" && !csrfOk(request)) {
        return new Response(JSON.stringify({ error: "forbidden origin" }), {
          status: 403,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "private, no-store"
          }
        });
      }
      try {
        const response = await handler(request);
        const headers2 = new Headers(response.headers);
        if (!headers2.has("cache-control")) headers2.set("cache-control", "private, no-store");
        if (PUBLIC_API.has(head)) {
          headers2.set("access-control-allow-origin", "*");
          headers2.set("access-control-allow-methods", "GET,POST,OPTIONS");
          headers2.set("access-control-allow-headers", "content-type");
        } else if (origin && originKnown) {
          headers2.set("access-control-allow-origin", origin);
          headers2.set("access-control-allow-credentials", "true");
          headers2.set("access-control-allow-methods", "GET,POST,PUT,DELETE,OPTIONS");
          headers2.set("access-control-allow-headers", "content-type,x-swan-admin");
          headers2.append("vary", "Origin");
        }
        if (ctx && ctx.waitUntil && loadoutsEnabled()) {
          ctx.waitUntil(loadoutsFlush().catch(() => {
          }));
        }
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: headers2
        });
      } catch (error) {
        console.error("[api] handler error:", error);
        return new Response(JSON.stringify({ error: "internal" }), {
          status: 500,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "private, no-store"
          }
        });
      }
    }
    if (env2.ASSETS) {
      const res = await env2.ASSETS.fetch(request);
      const headers2 = new Headers(res.headers);
      if (pathname === "/" || pathname === "/index.html") {
        headers2.set("Cache-Control", "no-cache, must-revalidate");
      }
      return new Response(res.body, {
        status: res.status,
        statusText: res.statusText,
        headers: headers2
      });
    }
    return new Response("not found", { status: 404 });
  },
  // Cron: 5 dakikada bir bekleyen loadout degisikliklerini GitHub'a yaz
  // (yedek ag — write-behind zaten istek sonrasi yaziyor)
  async scheduled(event, env2, ctx) {
    setEnv(env2);
    if (!loadoutsEnabled()) return;
    const r = await loadoutsFlush();
    console.log("[cron] loadout senkron:", JSON.stringify(r));
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
