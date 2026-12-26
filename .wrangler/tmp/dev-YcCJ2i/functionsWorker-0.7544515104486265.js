var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/pages-oLxP5a/functionsWorker-0.7544515104486265.mjs
import { Writable } from "node:stream";
import { EventEmitter } from "node:events";
var __create = Object.create;
var __defProp2 = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var __esm = /* @__PURE__ */ __name((fn, res, err) => /* @__PURE__ */ __name(function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
}, "__init"), "__esm");
var __commonJS = /* @__PURE__ */ __name((cb, mod5) => /* @__PURE__ */ __name(function __require() {
  try {
    return mod5 || (0, cb[__getOwnPropNames(cb)[0]])((mod5 = { exports: {} }).exports, mod5), mod5.exports;
  } catch (e) {
    throw mod5 = 0, e;
  }
}, "__require"), "__commonJS");
var __copyProps = /* @__PURE__ */ __name((to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
}, "__copyProps");
var __toESM = /* @__PURE__ */ __name((mod5, isNodeMode, target) => (target = mod5 != null ? __create(__getProtoOf(mod5)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod5 || !mod5.__esModule ? __defProp2(target, "default", { value: mod5, enumerable: true }) : target,
  mod5
)), "__toESM");
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name2(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");
var init_utils = __esm({
  "../../tools/node_modules/unenv/dist/runtime/_internal/utils.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name2(createNotImplementedError, "createNotImplementedError");
    __name2(notImplemented, "notImplemented");
    __name2(notImplementedClass, "notImplementedClass");
  }
});
var _timeOrigin;
var _performanceNow;
var nodeTiming;
var PerformanceEntry;
var PerformanceMark;
var PerformanceMeasure;
var PerformanceResourceTiming;
var PerformanceObserverEntryList;
var Performance;
var PerformanceObserver;
var performance;
var init_performance = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
    _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
    nodeTiming = {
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
    PerformanceEntry = class {
      static {
        __name(this, "PerformanceEntry");
      }
      static {
        __name2(this, "PerformanceEntry");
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
    PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
      static {
        __name(this, "PerformanceMark2");
      }
      static {
        __name2(this, "PerformanceMark");
      }
      entryType = "mark";
      constructor() {
        super(...arguments);
      }
      get duration() {
        return 0;
      }
    };
    PerformanceMeasure = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceMeasure");
      }
      static {
        __name2(this, "PerformanceMeasure");
      }
      entryType = "measure";
    };
    PerformanceResourceTiming = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceResourceTiming");
      }
      static {
        __name2(this, "PerformanceResourceTiming");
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
    PerformanceObserverEntryList = class {
      static {
        __name(this, "PerformanceObserverEntryList");
      }
      static {
        __name2(this, "PerformanceObserverEntryList");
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
    Performance = class {
      static {
        __name(this, "Performance");
      }
      static {
        __name2(this, "Performance");
      }
      __unenv__ = true;
      timeOrigin = _timeOrigin;
      eventCounts = /* @__PURE__ */ new Map();
      _entries = [];
      _resourceTimingBufferSize = 0;
      navigation = void 0;
      timing = void 0;
      timerify(_fn, _options) {
        throw /* @__PURE__ */ createNotImplementedError("Performance.timerify");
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
        throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
      }
      removeEventListener(type, listener, options) {
        throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
      }
      dispatchEvent(event) {
        throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
      }
      toJSON() {
        return this;
      }
    };
    PerformanceObserver = class {
      static {
        __name(this, "PerformanceObserver");
      }
      static {
        __name2(this, "PerformanceObserver");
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
        throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
      }
      observe(options) {
        throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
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
    performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
  }
});
var init_perf_hooks = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/perf_hooks.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_performance();
  }
});
var init_performance2 = __esm({
  "../../tools/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs"() {
    init_perf_hooks();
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
  }
});
var noop_default;
var init_noop = __esm({
  "../../tools/node_modules/unenv/dist/runtime/mock/noop.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    noop_default = Object.assign(() => {
    }, { __unenv__: true });
  }
});
var _console;
var _ignoreErrors;
var _stderr;
var _stdout;
var log;
var info;
var trace;
var debug;
var table;
var error;
var warn;
var createTask;
var clear;
var count;
var countReset;
var dir;
var dirxml;
var group;
var groupEnd;
var groupCollapsed;
var profile;
var profileEnd;
var time;
var timeEnd;
var timeLog;
var timeStamp;
var Console;
var _times;
var _stdoutErrorHandler;
var _stderrErrorHandler;
var init_console = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/console.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_noop();
    init_utils();
    _console = globalThis.console;
    _ignoreErrors = true;
    _stderr = new Writable();
    _stdout = new Writable();
    log = _console?.log ?? noop_default;
    info = _console?.info ?? log;
    trace = _console?.trace ?? info;
    debug = _console?.debug ?? log;
    table = _console?.table ?? log;
    error = _console?.error ?? log;
    warn = _console?.warn ?? error;
    createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
    clear = _console?.clear ?? noop_default;
    count = _console?.count ?? noop_default;
    countReset = _console?.countReset ?? noop_default;
    dir = _console?.dir ?? noop_default;
    dirxml = _console?.dirxml ?? noop_default;
    group = _console?.group ?? noop_default;
    groupEnd = _console?.groupEnd ?? noop_default;
    groupCollapsed = _console?.groupCollapsed ?? noop_default;
    profile = _console?.profile ?? noop_default;
    profileEnd = _console?.profileEnd ?? noop_default;
    time = _console?.time ?? noop_default;
    timeEnd = _console?.timeEnd ?? noop_default;
    timeLog = _console?.timeLog ?? noop_default;
    timeStamp = _console?.timeStamp ?? noop_default;
    Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
    _times = /* @__PURE__ */ new Map();
    _stdoutErrorHandler = noop_default;
    _stderrErrorHandler = noop_default;
  }
});
var workerdConsole;
var assert;
var clear2;
var context;
var count2;
var countReset2;
var createTask2;
var debug2;
var dir2;
var dirxml2;
var error2;
var group2;
var groupCollapsed2;
var groupEnd2;
var info2;
var log2;
var profile2;
var profileEnd2;
var table2;
var time2;
var timeEnd2;
var timeLog2;
var timeStamp2;
var trace2;
var warn2;
var console_default;
var init_console2 = __esm({
  "../../tools/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_console();
    workerdConsole = globalThis["console"];
    ({
      assert,
      clear: clear2,
      context: (
        // @ts-expect-error undocumented public API
        context
      ),
      count: count2,
      countReset: countReset2,
      createTask: (
        // @ts-expect-error undocumented public API
        createTask2
      ),
      debug: debug2,
      dir: dir2,
      dirxml: dirxml2,
      error: error2,
      group: group2,
      groupCollapsed: groupCollapsed2,
      groupEnd: groupEnd2,
      info: info2,
      log: log2,
      profile: profile2,
      profileEnd: profileEnd2,
      table: table2,
      time: time2,
      timeEnd: timeEnd2,
      timeLog: timeLog2,
      timeStamp: timeStamp2,
      trace: trace2,
      warn: warn2
    } = workerdConsole);
    Object.assign(workerdConsole, {
      Console,
      _ignoreErrors,
      _stderr,
      _stderrErrorHandler,
      _stdout,
      _stdoutErrorHandler,
      _times
    });
    console_default = workerdConsole;
  }
});
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console = __esm({
  "../../tools/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console"() {
    init_console2();
    globalThis.console = console_default;
  }
});
var hrtime;
var init_hrtime = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function hrtime2(startTime) {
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
    }, "hrtime2"), "hrtime"), { bigint: /* @__PURE__ */ __name2(/* @__PURE__ */ __name(function bigint() {
      return BigInt(Date.now() * 1e6);
    }, "bigint"), "bigint") });
  }
});
var ReadStream;
var init_read_stream = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    ReadStream = class {
      static {
        __name(this, "ReadStream");
      }
      static {
        __name2(this, "ReadStream");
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
  }
});
var WriteStream;
var init_write_stream = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    WriteStream = class {
      static {
        __name(this, "WriteStream");
      }
      static {
        __name2(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      clearLine(dir3, callback) {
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
      hasColors(count3, env2) {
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
  }
});
var init_tty = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/tty.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_read_stream();
    init_write_stream();
  }
});
var NODE_VERSION;
var init_node_version = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    NODE_VERSION = "22.14.0";
  }
});
var Process;
var init_process = __esm({
  "../../tools/node_modules/unenv/dist/runtime/node/internal/process/process.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_tty();
    init_utils();
    init_node_version();
    Process = class _Process extends EventEmitter {
      static {
        __name(this, "_Process");
      }
      static {
        __name2(this, "Process");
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
        throw /* @__PURE__ */ createNotImplementedError("process.umask");
      }
      getBuiltinModule() {
        return void 0;
      }
      getActiveResourcesInfo() {
        throw /* @__PURE__ */ createNotImplementedError("process.getActiveResourcesInfo");
      }
      exit() {
        throw /* @__PURE__ */ createNotImplementedError("process.exit");
      }
      reallyExit() {
        throw /* @__PURE__ */ createNotImplementedError("process.reallyExit");
      }
      kill() {
        throw /* @__PURE__ */ createNotImplementedError("process.kill");
      }
      abort() {
        throw /* @__PURE__ */ createNotImplementedError("process.abort");
      }
      dlopen() {
        throw /* @__PURE__ */ createNotImplementedError("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw /* @__PURE__ */ createNotImplementedError("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw /* @__PURE__ */ createNotImplementedError("process.loadEnvFile");
      }
      disconnect() {
        throw /* @__PURE__ */ createNotImplementedError("process.disconnect");
      }
      cpuUsage() {
        throw /* @__PURE__ */ createNotImplementedError("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw /* @__PURE__ */ createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw /* @__PURE__ */ createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw /* @__PURE__ */ createNotImplementedError("process.initgroups");
      }
      openStdin() {
        throw /* @__PURE__ */ createNotImplementedError("process.openStdin");
      }
      assert() {
        throw /* @__PURE__ */ createNotImplementedError("process.assert");
      }
      binding() {
        throw /* @__PURE__ */ createNotImplementedError("process.binding");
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
      }), { rss: /* @__PURE__ */ __name2(() => 0, "rss") });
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
  }
});
var globalProcess;
var getBuiltinModule;
var workerdProcess;
var unenvProcess;
var exit;
var features;
var platform;
var _channel;
var _debugEnd;
var _debugProcess;
var _disconnect;
var _events;
var _eventsCount;
var _exiting;
var _fatalException;
var _getActiveHandles;
var _getActiveRequests;
var _handleQueue;
var _kill;
var _linkedBinding;
var _maxListeners;
var _pendingMessage;
var _preload_modules;
var _rawDebug;
var _send;
var _startProfilerIdleNotifier;
var _stopProfilerIdleNotifier;
var _tickCallback;
var abort;
var addListener;
var allowedNodeEnvironmentFlags;
var arch;
var argv;
var argv0;
var assert2;
var availableMemory;
var binding;
var channel;
var chdir;
var config;
var connected;
var constrainedMemory;
var cpuUsage;
var cwd;
var debugPort;
var disconnect;
var dlopen;
var domain;
var emit;
var emitWarning;
var env;
var eventNames;
var execArgv;
var execPath;
var exitCode;
var finalization;
var getActiveResourcesInfo;
var getegid;
var geteuid;
var getgid;
var getgroups;
var getMaxListeners;
var getuid;
var hasUncaughtExceptionCaptureCallback;
var hrtime3;
var initgroups;
var kill;
var listenerCount;
var listeners;
var loadEnvFile;
var mainModule;
var memoryUsage;
var moduleLoadList;
var nextTick;
var off;
var on;
var once;
var openStdin;
var permission;
var pid;
var ppid;
var prependListener;
var prependOnceListener;
var rawListeners;
var reallyExit;
var ref;
var release;
var removeAllListeners;
var removeListener;
var report;
var resourceUsage;
var send;
var setegid;
var seteuid;
var setgid;
var setgroups;
var setMaxListeners;
var setSourceMapsEnabled;
var setuid;
var setUncaughtExceptionCaptureCallback;
var sourceMapsEnabled;
var stderr;
var stdin;
var stdout;
var throwDeprecation;
var title;
var traceDeprecation;
var umask;
var unref;
var uptime;
var version;
var versions;
var _process;
var process_default;
var init_process2 = __esm({
  "../../tools/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_hrtime();
    init_process();
    globalProcess = globalThis["process"];
    getBuiltinModule = globalProcess.getBuiltinModule;
    workerdProcess = getBuiltinModule("node:process");
    unenvProcess = new Process({
      env: globalProcess.env,
      hrtime,
      // `nextTick` is available from workerd process v1
      nextTick: workerdProcess.nextTick
    });
    ({ exit, features, platform } = workerdProcess);
    ({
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
      assert: assert2,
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
    } = unenvProcess);
    _process = {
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
      assert: assert2,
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
    process_default = _process;
  }
});
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process = __esm({
  "../../tools/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process"() {
    init_process2();
    globalThis.process = process_default;
  }
});
var require_schema = __commonJS({
  "../db/schema.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var SCHEMA_VERSION = 3;
    var STATEMENTS = [
      `CREATE EXTENSION IF NOT EXISTS pgcrypto`,
      `CREATE TABLE IF NOT EXISTS meta (key text PRIMARY KEY, value jsonb NOT NULL)`,
      `CREATE SEQUENCE IF NOT EXISTS order_seq START 1001`,
      // ---------- system ----------
      `CREATE TABLE IF NOT EXISTS roles (id text PRIMARY KEY, name text NOT NULL, perms jsonb NOT NULL DEFAULT '[]', builtin boolean NOT NULL DEFAULT false, created timestamptz NOT NULL DEFAULT now())`,
      `CREATE TABLE IF NOT EXISTS admin_users (email text PRIMARY KEY, name text NOT NULL DEFAULT '', role text NOT NULL DEFAULT 'read_only', extra_perms jsonb NOT NULL DEFAULT '[]', pw jsonb, active boolean NOT NULL DEFAULT true, created timestamptz NOT NULL DEFAULT now())`,
      `CREATE TABLE IF NOT EXISTS sessions (sid text PRIMARY KEY, email text NOT NULL, created timestamptz NOT NULL DEFAULT now(), seen timestamptz NOT NULL DEFAULT now(), expires timestamptz NOT NULL, ua text, ip text)`,
      `CREATE INDEX IF NOT EXISTS sessions_email ON sessions(email)`,
      `CREATE TABLE IF NOT EXISTS login_attempts (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), email text, ip text, ok boolean NOT NULL)`,
      `CREATE INDEX IF NOT EXISTS login_attempts_at ON login_attempts(at DESC)`,
      `CREATE TABLE IF NOT EXISTS rate_limits (key text PRIMARY KEY, count int NOT NULL, reset_at timestamptz NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS audit_logs (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), actor text, action text NOT NULL, entity text, entity_id text, before jsonb, after jsonb, ip text)`,
      `CREATE INDEX IF NOT EXISTS audit_at ON audit_logs(at DESC)`,
      // ---------- catalog / inventory ----------
      // المنتجات في قاعدة البيانات: تعديل السعر أو البيانات بيظهر فوراً من غير إعادة نشر. الصور ملفات خارج القاعدة (مسارات بس).
      `CREATE TABLE IF NOT EXISTS products (id text PRIMARY KEY, code text, name text NOT NULL, type text NOT NULL DEFAULT '', colors jsonb NOT NULL DEFAULT '[]', price numeric, compare_price numeric, note text, images jsonb NOT NULL DEFAULT '[]', video text, attrs jsonb NOT NULL DEFAULT '{}', is_new boolean NOT NULL DEFAULT false, sold_out boolean NOT NULL DEFAULT false, hidden boolean NOT NULL DEFAULT false, free_size boolean NOT NULL DEFAULT false, archived boolean NOT NULL DEFAULT false, sort int NOT NULL DEFAULT 0, external_ref text, created timestamptz NOT NULL DEFAULT now(), updated timestamptz NOT NULL DEFAULT now())`,
      `CREATE INDEX IF NOT EXISTS products_sort ON products(sort, id)`,
      `CREATE UNIQUE INDEX IF NOT EXISTS products_code ON products(code) WHERE code IS NOT NULL AND code <> ''`,
      `CREATE TABLE IF NOT EXISTS variants (sku text PRIMARY KEY, product_id text NOT NULL, color text NOT NULL DEFAULT '', size text NOT NULL DEFAULT '', barcode text, tracked boolean NOT NULL DEFAULT false, on_hand int NOT NULL DEFAULT 0, reserved int NOT NULL DEFAULT 0, min_stock int NOT NULL DEFAULT 0, price numeric, active boolean NOT NULL DEFAULT true, external_ref text, updated timestamptz NOT NULL DEFAULT now(), CHECK (reserved >= 0))`,
      `CREATE INDEX IF NOT EXISTS variants_product ON variants(product_id)`,
      `CREATE TABLE IF NOT EXISTS inventory_movements (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), sku text NOT NULL, type text NOT NULL, qty int NOT NULL, on_hand_after int, reserved_after int, order_id bigint, return_id bigint, note text, actor text)`,
      `CREATE INDEX IF NOT EXISTS movements_sku ON inventory_movements(sku, at DESC)`,
      // ---------- sales ----------
      `CREATE TABLE IF NOT EXISTS customers (phone text PRIMARY KEY, name text NOT NULL DEFAULT '', gov text, addresses jsonb NOT NULL DEFAULT '[]', tags jsonb NOT NULL DEFAULT '[]', note text, blocked boolean NOT NULL DEFAULT false, first_at timestamptz NOT NULL DEFAULT now(), last_at timestamptz NOT NULL DEFAULT now())`,
      `CREATE TABLE IF NOT EXISTS orders (id bigint PRIMARY KEY, created timestamptz NOT NULL DEFAULT now(), updated timestamptz NOT NULL DEFAULT now(), status text NOT NULL DEFAULT 'new', channel text NOT NULL DEFAULT 'website', customer_phone text, customer jsonb NOT NULL DEFAULT '{}', sub numeric NOT NULL DEFAULT 0, discount numeric NOT NULL DEFAULT 0, coupon text, shipping numeric, total numeric NOT NULL DEFAULT 0, has_ask boolean NOT NULL DEFAULT false, pay_method text, reservation text NOT NULL DEFAULT 'none', reserve_until timestamptz, company text, tracking text, shipped_at timestamptz, delivered_at timestamptz, cod_amount numeric, collected_amount numeric NOT NULL DEFAULT 0, collected_at timestamptz, remitted_amount numeric NOT NULL DEFAULT 0, remitted_at timestamptz, courier_fee numeric NOT NULL DEFAULT 0, return_fee numeric NOT NULL DEFAULT 0, cancel_reason text, note text, wa_opened_at timestamptz, idem_key text UNIQUE, external_ref text, src_detail jsonb)`,
      `CREATE INDEX IF NOT EXISTS orders_created ON orders(created DESC)`,
      `CREATE INDEX IF NOT EXISTS orders_status ON orders(status)`,
      `CREATE INDEX IF NOT EXISTS orders_phone ON orders(customer_phone)`,
      `CREATE TABLE IF NOT EXISTS order_items (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE, product_id text, sku text, ptype text, name text NOT NULL, code text, image text, color text, size text, age text, qty int NOT NULL CHECK (qty > 0), price numeric)`,
      `CREATE INDEX IF NOT EXISTS order_items_order ON order_items(order_id)`,
      `CREATE TABLE IF NOT EXISTS order_history (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE, at timestamptz NOT NULL DEFAULT now(), status text, actor text, note text)`,
      `CREATE INDEX IF NOT EXISTS order_history_order ON order_history(order_id)`,
      `CREATE TABLE IF NOT EXISTS returns (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id), created timestamptz NOT NULL DEFAULT now(), type text NOT NULL DEFAULT 'return', items jsonb NOT NULL DEFAULT '[]', reason text, condition text, restock boolean NOT NULL DEFAULT true, refund_method text, refund_amount numeric NOT NULL DEFAULT 0, price_diff numeric NOT NULL DEFAULT 0, shipping_cost numeric NOT NULL DEFAULT 0, status text NOT NULL DEFAULT 'requested', approved_by text, note text, stock_done boolean NOT NULL DEFAULT false, history jsonb NOT NULL DEFAULT '[]')`,
      // ---------- marketing ----------
      `CREATE TABLE IF NOT EXISTS coupons (code text PRIMARY KEY, type text NOT NULL DEFAULT 'percent', value numeric NOT NULL DEFAULT 0, min_total numeric NOT NULL DEFAULT 0, max_uses int NOT NULL DEFAULT 0, used int NOT NULL DEFAULT 0, starts date, expires date, free_shipping boolean NOT NULL DEFAULT false, scope jsonb NOT NULL DEFAULT '{}', active boolean NOT NULL DEFAULT true, created timestamptz NOT NULL DEFAULT now())`,
      `CREATE TABLE IF NOT EXISTS reviews (id text PRIMARY KEY, product_id text, name text NOT NULL, phone text, rating int NOT NULL CHECK (rating BETWEEN 1 AND 5), text text NOT NULL, status text NOT NULL DEFAULT 'pending', verified boolean NOT NULL DEFAULT false, order_id bigint, reply text, created timestamptz NOT NULL DEFAULT now())`,
      // v2: عروض اشتري X واحصلي على Y، سقف الخصم، مرة واحدة لكل عميلة، وبيانات المشرف
      `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS buy_qty int NOT NULL DEFAULT 0`,
      `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS get_qty int NOT NULL DEFAULT 0`,
      `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS max_groups int NOT NULL DEFAULT 0`,
      `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS max_discount numeric NOT NULL DEFAULT 0`,
      `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS once_per_customer boolean NOT NULL DEFAULT false`,
      `ALTER TABLE admin_users ADD COLUMN IF NOT EXISTS phone text`,
      `ALTER TABLE customers ADD COLUMN IF NOT EXISTS emails jsonb NOT NULL DEFAULT '[]'`,
      // v3: الجلسات بقت متخزنة كـ hash والباسوردات bcrypt — أي جلسة/باسورد بالشكل القديم بيتلغي
      `DELETE FROM sessions WHERE length(sid) <> 64`,
      `UPDATE admin_users SET active = false WHERE pw IS NOT NULL AND coalesce(pw->>'alg', '') <> 'bcrypt'`,
      `DELETE FROM meta WHERE key = 'owner_pw' AND coalesce(value->>'alg', '') <> 'bcrypt'`,
      `CREATE INDEX IF NOT EXISTS login_attempts_email ON login_attempts(email, at DESC)`,
      // ---------- atomic order placement ----------
      // بيحجز المخزون المتابع جوه نفس العملية: لو طلبين جم على آخر قطعة، التاني بيترفض ومفيش حاجة بتتسجل.
      `CREATE OR REPLACE FUNCTION place_order(p jsonb) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE oid bigint; it jsonb; v record; tracked_any boolean := false; c jsonb := p->'customer';
BEGIN
  IF coalesce(p->>'idem','') <> '' THEN
    SELECT id INTO oid FROM orders WHERE idem_key = p->>'idem';
    IF FOUND THEN RETURN jsonb_build_object('id', oid, 'duplicate', true); END IF;
  END IF;
  IF coalesce(p->>'coupon','') <> '' THEN
    UPDATE coupons SET used = used + 1 WHERE code = p->>'coupon' AND active AND (max_uses = 0 OR used < max_uses);
    IF NOT FOUND THEN RAISE EXCEPTION 'COUPON_EXHAUSTED'; END IF;
  END IF;
  oid := nextval('order_seq');
  INSERT INTO orders(id, status, channel, customer_phone, customer, sub, discount, coupon, shipping, total, has_ask, pay_method, cod_amount, idem_key, src_detail, reserve_until)
  VALUES (oid, 'new', p->>'channel', c->>'phone', c, (p->>'sub')::numeric, (p->>'discount')::numeric, nullif(p->>'coupon',''), (p->>'shipping')::numeric, (p->>'total')::numeric, (p->>'has_ask')::boolean, c->>'pay',
          CASE WHEN c->>'pay' ILIKE '%\u0627\u0633\u062A\u0644\u0627\u0645%' THEN (p->>'total')::numeric ELSE 0 END, nullif(p->>'idem',''), p->'src_detail', now() + make_interval(hours => coalesce((p->>'reserve_hours')::int, 48)));
  FOR it IN SELECT * FROM jsonb_array_elements(p->'items') LOOP
    INSERT INTO order_items(order_id, product_id, sku, ptype, name, code, image, color, size, age, qty, price)
    VALUES (oid, it->>'product_id', it->>'sku', it->>'ptype', it->>'name', it->>'code', it->>'image', it->>'color', it->>'size', it->>'age', (it->>'qty')::int, (it->>'price')::numeric);
    UPDATE variants SET reserved = reserved + (it->>'qty')::int, updated = now()
      WHERE sku = it->>'sku' AND tracked AND active RETURNING on_hand, reserved INTO v;
    IF FOUND THEN
      IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it->>'sku'; END IF;
      tracked_any := true;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it->>'sku', 'reserve', (it->>'qty')::int, v.on_hand, v.reserved, oid, 'system');
    END IF;
  END LOOP;
  UPDATE orders SET reservation = CASE WHEN tracked_any THEN 'held' ELSE 'none' END WHERE id = oid;
  INSERT INTO order_history(order_id, status, actor) VALUES (oid, 'new', coalesce(p->>'actor', '\u0627\u0644\u0639\u0645\u064A\u0644\u0629'));
  INSERT INTO customers(phone, name, gov, addresses) VALUES (c->>'phone', coalesce(c->>'name',''), c->>'gov', jsonb_build_array(jsonb_build_object('gov', c->>'gov', 'addr', c->>'addr')))
  ON CONFLICT (phone) DO UPDATE SET name = excluded.name, gov = excluded.gov, last_at = now(),
    addresses = CASE WHEN customers.addresses @> excluded.addresses THEN customers.addresses ELSE customers.addresses || excluded.addresses END;
  RETURN jsonb_build_object('id', oid, 'duplicate', false);
END $$`,
      // ---------- inventory effects of status changes ----------
      // held/fixed = محجوز، deducted = اتخصم من الرصيد، released = الحجز اتفك.
      `CREATE OR REPLACE FUNCTION order_stock(oid bigint, action text, actor text) RETURNS text LANGUAGE plpgsql AS $$
DECLARE o record; it record; v record; res text;
BEGIN
  SELECT * INTO o FROM orders WHERE id = oid FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_FOUND'; END IF;
  res := o.reservation;
  IF action = 'release' AND res IN ('held','fixed') THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET reserved = greatest(reserved - it.q, 0), updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'release', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'released';
  ELSIF action = 'fix' AND res = 'held' THEN res := 'fixed';
  ELSIF action = 'fix' AND res = 'released' THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET reserved = reserved + it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it.sku; END IF;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'reserve', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'fixed';
  ELSIF action = 'deduct' AND res IN ('held','fixed','released','none') THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      IF res IN ('held','fixed') THEN
        UPDATE variants SET on_hand = on_hand - it.q, reserved = greatest(reserved - it.q, 0), updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      ELSE
        UPDATE variants SET on_hand = on_hand - it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
        IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it.sku; END IF;
      END IF;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'sale', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'deducted';
  ELSIF action = 'restock' AND res = 'deducted' THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET on_hand = on_hand + it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor, note) VALUES (it.sku, 'cancel_return', it.q, v.on_hand, v.reserved, oid, actor, '\u0625\u0644\u063A\u0627\u0621 \u0628\u0639\u062F \u0627\u0644\u0634\u062D\u0646');
    END LOOP; res := 'restocked';
  END IF;
  UPDATE orders SET reservation = res, updated = now() WHERE id = oid;
  RETURN res;
END $$`,
      // ---------- manual stock movement (opening balance, add, damage, count adjustment) ----------
      `CREATE OR REPLACE FUNCTION stock_move(p_sku text, p_type text, p_qty int, p_note text, p_actor text) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE v record;
BEGIN
  IF p_type = 'opening' OR p_type = 'count' THEN
    UPDATE variants SET on_hand = p_qty, tracked = true, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSIF p_type IN ('add','return') THEN
    UPDATE variants SET on_hand = on_hand + p_qty, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSIF p_type = 'damage' THEN
    UPDATE variants SET on_hand = on_hand - p_qty, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSE RAISE EXCEPTION 'BAD_TYPE'; END IF;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_FOUND'; END IF;
  IF v.on_hand < 0 THEN RAISE EXCEPTION 'NEGATIVE_STOCK'; END IF;
  INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, note, actor) VALUES (p_sku, p_type, p_qty, v.on_hand, v.reserved, p_note, p_actor);
  RETURN jsonb_build_object('on_hand', v.on_hand, 'reserved', v.reserved);
END $$`,
      // ---------- release expired reservations (orders still unconfirmed after reserve_until) ----------
      `CREATE OR REPLACE FUNCTION release_expired() RETURNS int LANGUAGE plpgsql AS $$
DECLARE r record; n int := 0;
BEGIN
  FOR r IN SELECT id FROM orders WHERE reservation = 'held' AND status IN ('new','pending') AND reserve_until < now() LOOP
    PERFORM order_stock(r.id, 'release', 'system');
    INSERT INTO order_history(order_id, status, actor, note) SELECT r.id, status, 'system', '\u0627\u0646\u062A\u0647\u062A \u0645\u062F\u0629 \u062D\u062C\u0632 \u0627\u0644\u0645\u062E\u0632\u0648\u0646' FROM orders WHERE id = r.id;
    n := n + 1;
  END LOOP;
  RETURN n;
END $$`
    ];
    var ROLES = [
      { id: "store_manager", name: "\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062A\u062C\u0631", perms: ["dashboard:view", "orders:view", "orders:edit", "orders:export", "returns:view", "returns:edit", "returns:approve", "collections:view", "collections:edit", "inventory:view", "inventory:edit", "catalog:view", "catalog:edit", "catalog:publish", "customers:view", "customers:edit", "marketing:view", "marketing:edit", "shipping:view", "shipping:edit", "content:edit", "content:publish", "reports:view", "reports:export"] },
      { id: "product_manager", name: "\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", perms: ["dashboard:view", "catalog:view", "catalog:edit", "catalog:publish", "inventory:view", "content:edit"] },
      { id: "customer_service", name: "\u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621", perms: ["dashboard:view", "orders:view", "orders:edit", "returns:view", "returns:edit", "customers:view", "customers:edit"] },
      { id: "warehouse", name: "\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0645\u062E\u0632\u0646", perms: ["orders:view", "inventory:view", "inventory:edit", "returns:view", "returns:edit"] },
      { id: "shipping", name: "\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0634\u062D\u0646", perms: ["orders:view", "orders:edit", "shipping:view", "shipping:edit", "collections:view", "returns:view"] },
      { id: "marketing", name: "\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062A\u0633\u0648\u064A\u0642", perms: ["dashboard:view", "marketing:view", "marketing:edit", "customers:view", "reports:view", "content:edit"] },
      { id: "accountant", name: "\u0627\u0644\u0645\u062D\u0627\u0633\u0628", perms: ["dashboard:view", "orders:view", "collections:view", "collections:edit", "reports:view", "reports:export", "returns:view"] },
      { id: "read_only", name: "\u0639\u0631\u0636 \u0641\u0642\u0637", perms: ["dashboard:view", "orders:view", "catalog:view", "inventory:view", "reports:view"] }
    ];
    module.exports = { SCHEMA_VERSION, STATEMENTS, ROLES };
  }
});
var require_serverless = __commonJS({
  "../../tools/node_modules/@neondatabase/serverless/index.js"(exports, module) {
    "use strict";
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var Lo = Object.create;
    var Pe = Object.defineProperty;
    var Bo = Object.getOwnPropertyDescriptor;
    var Fo = Object.getOwnPropertyNames;
    var Mo = Object.getPrototypeOf;
    var ko = Object.prototype.hasOwnProperty;
    var Oo = /* @__PURE__ */ __name2((r, e, t) => e in r ? Pe(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t, "Oo");
    var a = /* @__PURE__ */ __name2((r, e) => Pe(r, "name", { value: e, configurable: true }), "a");
    var K = /* @__PURE__ */ __name2((r, e, t) => () => {
      if (t) throw t[0];
      try {
        return r && (e = r(r = 0)), e;
      } catch (n) {
        throw t = [n], n;
      }
    }, "K");
    var T = /* @__PURE__ */ __name2((r, e) => () => {
      try {
        return e || r((e = { exports: {} }).exports, e), e.exports;
      } catch (t) {
        throw e = 0, t;
      }
    }, "T");
    var X = /* @__PURE__ */ __name2((r, e) => {
      for (var t in e) Pe(r, t, { get: e[t], enumerable: true });
    }, "X");
    var qn = /* @__PURE__ */ __name2((r, e, t, n) => {
      if (e && typeof e == "object" || typeof e == "function") for (let i of Fo(e)) !ko.call(r, i) && i !== t && Pe(r, i, { get: /* @__PURE__ */ __name2(() => e[i], "get"), enumerable: !(n = Bo(e, i)) || n.enumerable });
      return r;
    }, "qn");
    var xe = /* @__PURE__ */ __name2((r, e, t) => (t = r != null ? Lo(Mo(r)) : {}, qn(e || !r || !r.__esModule ? Pe(t, "default", { value: r, enumerable: true }) : t, r)), "xe");
    var O = /* @__PURE__ */ __name2((r) => qn(Pe({}, "__esModule", { value: true }), r), "O");
    var E = /* @__PURE__ */ __name2((r, e, t) => Oo(r, typeof e != "symbol" ? e + "" : e, t), "E");
    var Hn = T((ft) => {
      "use strict";
      h();
      ft.byteLength = Do;
      ft.toByteArray = qo;
      ft.fromByteArray = Ho;
      var le = [], ee = [], Uo = typeof Uint8Array < "u" ? Uint8Array : Array, Nt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (Ce = 0, Nn = Nt.length; Ce < Nn; ++Ce) le[Ce] = Nt[Ce], ee[Nt.charCodeAt(Ce)] = Ce;
      var Ce, Nn;
      ee[45] = 62;
      ee[95] = 63;
      function Wn(r) {
        var e = r.length;
        if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
        var t = r.indexOf("=");
        t === -1 && (t = e);
        var n = t === e ? 0 : 4 - t % 4;
        return [t, n];
      }
      __name(Wn, "Wn");
      __name2(Wn, "Wn");
      a(Wn, "getLens");
      function Do(r) {
        var e = Wn(r), t = e[0], n = e[1];
        return (t + n) * 3 / 4 - n;
      }
      __name(Do, "Do");
      __name2(Do, "Do");
      a(Do, "byteLength");
      function Qo(r, e, t) {
        return (e + t) * 3 / 4 - t;
      }
      __name(Qo, "Qo");
      __name2(Qo, "Qo");
      a(Qo, "_byteLength");
      function qo(r) {
        var e, t = Wn(r), n = t[0], i = t[1], s = new Uo(Qo(r, n, i)), o = 0, u = i > 0 ? n - 4 : n, c;
        for (c = 0; c < u; c += 4) e = ee[r.charCodeAt(c)] << 18 | ee[r.charCodeAt(c + 1)] << 12 | ee[r.charCodeAt(c + 2)] << 6 | ee[r.charCodeAt(c + 3)], s[o++] = e >> 16 & 255, s[o++] = e >> 8 & 255, s[o++] = e & 255;
        return i === 2 && (e = ee[r.charCodeAt(
          c
        )] << 2 | ee[r.charCodeAt(c + 1)] >> 4, s[o++] = e & 255), i === 1 && (e = ee[r.charCodeAt(c)] << 10 | ee[r.charCodeAt(c + 1)] << 4 | ee[r.charCodeAt(c + 2)] >> 2, s[o++] = e >> 8 & 255, s[o++] = e & 255), s;
      }
      __name(qo, "qo");
      __name2(qo, "qo");
      a(qo, "toByteArray");
      function No(r) {
        return le[r >> 18 & 63] + le[r >> 12 & 63] + le[r >> 6 & 63] + le[r & 63];
      }
      __name(No, "No");
      __name2(No, "No");
      a(No, "tripletToBase64");
      function Wo(r, e, t) {
        for (var n, i = [], s = e; s < t; s += 3) n = (r[s] << 16 & 16711680) + (r[s + 1] << 8 & 65280) + (r[s + 2] & 255), i.push(No(n));
        return i.join("");
      }
      __name(Wo, "Wo");
      __name2(Wo, "Wo");
      a(Wo, "encodeChunk");
      function Ho(r) {
        for (var e, t = r.length, n = t % 3, i = [], s = 16383, o = 0, u = t - n; o < u; o += s) i.push(Wo(
          r,
          o,
          o + s > u ? u : o + s
        ));
        return n === 1 ? (e = r[t - 1], i.push(le[e >> 2] + le[e << 4 & 63] + "==")) : n === 2 && (e = (r[t - 2] << 8) + r[t - 1], i.push(le[e >> 10] + le[e >> 4 & 63] + le[e << 2 & 63] + "=")), i.join("");
      }
      __name(Ho, "Ho");
      __name2(Ho, "Ho");
      a(Ho, "fromByteArray");
    });
    var jn = T((Wt) => {
      h();
      Wt.read = function(r, e, t, n, i) {
        var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, l = c >> 1, f = -7, m = t ? i - 1 : 0, g = t ? -1 : 1, w = r[e + m];
        for (m += g, s = w & (1 << -f) - 1, w >>= -f, f += u; f > 0; s = s * 256 + r[e + m], m += g, f -= 8) ;
        for (o = s & (1 << -f) - 1, s >>= -f, f += n; f > 0; o = o * 256 + r[e + m], m += g, f -= 8) ;
        if (s === 0) s = 1 - l;
        else {
          if (s === c) return o ? NaN : (w ? -1 : 1) * (1 / 0);
          o = o + Math.pow(2, n), s = s - l;
        }
        return (w ? -1 : 1) * o * Math.pow(2, s - n);
      };
      Wt.write = function(r, e, t, n, i, s) {
        var o, u, c, l = s * 8 - i - 1, f = (1 << l) - 1, m = f >> 1, g = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = n ? 0 : s - 1, S = n ? 1 : -1, k = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
        for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = f) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + m >= 1 ? e += g / c : e += g * Math.pow(2, 1 - m), e * c >= 2 && (o++, c /= 2), o + m >= f ? (u = 0, o = f) : o + m >= 1 ? (u = (e * c - 1) * Math.pow(2, i), o = o + m) : (u = e * Math.pow(2, m - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + w] = u & 255, w += S, u /= 256, i -= 8) ;
        for (o = o << i | u, l += i; l > 0; r[t + w] = o & 255, w += S, o /= 256, l -= 8) ;
        r[t + w - S] |= k * 128;
      };
    });
    var ai = T((Fe) => {
      "use strict";
      h();
      var Ht = Hn(), Le = jn(), $n = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
      Fe.Buffer = p;
      Fe.SlowBuffer = zo;
      Fe.INSPECT_MAX_BYTES = 50;
      var ht = 2147483647;
      Fe.kMaxLength = ht;
      p.TYPED_ARRAY_SUPPORT = jo();
      !p.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
      function jo() {
        try {
          let r = new Uint8Array(1), e = { foo: a(function() {
            return 42;
          }, "foo") };
          return Object.setPrototypeOf(e, Uint8Array.prototype), Object.setPrototypeOf(r, e), r.foo() === 42;
        } catch {
          return false;
        }
      }
      __name(jo, "jo");
      __name2(jo, "jo");
      a(jo, "typedArraySupport");
      Object.defineProperty(p.prototype, "parent", { enumerable: true, get: a(function() {
        if (p.isBuffer(this)) return this.buffer;
      }, "get") });
      Object.defineProperty(p.prototype, "offset", { enumerable: true, get: a(function() {
        if (p.isBuffer(
          this
        )) return this.byteOffset;
      }, "get") });
      function ye(r) {
        if (r > ht) throw new RangeError('The value "' + r + '" is invalid for option "size"');
        let e = new Uint8Array(r);
        return Object.setPrototypeOf(e, p.prototype), e;
      }
      __name(ye, "ye");
      __name2(ye, "ye");
      a(ye, "createBuffer");
      function p(r, e, t) {
        if (typeof r == "number") {
          if (typeof e == "string") throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
          return Kt(r);
        }
        return zn(r, e, t);
      }
      __name(p, "p");
      __name2(p, "p");
      a(p, "Buffer");
      p.poolSize = 8192;
      function zn(r, e, t) {
        if (typeof r == "string") return Go(r, e);
        if (ArrayBuffer.isView(r)) return Ko(r);
        if (r == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
        if (fe(r, ArrayBuffer) || r && fe(r.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (fe(r, SharedArrayBuffer) || r && fe(
          r.buffer,
          SharedArrayBuffer
        ))) return $t(r, e, t);
        if (typeof r == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
        let n = r.valueOf && r.valueOf();
        if (n != null && n !== r) return p.from(n, e, t);
        let i = Vo(r);
        if (i) return i;
        if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof r[Symbol.toPrimitive] == "function") return p.from(r[Symbol.toPrimitive]("string"), e, t);
        throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
      }
      __name(zn, "zn");
      __name2(zn, "zn");
      a(zn, "from");
      p.from = function(r, e, t) {
        return zn(r, e, t);
      };
      Object.setPrototypeOf(
        p.prototype,
        Uint8Array.prototype
      );
      Object.setPrototypeOf(p, Uint8Array);
      function Yn(r) {
        if (typeof r != "number") throw new TypeError(
          '"size" argument must be of type number'
        );
        if (r < 0) throw new RangeError('The value "' + r + '" is invalid for option "size"');
      }
      __name(Yn, "Yn");
      __name2(Yn, "Yn");
      a(Yn, "assertSize");
      function $o(r, e, t) {
        return Yn(r), r <= 0 ? ye(r) : e !== void 0 ? typeof t == "string" ? ye(r).fill(e, t) : ye(r).fill(e) : ye(r);
      }
      __name($o, "$o");
      __name2($o, "$o");
      a($o, "alloc");
      p.alloc = function(r, e, t) {
        return $o(r, e, t);
      };
      function Kt(r) {
        return Yn(r), ye(r < 0 ? 0 : Vt(r) | 0);
      }
      __name(Kt, "Kt");
      __name2(Kt, "Kt");
      a(Kt, "allocUnsafe");
      p.allocUnsafe = function(r) {
        return Kt(
          r
        );
      };
      p.allocUnsafeSlow = function(r) {
        return Kt(r);
      };
      function Go(r, e) {
        if ((typeof e != "string" || e === "") && (e = "utf8"), !p.isEncoding(e)) throw new TypeError("Unknown encoding: " + e);
        let t = Zn(r, e) | 0, n = ye(t), i = n.write(
          r,
          e
        );
        return i !== t && (n = n.slice(0, i)), n;
      }
      __name(Go, "Go");
      __name2(Go, "Go");
      a(Go, "fromString");
      function jt(r) {
        let e = r.length < 0 ? 0 : Vt(r.length) | 0, t = ye(e);
        for (let n = 0; n < e; n += 1) t[n] = r[n] & 255;
        return t;
      }
      __name(jt, "jt");
      __name2(jt, "jt");
      a(jt, "fromArrayLike");
      function Ko(r) {
        if (fe(r, Uint8Array)) {
          let e = new Uint8Array(r);
          return $t(e.buffer, e.byteOffset, e.byteLength);
        }
        return jt(r);
      }
      __name(Ko, "Ko");
      __name2(Ko, "Ko");
      a(Ko, "fromArrayView");
      function $t(r, e, t) {
        if (e < 0 || r.byteLength < e) throw new RangeError('"offset" is outside of buffer bounds');
        if (r.byteLength < e + (t || 0)) throw new RangeError('"length" is outside of buffer bounds');
        let n;
        return e === void 0 && t === void 0 ? n = new Uint8Array(r) : t === void 0 ? n = new Uint8Array(r, e) : n = new Uint8Array(
          r,
          e,
          t
        ), Object.setPrototypeOf(n, p.prototype), n;
      }
      __name($t, "$t");
      __name2($t, "$t");
      a($t, "fromArrayBuffer");
      function Vo(r) {
        if (p.isBuffer(r)) {
          let e = Vt(r.length) | 0, t = ye(e);
          return t.length === 0 || r.copy(t, 0, 0, e), t;
        }
        if (r.length !== void 0) return typeof r.length != "number" || Yt(r.length) ? ye(0) : jt(r);
        if (r.type === "Buffer" && Array.isArray(r.data)) return jt(r.data);
      }
      __name(Vo, "Vo");
      __name2(Vo, "Vo");
      a(Vo, "fromObject");
      function Vt(r) {
        if (r >= ht) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + ht.toString(16) + " bytes");
        return r | 0;
      }
      __name(Vt, "Vt");
      __name2(Vt, "Vt");
      a(Vt, "checked");
      function zo(r) {
        return +r != r && (r = 0), p.alloc(+r);
      }
      __name(zo, "zo");
      __name2(zo, "zo");
      a(zo, "SlowBuffer");
      p.isBuffer = a(function(e) {
        return e != null && e._isBuffer === true && e !== p.prototype;
      }, "isBuffer");
      p.compare = a(function(e, t) {
        if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), fe(t, Uint8Array) && (t = p.from(t, t.offset, t.byteLength)), !p.isBuffer(e) || !p.isBuffer(t)) throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
        if (e === t) return 0;
        let n = e.length, i = t.length;
        for (let s = 0, o = Math.min(n, i); s < o; ++s) if (e[s] !== t[s]) {
          n = e[s], i = t[s];
          break;
        }
        return n < i ? -1 : i < n ? 1 : 0;
      }, "compare");
      p.isEncoding = a(function(e) {
        switch (String(e).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return true;
          default:
            return false;
        }
      }, "isEncoding");
      p.concat = a(function(e, t) {
        if (!Array.isArray(e)) throw new TypeError(
          '"list" argument must be an Array of Buffers'
        );
        if (e.length === 0) return p.alloc(0);
        let n;
        if (t === void 0)
          for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
        let i = p.allocUnsafe(t), s = 0;
        for (n = 0; n < e.length; ++n) {
          let o = e[n];
          if (fe(o, Uint8Array)) s + o.length > i.length ? (p.isBuffer(o) || (o = p.from(o)), o.copy(i, s)) : Uint8Array.prototype.set.call(i, o, s);
          else if (p.isBuffer(o)) o.copy(i, s);
          else throw new TypeError('"list" argument must be an Array of Buffers');
          s += o.length;
        }
        return i;
      }, "concat");
      function Zn(r, e) {
        if (p.isBuffer(r)) return r.length;
        if (ArrayBuffer.isView(r) || fe(r, ArrayBuffer)) return r.byteLength;
        if (typeof r != "string") throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof r
        );
        let t = r.length, n = arguments.length > 2 && arguments[2] === true;
        if (!n && t === 0) return 0;
        let i = false;
        for (; ; ) switch (e) {
          case "ascii":
          case "latin1":
          case "binary":
            return t;
          case "utf8":
          case "utf-8":
            return Gt(r).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return t * 2;
          case "hex":
            return t >>> 1;
          case "base64":
            return oi(r).length;
          default:
            if (i) return n ? -1 : Gt(r).length;
            e = ("" + e).toLowerCase(), i = true;
        }
      }
      __name(Zn, "Zn");
      __name2(Zn, "Zn");
      a(Zn, "byteLength");
      p.byteLength = Zn;
      function Yo(r, e, t) {
        let n = false;
        if ((e === void 0 || e < 0) && (e = 0), e > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, e >>>= 0, t <= e)) return "";
        for (r || (r = "utf8"); ; ) switch (r) {
          case "hex":
            return oa(this, e, t);
          case "utf8":
          case "utf-8":
            return Xn(this, e, t);
          case "ascii":
            return ia(this, e, t);
          case "latin1":
          case "binary":
            return sa(
              this,
              e,
              t
            );
          case "base64":
            return ra(this, e, t);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return aa(
              this,
              e,
              t
            );
          default:
            if (n) throw new TypeError("Unknown encoding: " + r);
            r = (r + "").toLowerCase(), n = true;
        }
      }
      __name(Yo, "Yo");
      __name2(Yo, "Yo");
      a(
        Yo,
        "slowToString"
      );
      p.prototype._isBuffer = true;
      function _e(r, e, t) {
        let n = r[e];
        r[e] = r[t], r[t] = n;
      }
      __name(_e, "_e");
      __name2(_e, "_e");
      a(_e, "swap");
      p.prototype.swap16 = a(function() {
        let e = this.length;
        if (e % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
        for (let t = 0; t < e; t += 2) _e(this, t, t + 1);
        return this;
      }, "swap16");
      p.prototype.swap32 = a(function() {
        let e = this.length;
        if (e % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
        for (let t = 0; t < e; t += 4) _e(this, t, t + 3), _e(this, t + 1, t + 2);
        return this;
      }, "swap32");
      p.prototype.swap64 = a(
        function() {
          let e = this.length;
          if (e % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
          for (let t = 0; t < e; t += 8) _e(this, t, t + 7), _e(this, t + 1, t + 6), _e(this, t + 2, t + 5), _e(this, t + 3, t + 4);
          return this;
        },
        "swap64"
      );
      p.prototype.toString = a(function() {
        let e = this.length;
        return e === 0 ? "" : arguments.length === 0 ? Xn(
          this,
          0,
          e
        ) : Yo.apply(this, arguments);
      }, "toString");
      p.prototype.toLocaleString = p.prototype.toString;
      p.prototype.equals = a(function(e) {
        if (!p.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
        return this === e ? true : p.compare(this, e) === 0;
      }, "equals");
      p.prototype.inspect = a(function() {
        let e = "", t = Fe.INSPECT_MAX_BYTES;
        return e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
      }, "inspect");
      $n && (p.prototype[$n] = p.prototype.inspect);
      p.prototype.compare = a(function(e, t, n, i, s) {
        if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), !p.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
        if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), i === void 0 && (i = 0), s === void 0 && (s = this.length), t < 0 || n > e.length || i < 0 || s > this.length) throw new RangeError("out of range index");
        if (i >= s && t >= n) return 0;
        if (i >= s) return -1;
        if (t >= n) return 1;
        if (t >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, this === e) return 0;
        let o = s - i, u = n - t, c = Math.min(o, u), l = this.slice(
          i,
          s
        ), f = e.slice(t, n);
        for (let m = 0; m < c; ++m) if (l[m] !== f[m]) {
          o = l[m], u = f[m];
          break;
        }
        return o < u ? -1 : u < o ? 1 : 0;
      }, "compare");
      function Jn(r, e, t, n, i) {
        if (r.length === 0) return -1;
        if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, Yt(t) && (t = i ? 0 : r.length - 1), t < 0 && (t = r.length + t), t >= r.length) {
          if (i) return -1;
          t = r.length - 1;
        } else if (t < 0) if (i) t = 0;
        else return -1;
        if (typeof e == "string" && (e = p.from(
          e,
          n
        )), p.isBuffer(e)) return e.length === 0 ? -1 : Gn(r, e, t, n, i);
        if (typeof e == "number") return e = e & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(r, e, t) : Uint8Array.prototype.lastIndexOf.call(r, e, t) : Gn(r, [e], t, n, i);
        throw new TypeError("val must be string, number or Buffer");
      }
      __name(Jn, "Jn");
      __name2(Jn, "Jn");
      a(Jn, "bidirectionalIndexOf");
      function Gn(r, e, t, n, i) {
        let s = 1, o = r.length, u = e.length;
        if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
          if (r.length < 2 || e.length < 2) return -1;
          s = 2, o /= 2, u /= 2, t /= 2;
        }
        function c(f, m) {
          return s === 1 ? f[m] : f.readUInt16BE(m * s);
        }
        __name(c, "c");
        __name2(c, "c");
        a(c, "read");
        let l;
        if (i) {
          let f = -1;
          for (l = t; l < o; l++) if (c(r, l) === c(e, f === -1 ? 0 : l - f)) {
            if (f === -1 && (f = l), l - f + 1 === u) return f * s;
          } else f !== -1 && (l -= l - f), f = -1;
        } else for (t + u > o && (t = o - u), l = t; l >= 0; l--) {
          let f = true;
          for (let m = 0; m < u; m++) if (c(r, l + m) !== c(e, m)) {
            f = false;
            break;
          }
          if (f) return l;
        }
        return -1;
      }
      __name(Gn, "Gn");
      __name2(Gn, "Gn");
      a(Gn, "arrayIndexOf");
      p.prototype.includes = a(function(e, t, n) {
        return this.indexOf(
          e,
          t,
          n
        ) !== -1;
      }, "includes");
      p.prototype.indexOf = a(function(e, t, n) {
        return Jn(this, e, t, n, true);
      }, "indexOf");
      p.prototype.lastIndexOf = a(function(e, t, n) {
        return Jn(this, e, t, n, false);
      }, "lastIndexOf");
      function Zo(r, e, t, n) {
        t = Number(t) || 0;
        let i = r.length - t;
        n ? (n = Number(n), n > i && (n = i)) : n = i;
        let s = e.length;
        n > s / 2 && (n = s / 2);
        let o;
        for (o = 0; o < n; ++o) {
          let u = parseInt(e.substr(o * 2, 2), 16);
          if (Yt(u)) return o;
          r[t + o] = u;
        }
        return o;
      }
      __name(Zo, "Zo");
      __name2(Zo, "Zo");
      a(Zo, "hexWrite");
      function Jo(r, e, t, n) {
        return pt(Gt(e, r.length - t), r, t, n);
      }
      __name(Jo, "Jo");
      __name2(Jo, "Jo");
      a(Jo, "utf8Write");
      function Xo(r, e, t, n) {
        return pt(fa(e), r, t, n);
      }
      __name(Xo, "Xo");
      __name2(Xo, "Xo");
      a(
        Xo,
        "asciiWrite"
      );
      function ea(r, e, t, n) {
        return pt(oi(e), r, t, n);
      }
      __name(ea, "ea");
      __name2(ea, "ea");
      a(ea, "base64Write");
      function ta(r, e, t, n) {
        return pt(
          ha(e, r.length - t),
          r,
          t,
          n
        );
      }
      __name(ta, "ta");
      __name2(ta, "ta");
      a(ta, "ucs2Write");
      p.prototype.write = a(function(e, t, n, i) {
        if (t === void 0) i = "utf8", n = this.length, t = 0;
        else if (n === void 0 && typeof t == "string") i = t, n = this.length, t = 0;
        else if (isFinite(t))
          t = t >>> 0, isFinite(n) ? (n = n >>> 0, i === void 0 && (i = "utf8")) : (i = n, n = void 0);
        else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        let s = this.length - t;
        if ((n === void 0 || n > s) && (n = s), e.length > 0 && (n < 0 || t < 0) || t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
        i || (i = "utf8");
        let o = false;
        for (; ; ) switch (i) {
          case "hex":
            return Zo(this, e, t, n);
          case "utf8":
          case "utf-8":
            return Jo(this, e, t, n);
          case "ascii":
          case "latin1":
          case "binary":
            return Xo(this, e, t, n);
          case "base64":
            return ea(this, e, t, n);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return ta(this, e, t, n);
          default:
            if (o) throw new TypeError("Unknown encoding: " + i);
            i = ("" + i).toLowerCase(), o = true;
        }
      }, "write");
      p.prototype.toJSON = a(function() {
        return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
      }, "toJSON");
      function ra(r, e, t) {
        return e === 0 && t === r.length ? Ht.fromByteArray(r) : Ht.fromByteArray(r.slice(e, t));
      }
      __name(ra, "ra");
      __name2(ra, "ra");
      a(ra, "base64Slice");
      function Xn(r, e, t) {
        t = Math.min(r.length, t);
        let n = [], i = e;
        for (; i < t; ) {
          let s = r[i], o = null, u = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
          if (i + u <= t) {
            let c, l, f, m;
            switch (u) {
              case 1:
                s < 128 && (o = s);
                break;
              case 2:
                c = r[i + 1], (c & 192) === 128 && (m = (s & 31) << 6 | c & 63, m > 127 && (o = m));
                break;
              case 3:
                c = r[i + 1], l = r[i + 2], (c & 192) === 128 && (l & 192) === 128 && (m = (s & 15) << 12 | (c & 63) << 6 | l & 63, m > 2047 && (m < 55296 || m > 57343) && (o = m));
                break;
              case 4:
                c = r[i + 1], l = r[i + 2], f = r[i + 3], (c & 192) === 128 && (l & 192) === 128 && (f & 192) === 128 && (m = (s & 15) << 18 | (c & 63) << 12 | (l & 63) << 6 | f & 63, m > 65535 && m < 1114112 && (o = m));
            }
          }
          o === null ? (o = 65533, u = 1) : o > 65535 && (o -= 65536, n.push(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), n.push(o), i += u;
        }
        return na(n);
      }
      __name(Xn, "Xn");
      __name2(Xn, "Xn");
      a(Xn, "utf8Slice");
      var Kn = 4096;
      function na(r) {
        let e = r.length;
        if (e <= Kn) return String.fromCharCode.apply(String, r);
        let t = "", n = 0;
        for (; n < e; ) t += String.fromCharCode.apply(String, r.slice(n, n += Kn));
        return t;
      }
      __name(na, "na");
      __name2(na, "na");
      a(na, "decodeCodePointsArray");
      function ia(r, e, t) {
        let n = "";
        t = Math.min(r.length, t);
        for (let i = e; i < t; ++i) n += String.fromCharCode(r[i] & 127);
        return n;
      }
      __name(ia, "ia");
      __name2(ia, "ia");
      a(ia, "asciiSlice");
      function sa(r, e, t) {
        let n = "";
        t = Math.min(r.length, t);
        for (let i = e; i < t; ++i) n += String.fromCharCode(r[i]);
        return n;
      }
      __name(sa, "sa");
      __name2(sa, "sa");
      a(sa, "latin1Slice");
      function oa(r, e, t) {
        let n = r.length;
        (!e || e < 0) && (e = 0), (!t || t < 0 || t > n) && (t = n);
        let i = "";
        for (let s = e; s < t; ++s) i += pa[r[s]];
        return i;
      }
      __name(oa, "oa");
      __name2(oa, "oa");
      a(oa, "hexSlice");
      function aa(r, e, t) {
        let n = r.slice(e, t), i = "";
        for (let s = 0; s < n.length - 1; s += 2) i += String.fromCharCode(n[s] + n[s + 1] * 256);
        return i;
      }
      __name(aa, "aa");
      __name2(aa, "aa");
      a(aa, "utf16leSlice");
      p.prototype.slice = a(function(e, t) {
        let n = this.length;
        e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
        let i = this.subarray(e, t);
        return Object.setPrototypeOf(i, p.prototype), i;
      }, "slice");
      function U(r, e, t) {
        if (r % 1 !== 0 || r < 0) throw new RangeError("offset is not uint");
        if (r + e > t) throw new RangeError("Trying to access beyond buffer length");
      }
      __name(U, "U");
      __name2(U, "U");
      a(U, "checkOffset");
      p.prototype.readUintLE = p.prototype.readUIntLE = a(
        function(e, t, n) {
          e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
          let i = this[e], s = 1, o = 0;
          for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
          return i;
        },
        "readUIntLE"
      );
      p.prototype.readUintBE = p.prototype.readUIntBE = a(function(e, t, n) {
        e = e >>> 0, t = t >>> 0, n || U(
          e,
          t,
          this.length
        );
        let i = this[e + --t], s = 1;
        for (; t > 0 && (s *= 256); ) i += this[e + --t] * s;
        return i;
      }, "readUIntBE");
      p.prototype.readUint8 = p.prototype.readUInt8 = a(
        function(e, t) {
          return e = e >>> 0, t || U(e, 1, this.length), this[e];
        },
        "readUInt8"
      );
      p.prototype.readUint16LE = p.prototype.readUInt16LE = a(function(e, t) {
        return e = e >>> 0, t || U(
          e,
          2,
          this.length
        ), this[e] | this[e + 1] << 8;
      }, "readUInt16LE");
      p.prototype.readUint16BE = p.prototype.readUInt16BE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 2, this.length), this[e] << 8 | this[e + 1];
      }, "readUInt16BE");
      p.prototype.readUint32LE = p.prototype.readUInt32LE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
      }, "readUInt32LE");
      p.prototype.readUint32BE = p.prototype.readUInt32BE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
      }, "readUInt32BE");
      p.prototype.readBigUInt64LE = ve(a(function(e) {
        e = e >>> 0, Be(e, "offset");
        let t = this[e], n = this[e + 7];
        (t === void 0 || n === void 0) && Ge(e, this.length - 8);
        let i = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, s = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
        return BigInt(i) + (BigInt(s) << BigInt(32));
      }, "readBigUInt64LE"));
      p.prototype.readBigUInt64BE = ve(a(function(e) {
        e = e >>> 0, Be(e, "offset");
        let t = this[e], n = this[e + 7];
        (t === void 0 || n === void 0) && Ge(e, this.length - 8);
        let i = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], s = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
        return (BigInt(i) << BigInt(
          32
        )) + BigInt(s);
      }, "readBigUInt64BE"));
      p.prototype.readIntLE = a(function(e, t, n) {
        e = e >>> 0, t = t >>> 0, n || U(
          e,
          t,
          this.length
        );
        let i = this[e], s = 1, o = 0;
        for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
        return s *= 128, i >= s && (i -= Math.pow(2, 8 * t)), i;
      }, "readIntLE");
      p.prototype.readIntBE = a(function(e, t, n) {
        e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
        let i = t, s = 1, o = this[e + --i];
        for (; i > 0 && (s *= 256); ) o += this[e + --i] * s;
        return s *= 128, o >= s && (o -= Math.pow(2, 8 * t)), o;
      }, "readIntBE");
      p.prototype.readInt8 = a(function(e, t) {
        return e = e >>> 0, t || U(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
      }, "readInt8");
      p.prototype.readInt16LE = a(function(e, t) {
        e = e >>> 0, t || U(
          e,
          2,
          this.length
        );
        let n = this[e] | this[e + 1] << 8;
        return n & 32768 ? n | 4294901760 : n;
      }, "readInt16LE");
      p.prototype.readInt16BE = a(function(e, t) {
        e = e >>> 0, t || U(e, 2, this.length);
        let n = this[e + 1] | this[e] << 8;
        return n & 32768 ? n | 4294901760 : n;
      }, "readInt16BE");
      p.prototype.readInt32LE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
      }, "readInt32LE");
      p.prototype.readInt32BE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
      }, "readInt32BE");
      p.prototype.readBigInt64LE = ve(a(function(e) {
        e = e >>> 0, Be(e, "offset");
        let t = this[e], n = this[e + 7];
        (t === void 0 || n === void 0) && Ge(e, this.length - 8);
        let i = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
        return (BigInt(i) << BigInt(
          32
        )) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
      }, "readBigInt64LE"));
      p.prototype.readBigInt64BE = ve(a(function(e) {
        e = e >>> 0, Be(e, "offset");
        let t = this[e], n = this[e + 7];
        (t === void 0 || n === void 0) && Ge(e, this.length - 8);
        let i = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
        return (BigInt(i) << BigInt(32)) + BigInt(
          this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n
        );
      }, "readBigInt64BE"));
      p.prototype.readFloatLE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), Le.read(this, e, true, 23, 4);
      }, "readFloatLE");
      p.prototype.readFloatBE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 4, this.length), Le.read(this, e, false, 23, 4);
      }, "readFloatBE");
      p.prototype.readDoubleLE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 8, this.length), Le.read(this, e, true, 52, 8);
      }, "readDoubleLE");
      p.prototype.readDoubleBE = a(function(e, t) {
        return e = e >>> 0, t || U(e, 8, this.length), Le.read(
          this,
          e,
          false,
          52,
          8
        );
      }, "readDoubleBE");
      function V(r, e, t, n, i, s) {
        if (!p.isBuffer(r)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (e > i || e < s) throw new RangeError('"value" argument is out of bounds');
        if (t + n > r.length) throw new RangeError("Index out of range");
      }
      __name(V, "V");
      __name2(V, "V");
      a(V, "checkInt");
      p.prototype.writeUintLE = p.prototype.writeUIntLE = a(function(e, t, n, i) {
        if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
          let u = Math.pow(2, 8 * n) - 1;
          V(
            this,
            e,
            t,
            n,
            u,
            0
          );
        }
        let s = 1, o = 0;
        for (this[t] = e & 255; ++o < n && (s *= 256); ) this[t + o] = e / s & 255;
        return t + n;
      }, "writeUIntLE");
      p.prototype.writeUintBE = p.prototype.writeUIntBE = a(function(e, t, n, i) {
        if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
          let u = Math.pow(2, 8 * n) - 1;
          V(this, e, t, n, u, 0);
        }
        let s = n - 1, o = 1;
        for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) this[t + s] = e / o & 255;
        return t + n;
      }, "writeUIntBE");
      p.prototype.writeUint8 = p.prototype.writeUInt8 = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
      }, "writeUInt8");
      p.prototype.writeUint16LE = p.prototype.writeUInt16LE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
      }, "writeUInt16LE");
      p.prototype.writeUint16BE = p.prototype.writeUInt16BE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
      }, "writeUInt16BE");
      p.prototype.writeUint32LE = p.prototype.writeUInt32LE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(
          this,
          e,
          t,
          4,
          4294967295,
          0
        ), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
      }, "writeUInt32LE");
      p.prototype.writeUint32BE = p.prototype.writeUInt32BE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(
          this,
          e,
          t,
          4,
          4294967295,
          0
        ), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
      }, "writeUInt32BE");
      function ei(r, e, t, n, i) {
        si(e, n, i, r, t, 7);
        let s = Number(e & BigInt(4294967295));
        r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s;
        let o = Number(e >> BigInt(32) & BigInt(4294967295));
        return r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, t;
      }
      __name(ei, "ei");
      __name2(ei, "ei");
      a(ei, "wrtBigUInt64LE");
      function ti(r, e, t, n, i) {
        si(e, n, i, r, t, 7);
        let s = Number(e & BigInt(4294967295));
        r[t + 7] = s, s = s >> 8, r[t + 6] = s, s = s >> 8, r[t + 5] = s, s = s >> 8, r[t + 4] = s;
        let o = Number(e >> BigInt(32) & BigInt(4294967295));
        return r[t + 3] = o, o = o >> 8, r[t + 2] = o, o = o >> 8, r[t + 1] = o, o = o >> 8, r[t] = o, t + 8;
      }
      __name(ti, "ti");
      __name2(ti, "ti");
      a(ti, "wrtBigUInt64BE");
      p.prototype.writeBigUInt64LE = ve(a(function(e, t = 0) {
        return ei(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
      }, "writeBigUInt64LE"));
      p.prototype.writeBigUInt64BE = ve(a(function(e, t = 0) {
        return ti(this, e, t, BigInt(0), BigInt(
          "0xffffffffffffffff"
        ));
      }, "writeBigUInt64BE"));
      p.prototype.writeIntLE = a(function(e, t, n, i) {
        if (e = +e, t = t >>> 0, !i) {
          let c = Math.pow(2, 8 * n - 1);
          V(this, e, t, n, c - 1, -c);
        }
        let s = 0, o = 1, u = 0;
        for (this[t] = e & 255; ++s < n && (o *= 256); )
          e < 0 && u === 0 && this[t + s - 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
        return t + n;
      }, "writeIntLE");
      p.prototype.writeIntBE = a(function(e, t, n, i) {
        if (e = +e, t = t >>> 0, !i) {
          let c = Math.pow(2, 8 * n - 1);
          V(this, e, t, n, c - 1, -c);
        }
        let s = n - 1, o = 1, u = 0;
        for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) e < 0 && u === 0 && this[t + s + 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
        return t + n;
      }, "writeIntBE");
      p.prototype.writeInt8 = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
      }, "writeInt8");
      p.prototype.writeInt16LE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
      }, "writeInt16LE");
      p.prototype.writeInt16BE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
      }, "writeInt16BE");
      p.prototype.writeInt32LE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(
          this,
          e,
          t,
          4,
          2147483647,
          -2147483648
        ), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
      }, "writeInt32LE");
      p.prototype.writeInt32BE = a(function(e, t, n) {
        return e = +e, t = t >>> 0, n || V(
          this,
          e,
          t,
          4,
          2147483647,
          -2147483648
        ), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
      }, "writeInt32BE");
      p.prototype.writeBigInt64LE = ve(a(function(e, t = 0) {
        return ei(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      }, "writeBigInt64LE"));
      p.prototype.writeBigInt64BE = ve(
        a(function(e, t = 0) {
          return ti(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
        }, "writeBigInt64BE")
      );
      function ri(r, e, t, n, i, s) {
        if (t + n > r.length) throw new RangeError("Index out of range");
        if (t < 0) throw new RangeError("Index out of range");
      }
      __name(ri, "ri");
      __name2(ri, "ri");
      a(ri, "checkIEEE754");
      function ni(r, e, t, n, i) {
        return e = +e, t = t >>> 0, i || ri(r, e, t, 4, 34028234663852886e22, -34028234663852886e22), Le.write(r, e, t, n, 23, 4), t + 4;
      }
      __name(ni, "ni");
      __name2(ni, "ni");
      a(
        ni,
        "writeFloat"
      );
      p.prototype.writeFloatLE = a(function(e, t, n) {
        return ni(this, e, t, true, n);
      }, "writeFloatLE");
      p.prototype.writeFloatBE = a(function(e, t, n) {
        return ni(this, e, t, false, n);
      }, "writeFloatBE");
      function ii(r, e, t, n, i) {
        return e = +e, t = t >>> 0, i || ri(r, e, t, 8, 17976931348623157e292, -17976931348623157e292), Le.write(
          r,
          e,
          t,
          n,
          52,
          8
        ), t + 8;
      }
      __name(ii, "ii");
      __name2(ii, "ii");
      a(ii, "writeDouble");
      p.prototype.writeDoubleLE = a(function(e, t, n) {
        return ii(this, e, t, true, n);
      }, "writeDoubleLE");
      p.prototype.writeDoubleBE = a(function(e, t, n) {
        return ii(this, e, t, false, n);
      }, "writeDoubleBE");
      p.prototype.copy = a(function(e, t, n, i) {
        if (!p.isBuffer(e)) throw new TypeError("argument should be a Buffer");
        if (n || (n = 0), !i && i !== 0 && (i = this.length), t >= e.length && (t = e.length), t || (t = 0), i > 0 && i < n && (i = n), i === n || e.length === 0 || this.length === 0) return 0;
        if (t < 0) throw new RangeError("targetStart out of bounds");
        if (n < 0 || n >= this.length) throw new RangeError("Index out of range");
        if (i < 0) throw new RangeError("sourceEnd out of bounds");
        i > this.length && (i = this.length), e.length - t < i - n && (i = e.length - t + n);
        let s = i - n;
        return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, i) : Uint8Array.prototype.set.call(e, this.subarray(n, i), t), s;
      }, "copy");
      p.prototype.fill = a(function(e, t, n, i) {
        if (typeof e == "string") {
          if (typeof t == "string" ? (i = t, t = 0, n = this.length) : typeof n == "string" && (i = n, n = this.length), i !== void 0 && typeof i != "string") throw new TypeError("encoding must be a string");
          if (typeof i == "string" && !p.isEncoding(i)) throw new TypeError(
            "Unknown encoding: " + i
          );
          if (e.length === 1) {
            let o = e.charCodeAt(0);
            (i === "utf8" && o < 128 || i === "latin1") && (e = o);
          }
        } else typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
        if (t < 0 || this.length < t || this.length < n) throw new RangeError("Out of range index");
        if (n <= t) return this;
        t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, e || (e = 0);
        let s;
        if (typeof e == "number") for (s = t; s < n; ++s) this[s] = e;
        else {
          let o = p.isBuffer(e) ? e : p.from(
            e,
            i
          ), u = o.length;
          if (u === 0) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
          for (s = 0; s < n - t; ++s) this[s + t] = o[s % u];
        }
        return this;
      }, "fill");
      var Re = {};
      function zt(r, e, t) {
        var n;
        Re[r] = (n = class extends t {
          static {
            __name(this, "n");
          }
          static {
            __name2(this, "n");
          }
          constructor() {
            super(), Object.defineProperty(this, "message", { value: e.apply(this, arguments), writable: true, configurable: true }), this.name = `${this.name} [${r}]`, this.stack, delete this.name;
          }
          get code() {
            return r;
          }
          set code(s) {
            Object.defineProperty(
              this,
              "code",
              { configurable: true, enumerable: true, value: s, writable: true }
            );
          }
          toString() {
            return `${this.name} [${r}]: ${this.message}`;
          }
        }, a(n, "NodeError"), n);
      }
      __name(zt, "zt");
      __name2(zt, "zt");
      a(zt, "E");
      zt("ERR_BUFFER_OUT_OF_BOUNDS", function(r) {
        return r ? `${r} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
      }, RangeError);
      zt(
        "ERR_INVALID_ARG_TYPE",
        function(r, e) {
          return `The "${r}" argument must be of type number. Received type ${typeof e}`;
        },
        TypeError
      );
      zt("ERR_OUT_OF_RANGE", function(r, e, t) {
        let n = `The value of "${r}" is out of range.`, i = t;
        return Number.isInteger(t) && Math.abs(t) > 2 ** 32 ? i = Vn(String(t)) : typeof t == "bigint" && (i = String(
          t
        ), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (i = Vn(i)), i += "n"), n += ` It must be ${e}. Received ${i}`, n;
      }, RangeError);
      function Vn(r) {
        let e = "", t = r.length, n = r[0] === "-" ? 1 : 0;
        for (; t >= n + 4; t -= 3) e = `_${r.slice(t - 3, t)}${e}`;
        return `${r.slice(0, t)}${e}`;
      }
      __name(Vn, "Vn");
      __name2(Vn, "Vn");
      a(Vn, "addNumericalSeparator");
      function ua(r, e, t) {
        Be(e, "offset"), (r[e] === void 0 || r[e + t] === void 0) && Ge(e, r.length - (t + 1));
      }
      __name(ua, "ua");
      __name2(ua, "ua");
      a(ua, "checkBounds");
      function si(r, e, t, n, i, s) {
        if (r > t || r < e) {
          let o = typeof e == "bigint" ? "n" : "", u;
          throw s > 3 ? e === 0 || e === BigInt(0) ? u = `>= 0${o} and < 2${o} ** ${(s + 1) * 8}${o}` : u = `>= -(2${o} ** ${(s + 1) * 8 - 1}${o}) and < 2 ** ${(s + 1) * 8 - 1}${o}` : u = `>= ${e}${o} and <= ${t}${o}`, new Re.ERR_OUT_OF_RANGE("value", u, r);
        }
        ua(n, i, s);
      }
      __name(si, "si");
      __name2(si, "si");
      a(si, "checkIntBI");
      function Be(r, e) {
        if (typeof r != "number") throw new Re.ERR_INVALID_ARG_TYPE(e, "number", r);
      }
      __name(Be, "Be");
      __name2(Be, "Be");
      a(Be, "validateNumber");
      function Ge(r, e, t) {
        throw Math.floor(r) !== r ? (Be(r, t), new Re.ERR_OUT_OF_RANGE(t || "offset", "an integer", r)) : e < 0 ? new Re.ERR_BUFFER_OUT_OF_BOUNDS() : new Re.ERR_OUT_OF_RANGE(t || "offset", `>= ${t ? 1 : 0} and <= ${e}`, r);
      }
      __name(Ge, "Ge");
      __name2(Ge, "Ge");
      a(Ge, "boundsError");
      var ca = /[^+/0-9A-Za-z-_]/g;
      function la(r) {
        if (r = r.split("=")[0], r = r.trim().replace(ca, ""), r.length < 2) return "";
        for (; r.length % 4 !== 0; ) r = r + "=";
        return r;
      }
      __name(la, "la");
      __name2(la, "la");
      a(la, "base64clean");
      function Gt(r, e) {
        e = e || 1 / 0;
        let t, n = r.length, i = null, s = [];
        for (let o = 0; o < n; ++o) {
          if (t = r.charCodeAt(o), t > 55295 && t < 57344) {
            if (!i) {
              if (t > 56319) {
                (e -= 3) > -1 && s.push(239, 191, 189);
                continue;
              } else if (o + 1 === n) {
                (e -= 3) > -1 && s.push(239, 191, 189);
                continue;
              }
              i = t;
              continue;
            }
            if (t < 56320) {
              (e -= 3) > -1 && s.push(239, 191, 189), i = t;
              continue;
            }
            t = (i - 55296 << 10 | t - 56320) + 65536;
          } else i && (e -= 3) > -1 && s.push(239, 191, 189);
          if (i = null, t < 128) {
            if ((e -= 1) < 0) break;
            s.push(t);
          } else if (t < 2048) {
            if ((e -= 2) < 0) break;
            s.push(t >> 6 | 192, t & 63 | 128);
          } else if (t < 65536) {
            if ((e -= 3) < 0) break;
            s.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
          } else if (t < 1114112) {
            if ((e -= 4) < 0) break;
            s.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
          } else throw new Error("Invalid code point");
        }
        return s;
      }
      __name(Gt, "Gt");
      __name2(Gt, "Gt");
      a(Gt, "utf8ToBytes");
      function fa(r) {
        let e = [];
        for (let t = 0; t < r.length; ++t) e.push(r.charCodeAt(t) & 255);
        return e;
      }
      __name(fa, "fa");
      __name2(fa, "fa");
      a(
        fa,
        "asciiToBytes"
      );
      function ha(r, e) {
        let t, n, i, s = [];
        for (let o = 0; o < r.length && !((e -= 2) < 0); ++o) t = r.charCodeAt(
          o
        ), n = t >> 8, i = t % 256, s.push(i), s.push(n);
        return s;
      }
      __name(ha, "ha");
      __name2(ha, "ha");
      a(ha, "utf16leToBytes");
      function oi(r) {
        return Ht.toByteArray(
          la(r)
        );
      }
      __name(oi, "oi");
      __name2(oi, "oi");
      a(oi, "base64ToBytes");
      function pt(r, e, t, n) {
        let i;
        for (i = 0; i < n && !(i + t >= e.length || i >= r.length); ++i)
          e[i + t] = r[i];
        return i;
      }
      __name(pt, "pt");
      __name2(pt, "pt");
      a(pt, "blitBuffer");
      function fe(r, e) {
        return r instanceof e || r != null && r.constructor != null && r.constructor.name != null && r.constructor.name === e.name;
      }
      __name(fe, "fe");
      __name2(fe, "fe");
      a(fe, "isInstance");
      function Yt(r) {
        return r !== r;
      }
      __name(Yt, "Yt");
      __name2(Yt, "Yt");
      a(Yt, "numberIsNaN");
      var pa = (function() {
        let r = "0123456789abcdef", e = new Array(256);
        for (let t = 0; t < 16; ++t) {
          let n = t * 16;
          for (let i = 0; i < 16; ++i) e[n + i] = r[t] + r[i];
        }
        return e;
      })();
      function ve(r) {
        return typeof BigInt > "u" ? da : r;
      }
      __name(ve, "ve");
      __name2(ve, "ve");
      a(ve, "defineBigIntMethod");
      function da() {
        throw new Error("BigInt not supported");
      }
      __name(da, "da");
      __name2(da, "da");
      a(da, "BufferBigIntNotDefined");
    });
    var b;
    var x;
    var v;
    var d;
    var y;
    var h = K(() => {
      "use strict";
      b = globalThis, x = globalThis.setImmediate ?? ((r) => setTimeout(r, 0)), v = globalThis.clearImmediate ?? ((r) => clearTimeout(r)), d = typeof globalThis.Buffer == "function" && typeof globalThis.Buffer.allocUnsafe == "function" ? globalThis.Buffer : ai().Buffer, y = globalThis.process ?? {};
      y.env ?? (y.env = {});
      try {
        y.nextTick(() => {
        });
      } catch {
        let e = Promise.resolve();
        y.nextTick = e.then.bind(e);
      }
    });
    var Se = T((_f, tr) => {
      "use strict";
      h();
      var Oe = typeof Reflect == "object" ? Reflect : null, mi = Oe && typeof Oe.apply == "function" ? Oe.apply : a(function(e, t, n) {
        return Function.prototype.apply.call(e, t, n);
      }, "ReflectApply"), bt;
      Oe && typeof Oe.ownKeys == "function" ? bt = Oe.ownKeys : Object.getOwnPropertySymbols ? bt = a(function(e) {
        return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
      }, "ReflectOwnKeys") : bt = a(function(e) {
        return Object.getOwnPropertyNames(e);
      }, "ReflectOwnKeys");
      function Ra(r) {
        console && console.warn && console.warn(r);
      }
      __name(Ra, "Ra");
      __name2(Ra, "Ra");
      a(
        Ra,
        "ProcessEmitWarning"
      );
      var wi = Number.isNaN || a(function(e) {
        return e !== e;
      }, "NumberIsNaN");
      function P() {
        P.init.call(this);
      }
      __name(P, "P");
      __name2(P, "P");
      a(P, "EventEmitter");
      tr.exports = P;
      tr.exports.once = Ma;
      P.EventEmitter = P;
      P.prototype._events = void 0;
      P.prototype._eventsCount = 0;
      P.prototype._maxListeners = void 0;
      var gi = 10;
      function xt(r) {
        if (typeof r != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof r);
      }
      __name(xt, "xt");
      __name2(xt, "xt");
      a(xt, "checkListener");
      Object.defineProperty(P, "defaultMaxListeners", { enumerable: true, get: a(function() {
        return gi;
      }, "get"), set: a(
        function(r) {
          if (typeof r != "number" || r < 0 || wi(r)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + r + ".");
          gi = r;
        },
        "set"
      ) });
      P.init = function() {
        (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
      };
      P.prototype.setMaxListeners = a(function(e) {
        if (typeof e != "number" || e < 0 || wi(e)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
        return this._maxListeners = e, this;
      }, "setMaxListeners");
      function bi(r) {
        return r._maxListeners === void 0 ? P.defaultMaxListeners : r._maxListeners;
      }
      __name(bi, "bi");
      __name2(bi, "bi");
      a(bi, "_getMaxListeners");
      P.prototype.getMaxListeners = a(function() {
        return bi(this);
      }, "getMaxListeners");
      P.prototype.emit = a(function(e) {
        for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
        var i = e === "error", s = this._events;
        if (s !== void 0) i = i && s.error === void 0;
        else if (!i) return false;
        if (i) {
          var o;
          if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
          var u = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
          throw u.context = o, u;
        }
        var c = s[e];
        if (c === void 0) return false;
        if (typeof c == "function") mi(c, this, t);
        else for (var l = c.length, f = Ai(c, l), n = 0; n < l; ++n) mi(f[n], this, t);
        return true;
      }, "emit");
      function xi(r, e, t, n) {
        var i, s, o;
        if (xt(
          t
        ), s = r._events, s === void 0 ? (s = r._events = /* @__PURE__ */ Object.create(null), r._eventsCount = 0) : (s.newListener !== void 0 && (r.emit("newListener", e, t.listener ? t.listener : t), s = r._events), o = s[e]), o === void 0) o = s[e] = t, ++r._eventsCount;
        else if (typeof o == "function" ? o = s[e] = n ? [t, o] : [o, t] : n ? o.unshift(t) : o.push(t), i = bi(r), i > 0 && o.length > i && !o.warned) {
          o.warned = true;
          var u = new Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(e) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          u.name = "MaxListenersExceededWarning", u.emitter = r, u.type = e, u.count = o.length, Ra(u);
        }
        return r;
      }
      __name(xi, "xi");
      __name2(xi, "xi");
      a(xi, "_addListener");
      P.prototype.addListener = a(function(e, t) {
        return xi(this, e, t, false);
      }, "addListener");
      P.prototype.on = P.prototype.addListener;
      P.prototype.prependListener = a(function(e, t) {
        return xi(this, e, t, true);
      }, "prependListener");
      function La() {
        if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = true, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
      }
      __name(La, "La");
      __name2(La, "La");
      a(La, "onceWrapper");
      function vi(r, e, t) {
        var n = {
          fired: false,
          wrapFn: void 0,
          target: r,
          type: e,
          listener: t
        }, i = La.bind(n);
        return i.listener = t, n.wrapFn = i, i;
      }
      __name(vi, "vi");
      __name2(vi, "vi");
      a(vi, "_onceWrap");
      P.prototype.once = a(function(e, t) {
        return xt(t), this.on(e, vi(this, e, t)), this;
      }, "once");
      P.prototype.prependOnceListener = a(function(e, t) {
        return xt(t), this.prependListener(e, vi(this, e, t)), this;
      }, "prependOnceListener");
      P.prototype.removeListener = a(function(e, t) {
        var n, i, s, o, u;
        if (xt(t), i = this._events, i === void 0) return this;
        if (n = i[e], n === void 0) return this;
        if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, n.listener || t));
        else if (typeof n != "function") {
          for (s = -1, o = n.length - 1; o >= 0; o--) if (n[o] === t || n[o].listener === t) {
            u = n[o].listener, s = o;
            break;
          }
          if (s < 0) return this;
          s === 0 ? n.shift() : Ba(n, s), n.length === 1 && (i[e] = n[0]), i.removeListener !== void 0 && this.emit("removeListener", e, u || t);
        }
        return this;
      }, "removeListener");
      P.prototype.off = P.prototype.removeListener;
      P.prototype.removeAllListeners = a(function(e) {
        var t, n, i;
        if (n = this._events, n === void 0) return this;
        if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete n[e]), this;
        if (arguments.length === 0) {
          var s = Object.keys(n), o;
          for (i = 0; i < s.length; ++i) o = s[i], o !== "removeListener" && this.removeAllListeners(
            o
          );
          return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
        }
        if (t = n[e], typeof t == "function") this.removeListener(e, t);
        else if (t !== void 0) for (i = t.length - 1; i >= 0; i--) this.removeListener(e, t[i]);
        return this;
      }, "removeAllListeners");
      function Si(r, e, t) {
        var n = r._events;
        if (n === void 0) return [];
        var i = n[e];
        return i === void 0 ? [] : typeof i == "function" ? t ? [i.listener || i] : [i] : t ? Fa(i) : Ai(i, i.length);
      }
      __name(Si, "Si");
      __name2(Si, "Si");
      a(Si, "_listeners");
      P.prototype.listeners = a(function(e) {
        return Si(this, e, true);
      }, "listeners");
      P.prototype.rawListeners = a(function(e) {
        return Si(this, e, false);
      }, "rawListeners");
      P.listenerCount = function(r, e) {
        return typeof r.listenerCount == "function" ? r.listenerCount(e) : Ei.call(r, e);
      };
      P.prototype.listenerCount = Ei;
      function Ei(r) {
        var e = this._events;
        if (e !== void 0) {
          var t = e[r];
          if (typeof t == "function")
            return 1;
          if (t !== void 0) return t.length;
        }
        return 0;
      }
      __name(Ei, "Ei");
      __name2(Ei, "Ei");
      a(Ei, "listenerCount");
      P.prototype.eventNames = a(function() {
        return this._eventsCount > 0 ? bt(this._events) : [];
      }, "eventNames");
      function Ai(r, e) {
        for (var t = new Array(e), n = 0; n < e; ++n) t[n] = r[n];
        return t;
      }
      __name(Ai, "Ai");
      __name2(Ai, "Ai");
      a(Ai, "arrayClone");
      function Ba(r, e) {
        for (; e + 1 < r.length; e++) r[e] = r[e + 1];
        r.pop();
      }
      __name(Ba, "Ba");
      __name2(Ba, "Ba");
      a(Ba, "spliceOne");
      function Fa(r) {
        for (var e = new Array(r.length), t = 0; t < e.length; ++t) e[t] = r[t].listener || r[t];
        return e;
      }
      __name(Fa, "Fa");
      __name2(Fa, "Fa");
      a(Fa, "unwrapListeners");
      function Ma(r, e) {
        return new Promise(function(t, n) {
          function i(o) {
            r.removeListener(e, s), n(o);
          }
          __name(i, "i");
          __name2(i, "i");
          a(i, "errorListener");
          function s() {
            typeof r.removeListener == "function" && r.removeListener("error", i), t([].slice.call(arguments));
          }
          __name(s, "s");
          __name2(s, "s");
          a(s, "resolver"), Ci(r, e, s, { once: true }), e !== "error" && ka(r, i, { once: true });
        });
      }
      __name(Ma, "Ma");
      __name2(Ma, "Ma");
      a(Ma, "once");
      function ka(r, e, t) {
        typeof r.on == "function" && Ci(r, "error", e, t);
      }
      __name(ka, "ka");
      __name2(ka, "ka");
      a(
        ka,
        "addErrorHandlerIfEventEmitter"
      );
      function Ci(r, e, t, n) {
        if (typeof r.on == "function") n.once ? r.once(e, t) : r.on(e, t);
        else if (typeof r.addEventListener == "function") r.addEventListener(e, a(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function i(s) {
          n.once && r.removeEventListener(e, i), t(s);
        }, "i"), "i"), "wrapListener"));
        else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof r);
      }
      __name(Ci, "Ci");
      __name2(Ci, "Ci");
      a(Ci, "eventTargetAgnosticAddListener");
    });
    var Ii = {};
    X(Ii, { Socket: /* @__PURE__ */ __name2(() => he, "Socket"), isIP: /* @__PURE__ */ __name2(() => Oa, "isIP") });
    function Oa(r) {
      return 0;
    }
    __name(Oa, "Oa");
    __name2(Oa, "Oa");
    var Ti;
    var _i;
    var A;
    var he;
    var ze = K(() => {
      "use strict";
      h();
      Ti = xe(Se(), 1);
      a(Oa, "isIP");
      _i = /^[^.]+\./, A = class A2 extends Ti.EventEmitter {
        static {
          __name(this, "A2");
        }
        static {
          __name2(this, "A");
        }
        constructor() {
          super(
            ...arguments
          );
          E(this, "opts", {});
          E(this, "connecting", false);
          E(this, "pending", true);
          E(this, "writable", true);
          E(
            this,
            "encrypted",
            false
          );
          E(this, "authorized", false);
          E(this, "destroyed", false);
          E(this, "ws", null);
          E(this, "writeBuffer");
          E(this, "tlsState", 0);
          E(this, "tlsRead");
          E(this, "tlsWrite");
        }
        static get poolQueryViaFetch() {
          return A2.opts.poolQueryViaFetch ?? A2.defaults.poolQueryViaFetch;
        }
        static set poolQueryViaFetch(t) {
          A2.opts.poolQueryViaFetch = t;
        }
        static get fetchEndpoint() {
          return A2.opts.fetchEndpoint ?? A2.defaults.fetchEndpoint;
        }
        static set fetchEndpoint(t) {
          A2.opts.fetchEndpoint = t;
        }
        static get fetchConnectionCache() {
          return true;
        }
        static set fetchConnectionCache(t) {
          console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)");
        }
        static get fetchFunction() {
          return A2.opts.fetchFunction ?? A2.defaults.fetchFunction;
        }
        static set fetchFunction(t) {
          A2.opts.fetchFunction = t;
        }
        static get webSocketConstructor() {
          return A2.opts.webSocketConstructor ?? A2.defaults.webSocketConstructor;
        }
        static set webSocketConstructor(t) {
          A2.opts.webSocketConstructor = t;
        }
        get webSocketConstructor() {
          return this.opts.webSocketConstructor ?? A2.webSocketConstructor;
        }
        set webSocketConstructor(t) {
          this.opts.webSocketConstructor = t;
        }
        static get wsProxy() {
          return A2.opts.wsProxy ?? A2.defaults.wsProxy;
        }
        static set wsProxy(t) {
          A2.opts.wsProxy = t;
        }
        get wsProxy() {
          return this.opts.wsProxy ?? A2.wsProxy;
        }
        set wsProxy(t) {
          this.opts.wsProxy = t;
        }
        static get coalesceWrites() {
          return A2.opts.coalesceWrites ?? A2.defaults.coalesceWrites;
        }
        static set coalesceWrites(t) {
          A2.opts.coalesceWrites = t;
        }
        get coalesceWrites() {
          return this.opts.coalesceWrites ?? A2.coalesceWrites;
        }
        set coalesceWrites(t) {
          this.opts.coalesceWrites = t;
        }
        static get useSecureWebSocket() {
          return A2.opts.useSecureWebSocket ?? A2.defaults.useSecureWebSocket;
        }
        static set useSecureWebSocket(t) {
          A2.opts.useSecureWebSocket = t;
        }
        get useSecureWebSocket() {
          return this.opts.useSecureWebSocket ?? A2.useSecureWebSocket;
        }
        set useSecureWebSocket(t) {
          this.opts.useSecureWebSocket = t;
        }
        static get forceDisablePgSSL() {
          return A2.opts.forceDisablePgSSL ?? A2.defaults.forceDisablePgSSL;
        }
        static set forceDisablePgSSL(t) {
          A2.opts.forceDisablePgSSL = t;
        }
        get forceDisablePgSSL() {
          return this.opts.forceDisablePgSSL ?? A2.forceDisablePgSSL;
        }
        set forceDisablePgSSL(t) {
          this.opts.forceDisablePgSSL = t;
        }
        static get disableSNI() {
          return A2.opts.disableSNI ?? A2.defaults.disableSNI;
        }
        static set disableSNI(t) {
          A2.opts.disableSNI = t;
        }
        get disableSNI() {
          return this.opts.disableSNI ?? A2.disableSNI;
        }
        set disableSNI(t) {
          this.opts.disableSNI = t;
        }
        static get disableWarningInBrowsers() {
          return A2.opts.disableWarningInBrowsers ?? A2.defaults.disableWarningInBrowsers;
        }
        static set disableWarningInBrowsers(t) {
          A2.opts.disableWarningInBrowsers = t;
        }
        get disableWarningInBrowsers() {
          return this.opts.disableWarningInBrowsers ?? A2.disableWarningInBrowsers;
        }
        set disableWarningInBrowsers(t) {
          this.opts.disableWarningInBrowsers = t;
        }
        static get pipelineConnect() {
          return A2.opts.pipelineConnect ?? A2.defaults.pipelineConnect;
        }
        static set pipelineConnect(t) {
          A2.opts.pipelineConnect = t;
        }
        get pipelineConnect() {
          return this.opts.pipelineConnect ?? A2.pipelineConnect;
        }
        set pipelineConnect(t) {
          this.opts.pipelineConnect = t;
        }
        static get subtls() {
          return A2.opts.subtls ?? A2.defaults.subtls;
        }
        static set subtls(t) {
          A2.opts.subtls = t;
        }
        get subtls() {
          return this.opts.subtls ?? A2.subtls;
        }
        set subtls(t) {
          this.opts.subtls = t;
        }
        static get pipelineTLS() {
          return A2.opts.pipelineTLS ?? A2.defaults.pipelineTLS;
        }
        static set pipelineTLS(t) {
          A2.opts.pipelineTLS = t;
        }
        get pipelineTLS() {
          return this.opts.pipelineTLS ?? A2.pipelineTLS;
        }
        set pipelineTLS(t) {
          this.opts.pipelineTLS = t;
        }
        static get rootCerts() {
          return A2.opts.rootCerts ?? A2.defaults.rootCerts;
        }
        static set rootCerts(t) {
          A2.opts.rootCerts = t;
        }
        get rootCerts() {
          return this.opts.rootCerts ?? A2.rootCerts;
        }
        set rootCerts(t) {
          this.opts.rootCerts = t;
        }
        wsProxyAddrForHost(t, n) {
          let i = this.wsProxy;
          if (i === void 0) throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");
          return typeof i == "function" ? i(t, n) : `${i}?address=${t}:${n}`;
        }
        setNoDelay() {
          return this;
        }
        setKeepAlive() {
          return this;
        }
        ref() {
          return this;
        }
        unref() {
          return this;
        }
        connect(t, n, i) {
          this.connecting = true, i && this.once("connect", i);
          let s = a(() => {
            this.connecting = false, this.pending = false, this.emit("connect"), this.emit("ready");
          }, "handleWebSocketOpen"), o = a((c, l = false) => {
            c.binaryType = "arraybuffer", c.addEventListener("error", (f) => {
              this.emit("error", f), this.emit("close");
            }), c.addEventListener("message", (f) => {
              if (this.tlsState === 0) {
                let m = d.from(f.data);
                this.emit("data", m);
              }
            }), c.addEventListener("close", () => {
              this.destroyed = true, this.emit("close");
            }), l ? s() : c.addEventListener("open", s);
          }, "configureWebSocket"), u;
          try {
            u = this.wsProxyAddrForHost(n, typeof t == "string" ? parseInt(t, 10) : t);
          } catch (c) {
            this.emit("error", c), this.emit("close");
            return;
          }
          try {
            let l = (this.useSecureWebSocket ? "wss:" : "ws:") + "//" + u;
            if (this.webSocketConstructor !== void 0) this.ws = new this.webSocketConstructor(l), o(this.ws);
            else try {
              this.ws = new WebSocket(l), o(this.ws);
            } catch {
              this.ws = new __unstable_WebSocket(l), o(
                this.ws
              );
            }
          } catch (c) {
            let f = (this.useSecureWebSocket ? "https:" : "http:") + "//" + u;
            fetch(f, { headers: { Upgrade: "websocket" } }).then((m) => {
              if (this.ws = m.webSocket, this.ws == null) throw c;
              this.ws.accept(), o(this.ws, true);
            }).catch((m) => {
              this.emit("error", new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${m}`)), this.emit("close");
            });
          }
        }
        async startTls(t) {
          if (this.subtls === void 0) throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");
          this.tlsState = 1;
          let n = await this.subtls.TrustedCert.databaseFromPEM(this.rootCerts), i = new this.subtls.WebSocketReadQueue(this.ws), s = i.read.bind(i), o = this.rawWrite.bind(this), { read: u, write: c } = await this.subtls.startTls(t, n, s, o, { useSNI: !this.disableSNI, expectPreData: this.pipelineTLS ? new Uint8Array([83]) : void 0 });
          this.tlsRead = u, this.tlsWrite = c, this.tlsState = 2, this.encrypted = true, this.authorized = true, this.emit(
            "secureConnection",
            this
          ), this.tlsReadLoop().catch((l) => {
            this.destroyed || (this.destroyed = true, this.emit("error", l), this.ws?.close());
          });
        }
        async tlsReadLoop() {
          for (; ; ) {
            let t = await this.tlsRead();
            if (t === void 0) break;
            {
              let n = d.from(t);
              this.emit("data", n);
            }
          }
        }
        rawWrite(t) {
          if (!this.coalesceWrites) {
            this.ws && this.ws.send(t);
            return;
          }
          if (this.writeBuffer === void 0) this.writeBuffer = t, setTimeout(() => {
            this.ws && this.ws.send(this.writeBuffer), this.writeBuffer = void 0;
          }, 0);
          else {
            let n = new Uint8Array(this.writeBuffer.length + t.length);
            n.set(this.writeBuffer), n.set(t, this.writeBuffer.length), this.writeBuffer = n;
          }
        }
        write(t, n = "utf8", i = (s) => {
        }) {
          return t.length === 0 ? (i(), true) : (typeof t == "string" && (t = d.from(t, n)), this.tlsState === 0 ? (this.rawWrite(t), i()) : this.tlsState === 1 ? this.once("secureConnection", () => {
            this.write(t, n, i);
          }) : (this.tlsWrite(t), i()), true);
        }
        end(t = d.alloc(0), n = "utf8", i = () => {
        }) {
          return this.write(t, n, () => {
            this.ws?.close(), i();
          }), this;
        }
        destroy() {
          return this.destroyed = true, this.end();
        }
      };
      a(A, "Socket"), E(A, "defaults", {
        poolQueryViaFetch: false,
        fetchEndpoint: a((t, n, i) => {
          let s;
          return i?.jwtAuth ? s = t.replace(_i, "apiauth.") : s = t.replace(_i, "api."), "https://" + s + "/sql";
        }, "fetchEndpoint"),
        fetchConnectionCache: true,
        fetchFunction: void 0,
        webSocketConstructor: void 0,
        wsProxy: a((t) => t + "/v2", "wsProxy"),
        useSecureWebSocket: true,
        forceDisablePgSSL: true,
        coalesceWrites: true,
        pipelineConnect: "password",
        subtls: void 0,
        rootCerts: "",
        pipelineTLS: false,
        disableSNI: false,
        disableWarningInBrowsers: false
      }), E(A, "opts", {});
      he = A;
    });
    var nr = T((Pi) => {
      "use strict";
      h();
      Pi.parse = function(r, e) {
        return new rr(r, e).parse();
      };
      var St = class St2 {
        static {
          __name(this, "St2");
        }
        static {
          __name2(this, "St");
        }
        constructor(e, t) {
          this.source = e, this.transform = t || Ua, this.position = 0, this.entries = [], this.recorded = [], this.dimension = 0;
        }
        isEof() {
          return this.position >= this.source.length;
        }
        nextCharacter() {
          var e = this.source[this.position++];
          return e === "\\" ? { value: this.source[this.position++], escaped: true } : { value: e, escaped: false };
        }
        record(e) {
          this.recorded.push(
            e
          );
        }
        newEntry(e) {
          var t;
          (this.recorded.length > 0 || e) && (t = this.recorded.join(""), t === "NULL" && !e && (t = null), t !== null && (t = this.transform(t)), this.entries.push(t), this.recorded = []);
        }
        consumeDimensions() {
          if (this.source[0] === "[") for (; !this.isEof(); ) {
            var e = this.nextCharacter();
            if (e.value === "=") break;
          }
        }
        parse(e) {
          var t, n, i;
          for (this.consumeDimensions(); !this.isEof(); ) if (t = this.nextCharacter(), t.value === "{" && !i) this.dimension++, this.dimension > 1 && (n = new St2(this.source.substr(this.position - 1), this.transform), this.entries.push(n.parse(
            true
          )), this.position += n.position - 2);
          else if (t.value === "}" && !i) {
            if (this.dimension--, !this.dimension && (this.newEntry(), e)) return this.entries;
          } else t.value === '"' && !t.escaped ? (i && this.newEntry(true), i = !i) : t.value === "," && !i ? this.newEntry() : this.record(t.value);
          if (this.dimension !== 0) throw new Error("array dimension not balanced");
          return this.entries;
        }
      };
      a(St, "ArrayParser");
      var rr = St;
      function Ua(r) {
        return r;
      }
      __name(Ua, "Ua");
      __name2(Ua, "Ua");
      a(Ua, "identity");
    });
    var ir = T((Of, Ri) => {
      h();
      var Da = nr();
      Ri.exports = { create: a(function(r, e) {
        return { parse: a(function() {
          return Da.parse(r, e);
        }, "parse") };
      }, "create") };
    });
    var Fi = T((Qf, Bi) => {
      "use strict";
      h();
      var Qa = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/, qa = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/, Na = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/, Wa = /^-?infinity$/;
      Bi.exports = a(function(e) {
        if (Wa.test(e)) return Number(e.replace("i", "I"));
        var t = Qa.exec(e);
        if (!t) return Ha(
          e
        ) || null;
        var n = !!t[8], i = parseInt(t[1], 10);
        n && (i = Li(i));
        var s = parseInt(t[2], 10) - 1, o = t[3], u = parseInt(
          t[4],
          10
        ), c = parseInt(t[5], 10), l = parseInt(t[6], 10), f = t[7];
        f = f ? 1e3 * parseFloat(f) : 0;
        var m, g = ja(e);
        return g != null ? (m = new Date(Date.UTC(i, s, o, u, c, l, f)), sr(i) && m.setUTCFullYear(i), g !== 0 && m.setTime(m.getTime() - g)) : (m = new Date(i, s, o, u, c, l, f), sr(i) && m.setFullYear(i)), m;
      }, "parseDate");
      function Ha(r) {
        var e = qa.exec(r);
        if (e) {
          var t = parseInt(e[1], 10), n = !!e[4];
          n && (t = Li(t));
          var i = parseInt(e[2], 10) - 1, s = e[3], o = new Date(t, i, s);
          return sr(
            t
          ) && o.setFullYear(t), o;
        }
      }
      __name(Ha, "Ha");
      __name2(Ha, "Ha");
      a(Ha, "getDate");
      function ja(r) {
        if (r.endsWith("+00")) return 0;
        var e = Na.exec(r.split(" ")[1]);
        if (e) {
          var t = e[1];
          if (t === "Z") return 0;
          var n = t === "-" ? -1 : 1, i = parseInt(e[2], 10) * 3600 + parseInt(
            e[3] || 0,
            10
          ) * 60 + parseInt(e[4] || 0, 10);
          return i * n * 1e3;
        }
      }
      __name(ja, "ja");
      __name2(ja, "ja");
      a(ja, "timeZoneOffset");
      function Li(r) {
        return -(r - 1);
      }
      __name(Li, "Li");
      __name2(Li, "Li");
      a(Li, "bcYearToNegativeYear");
      function sr(r) {
        return r >= 0 && r < 100;
      }
      __name(sr, "sr");
      __name2(sr, "sr");
      a(sr, "is0To99");
    });
    var ki = T((Wf, Mi) => {
      h();
      Mi.exports = Ga;
      var $a = Object.prototype.hasOwnProperty;
      function Ga(r) {
        for (var e = 1; e < arguments.length; e++) {
          var t = arguments[e];
          for (var n in t) $a.call(t, n) && (r[n] = t[n]);
        }
        return r;
      }
      __name(Ga, "Ga");
      __name2(Ga, "Ga");
      a(Ga, "extend");
    });
    var Di = T(($f, Ui) => {
      "use strict";
      h();
      var Ka = ki();
      Ui.exports = Ue;
      function Ue(r) {
        if (!(this instanceof Ue))
          return new Ue(r);
        Ka(this, su(r));
      }
      __name(Ue, "Ue");
      __name2(Ue, "Ue");
      a(Ue, "PostgresInterval");
      var Va = [
        "seconds",
        "minutes",
        "hours",
        "days",
        "months",
        "years"
      ];
      Ue.prototype.toPostgres = function() {
        var r = Va.filter(this.hasOwnProperty, this);
        return this.milliseconds && r.indexOf("seconds") < 0 && r.push("seconds"), r.length === 0 ? "0" : r.map(function(e) {
          var t = this[e] || 0;
          return e === "seconds" && this.milliseconds && (t = (t + this.milliseconds / 1e3).toFixed(6).replace(
            /\.?0+$/,
            ""
          )), t + " " + e;
        }, this).join(" ");
      };
      var za = { years: "Y", months: "M", days: "D", hours: "H", minutes: "M", seconds: "S" }, Ya = ["years", "months", "days"], Za = ["hours", "minutes", "seconds"];
      Ue.prototype.toISOString = Ue.prototype.toISO = function() {
        var r = Ya.map(t, this).join(""), e = Za.map(t, this).join("");
        return "P" + r + "T" + e;
        function t(n) {
          var i = this[n] || 0;
          return n === "seconds" && this.milliseconds && (i = (i + this.milliseconds / 1e3).toFixed(6).replace(
            /0+$/,
            ""
          )), i + za[n];
        }
        __name(t, "t");
        __name2(t, "t");
      };
      var or = "([+-]?\\d+)", Ja = or + "\\s+years?", Xa = or + "\\s+mons?", eu = or + "\\s+days?", tu = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?", ru = new RegExp([Ja, Xa, eu, tu].map(function(r) {
        return "(" + r + ")?";
      }).join("\\s*")), Oi = { years: 2, months: 4, days: 6, hours: 9, minutes: 10, seconds: 11, milliseconds: 12 }, nu = ["hours", "minutes", "seconds", "milliseconds"];
      function iu(r) {
        var e = r + "000000".slice(r.length);
        return parseInt(
          e,
          10
        ) / 1e3;
      }
      __name(iu, "iu");
      __name2(iu, "iu");
      a(iu, "parseMilliseconds");
      function su(r) {
        if (!r) return {};
        var e = ru.exec(r), t = e[8] === "-";
        return Object.keys(Oi).reduce(function(n, i) {
          var s = Oi[i], o = e[s];
          return !o || (o = i === "milliseconds" ? iu(o) : parseInt(o, 10), !o) || (t && ~nu.indexOf(i) && (o *= -1), n[i] = o), n;
        }, {});
      }
      __name(su, "su");
      __name2(su, "su");
      a(su, "parse");
    });
    var Ni = T((Vf, qi) => {
      "use strict";
      h();
      var Qi = d.from || d;
      qi.exports = a(function(e) {
        if (/^\\x/.test(e)) return Qi(
          e.substr(2),
          "hex"
        );
        for (var t = "", n = 0; n < e.length; ) if (e[n] !== "\\") t += e[n], ++n;
        else if (/[0-7]{3}/.test(e.substr(n + 1, 3))) t += String.fromCharCode(parseInt(e.substr(n + 1, 3), 8)), n += 4;
        else {
          for (var i = 1; n + i < e.length && e[n + i] === "\\"; ) i++;
          for (var s = 0; s < Math.floor(i / 2); ++s) t += "\\";
          n += Math.floor(i / 2) * 2;
        }
        return Qi(t, "binary");
      }, "parseBytea");
    });
    var Vi = T((Zf, Ki) => {
      h();
      var Ye = nr(), Ze = ir(), Et = Fi(), Hi = Di(), ji = Ni();
      function At(r) {
        return a(function(t) {
          return t === null ? t : r(t);
        }, "nullAllowed");
      }
      __name(At, "At");
      __name2(At, "At");
      a(At, "allowNull");
      function $i(r) {
        return r === null ? r : r === "TRUE" || r === "t" || r === "true" || r === "y" || r === "yes" || r === "on" || r === "1";
      }
      __name($i, "$i");
      __name2($i, "$i");
      a($i, "parseBool");
      function ou(r) {
        return r ? Ye.parse(r, $i) : null;
      }
      __name(ou, "ou");
      __name2(ou, "ou");
      a(ou, "parseBoolArray");
      function au(r) {
        return parseInt(r, 10);
      }
      __name(au, "au");
      __name2(au, "au");
      a(au, "parseBaseTenInt");
      function ar(r) {
        return r ? Ye.parse(r, At(au)) : null;
      }
      __name(ar, "ar");
      __name2(ar, "ar");
      a(ar, "parseIntegerArray");
      function uu(r) {
        return r ? Ye.parse(r, At(function(e) {
          return Gi(e).trim();
        })) : null;
      }
      __name(uu, "uu");
      __name2(uu, "uu");
      a(uu, "parseBigIntegerArray");
      var cu = a(function(r) {
        if (!r) return null;
        var e = Ze.create(r, function(t) {
          return t !== null && (t = fr(t)), t;
        });
        return e.parse();
      }, "parsePointArray"), ur = a(function(r) {
        if (!r) return null;
        var e = Ze.create(r, function(t) {
          return t !== null && (t = parseFloat(t)), t;
        });
        return e.parse();
      }, "parseFloatArray"), te = a(function(r) {
        if (!r) return null;
        var e = Ze.create(r);
        return e.parse();
      }, "parseStringArray"), cr = a(function(r) {
        if (!r) return null;
        var e = Ze.create(
          r,
          function(t) {
            return t !== null && (t = Et(t)), t;
          }
        );
        return e.parse();
      }, "parseDateArray"), lu = a(function(r) {
        if (!r)
          return null;
        var e = Ze.create(r, function(t) {
          return t !== null && (t = Hi(t)), t;
        });
        return e.parse();
      }, "parseIntervalArray"), fu = a(function(r) {
        return r ? Ye.parse(r, At(ji)) : null;
      }, "parseByteAArray"), lr = a(function(r) {
        return parseInt(r, 10);
      }, "parseInteger"), Gi = a(function(r) {
        var e = String(r);
        return /^\d+$/.test(e) ? e : r;
      }, "parseBigInteger"), Wi = a(function(r) {
        return r ? Ye.parse(r, At(JSON.parse)) : null;
      }, "parseJsonArray"), fr = a(
        function(r) {
          return r[0] !== "(" ? null : (r = r.substring(1, r.length - 1).split(","), { x: parseFloat(r[0]), y: parseFloat(
            r[1]
          ) });
        },
        "parsePoint"
      ), hu = a(function(r) {
        if (r[0] !== "<" && r[1] !== "(") return null;
        for (var e = "(", t = "", n = false, i = 2; i < r.length - 1; i++) {
          if (n || (e += r[i]), r[i] === ")") {
            n = true;
            continue;
          } else if (!n) continue;
          r[i] !== "," && (t += r[i]);
        }
        var s = fr(e);
        return s.radius = parseFloat(t), s;
      }, "parseCircle"), pu = a(function(r) {
        r(20, Gi), r(21, lr), r(23, lr), r(26, lr), r(700, parseFloat), r(701, parseFloat), r(16, $i), r(1082, Et), r(1114, Et), r(1184, Et), r(
          600,
          fr
        ), r(651, te), r(718, hu), r(1e3, ou), r(1001, fu), r(1005, ar), r(1007, ar), r(1028, ar), r(1016, uu), r(1017, cu), r(1021, ur), r(1022, ur), r(1231, ur), r(1014, te), r(1015, te), r(1008, te), r(1009, te), r(1040, te), r(1041, te), r(
          1115,
          cr
        ), r(1182, cr), r(1185, cr), r(1186, Hi), r(1187, lu), r(17, ji), r(114, JSON.parse.bind(JSON)), r(3802, JSON.parse.bind(JSON)), r(199, Wi), r(3807, Wi), r(3907, te), r(2951, te), r(791, te), r(1183, te), r(1270, te);
      }, "init");
      Ki.exports = { init: pu };
    });
    var Yi = T((eh, zi) => {
      "use strict";
      h();
      var z = 1e6;
      function du(r) {
        var e = r.readInt32BE(0), t = r.readUInt32BE(
          4
        ), n = "";
        e < 0 && (e = ~e + (t === 0), t = ~t + 1 >>> 0, n = "-");
        var i = "", s, o, u, c, l, f;
        {
          if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
          for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
          i = c + u + i;
        }
        {
          if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
          for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
          i = c + u + i;
        }
        {
          if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
          for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
          i = c + u + i;
        }
        return s = e % z, o = 4294967296 * s + t, u = "" + o % z, n + u + i;
      }
      __name(du, "du");
      __name2(du, "du");
      a(du, "readInt8");
      zi.exports = du;
    });
    var ts = T((nh, es) => {
      h();
      var yu = Yi(), B = a(function(r, e, t, n, i) {
        t = t || 0, n = n || false, i = i || function(w, S, k) {
          return w * Math.pow(2, k) + S;
        };
        var s = t >> 3, o = a(function(w) {
          return n ? ~w & 255 : w;
        }, "inv"), u = 255, c = 8 - t % 8;
        e < c && (u = 255 << 8 - e & 255, c = e), t && (u = u >> t % 8);
        var l = 0;
        t % 8 + e >= 8 && (l = i(0, o(r[s]) & u, c));
        for (var f = e + t >> 3, m = s + 1; m < f; m++) l = i(l, o(
          r[m]
        ), 8);
        var g = (e + t) % 8;
        return g > 0 && (l = i(l, o(r[f]) >> 8 - g, g)), l;
      }, "parseBits"), Xi = a(function(r, e, t) {
        var n = Math.pow(2, t - 1) - 1, i = B(r, 1), s = B(r, t, 1);
        if (s === 0) return 0;
        var o = 1, u = a(function(l, f, m) {
          l === 0 && (l = 1);
          for (var g = 1; g <= m; g++) o /= 2, (f & 1 << m - g) > 0 && (l += o);
          return l;
        }, "parsePrecisionBits"), c = B(r, e, t + 1, false, u);
        return s == Math.pow(
          2,
          t + 1
        ) - 1 ? c === 0 ? i === 0 ? 1 / 0 : -1 / 0 : NaN : (i === 0 ? 1 : -1) * Math.pow(2, s - n) * c;
      }, "parseFloatFromBits"), mu = a(function(r) {
        return B(r, 1) == 1 ? -1 * (B(r, 15, 1, true) + 1) : B(r, 15, 1);
      }, "parseInt16"), Zi = a(function(r) {
        return B(r, 1) == 1 ? -1 * (B(
          r,
          31,
          1,
          true
        ) + 1) : B(r, 31, 1);
      }, "parseInt32"), gu = a(function(r) {
        return Xi(r, 23, 8);
      }, "parseFloat32"), wu = a(function(r) {
        return Xi(r, 52, 11);
      }, "parseFloat64"), bu = a(function(r) {
        var e = B(r, 16, 32);
        if (e == 49152) return NaN;
        for (var t = Math.pow(1e4, B(r, 16, 16)), n = 0, i = [], s = B(r, 16), o = 0; o < s; o++) n += B(r, 16, 64 + 16 * o) * t, t /= 1e4;
        var u = Math.pow(10, B(
          r,
          16,
          48
        ));
        return (e === 0 ? 1 : -1) * Math.round(n * u) / u;
      }, "parseNumeric"), Ji = a(function(r, e) {
        var t = B(e, 1), n = B(
          e,
          63,
          1
        ), i = new Date((t === 0 ? 1 : -1) * n / 1e3 + 9466848e5);
        return r || i.setTime(i.getTime() + i.getTimezoneOffset() * 6e4), i.usec = n % 1e3, i.getMicroSeconds = function() {
          return this.usec;
        }, i.setMicroSeconds = function(s) {
          this.usec = s;
        }, i.getUTCMicroSeconds = function() {
          return this.usec;
        }, i;
      }, "parseDate"), Je = a(
        function(r) {
          for (var e = B(
            r,
            32
          ), t = B(r, 32, 32), n = B(r, 32, 64), i = 96, s = [], o = 0; o < e; o++) s[o] = B(r, 32, i), i += 32, i += 32;
          var u = a(function(l) {
            var f = B(r, 32, i);
            if (i += 32, f == 4294967295) return null;
            var m;
            if (l == 23 || l == 20) return m = B(r, f * 8, i), i += f * 8, m;
            if (l == 25) return m = r.toString(this.encoding, i >> 3, (i += f << 3) >> 3), m;
            console.log("ERROR: ElementType not implemented: " + l);
          }, "parseElement"), c = a(function(l, f) {
            var m = [], g;
            if (l.length > 1) {
              var w = l.shift();
              for (g = 0; g < w; g++) m[g] = c(l, f);
              l.unshift(w);
            } else for (g = 0; g < l[0]; g++) m[g] = u(f);
            return m;
          }, "parse");
          return c(s, n);
        },
        "parseArray"
      ), xu = a(function(r) {
        return r.toString("utf8");
      }, "parseText"), vu = a(function(r) {
        return r === null ? null : B(r, 8) > 0;
      }, "parseBool"), Su = a(function(r) {
        r(20, yu), r(21, mu), r(23, Zi), r(26, Zi), r(1700, bu), r(700, gu), r(701, wu), r(16, vu), r(1114, Ji.bind(null, false)), r(1184, Ji.bind(null, true)), r(1e3, Je), r(1007, Je), r(1016, Je), r(1008, Je), r(1009, Je), r(25, xu);
      }, "init");
      es.exports = { init: Su };
    });
    var ns = T((oh, rs) => {
      h();
      rs.exports = {
        BOOL: 16,
        BYTEA: 17,
        CHAR: 18,
        INT8: 20,
        INT2: 21,
        INT4: 23,
        REGPROC: 24,
        TEXT: 25,
        OID: 26,
        TID: 27,
        XID: 28,
        CID: 29,
        JSON: 114,
        XML: 142,
        PG_NODE_TREE: 194,
        SMGR: 210,
        PATH: 602,
        POLYGON: 604,
        CIDR: 650,
        FLOAT4: 700,
        FLOAT8: 701,
        ABSTIME: 702,
        RELTIME: 703,
        TINTERVAL: 704,
        CIRCLE: 718,
        MACADDR8: 774,
        MONEY: 790,
        MACADDR: 829,
        INET: 869,
        ACLITEM: 1033,
        BPCHAR: 1042,
        VARCHAR: 1043,
        DATE: 1082,
        TIME: 1083,
        TIMESTAMP: 1114,
        TIMESTAMPTZ: 1184,
        INTERVAL: 1186,
        TIMETZ: 1266,
        BIT: 1560,
        VARBIT: 1562,
        NUMERIC: 1700,
        REFCURSOR: 1790,
        REGPROCEDURE: 2202,
        REGOPER: 2203,
        REGOPERATOR: 2204,
        REGCLASS: 2205,
        REGTYPE: 2206,
        UUID: 2950,
        TXID_SNAPSHOT: 2970,
        PG_LSN: 3220,
        PG_NDISTINCT: 3361,
        PG_DEPENDENCIES: 3402,
        TSVECTOR: 3614,
        TSQUERY: 3615,
        GTSVECTOR: 3642,
        REGCONFIG: 3734,
        REGDICTIONARY: 3769,
        JSONB: 3802,
        REGNAMESPACE: 4089,
        REGROLE: 4096
      };
    });
    var tt = T((et) => {
      h();
      var Eu = Vi(), Au = ts(), Cu = ir(), _u = ns();
      et.getTypeParser = Tu;
      et.setTypeParser = Iu;
      et.arrayParser = Cu;
      et.builtins = _u;
      var Xe = { text: {}, binary: {} };
      function is(r) {
        return String(r);
      }
      __name(is, "is");
      __name2(is, "is");
      a(is, "noParse");
      function Tu(r, e) {
        return e = e || "text", Xe[e] && Xe[e][r] || is;
      }
      __name(Tu, "Tu");
      __name2(Tu, "Tu");
      a(Tu, "getTypeParser");
      function Iu(r, e, t) {
        typeof e == "function" && (t = e, e = "text"), Xe[e][r] = t;
      }
      __name(Iu, "Iu");
      __name2(Iu, "Iu");
      a(Iu, "setTypeParser");
      Eu.init(function(r, e) {
        Xe.text[r] = e;
      });
      Au.init(function(r, e) {
        Xe.binary[r] = e;
      });
    });
    var _t = T((fh, ss) => {
      "use strict";
      h();
      var Pu = tt();
      function Ct(r) {
        this._types = r || Pu, this.text = {}, this.binary = {};
      }
      __name(Ct, "Ct");
      __name2(Ct, "Ct");
      a(Ct, "TypeOverrides");
      Ct.prototype.getOverrides = function(r) {
        switch (r) {
          case "text":
            return this.text;
          case "binary":
            return this.binary;
          default:
            return {};
        }
      };
      Ct.prototype.setTypeParser = function(r, e, t) {
        typeof e == "function" && (t = e, e = "text"), this.getOverrides(e)[r] = t;
      };
      Ct.prototype.getTypeParser = function(r, e) {
        return e = e || "text", this.getOverrides(e)[r] || this._types.getTypeParser(r, e);
      };
      ss.exports = Ct;
    });
    function rt(r) {
      let e = 1779033703, t = 3144134277, n = 1013904242, i = 2773480762, s = 1359893119, o = 2600822924, u = 528734635, c = 1541459225, l = 0, f = 0, m = [
        1116352408,
        1899447441,
        3049323471,
        3921009573,
        961987163,
        1508970993,
        2453635748,
        2870763221,
        3624381080,
        310598401,
        607225278,
        1426881987,
        1925078388,
        2162078206,
        2614888103,
        3248222580,
        3835390401,
        4022224774,
        264347078,
        604807628,
        770255983,
        1249150122,
        1555081692,
        1996064986,
        2554220882,
        2821834349,
        2952996808,
        3210313671,
        3336571891,
        3584528711,
        113926993,
        338241895,
        666307205,
        773529912,
        1294757372,
        1396182291,
        1695183700,
        1986661051,
        2177026350,
        2456956037,
        2730485921,
        2820302411,
        3259730800,
        3345764771,
        3516065817,
        3600352804,
        4094571909,
        275423344,
        430227734,
        506948616,
        659060556,
        883997877,
        958139571,
        1322822218,
        1537002063,
        1747873779,
        1955562222,
        2024104815,
        2227730452,
        2361852424,
        2428436474,
        2756734187,
        3204031479,
        3329325298
      ], g = a((I, C) => I >>> C | I << 32 - C, "rrot"), w = new Uint32Array(64), S = new Uint8Array(64), k = a(() => {
        for (let R = 0, $ = 0; R < 16; R++, $ += 4) w[R] = S[$] << 24 | S[$ + 1] << 16 | S[$ + 2] << 8 | S[$ + 3];
        for (let R = 16; R < 64; R++) {
          let $ = g(w[R - 15], 7) ^ g(w[R - 15], 18) ^ w[R - 15] >>> 3, Ae = g(
            w[R - 2],
            17
          ) ^ g(w[R - 2], 19) ^ w[R - 2] >>> 10;
          w[R] = w[R - 16] + $ + w[R - 7] + Ae | 0;
        }
        let I = e, C = t, ne = n, ie = i, j = s, oe = o, ae = u, we = c;
        for (let R = 0; R < 64; R++) {
          let $ = g(j, 6) ^ g(j, 11) ^ g(j, 25), Ae = j & oe ^ ~j & ae, ue = we + $ + Ae + m[R] + w[R] | 0, Ie = g(I, 2) ^ g(
            I,
            13
          ) ^ g(I, 22), ce = I & C ^ I & ne ^ C & ne, G = Ie + ce | 0;
          we = ae, ae = oe, oe = j, j = ie + ue | 0, ie = ne, ne = C, C = I, I = ue + G | 0;
        }
        e = e + I | 0, t = t + C | 0, n = n + ne | 0, i = i + ie | 0, s = s + j | 0, o = o + oe | 0, u = u + ae | 0, c = c + we | 0, f = 0;
      }, "process"), Q = a(
        (I) => {
          typeof I == "string" && (I = new TextEncoder().encode(I));
          for (let C = 0; C < I.length; C++) S[f++] = I[C], f === 64 && k();
          l += I.length;
        },
        "add"
      ), de = a(() => {
        if (S[f++] = 128, f == 64 && k(), f + 8 > 64) {
          for (; f < 64; ) S[f++] = 0;
          k();
        }
        for (; f < 58; ) S[f++] = 0;
        let I = l * 8;
        S[f++] = I / 1099511627776 & 255, S[f++] = I / 4294967296 & 255, S[f++] = I >>> 24, S[f++] = I >>> 16 & 255, S[f++] = I >>> 8 & 255, S[f++] = I & 255, k();
        let C = new Uint8Array(32);
        return C[0] = e >>> 24, C[1] = e >>> 16 & 255, C[2] = e >>> 8 & 255, C[3] = e & 255, C[4] = t >>> 24, C[5] = t >>> 16 & 255, C[6] = t >>> 8 & 255, C[7] = t & 255, C[8] = n >>> 24, C[9] = n >>> 16 & 255, C[10] = n >>> 8 & 255, C[11] = n & 255, C[12] = i >>> 24, C[13] = i >>> 16 & 255, C[14] = i >>> 8 & 255, C[15] = i & 255, C[16] = s >>> 24, C[17] = s >>> 16 & 255, C[18] = s >>> 8 & 255, C[19] = s & 255, C[20] = o >>> 24, C[21] = o >>> 16 & 255, C[22] = o >>> 8 & 255, C[23] = o & 255, C[24] = u >>> 24, C[25] = u >>> 16 & 255, C[26] = u >>> 8 & 255, C[27] = u & 255, C[28] = c >>> 24, C[29] = c >>> 16 & 255, C[30] = c >>> 8 & 255, C[31] = c & 255, C;
      }, "digest");
      return r === void 0 ? { add: Q, digest: de } : (Q(r), de());
    }
    __name(rt, "rt");
    __name2(rt, "rt");
    var os = K(() => {
      "use strict";
      h();
      a(rt, "sha256");
    });
    var M;
    var nt;
    var as = K(() => {
      "use strict";
      h();
      M = class M2 {
        static {
          __name(this, "M2");
        }
        static {
          __name2(this, "M");
        }
        constructor() {
          E(this, "_dataLength", 0);
          E(this, "_bufferLength", 0);
          E(this, "_state", new Int32Array(4));
          E(this, "_buffer", new ArrayBuffer(68));
          E(this, "_buffer8");
          E(this, "_buffer32");
          this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
        }
        static hashByteArray(e, t = false) {
          return this.onePassHasher.start().appendByteArray(
            e
          ).end(t);
        }
        static hashStr(e, t = false) {
          return this.onePassHasher.start().appendStr(e).end(t);
        }
        static hashAsciiStr(e, t = false) {
          return this.onePassHasher.start().appendAsciiStr(e).end(t);
        }
        static _hex(e) {
          let t = M2.hexChars, n = M2.hexOut, i, s, o, u;
          for (u = 0; u < 4; u += 1) for (s = u * 8, i = e[u], o = 0; o < 8; o += 2) n[s + 1 + o] = t.charAt(i & 15), i >>>= 4, n[s + 0 + o] = t.charAt(
            i & 15
          ), i >>>= 4;
          return n.join("");
        }
        static _md5cycle(e, t) {
          let n = e[0], i = e[1], s = e[2], o = e[3];
          n += (i & s | ~i & o) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[1] - 389564586 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[3] - 1044525330 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[5] + 1200080426 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[7] - 45705983 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[9] - 1958414417 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[10] - 42063 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[11] - 1990404162 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[13] - 40341101 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[15] + 1236535329 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & o | s & ~o) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[6] - 1069501632 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[0] - 373897302 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[10] + 38016083 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[4] - 405537848 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[14] - 1019803690 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[8] + 1163531501 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[2] - 51403784 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[12] - 1926607734 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i ^ s ^ o) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[8] - 2022574463 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[14] - 35309556 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[4] + 1272893353 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[10] - 1094730640 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[0] - 358537222 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[6] + 76029189 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[12] - 421815835 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[2] - 995338651 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (s ^ (i | ~o)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[7] + 1126891415 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[5] - 57434055 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[3] - 1894986606 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[1] - 2054922799 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[15] - 30611744 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[13] + 1309151649 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[11] - 1120210379 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[9] - 343485551 | 0, i = (i << 21 | i >>> 11) + s | 0, e[0] = n + e[0] | 0, e[1] = i + e[1] | 0, e[2] = s + e[2] | 0, e[3] = o + e[3] | 0;
        }
        start() {
          return this._dataLength = 0, this._bufferLength = 0, this._state.set(M2.stateIdentity), this;
        }
        appendStr(e) {
          let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o;
          for (o = 0; o < e.length; o += 1) {
            if (s = e.charCodeAt(o), s < 128) t[i++] = s;
            else if (s < 2048) t[i++] = (s >>> 6) + 192, t[i++] = s & 63 | 128;
            else if (s < 55296 || s > 56319) t[i++] = (s >>> 12) + 224, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
            else {
              if (s = (s - 55296) * 1024 + (e.charCodeAt(++o) - 56320) + 65536, s > 1114111) throw new Error(
                "Unicode standard supports code points up to U+10FFFF"
              );
              t[i++] = (s >>> 18) + 240, t[i++] = s >>> 12 & 63 | 128, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
            }
            i >= 64 && (this._dataLength += 64, M2._md5cycle(this._state, n), i -= 64, n[0] = n[16]);
          }
          return this._bufferLength = i, this;
        }
        appendAsciiStr(e) {
          let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
          for (; ; ) {
            for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e.charCodeAt(o++);
            if (i < 64) break;
            this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
          }
          return this._bufferLength = i, this;
        }
        appendByteArray(e) {
          let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
          for (; ; ) {
            for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e[o++];
            if (i < 64) break;
            this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
          }
          return this._bufferLength = i, this;
        }
        getState() {
          let e = this._state;
          return { buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)), buflen: this._bufferLength, length: this._dataLength, state: [e[0], e[1], e[2], e[3]] };
        }
        setState(e) {
          let t = e.buffer, n = e.state, i = this._state, s;
          for (this._dataLength = e.length, this._bufferLength = e.buflen, i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = n[3], s = 0; s < t.length; s += 1) this._buffer8[s] = t.charCodeAt(s);
        }
        end(e = false) {
          let t = this._bufferLength, n = this._buffer8, i = this._buffer32, s = (t >> 2) + 1;
          this._dataLength += t;
          let o = this._dataLength * 8;
          if (n[t] = 128, n[t + 1] = n[t + 2] = n[t + 3] = 0, i.set(M2.buffer32Identity.subarray(s), s), t > 55 && (M2._md5cycle(this._state, i), i.set(M2.buffer32Identity)), o <= 4294967295) i[14] = o;
          else {
            let u = o.toString(16).match(/(.*?)(.{0,8})$/);
            if (u === null) return;
            let c = parseInt(
              u[2],
              16
            ), l = parseInt(u[1], 16) || 0;
            i[14] = c, i[15] = l;
          }
          return M2._md5cycle(this._state, i), e ? this._state : M2._hex(
            this._state
          );
        }
      };
      a(M, "Md5"), E(M, "stateIdentity", new Int32Array([1732584193, -271733879, -1732584194, 271733878])), E(M, "buffer32Identity", new Int32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), E(M, "hexChars", "0123456789abcdef"), E(M, "hexOut", []), E(M, "onePassHasher", new M());
      nt = M;
    });
    var hr = {};
    X(hr, { createHash: /* @__PURE__ */ __name2(() => Lu, "createHash"), createHmac: /* @__PURE__ */ __name2(() => Bu, "createHmac"), randomBytes: /* @__PURE__ */ __name2(() => Ru, "randomBytes") });
    function Ru(r) {
      return crypto.getRandomValues(d.alloc(r));
    }
    __name(Ru, "Ru");
    __name2(Ru, "Ru");
    function Lu(r) {
      if (r === "sha256") return { update: a(function(e) {
        return { digest: a(
          function() {
            return d.from(rt(e));
          },
          "digest"
        ) };
      }, "update") };
      if (r === "md5") return { update: a(function(e) {
        return {
          digest: a(function() {
            return typeof e == "string" ? nt.hashStr(e) : nt.hashByteArray(e);
          }, "digest")
        };
      }, "update") };
      throw new Error(`Hash type '${r}' not supported`);
    }
    __name(Lu, "Lu");
    __name2(Lu, "Lu");
    function Bu(r, e) {
      if (r !== "sha256") throw new Error(`Only sha256 is supported (requested: '${r}')`);
      return { update: a(function(t) {
        return { digest: a(
          function() {
            typeof e == "string" && (e = new TextEncoder().encode(e)), typeof t == "string" && (t = new TextEncoder().encode(
              t
            ));
            let n = e.length;
            if (n > 64) e = rt(e);
            else if (n < 64) {
              let c = new Uint8Array(64);
              c.set(e), e = c;
            }
            let i = new Uint8Array(
              64
            ), s = new Uint8Array(64);
            for (let c = 0; c < 64; c++) i[c] = 54 ^ e[c], s[c] = 92 ^ e[c];
            let o = new Uint8Array(t.length + 64);
            o.set(i, 0), o.set(t, 64);
            let u = new Uint8Array(96);
            return u.set(s, 0), u.set(rt(o), 64), d.from(rt(u));
          },
          "digest"
        ) };
      }, "update") };
    }
    __name(Bu, "Bu");
    __name2(Bu, "Bu");
    var pr = K(() => {
      "use strict";
      h();
      os();
      as();
      a(Ru, "randomBytes");
      a(Lu, "createHash");
      a(Bu, "createHmac");
    });
    var it = T((Ah, dr) => {
      "use strict";
      h();
      dr.exports = {
        host: "localhost",
        user: y.platform === "win32" ? y.env.USERNAME : y.env.USER,
        database: void 0,
        password: null,
        connectionString: void 0,
        port: 5432,
        rows: 0,
        binary: false,
        max: 10,
        idleTimeoutMillis: 3e4,
        client_encoding: "",
        ssl: false,
        application_name: void 0,
        fallback_application_name: void 0,
        options: void 0,
        parseInputDatesAsUTC: false,
        statement_timeout: false,
        lock_timeout: false,
        idle_in_transaction_session_timeout: false,
        query_timeout: false,
        connect_timeout: 0,
        keepalives: 1,
        keepalives_idle: 0
      };
      var De = tt(), Fu = De.getTypeParser(20, "text"), Mu = De.getTypeParser(
        1016,
        "text"
      );
      dr.exports.__defineSetter__("parseInt8", function(r) {
        De.setTypeParser(20, "text", r ? De.getTypeParser(
          23,
          "text"
        ) : Fu), De.setTypeParser(1016, "text", r ? De.getTypeParser(1007, "text") : Mu);
      });
    });
    var st = T((_h, cs) => {
      "use strict";
      h();
      var ku = (pr(), O(hr)), Ou = it();
      function Uu(r) {
        var e = r.replace(
          /\\/g,
          "\\\\"
        ).replace(/"/g, '\\"');
        return '"' + e + '"';
      }
      __name(Uu, "Uu");
      __name2(Uu, "Uu");
      a(Uu, "escapeElement");
      function us(r) {
        for (var e = "{", t = 0; t < r.length; t++) t > 0 && (e = e + ","), r[t] === null || typeof r[t] > "u" ? e = e + "NULL" : Array.isArray(r[t]) ? e = e + us(r[t]) : r[t] instanceof d ? e += "\\\\x" + r[t].toString("hex") : e += Uu(Tt(r[t]));
        return e = e + "}", e;
      }
      __name(us, "us");
      __name2(us, "us");
      a(us, "arrayString");
      var Tt = a(function(r, e) {
        if (r == null) return null;
        if (r instanceof d) return r;
        if (ArrayBuffer.isView(r)) {
          var t = d.from(r.buffer, r.byteOffset, r.byteLength);
          return t.length === r.byteLength ? t : t.slice(r.byteOffset, r.byteOffset + r.byteLength);
        }
        return r instanceof Date ? Ou.parseInputDatesAsUTC ? qu(r) : Qu(r) : Array.isArray(r) ? us(r) : typeof r == "object" ? Du(r, e) : r.toString();
      }, "prepareValue");
      function Du(r, e) {
        if (r && typeof r.toPostgres == "function") {
          if (e = e || [], e.indexOf(r) !== -1) throw new Error('circular reference detected while preparing "' + r + '" for query');
          return e.push(r), Tt(r.toPostgres(Tt), e);
        }
        return JSON.stringify(r);
      }
      __name(Du, "Du");
      __name2(Du, "Du");
      a(Du, "prepareObject");
      function W(r, e) {
        for (r = "" + r; r.length < e; ) r = "0" + r;
        return r;
      }
      __name(W, "W");
      __name2(W, "W");
      a(W, "pad");
      function Qu(r) {
        var e = -r.getTimezoneOffset(), t = r.getFullYear(), n = t < 1;
        n && (t = Math.abs(t) + 1);
        var i = W(t, 4) + "-" + W(r.getMonth() + 1, 2) + "-" + W(r.getDate(), 2) + "T" + W(
          r.getHours(),
          2
        ) + ":" + W(r.getMinutes(), 2) + ":" + W(r.getSeconds(), 2) + "." + W(r.getMilliseconds(), 3);
        return e < 0 ? (i += "-", e *= -1) : i += "+", i += W(Math.floor(e / 60), 2) + ":" + W(e % 60, 2), n && (i += " BC"), i;
      }
      __name(Qu, "Qu");
      __name2(Qu, "Qu");
      a(Qu, "dateToString");
      function qu(r) {
        var e = r.getUTCFullYear(), t = e < 1;
        t && (e = Math.abs(e) + 1);
        var n = W(e, 4) + "-" + W(r.getUTCMonth() + 1, 2) + "-" + W(r.getUTCDate(), 2) + "T" + W(r.getUTCHours(), 2) + ":" + W(r.getUTCMinutes(), 2) + ":" + W(r.getUTCSeconds(), 2) + "." + W(
          r.getUTCMilliseconds(),
          3
        );
        return n += "+00:00", t && (n += " BC"), n;
      }
      __name(qu, "qu");
      __name2(qu, "qu");
      a(qu, "dateToStringUTC");
      function Nu(r, e, t) {
        return r = typeof r == "string" ? { text: r } : r, e && (typeof e == "function" ? r.callback = e : r.values = e), t && (r.callback = t), r;
      }
      __name(Nu, "Nu");
      __name2(Nu, "Nu");
      a(Nu, "normalizeQueryConfig");
      var yr = a(function(r) {
        return ku.createHash("md5").update(r, "utf-8").digest("hex");
      }, "md5"), Wu = a(
        function(r, e, t) {
          var n = yr(e + r), i = yr(d.concat([d.from(n), t]));
          return "md5" + i;
        },
        "postgresMd5PasswordHash"
      );
      cs.exports = {
        prepareValue: a(function(e) {
          return Tt(e);
        }, "prepareValueWrapper"),
        normalizeQueryConfig: Nu,
        postgresMd5PasswordHash: Wu,
        md5: yr
      };
    });
    var ot = {};
    X(ot, { default: /* @__PURE__ */ __name2(() => $u, "default") });
    var $u;
    var at = K(() => {
      "use strict";
      h();
      $u = {};
    });
    var xs = T((Wh, bs) => {
      "use strict";
      h();
      var gr = (pr(), O(hr));
      function Gu(r) {
        if (r.indexOf("SCRAM-SHA-256") === -1) throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");
        let e = gr.randomBytes(
          18
        ).toString("base64");
        return { mechanism: "SCRAM-SHA-256", clientNonce: e, response: "n,,n=*,r=" + e, message: "SASLInitialResponse" };
      }
      __name(Gu, "Gu");
      __name2(Gu, "Gu");
      a(Gu, "startSession");
      function Ku(r, e, t) {
        if (r.message !== "SASLInitialResponse") throw new Error(
          "SASL: Last message was not SASLInitialResponse"
        );
        if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
        if (typeof t != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
        let n = Yu(t);
        if (n.nonce.startsWith(r.clientNonce)) {
          if (n.nonce.length === r.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
        } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
        var i = d.from(n.salt, "base64"), s = Xu(e, i, n.iteration), o = Qe(s, "Client Key"), u = Ju(
          o
        ), c = "n=*,r=" + r.clientNonce, l = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, f = "c=biws,r=" + n.nonce, m = c + "," + l + "," + f, g = Qe(u, m), w = ws(o, g), S = w.toString("base64"), k = Qe(s, "Server Key"), Q = Qe(k, m);
        r.message = "SASLResponse", r.serverSignature = Q.toString("base64"), r.response = f + ",p=" + S;
      }
      __name(Ku, "Ku");
      __name2(Ku, "Ku");
      a(Ku, "continueSession");
      function Vu(r, e) {
        if (r.message !== "SASLResponse") throw new Error("SASL: Last message was not SASLResponse");
        if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
        let { serverSignature: t } = Zu(
          e
        );
        if (t !== r.serverSignature) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
      }
      __name(Vu, "Vu");
      __name2(Vu, "Vu");
      a(Vu, "finalizeSession");
      function zu(r) {
        if (typeof r != "string") throw new TypeError("SASL: text must be a string");
        return r.split("").map((e, t) => r.charCodeAt(t)).every((e) => e >= 33 && e <= 43 || e >= 45 && e <= 126);
      }
      __name(zu, "zu");
      __name2(zu, "zu");
      a(zu, "isPrintableChars");
      function ms(r) {
        return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(r);
      }
      __name(ms, "ms");
      __name2(ms, "ms");
      a(ms, "isBase64");
      function gs(r) {
        if (typeof r != "string") throw new TypeError("SASL: attribute pairs text must be a string");
        return new Map(r.split(",").map((e) => {
          if (!/^.=/.test(e)) throw new Error("SASL: Invalid attribute pair entry");
          let t = e[0], n = e.substring(2);
          return [t, n];
        }));
      }
      __name(gs, "gs");
      __name2(gs, "gs");
      a(gs, "parseAttributePairs");
      function Yu(r) {
        let e = gs(r), t = e.get("r");
        if (t) {
          if (!zu(t)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
        } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
        let n = e.get("s");
        if (n) {
          if (!ms(n)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
        } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
        let i = e.get("i");
        if (i) {
          if (!/^[1-9][0-9]*$/.test(i)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
        } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
        let s = parseInt(i, 10);
        return { nonce: t, salt: n, iteration: s };
      }
      __name(Yu, "Yu");
      __name2(Yu, "Yu");
      a(Yu, "parseServerFirstMessage");
      function Zu(r) {
        let t = gs(r).get("v");
        if (t) {
          if (!ms(t)) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
        } else throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
        return { serverSignature: t };
      }
      __name(Zu, "Zu");
      __name2(Zu, "Zu");
      a(Zu, "parseServerFinalMessage");
      function ws(r, e) {
        if (!d.isBuffer(r)) throw new TypeError("first argument must be a Buffer");
        if (!d.isBuffer(e)) throw new TypeError(
          "second argument must be a Buffer"
        );
        if (r.length !== e.length) throw new Error("Buffer lengths must match");
        if (r.length === 0) throw new Error("Buffers cannot be empty");
        return d.from(r.map((t, n) => r[n] ^ e[n]));
      }
      __name(ws, "ws");
      __name2(ws, "ws");
      a(ws, "xorBuffers");
      function Ju(r) {
        return gr.createHash("sha256").update(r).digest();
      }
      __name(Ju, "Ju");
      __name2(Ju, "Ju");
      a(Ju, "sha256");
      function Qe(r, e) {
        return gr.createHmac("sha256", r).update(e).digest();
      }
      __name(Qe, "Qe");
      __name2(Qe, "Qe");
      a(Qe, "hmacSha256");
      function Xu(r, e, t) {
        for (var n = Qe(
          r,
          d.concat([e, d.from([0, 0, 0, 1])])
        ), i = n, s = 0; s < t - 1; s++) n = Qe(r, n), i = ws(i, n);
        return i;
      }
      __name(Xu, "Xu");
      __name2(Xu, "Xu");
      a(Xu, "Hi");
      bs.exports = { startSession: Gu, continueSession: Ku, finalizeSession: Vu };
    });
    var wr = {};
    X(wr, { join: /* @__PURE__ */ __name2(() => ec, "join") });
    function ec(...r) {
      return r.join("/");
    }
    __name(ec, "ec");
    __name2(ec, "ec");
    var br = K(() => {
      "use strict";
      h();
      a(
        ec,
        "join"
      );
    });
    var xr = {};
    X(xr, { stat: /* @__PURE__ */ __name2(() => tc, "stat") });
    function tc(r, e) {
      e(new Error("No filesystem"));
    }
    __name(tc, "tc");
    __name2(tc, "tc");
    var vr = K(() => {
      "use strict";
      h();
      a(tc, "stat");
    });
    var Sr = {};
    X(Sr, { default: /* @__PURE__ */ __name2(() => rc, "default") });
    var rc;
    var Er = K(() => {
      "use strict";
      h();
      rc = {};
    });
    var vs = {};
    X(vs, { StringDecoder: /* @__PURE__ */ __name2(() => Ar, "StringDecoder") });
    var Cr;
    var Ar;
    var Ss = K(() => {
      "use strict";
      h();
      Cr = class Cr {
        static {
          __name(this, "Cr");
        }
        static {
          __name2(this, "Cr");
        }
        constructor(e) {
          E(this, "td");
          this.td = new TextDecoder(e);
        }
        write(e) {
          return this.td.decode(e, { stream: true });
        }
        end(e) {
          return this.td.decode(e);
        }
      };
      a(Cr, "StringDecoder");
      Ar = Cr;
    });
    var _s = T((Jh, Cs) => {
      "use strict";
      h();
      var { Transform: nc } = (Er(), O(Sr)), { StringDecoder: ic } = (Ss(), O(vs)), Ee = /* @__PURE__ */ Symbol(
        "last"
      ), It = /* @__PURE__ */ Symbol("decoder");
      function sc(r, e, t) {
        let n;
        if (this.overflow) {
          if (n = this[It].write(r).split(
            this.matcher
          ), n.length === 1) return t();
          n.shift(), this.overflow = false;
        } else this[Ee] += this[It].write(r), n = this[Ee].split(this.matcher);
        this[Ee] = n.pop();
        for (let i = 0; i < n.length; i++) try {
          As(this, this.mapper(n[i]));
        } catch (s) {
          return t(s);
        }
        if (this.overflow = this[Ee].length > this.maxLength, this.overflow && !this.skipOverflow) {
          t(new Error(
            "maximum buffer reached"
          ));
          return;
        }
        t();
      }
      __name(sc, "sc");
      __name2(sc, "sc");
      a(sc, "transform");
      function oc(r) {
        if (this[Ee] += this[It].end(), this[Ee])
          try {
            As(this, this.mapper(this[Ee]));
          } catch (e) {
            return r(e);
          }
        r();
      }
      __name(oc, "oc");
      __name2(oc, "oc");
      a(oc, "flush");
      function As(r, e) {
        e !== void 0 && r.push(e);
      }
      __name(As, "As");
      __name2(As, "As");
      a(As, "push");
      function Es(r) {
        return r;
      }
      __name(Es, "Es");
      __name2(Es, "Es");
      a(Es, "noop");
      function ac(r, e, t) {
        switch (r = r || /\r?\n/, e = e || Es, t = t || {}, arguments.length) {
          case 1:
            typeof r == "function" ? (e = r, r = /\r?\n/) : typeof r == "object" && !(r instanceof RegExp) && !r[Symbol.split] && (t = r, r = /\r?\n/);
            break;
          case 2:
            typeof r == "function" ? (t = e, e = r, r = /\r?\n/) : typeof e == "object" && (t = e, e = Es);
        }
        t = Object.assign({}, t), t.autoDestroy = true, t.transform = sc, t.flush = oc, t.readableObjectMode = true;
        let n = new nc(t);
        return n[Ee] = "", n[It] = new ic("utf8"), n.matcher = r, n.mapper = e, n.maxLength = t.maxLength, n.skipOverflow = t.skipOverflow || false, n.overflow = false, n._destroy = function(i, s) {
          this._writableState.errorEmitted = false, s(i);
        }, n;
      }
      __name(ac, "ac");
      __name2(ac, "ac");
      a(ac, "split");
      Cs.exports = ac;
    });
    var Ps = T((tp, ge) => {
      "use strict";
      h();
      var Ts = (br(), O(wr)), uc = (Er(), O(Sr)).Stream, cc = _s(), Is = (at(), O(ot)), lc = 5432, Pt = y.platform === "win32", ut = y.stderr, fc = 56, hc = 7, pc = 61440, dc = 32768;
      function yc(r) {
        return (r & pc) == dc;
      }
      __name(yc, "yc");
      __name2(yc, "yc");
      a(yc, "isRegFile");
      var qe = ["host", "port", "database", "user", "password"], _r = qe.length, mc = qe[_r - 1];
      function Tr() {
        var r = ut instanceof uc && ut.writable === true;
        if (r) {
          var e = Array.prototype.slice.call(arguments).concat(`
`);
          ut.write(Is.format.apply(Is, e));
        }
      }
      __name(Tr, "Tr");
      __name2(Tr, "Tr");
      a(Tr, "warn");
      Object.defineProperty(ge.exports, "isWin", { get: a(function() {
        return Pt;
      }, "get"), set: a(function(r) {
        Pt = r;
      }, "set") });
      ge.exports.warnTo = function(r) {
        var e = ut;
        return ut = r, e;
      };
      ge.exports.getFileName = function(r) {
        var e = r || y.env, t = e.PGPASSFILE || (Pt ? Ts.join(e.APPDATA || "./", "postgresql", "pgpass.conf") : Ts.join(e.HOME || "./", ".pgpass"));
        return t;
      };
      ge.exports.usePgPass = function(r, e) {
        return Object.prototype.hasOwnProperty.call(y.env, "PGPASSWORD") ? false : Pt ? true : (e = e || "<unkn>", yc(r.mode) ? r.mode & (fc | hc) ? (Tr('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', e), false) : true : (Tr('WARNING: password file "%s" is not a plain file', e), false));
      };
      var gc = ge.exports.match = function(r, e) {
        return qe.slice(0, -1).reduce(function(t, n, i) {
          return i == 1 && Number(r[n] || lc) === Number(
            e[n]
          ) ? t && true : t && (e[n] === "*" || e[n] === r[n]);
        }, true);
      };
      ge.exports.getPassword = function(r, e, t) {
        var n, i = e.pipe(
          cc()
        );
        function s(c) {
          var l = wc(c);
          l && bc(l) && gc(r, l) && (n = l[mc], i.end());
        }
        __name(s, "s");
        __name2(s, "s");
        a(s, "onLine");
        var o = a(function() {
          e.destroy(), t(n);
        }, "onEnd"), u = a(function(c) {
          e.destroy(), Tr("WARNING: error on reading file: %s", c), t(
            void 0
          );
        }, "onErr");
        e.on("error", u), i.on("data", s).on("end", o).on("error", u);
      };
      var wc = ge.exports.parseLine = function(r) {
        if (r.length < 11 || r.match(/^\s+#/)) return null;
        for (var e = "", t = "", n = 0, i = 0, s = 0, o = {}, u = false, c = a(
          function(f, m, g) {
            var w = r.substring(m, g);
            Object.hasOwnProperty.call(y.env, "PGPASS_NO_DEESCAPE") || (w = w.replace(/\\([:\\])/g, "$1")), o[qe[f]] = w;
          },
          "addToObj"
        ), l = 0; l < r.length - 1; l += 1) {
          if (e = r.charAt(l + 1), t = r.charAt(
            l
          ), u = n == _r - 1, u) {
            c(n, i);
            break;
          }
          l >= 0 && e == ":" && t !== "\\" && (c(n, i, l + 1), i = l + 2, n += 1);
        }
        return o = Object.keys(o).length === _r ? o : null, o;
      }, bc = ge.exports.isValidEntry = function(r) {
        for (var e = { 0: function(o) {
          return o.length > 0;
        }, 1: function(o) {
          return o === "*" ? true : (o = Number(o), isFinite(o) && o > 0 && o < 9007199254740992 && Math.floor(o) === o);
        }, 2: function(o) {
          return o.length > 0;
        }, 3: function(o) {
          return o.length > 0;
        }, 4: function(o) {
          return o.length > 0;
        } }, t = 0; t < qe.length; t += 1) {
          var n = e[t], i = r[qe[t]] || "", s = n(i);
          if (!s) return false;
        }
        return true;
      };
    });
    var Ls = T((sp, Ir) => {
      "use strict";
      h();
      var ip = (br(), O(wr)), Rs = (vr(), O(xr)), Rt = Ps();
      Ir.exports = function(r, e) {
        var t = Rt.getFileName();
        Rs.stat(t, function(n, i) {
          if (n || !Rt.usePgPass(i, t)) return e(void 0);
          var s = Rs.createReadStream(
            t
          );
          Rt.getPassword(r, s, e);
        });
      };
      Ir.exports.warnTo = Rt.warnTo;
    });
    var Bs = {};
    X(Bs, { default: /* @__PURE__ */ __name2(() => xc, "default") });
    var xc;
    var Fs = K(() => {
      "use strict";
      h();
      xc = {};
    });
    var Ms = {};
    X(Ms, { parse: /* @__PURE__ */ __name2(() => vc, "parse") });
    function vc(r, e = false) {
      let { protocol: t } = new URL(r), n = "http:" + r.substring(
        t.length
      ), { username: i, password: s, host: o, hostname: u, port: c, pathname: l, search: f, searchParams: m, hash: g } = new URL(
        n
      );
      s = decodeURIComponent(s), i = decodeURIComponent(i), l = decodeURIComponent(l);
      let w = i + ":" + s, S = e ? Object.fromEntries(m.entries()) : f;
      return {
        href: r,
        protocol: t,
        auth: w,
        username: i,
        password: s,
        host: o,
        hostname: u,
        port: c,
        pathname: l,
        search: f,
        query: S,
        hash: g
      };
    }
    __name(vc, "vc");
    __name2(vc, "vc");
    var ks = K(() => {
      "use strict";
      h();
      a(vc, "parse");
    });
    var Lr = T((lp, Os) => {
      "use strict";
      h();
      var Sc = (ks(), O(Ms)), Pr = (vr(), O(xr));
      function Rr(r) {
        if (r.charAt(0) === "/") {
          var t = r.split(" ");
          return { host: t[0], database: t[1] };
        }
        var e = Sc.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(r) ? encodeURI(r).replace(/\%25(\d\d)/g, "%$1") : r, true), t = e.query;
        for (var n in t) Array.isArray(t[n]) && (t[n] = t[n][t[n].length - 1]);
        var i = (e.auth || ":").split(":");
        if (t.user = i[0], t.password = i.splice(1).join(
          ":"
        ), t.port = e.port, e.protocol == "socket:") return t.host = decodeURI(e.pathname), t.database = e.query.db, t.client_encoding = e.query.encoding, t;
        t.host || (t.host = e.hostname);
        var s = e.pathname;
        if (!t.host && s && /^%2f/i.test(s)) {
          var o = s.split("/");
          t.host = decodeURIComponent(o[0]), s = o.splice(1).join("/");
        }
        switch (s && s.charAt(
          0
        ) === "/" && (s = s.slice(1) || null), t.database = s && decodeURI(s), (t.ssl === "true" || t.ssl === "1") && (t.ssl = true), t.ssl === "0" && (t.ssl = false), (t.sslcert || t.sslkey || t.sslrootcert || t.sslmode) && (t.ssl = {}), t.sslcert && (t.ssl.cert = Pr.readFileSync(t.sslcert).toString()), t.sslkey && (t.ssl.key = Pr.readFileSync(t.sslkey).toString()), t.sslrootcert && (t.ssl.ca = Pr.readFileSync(t.sslrootcert).toString()), t.sslmode) {
          case "disable": {
            t.ssl = false;
            break;
          }
          case "prefer":
          case "require":
          case "verify-ca":
          case "verify-full":
            break;
          case "no-verify": {
            t.ssl.rejectUnauthorized = false;
            break;
          }
        }
        return t;
      }
      __name(Rr, "Rr");
      __name2(Rr, "Rr");
      a(Rr, "parse");
      Os.exports = Rr;
      Rr.parse = Rr;
    });
    var Lt = T((pp, Qs) => {
      "use strict";
      h();
      var Ec = (Fs(), O(Bs)), Ds = it(), Us = Lr().parse, H = a(function(r, e, t) {
        return t === void 0 ? t = y.env["PG" + r.toUpperCase()] : t === false || (t = y.env[t]), e[r] || t || Ds[r];
      }, "val"), Ac = a(function() {
        switch (y.env.PGSSLMODE) {
          case "disable":
            return false;
          case "prefer":
          case "require":
          case "verify-ca":
          case "verify-full":
            return true;
          case "no-verify":
            return { rejectUnauthorized: false };
        }
        return Ds.ssl;
      }, "readSSLConfigFromEnvironment"), Ne = a(function(r) {
        return "'" + ("" + r).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
      }, "quoteParamValue"), re = a(function(r, e, t) {
        var n = e[t];
        n != null && r.push(t + "=" + Ne(n));
      }, "add"), Fr = class Fr {
        static {
          __name(this, "Fr");
        }
        static {
          __name2(this, "Fr");
        }
        constructor(e) {
          e = typeof e == "string" ? Us(e) : e || {}, e.connectionString && (e = Object.assign({}, e, Us(e.connectionString))), this.user = H("user", e), this.database = H("database", e), this.database === void 0 && (this.database = this.user), this.port = parseInt(H("port", e), 10), this.host = H("host", e), Object.defineProperty(this, "password", {
            configurable: true,
            enumerable: false,
            writable: true,
            value: H("password", e)
          }), this.binary = H("binary", e), this.options = H("options", e), this.ssl = typeof e.ssl > "u" ? Ac() : e.ssl, typeof this.ssl == "string" && this.ssl === "true" && (this.ssl = true), this.ssl === "no-verify" && (this.ssl = { rejectUnauthorized: false }), this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this.client_encoding = H("client_encoding", e), this.replication = H("replication", e), this.isDomainSocket = !(this.host || "").indexOf("/"), this.application_name = H("application_name", e, "PGAPPNAME"), this.fallback_application_name = H("fallback_application_name", e, false), this.statement_timeout = H("statement_timeout", e, false), this.lock_timeout = H("lock_timeout", e, false), this.idle_in_transaction_session_timeout = H("idle_in_transaction_session_timeout", e, false), this.query_timeout = H("query_timeout", e, false), e.connectionTimeoutMillis === void 0 ? this.connect_timeout = y.env.PGCONNECT_TIMEOUT || 0 : this.connect_timeout = Math.floor(e.connectionTimeoutMillis / 1e3), e.keepAlive === false ? this.keepalives = 0 : e.keepAlive === true && (this.keepalives = 1), typeof e.keepAliveInitialDelayMillis == "number" && (this.keepalives_idle = Math.floor(e.keepAliveInitialDelayMillis / 1e3));
        }
        getLibpqConnectionString(e) {
          var t = [];
          re(t, this, "user"), re(t, this, "password"), re(t, this, "port"), re(t, this, "application_name"), re(
            t,
            this,
            "fallback_application_name"
          ), re(t, this, "connect_timeout"), re(t, this, "options");
          var n = typeof this.ssl == "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
          if (re(t, n, "sslmode"), re(t, n, "sslca"), re(t, n, "sslkey"), re(t, n, "sslcert"), re(t, n, "sslrootcert"), this.database && t.push("dbname=" + Ne(this.database)), this.replication && t.push("replication=" + Ne(this.replication)), this.host && t.push("host=" + Ne(this.host)), this.isDomainSocket) return e(null, t.join(" "));
          this.client_encoding && t.push("client_encoding=" + Ne(this.client_encoding)), Ec.lookup(this.host, function(i, s) {
            return i ? e(i, null) : (t.push("hostaddr=" + Ne(s)), e(null, t.join(" ")));
          });
        }
      };
      a(Fr, "ConnectionParameters");
      var Br = Fr;
      Qs.exports = Br;
    });
    var Ws = T((mp, Ns) => {
      "use strict";
      h();
      var Cc = tt(), qs = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/, kr = class kr {
        static {
          __name(this, "kr");
        }
        static {
          __name2(this, "kr");
        }
        constructor(e, t) {
          this.command = null, this.rowCount = null, this.oid = null, this.rows = [], this.fields = [], this._parsers = void 0, this._types = t, this.RowCtor = null, this.rowAsArray = e === "array", this.rowAsArray && (this.parseRow = this._parseRowAsArray);
        }
        addCommandComplete(e) {
          var t;
          e.text ? t = qs.exec(e.text) : t = qs.exec(e.command), t && (this.command = t[1], t[3] ? (this.oid = parseInt(
            t[2],
            10
          ), this.rowCount = parseInt(t[3], 10)) : t[2] && (this.rowCount = parseInt(t[2], 10)));
        }
        _parseRowAsArray(e) {
          for (var t = new Array(
            e.length
          ), n = 0, i = e.length; n < i; n++) {
            var s = e[n];
            s !== null ? t[n] = this._parsers[n](s) : t[n] = null;
          }
          return t;
        }
        parseRow(e) {
          for (var t = {}, n = 0, i = e.length; n < i; n++) {
            var s = e[n], o = this.fields[n].name;
            s !== null ? t[o] = this._parsers[n](
              s
            ) : t[o] = null;
          }
          return t;
        }
        addRow(e) {
          this.rows.push(e);
        }
        addFields(e) {
          this.fields = e, this.fields.length && (this._parsers = new Array(e.length));
          for (var t = 0; t < e.length; t++) {
            var n = e[t];
            this._types ? this._parsers[t] = this._types.getTypeParser(n.dataTypeID, n.format || "text") : this._parsers[t] = Cc.getTypeParser(n.dataTypeID, n.format || "text");
          }
        }
      };
      a(kr, "Result");
      var Mr = kr;
      Ns.exports = Mr;
    });
    var Gs = T((bp, $s) => {
      "use strict";
      h();
      var { EventEmitter: _c } = Se(), Hs = Ws(), js = st(), Ur = class Ur extends _c {
        static {
          __name(this, "Ur");
        }
        static {
          __name2(this, "Ur");
        }
        constructor(e, t, n) {
          super(), e = js.normalizeQueryConfig(e, t, n), this.text = e.text, this.values = e.values, this.rows = e.rows, this.types = e.types, this.name = e.name, this.binary = e.binary, this.portal = e.portal || "", this.callback = e.callback, this._rowMode = e.rowMode, y.domain && e.callback && (this.callback = y.domain.bind(e.callback)), this._result = new Hs(this._rowMode, this.types), this._results = this._result, this.isPreparedStatement = false, this._canceledDueToError = false, this._promise = null;
        }
        requiresPreparation() {
          return this.name || this.rows ? true : !this.text || !this.values ? false : this.values.length > 0;
        }
        _checkForMultirow() {
          this._result.command && (Array.isArray(this._results) || (this._results = [this._result]), this._result = new Hs(this._rowMode, this.types), this._results.push(this._result));
        }
        handleRowDescription(e) {
          this._checkForMultirow(), this._result.addFields(e.fields), this._accumulateRows = this.callback || !this.listeners("row").length;
        }
        handleDataRow(e) {
          let t;
          if (!this._canceledDueToError) {
            try {
              t = this._result.parseRow(
                e.fields
              );
            } catch (n) {
              this._canceledDueToError = n;
              return;
            }
            this.emit("row", t, this._result), this._accumulateRows && this._result.addRow(t);
          }
        }
        handleCommandComplete(e, t) {
          this._checkForMultirow(), this._result.addCommandComplete(
            e
          ), this.rows && t.sync();
        }
        handleEmptyQuery(e) {
          this.rows && e.sync();
        }
        handleError(e, t) {
          if (this._canceledDueToError && (e = this._canceledDueToError, this._canceledDueToError = false), this.callback) return this.callback(e);
          this.emit("error", e);
        }
        handleReadyForQuery(e) {
          if (this._canceledDueToError) return this.handleError(
            this._canceledDueToError,
            e
          );
          if (this.callback) try {
            this.callback(null, this._results);
          } catch (t) {
            y.nextTick(() => {
              throw t;
            });
          }
          this.emit(
            "end",
            this._results
          );
        }
        submit(e) {
          if (typeof this.text != "string" && typeof this.name != "string") return new Error(
            "A query must have either text or a name. Supplying neither is unsupported."
          );
          let t = e.parsedStatements[this.name];
          return this.text && t && this.text !== t ? new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`) : this.values && !Array.isArray(this.values) ? new Error("Query values must be an array") : (this.requiresPreparation() ? this.prepare(e) : e.query(this.text), null);
        }
        hasBeenParsed(e) {
          return this.name && e.parsedStatements[this.name];
        }
        handlePortalSuspended(e) {
          this._getRows(e, this.rows);
        }
        _getRows(e, t) {
          e.execute({ portal: this.portal, rows: t }), t ? e.flush() : e.sync();
        }
        prepare(e) {
          this.isPreparedStatement = true, this.hasBeenParsed(e) || e.parse({ text: this.text, name: this.name, types: this.types });
          try {
            e.bind({ portal: this.portal, statement: this.name, values: this.values, binary: this.binary, valueMapper: js.prepareValue });
          } catch (t) {
            this.handleError(t, e);
            return;
          }
          e.describe({ type: "P", name: this.portal || "" }), this._getRows(e, this.rows);
        }
        handleCopyInResponse(e) {
          e.sendCopyFail("No source stream defined");
        }
        handleCopyData(e, t) {
        }
      };
      a(Ur, "Query");
      var Or = Ur;
      $s.exports = Or;
    });
    var pn = T((_) => {
      "use strict";
      h();
      Object.defineProperty(_, "__esModule", { value: true });
      _.NoticeMessage = _.DataRowMessage = _.CommandCompleteMessage = _.ReadyForQueryMessage = _.NotificationResponseMessage = _.BackendKeyDataMessage = _.AuthenticationMD5Password = _.ParameterStatusMessage = _.ParameterDescriptionMessage = _.RowDescriptionMessage = _.Field = _.CopyResponse = _.CopyDataMessage = _.DatabaseError = _.copyDone = _.emptyQuery = _.replicationStart = _.portalSuspended = _.noData = _.closeComplete = _.bindComplete = _.parseComplete = void 0;
      _.parseComplete = { name: "parseComplete", length: 5 };
      _.bindComplete = { name: "bindComplete", length: 5 };
      _.closeComplete = { name: "closeComplete", length: 5 };
      _.noData = { name: "noData", length: 5 };
      _.portalSuspended = { name: "portalSuspended", length: 5 };
      _.replicationStart = { name: "replicationStart", length: 4 };
      _.emptyQuery = { name: "emptyQuery", length: 4 };
      _.copyDone = { name: "copyDone", length: 4 };
      var Jr = class Jr extends Error {
        static {
          __name(this, "Jr");
        }
        static {
          __name2(this, "Jr");
        }
        constructor(e, t, n) {
          super(e), this.length = t, this.name = n;
        }
      };
      a(Jr, "DatabaseError");
      var Dr = Jr;
      _.DatabaseError = Dr;
      var Xr = class Xr {
        static {
          __name(this, "Xr");
        }
        static {
          __name2(this, "Xr");
        }
        constructor(e, t) {
          this.length = e, this.chunk = t, this.name = "copyData";
        }
      };
      a(Xr, "CopyDataMessage");
      var Qr = Xr;
      _.CopyDataMessage = Qr;
      var en = class en {
        static {
          __name(this, "en");
        }
        static {
          __name2(this, "en");
        }
        constructor(e, t, n, i) {
          this.length = e, this.name = t, this.binary = n, this.columnTypes = new Array(i);
        }
      };
      a(en, "CopyResponse");
      var qr = en;
      _.CopyResponse = qr;
      var tn = class tn {
        static {
          __name(this, "tn");
        }
        static {
          __name2(this, "tn");
        }
        constructor(e, t, n, i, s, o, u) {
          this.name = e, this.tableID = t, this.columnID = n, this.dataTypeID = i, this.dataTypeSize = s, this.dataTypeModifier = o, this.format = u;
        }
      };
      a(tn, "Field");
      var Nr = tn;
      _.Field = Nr;
      var rn = class rn {
        static {
          __name(this, "rn");
        }
        static {
          __name2(this, "rn");
        }
        constructor(e, t) {
          this.length = e, this.fieldCount = t, this.name = "rowDescription", this.fields = new Array(this.fieldCount);
        }
      };
      a(rn, "RowDescriptionMessage");
      var Wr = rn;
      _.RowDescriptionMessage = Wr;
      var nn = class nn {
        static {
          __name(this, "nn");
        }
        static {
          __name2(this, "nn");
        }
        constructor(e, t) {
          this.length = e, this.parameterCount = t, this.name = "parameterDescription", this.dataTypeIDs = new Array(this.parameterCount);
        }
      };
      a(nn, "ParameterDescriptionMessage");
      var Hr = nn;
      _.ParameterDescriptionMessage = Hr;
      var sn = class sn {
        static {
          __name(this, "sn");
        }
        static {
          __name2(this, "sn");
        }
        constructor(e, t, n) {
          this.length = e, this.parameterName = t, this.parameterValue = n, this.name = "parameterStatus";
        }
      };
      a(sn, "ParameterStatusMessage");
      var jr = sn;
      _.ParameterStatusMessage = jr;
      var on2 = class on {
        static {
          __name(this, "on");
        }
        static {
          __name2(this, "on");
        }
        constructor(e, t) {
          this.length = e, this.salt = t, this.name = "authenticationMD5Password";
        }
      };
      a(on2, "AuthenticationMD5Password");
      var $r = on2;
      _.AuthenticationMD5Password = $r;
      var an = class an {
        static {
          __name(this, "an");
        }
        static {
          __name2(this, "an");
        }
        constructor(e, t, n) {
          this.length = e, this.processID = t, this.secretKey = n, this.name = "backendKeyData";
        }
      };
      a(an, "BackendKeyDataMessage");
      var Gr = an;
      _.BackendKeyDataMessage = Gr;
      var un = class un {
        static {
          __name(this, "un");
        }
        static {
          __name2(this, "un");
        }
        constructor(e, t, n, i) {
          this.length = e, this.processId = t, this.channel = n, this.payload = i, this.name = "notification";
        }
      };
      a(un, "NotificationResponseMessage");
      var Kr = un;
      _.NotificationResponseMessage = Kr;
      var cn = class cn {
        static {
          __name(this, "cn");
        }
        static {
          __name2(this, "cn");
        }
        constructor(e, t) {
          this.length = e, this.status = t, this.name = "readyForQuery";
        }
      };
      a(cn, "ReadyForQueryMessage");
      var Vr = cn;
      _.ReadyForQueryMessage = Vr;
      var ln = class ln {
        static {
          __name(this, "ln");
        }
        static {
          __name2(this, "ln");
        }
        constructor(e, t) {
          this.length = e, this.text = t, this.name = "commandComplete";
        }
      };
      a(ln, "CommandCompleteMessage");
      var zr = ln;
      _.CommandCompleteMessage = zr;
      var fn = class fn {
        static {
          __name(this, "fn");
        }
        static {
          __name2(this, "fn");
        }
        constructor(e, t) {
          this.length = e, this.fields = t, this.name = "dataRow", this.fieldCount = t.length;
        }
      };
      a(fn, "DataRowMessage");
      var Yr = fn;
      _.DataRowMessage = Yr;
      var hn = class hn {
        static {
          __name(this, "hn");
        }
        static {
          __name2(this, "hn");
        }
        constructor(e, t) {
          this.length = e, this.message = t, this.name = "notice";
        }
      };
      a(hn, "NoticeMessage");
      var Zr = hn;
      _.NoticeMessage = Zr;
    });
    var Ks = T((Bt) => {
      "use strict";
      h();
      Object.defineProperty(Bt, "__esModule", { value: true });
      Bt.Writer = void 0;
      var yn = class yn {
        static {
          __name(this, "yn");
        }
        static {
          __name2(this, "yn");
        }
        constructor(e = 256) {
          this.size = e, this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(e);
        }
        ensure(e) {
          if (this.buffer.length - this.offset < e) {
            let n = this.buffer, i = n.length + (n.length >> 1) + e;
            this.buffer = d.allocUnsafe(i), n.copy(
              this.buffer
            );
          }
        }
        addInt32(e) {
          return this.ensure(4), this.buffer[this.offset++] = e >>> 24 & 255, this.buffer[this.offset++] = e >>> 16 & 255, this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
        }
        addInt16(e) {
          return this.ensure(2), this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
        }
        addCString(e) {
          if (!e) this.ensure(1);
          else {
            let t = d.byteLength(e);
            this.ensure(t + 1), this.buffer.write(e, this.offset, "utf-8"), this.offset += t;
          }
          return this.buffer[this.offset++] = 0, this;
        }
        addString(e = "") {
          let t = d.byteLength(e);
          return this.ensure(t), this.buffer.write(e, this.offset), this.offset += t, this;
        }
        addInt32PrefixedString(e) {
          let t = d.byteLength(e);
          this.ensure(4 + t);
          let n = this.buffer, i = this.offset;
          return n[i++] = t >>> 24 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 0 & 255, n.write(e, i, "utf-8"), this.offset = i + t, this;
        }
        add(e) {
          return this.ensure(e.length), e.copy(this.buffer, this.offset), this.offset += e.length, this;
        }
        join(e) {
          if (e) {
            this.buffer[this.headerPosition] = e;
            let t = this.offset - (this.headerPosition + 1);
            this.buffer.writeInt32BE(t, this.headerPosition + 1);
          }
          return this.buffer.slice(e ? 0 : 5, this.offset);
        }
        flush(e) {
          let t = this.join(e);
          return this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(this.size), t;
        }
        clear() {
          this.offset = 5, this.headerPosition = 0;
        }
      };
      a(yn, "Writer");
      var dn = yn;
      Bt.Writer = dn;
    });
    var zs = T((Mt) => {
      "use strict";
      h();
      Object.defineProperty(Mt, "__esModule", { value: true });
      Mt.serialize = void 0;
      var mn = Ks(), L = new mn.Writer(), Tc = a((r) => {
        L.addInt16(3).addInt16(0);
        for (let n of Object.keys(r)) L.addCString(
          n
        ).addCString(r[n]);
        L.addCString("client_encoding").addCString("UTF8");
        let e = L.addCString("").flush(), t = e.length + 4;
        return new mn.Writer().addInt32(t).add(e).flush();
      }, "startup"), Ic = a(() => {
        let r = d.allocUnsafe(
          8
        );
        return r.writeInt32BE(8, 0), r.writeInt32BE(80877103, 4), r;
      }, "requestSsl"), Pc = a((r) => L.addCString(r).flush(
        112
      ), "password"), Rc = a(function(r, e) {
        return L.addCString(r).addInt32PrefixedString(e), L.flush(112);
      }, "sendSASLInitialResponseMessage"), Lc = a(function(r) {
        return L.addString(r).flush(112);
      }, "sendSCRAMClientFinalMessage"), Bc = a((r) => L.addCString(r).flush(81), "query"), Vs = [], Fc = a((r) => {
        let e = r.name || "";
        e.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", e, e.length), console.error("This can cause conflicts and silent errors executing queries"));
        let t = r.types || Vs, n = t.length, i = L.addCString(e).addCString(r.text).addInt16(n);
        for (let s = 0; s < n; s++) i.addInt32(t[s]);
        return L.flush(80);
      }, "parse"), We = new mn.Writer(), Mc = a(function(r, e) {
        for (let t = 0; t < r.length; t++) {
          let n = e ? e(r[t], t) : r[t];
          n == null ? (L.addInt16(0), We.addInt32(-1)) : n instanceof d ? (L.addInt16(
            1
          ), We.addInt32(n.length), We.add(n)) : (L.addInt16(0), We.addInt32PrefixedString(n));
        }
      }, "writeValues"), kc = a(
        (r = {}) => {
          let e = r.portal || "", t = r.statement || "", n = r.binary || false, i = r.values || Vs, s = i.length;
          L.addCString(
            e
          ).addCString(t), L.addInt16(s);
          try {
            Mc(i, r.valueMapper);
          } catch (o) {
            throw L.clear(), We.clear(), o;
          }
          return L.addInt16(s), L.add(We.flush()), L.addInt16(1), L.addInt16(n ? 1 : 0), L.flush(66);
        },
        "bind"
      ), Oc = d.from([
        69,
        0,
        0,
        0,
        9,
        0,
        0,
        0,
        0,
        0
      ]), Uc = a((r) => {
        if (!r || !r.portal && !r.rows) return Oc;
        let e = r.portal || "", t = r.rows || 0, n = d.byteLength(
          e
        ), i = 4 + n + 1 + 4, s = d.allocUnsafe(1 + i);
        return s[0] = 69, s.writeInt32BE(i, 1), s.write(e, 5, "utf-8"), s[n + 5] = 0, s.writeUInt32BE(t, s.length - 4), s;
      }, "execute"), Dc = a((r, e) => {
        let t = d.allocUnsafe(16);
        return t.writeInt32BE(
          16,
          0
        ), t.writeInt16BE(1234, 4), t.writeInt16BE(5678, 6), t.writeInt32BE(r, 8), t.writeInt32BE(e, 12), t;
      }, "cancel"), gn = a((r, e) => {
        let n = 4 + d.byteLength(e) + 1, i = d.allocUnsafe(1 + n);
        return i[0] = r, i.writeInt32BE(n, 1), i.write(e, 5, "utf-8"), i[n] = 0, i;
      }, "cstringMessage"), Qc = L.addCString("P").flush(68), qc = L.addCString("S").flush(68), Nc = a((r) => r.name ? gn(68, `${r.type}${r.name || ""}`) : r.type === "P" ? Qc : qc, "describe"), Wc = a((r) => {
        let e = `${r.type}${r.name || ""}`;
        return gn(67, e);
      }, "close"), Hc = a((r) => L.add(r).flush(100), "copyData"), jc = a((r) => gn(
        102,
        r
      ), "copyFail"), Ft = a((r) => d.from([r, 0, 0, 0, 4]), "codeOnlyBuffer"), $c = Ft(72), Gc = Ft(83), Kc = Ft(88), Vc = Ft(99), zc = {
        startup: Tc,
        password: Pc,
        requestSsl: Ic,
        sendSASLInitialResponseMessage: Rc,
        sendSCRAMClientFinalMessage: Lc,
        query: Bc,
        parse: Fc,
        bind: kc,
        execute: Uc,
        describe: Nc,
        close: Wc,
        flush: a(() => $c, "flush"),
        sync: a(() => Gc, "sync"),
        end: a(() => Kc, "end"),
        copyData: Hc,
        copyDone: a(() => Vc, "copyDone"),
        copyFail: jc,
        cancel: Dc
      };
      Mt.serialize = zc;
    });
    var Ys = T((kt) => {
      "use strict";
      h();
      Object.defineProperty(kt, "__esModule", { value: true });
      kt.BufferReader = void 0;
      var bn = class bn {
        static {
          __name(this, "bn");
        }
        static {
          __name2(this, "bn");
        }
        constructor(e = 0) {
          this.offset = e, this.buffer = d.allocUnsafe(0), this.encoding = "utf-8";
        }
        setBuffer(e, t) {
          this.offset = e, this.buffer = t;
        }
        int16() {
          let e = this.buffer.readInt16BE(this.offset);
          return this.offset += 2, e;
        }
        byte() {
          let e = this.buffer[this.offset];
          return this.offset++, e;
        }
        int32() {
          let e = this.buffer.readInt32BE(
            this.offset
          );
          return this.offset += 4, e;
        }
        uint32() {
          let e = this.buffer.readUInt32BE(this.offset);
          return this.offset += 4, e;
        }
        string(e) {
          let t = this.buffer.toString(this.encoding, this.offset, this.offset + e);
          return this.offset += e, t;
        }
        cstring() {
          let e = this.offset, t = e;
          for (; this.buffer[t++]; ) ;
          return this.offset = t, this.buffer.toString(this.encoding, e, t - 1);
        }
        bytes(e) {
          let t = this.buffer.slice(this.offset, this.offset + e);
          return this.offset += e, t;
        }
      };
      a(bn, "BufferReader");
      var wn = bn;
      kt.BufferReader = wn;
    });
    var eo = T((Ot) => {
      "use strict";
      h();
      Object.defineProperty(Ot, "__esModule", { value: true });
      Ot.Parser = void 0;
      var F = pn(), Yc = Ys(), vn = 1, Zc = 4, Zs = vn + Zc, Z = -1, xn = d.allocUnsafe(0), En = class En {
        static {
          __name(this, "En");
        }
        static {
          __name2(this, "En");
        }
        constructor(e) {
          if (this.buffer = xn, this.bufferLength = 0, this.bufferOffset = 0, this.reader = new Yc.BufferReader(), e?.mode === "binary") throw new Error(
            "Binary mode not supported yet"
          );
          this.mode = e?.mode || "text";
        }
        parse(e, t) {
          this.mergeBuffer(e);
          let n = this.bufferOffset + this.bufferLength, i = this.bufferOffset;
          for (; i + Zs <= n; ) {
            let s = this.buffer[i], o = this.buffer.readUInt32BE(i + vn), u = vn + o;
            if (u + i <= n) {
              let c = this.handlePacket(i + Zs, s, o, this.buffer);
              t(c), i += u;
            } else break;
          }
          i === n ? (this.buffer = xn, this.bufferLength = 0, this.bufferOffset = 0) : (this.bufferLength = n - i, this.bufferOffset = i);
        }
        mergeBuffer(e) {
          if (this.bufferLength > 0) {
            let t = this.bufferLength + e.byteLength;
            if (t + this.bufferOffset > this.buffer.byteLength) {
              let i;
              if (t <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) i = this.buffer;
              else {
                let s = this.buffer.byteLength * 2;
                for (; t >= s; ) s *= 2;
                i = d.allocUnsafe(s);
              }
              this.buffer.copy(i, 0, this.bufferOffset, this.bufferOffset + this.bufferLength), this.buffer = i, this.bufferOffset = 0;
            }
            e.copy(
              this.buffer,
              this.bufferOffset + this.bufferLength
            ), this.bufferLength = t;
          } else this.buffer = e, this.bufferOffset = 0, this.bufferLength = e.byteLength;
        }
        handlePacket(e, t, n, i) {
          let { reader: s } = this;
          s.setBuffer(e, i);
          let o;
          switch (t) {
            case 50:
              o = F.bindComplete;
              break;
            case 49:
              o = F.parseComplete;
              break;
            case 51:
              o = F.closeComplete;
              break;
            case 110:
              o = F.noData;
              break;
            case 115:
              o = F.portalSuspended;
              break;
            case 99:
              o = F.copyDone;
              break;
            case 87:
              o = F.replicationStart;
              break;
            case 73:
              o = F.emptyQuery;
              break;
            case 68:
              o = al(s);
              break;
            case 67:
              o = Xc(s);
              break;
            case 90:
              o = Jc(s);
              break;
            case 65:
              o = nl(s);
              break;
            case 82:
              o = ll(s, n);
              break;
            case 83:
              o = ul(s);
              break;
            case 75:
              o = cl(s);
              break;
            case 69:
              o = Js(s, "error");
              break;
            case 78:
              o = Js(s, "notice");
              break;
            case 84:
              o = il(s);
              break;
            case 116:
              o = ol(s);
              break;
            case 71:
              o = tl(
                s
              );
              break;
            case 72:
              o = rl(s);
              break;
            case 100:
              o = el(s, n);
              break;
            default:
              return new F.DatabaseError("received invalid response: " + t.toString(16), n, "error");
          }
          return s.setBuffer(0, xn), o.length = n, o;
        }
      };
      a(En, "Parser");
      var Sn = En;
      Ot.Parser = Sn;
      var Jc = a((r) => {
        let e = r.string(1);
        return new F.ReadyForQueryMessage(Z, e);
      }, "parseReadyForQueryMessage"), Xc = a((r) => {
        let e = r.cstring();
        return new F.CommandCompleteMessage(Z, e);
      }, "parseCommandCompleteMessage"), el = a((r, e) => {
        let t = r.bytes(e - 4);
        return new F.CopyDataMessage(Z, t);
      }, "parseCopyData"), tl = a((r) => Xs(r, "copyInResponse"), "parseCopyInMessage"), rl = a((r) => Xs(r, "copyOutResponse"), "parseCopyOutMessage"), Xs = a((r, e) => {
        let t = r.byte() !== 0, n = r.int16(), i = new F.CopyResponse(Z, e, t, n);
        for (let s = 0; s < n; s++) i.columnTypes[s] = r.int16();
        return i;
      }, "parseCopyMessage"), nl = a((r) => {
        let e = r.int32(), t = r.cstring(), n = r.cstring();
        return new F.NotificationResponseMessage(Z, e, t, n);
      }, "parseNotificationMessage"), il = a((r) => {
        let e = r.int16(), t = new F.RowDescriptionMessage(Z, e);
        for (let n = 0; n < e; n++) t.fields[n] = sl(r);
        return t;
      }, "parseRowDescriptionMessage"), sl = a((r) => {
        let e = r.cstring(), t = r.uint32(), n = r.int16(), i = r.uint32(), s = r.int16(), o = r.int32(), u = r.int16() === 0 ? "text" : "binary";
        return new F.Field(e, t, n, i, s, o, u);
      }, "parseField"), ol = a((r) => {
        let e = r.int16(), t = new F.ParameterDescriptionMessage(Z, e);
        for (let n = 0; n < e; n++) t.dataTypeIDs[n] = r.uint32();
        return t;
      }, "parseParameterDescriptionMessage"), al = a((r) => {
        let e = r.int16(), t = new Array(e);
        for (let n = 0; n < e; n++) {
          let i = r.int32();
          t[n] = i === -1 ? null : r.string(i);
        }
        return new F.DataRowMessage(Z, t);
      }, "parseDataRowMessage"), ul = a((r) => {
        let e = r.cstring(), t = r.cstring();
        return new F.ParameterStatusMessage(Z, e, t);
      }, "parseParameterStatusMessage"), cl = a((r) => {
        let e = r.int32(), t = r.int32();
        return new F.BackendKeyDataMessage(
          Z,
          e,
          t
        );
      }, "parseBackendKeyData"), ll = a((r, e) => {
        let t = r.int32(), n = { name: "authenticationOk", length: e };
        switch (t) {
          case 0:
            break;
          case 3:
            n.length === 8 && (n.name = "authenticationCleartextPassword");
            break;
          case 5:
            if (n.length === 12) {
              n.name = "authenticationMD5Password";
              let i = r.bytes(4);
              return new F.AuthenticationMD5Password(Z, i);
            }
            break;
          case 10:
            {
              n.name = "authenticationSASL", n.mechanisms = [];
              let i;
              do
                i = r.cstring(), i && n.mechanisms.push(i);
              while (i);
            }
            break;
          case 11:
            n.name = "authenticationSASLContinue", n.data = r.string(e - 8);
            break;
          case 12:
            n.name = "authenticationSASLFinal", n.data = r.string(e - 8);
            break;
          default:
            throw new Error("Unknown authenticationOk message type " + t);
        }
        return n;
      }, "parseAuthenticationResponse"), Js = a((r, e) => {
        let t = {}, n = r.string(1);
        for (; n !== "\0"; ) t[n] = r.cstring(), n = r.string(1);
        let i = t.M, s = e === "notice" ? new F.NoticeMessage(Z, i) : new F.DatabaseError(
          i,
          Z,
          e
        );
        return s.severity = t.S, s.code = t.C, s.detail = t.D, s.hint = t.H, s.position = t.P, s.internalPosition = t.p, s.internalQuery = t.q, s.where = t.W, s.schema = t.s, s.table = t.t, s.column = t.c, s.dataType = t.d, s.constraint = t.n, s.file = t.F, s.line = t.L, s.routine = t.R, s;
      }, "parseErrorMessage");
    });
    var An = T((Te) => {
      "use strict";
      h();
      Object.defineProperty(Te, "__esModule", { value: true });
      Te.DatabaseError = Te.serialize = void 0;
      Te.parse = dl;
      var fl = pn();
      Object.defineProperty(Te, "DatabaseError", { enumerable: true, get: a(
        function() {
          return fl.DatabaseError;
        },
        "get"
      ) });
      var hl = zs();
      Object.defineProperty(Te, "serialize", {
        enumerable: true,
        get: a(function() {
          return hl.serialize;
        }, "get")
      });
      var pl = eo();
      function dl(r, e) {
        let t = new pl.Parser();
        return r.on("data", (n) => t.parse(n, e)), new Promise((n) => r.on("end", () => n()));
      }
      __name(dl, "dl");
      __name2(dl, "dl");
      a(dl, "parse");
    });
    var to = {};
    X(to, { connect: /* @__PURE__ */ __name2(() => yl, "connect") });
    function yl({ socket: r, servername: e }) {
      return r.startTls(e), r;
    }
    __name(yl, "yl");
    __name2(yl, "yl");
    var ro = K(
      () => {
        "use strict";
        h();
        a(yl, "connect");
      }
    );
    var Tn = T((Wp, so) => {
      "use strict";
      h();
      var no = (ze(), O(Ii)), ml = Se().EventEmitter, { parse: gl, serialize: D } = An(), io = D.flush(), wl = D.sync(), bl = D.end(), _n = class _n extends ml {
        static {
          __name(this, "_n");
        }
        static {
          __name2(this, "_n");
        }
        constructor(e) {
          super(), e = e || {}, this.stream = e.stream || new no.Socket(), this._keepAlive = e.keepAlive, this._keepAliveInitialDelayMillis = e.keepAliveInitialDelayMillis, this.lastBuffer = false, this.parsedStatements = {}, this.ssl = e.ssl || false, this._ending = false, this._emitMessage = false;
          var t = this;
          this.on("newListener", function(n) {
            n === "message" && (t._emitMessage = true);
          });
        }
        connect(e, t) {
          var n = this;
          this._connecting = true, this.stream.setNoDelay(true), this.stream.connect(e, t), this.stream.once("connect", function() {
            n._keepAlive && n.stream.setKeepAlive(true, n._keepAliveInitialDelayMillis), n.emit("connect");
          });
          let i = a(function(s) {
            n._ending && (s.code === "ECONNRESET" || s.code === "EPIPE") || n.emit("error", s);
          }, "reportStreamError");
          if (this.stream.on("error", i), this.stream.on("close", function() {
            n.emit("end");
          }), !this.ssl) return this.attachListeners(
            this.stream
          );
          this.stream.once("data", function(s) {
            var o = s.toString("utf8");
            switch (o) {
              case "S":
                break;
              case "N":
                return n.stream.end(), n.emit("error", new Error("The server does not support SSL connections"));
              default:
                return n.stream.end(), n.emit("error", new Error("There was an error establishing an SSL connection"));
            }
            var u = (ro(), O(to));
            let c = { socket: n.stream };
            n.ssl !== true && (Object.assign(c, n.ssl), "key" in n.ssl && (c.key = n.ssl.key)), no.isIP(t) === 0 && (c.servername = t);
            try {
              n.stream = u.connect(c);
            } catch (l) {
              return n.emit(
                "error",
                l
              );
            }
            n.attachListeners(n.stream), n.stream.on("error", i), n.emit("sslconnect");
          });
        }
        attachListeners(e) {
          e.on(
            "end",
            () => {
              this.emit("end");
            }
          ), gl(e, (t) => {
            var n = t.name === "error" ? "errorMessage" : t.name;
            this._emitMessage && this.emit("message", t), this.emit(n, t);
          });
        }
        requestSsl() {
          this.stream.write(D.requestSsl());
        }
        startup(e) {
          this.stream.write(D.startup(e));
        }
        cancel(e, t) {
          this._send(D.cancel(e, t));
        }
        password(e) {
          this._send(D.password(e));
        }
        sendSASLInitialResponseMessage(e, t) {
          this._send(D.sendSASLInitialResponseMessage(e, t));
        }
        sendSCRAMClientFinalMessage(e) {
          this._send(D.sendSCRAMClientFinalMessage(
            e
          ));
        }
        _send(e) {
          return this.stream.writable ? this.stream.write(e) : false;
        }
        query(e) {
          this._send(D.query(e));
        }
        parse(e) {
          this._send(D.parse(e));
        }
        bind(e) {
          this._send(D.bind(e));
        }
        execute(e) {
          this._send(D.execute(e));
        }
        flush() {
          this.stream.writable && this.stream.write(io);
        }
        sync() {
          this._ending = true, this._send(io), this._send(wl);
        }
        ref() {
          this.stream.ref();
        }
        unref() {
          this.stream.unref();
        }
        end() {
          if (this._ending = true, !this._connecting || !this.stream.writable) {
            this.stream.end();
            return;
          }
          return this.stream.write(bl, () => {
            this.stream.end();
          });
        }
        close(e) {
          this._send(D.close(e));
        }
        describe(e) {
          this._send(D.describe(e));
        }
        sendCopyFromChunk(e) {
          this._send(D.copyData(e));
        }
        endCopyFrom() {
          this._send(D.copyDone());
        }
        sendCopyFail(e) {
          this._send(D.copyFail(e));
        }
      };
      a(_n, "Connection");
      var Cn = _n;
      so.exports = Cn;
    });
    var uo = T((Gp, ao) => {
      "use strict";
      h();
      var xl = Se().EventEmitter, $p = (at(), O(ot)), vl = st(), In = xs(), Sl = Ls(), El = _t(), Al = Lt(), oo = Gs(), Cl = it(), _l = Tn(), Pn = class Pn extends xl {
        static {
          __name(this, "Pn");
        }
        static {
          __name2(this, "Pn");
        }
        constructor(e) {
          super(), this.connectionParameters = new Al(e), this.user = this.connectionParameters.user, this.database = this.connectionParameters.database, this.port = this.connectionParameters.port, this.host = this.connectionParameters.host, Object.defineProperty(
            this,
            "password",
            { configurable: true, enumerable: false, writable: true, value: this.connectionParameters.password }
          ), this.replication = this.connectionParameters.replication;
          var t = e || {};
          this._Promise = t.Promise || b.Promise, this._types = new El(t.types), this._ending = false, this._connecting = false, this._connected = false, this._connectionError = false, this._queryable = true, this.connection = t.connection || new _l({ stream: t.stream, ssl: this.connectionParameters.ssl, keepAlive: t.keepAlive || false, keepAliveInitialDelayMillis: t.keepAliveInitialDelayMillis || 0, encoding: this.connectionParameters.client_encoding || "utf8" }), this.queryQueue = [], this.binary = t.binary || Cl.binary, this.processID = null, this.secretKey = null, this.ssl = this.connectionParameters.ssl || false, this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this._connectionTimeoutMillis = t.connectionTimeoutMillis || 0;
        }
        _errorAllQueries(e) {
          let t = a((n) => {
            y.nextTick(() => {
              n.handleError(e, this.connection);
            });
          }, "enqueueError");
          this.activeQuery && (t(this.activeQuery), this.activeQuery = null), this.queryQueue.forEach(t), this.queryQueue.length = 0;
        }
        _connect(e) {
          var t = this, n = this.connection;
          if (this._connectionCallback = e, this._connecting || this._connected) {
            let i = new Error("Client has already been connected. You cannot reuse a client.");
            y.nextTick(
              () => {
                e(i);
              }
            );
            return;
          }
          this._connecting = true, this.connectionTimeoutHandle, this._connectionTimeoutMillis > 0 && (this.connectionTimeoutHandle = setTimeout(() => {
            n._ending = true, n.stream.destroy(new Error("timeout expired"));
          }, this._connectionTimeoutMillis)), this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
            t.ssl ? n.requestSsl() : n.startup(t.getStartupConf());
          }), n.on("sslconnect", function() {
            n.startup(t.getStartupConf());
          }), this._attachListeners(
            n
          ), n.once("end", () => {
            let i = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
            clearTimeout(this.connectionTimeoutHandle), this._errorAllQueries(i), this._ending || (this._connecting && !this._connectionError ? this._connectionCallback ? this._connectionCallback(i) : this._handleErrorEvent(i) : this._connectionError || this._handleErrorEvent(i)), y.nextTick(() => {
              this.emit("end");
            });
          });
        }
        connect(e) {
          if (e) {
            this._connect(e);
            return;
          }
          return new this._Promise((t, n) => {
            this._connect((i) => {
              i ? n(i) : t();
            });
          });
        }
        _attachListeners(e) {
          e.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this)), e.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this)), e.on("authenticationSASL", this._handleAuthSASL.bind(this)), e.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this)), e.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this)), e.on("backendKeyData", this._handleBackendKeyData.bind(this)), e.on("error", this._handleErrorEvent.bind(this)), e.on("errorMessage", this._handleErrorMessage.bind(this)), e.on("readyForQuery", this._handleReadyForQuery.bind(this)), e.on("notice", this._handleNotice.bind(this)), e.on("rowDescription", this._handleRowDescription.bind(this)), e.on("dataRow", this._handleDataRow.bind(this)), e.on("portalSuspended", this._handlePortalSuspended.bind(
            this
          )), e.on("emptyQuery", this._handleEmptyQuery.bind(this)), e.on("commandComplete", this._handleCommandComplete.bind(this)), e.on("parseComplete", this._handleParseComplete.bind(this)), e.on("copyInResponse", this._handleCopyInResponse.bind(this)), e.on("copyData", this._handleCopyData.bind(this)), e.on("notification", this._handleNotification.bind(this));
        }
        _checkPgPass(e) {
          let t = this.connection;
          typeof this.password == "function" ? this._Promise.resolve().then(() => this.password()).then((n) => {
            if (n !== void 0) {
              if (typeof n != "string") {
                t.emit("error", new TypeError(
                  "Password must be a string"
                ));
                return;
              }
              this.connectionParameters.password = this.password = n;
            } else this.connectionParameters.password = this.password = null;
            e();
          }).catch((n) => {
            t.emit("error", n);
          }) : this.password !== null ? e() : Sl(
            this.connectionParameters,
            (n) => {
              n !== void 0 && (this.connectionParameters.password = this.password = n), e();
            }
          );
        }
        _handleAuthCleartextPassword(e) {
          this._checkPgPass(() => {
            this.connection.password(this.password);
          });
        }
        _handleAuthMD5Password(e) {
          this._checkPgPass(
            () => {
              let t = vl.postgresMd5PasswordHash(this.user, this.password, e.salt);
              this.connection.password(t);
            }
          );
        }
        _handleAuthSASL(e) {
          this._checkPgPass(() => {
            this.saslSession = In.startSession(e.mechanisms), this.connection.sendSASLInitialResponseMessage(
              this.saslSession.mechanism,
              this.saslSession.response
            );
          });
        }
        _handleAuthSASLContinue(e) {
          In.continueSession(
            this.saslSession,
            this.password,
            e.data
          ), this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
        }
        _handleAuthSASLFinal(e) {
          In.finalizeSession(this.saslSession, e.data), this.saslSession = null;
        }
        _handleBackendKeyData(e) {
          this.processID = e.processID, this.secretKey = e.secretKey;
        }
        _handleReadyForQuery(e) {
          this._connecting && (this._connecting = false, this._connected = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback && (this._connectionCallback(null, this), this._connectionCallback = null), this.emit("connect"));
          let { activeQuery: t } = this;
          this.activeQuery = null, this.readyForQuery = true, t && t.handleReadyForQuery(this.connection), this._pulseQueryQueue();
        }
        _handleErrorWhileConnecting(e) {
          if (!this._connectionError) {
            if (this._connectionError = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback) return this._connectionCallback(e);
            this.emit("error", e);
          }
        }
        _handleErrorEvent(e) {
          if (this._connecting) return this._handleErrorWhileConnecting(e);
          this._queryable = false, this._errorAllQueries(e), this.emit("error", e);
        }
        _handleErrorMessage(e) {
          if (this._connecting) return this._handleErrorWhileConnecting(e);
          let t = this.activeQuery;
          if (!t) {
            this._handleErrorEvent(e);
            return;
          }
          this.activeQuery = null, t.handleError(
            e,
            this.connection
          );
        }
        _handleRowDescription(e) {
          this.activeQuery.handleRowDescription(e);
        }
        _handleDataRow(e) {
          this.activeQuery.handleDataRow(e);
        }
        _handlePortalSuspended(e) {
          this.activeQuery.handlePortalSuspended(this.connection);
        }
        _handleEmptyQuery(e) {
          this.activeQuery.handleEmptyQuery(this.connection);
        }
        _handleCommandComplete(e) {
          this.activeQuery.handleCommandComplete(e, this.connection);
        }
        _handleParseComplete(e) {
          this.activeQuery.name && (this.connection.parsedStatements[this.activeQuery.name] = this.activeQuery.text);
        }
        _handleCopyInResponse(e) {
          this.activeQuery.handleCopyInResponse(this.connection);
        }
        _handleCopyData(e) {
          this.activeQuery.handleCopyData(
            e,
            this.connection
          );
        }
        _handleNotification(e) {
          this.emit("notification", e);
        }
        _handleNotice(e) {
          this.emit("notice", e);
        }
        getStartupConf() {
          var e = this.connectionParameters, t = { user: e.user, database: e.database }, n = e.application_name || e.fallback_application_name;
          return n && (t.application_name = n), e.replication && (t.replication = "" + e.replication), e.statement_timeout && (t.statement_timeout = String(parseInt(e.statement_timeout, 10))), e.lock_timeout && (t.lock_timeout = String(parseInt(e.lock_timeout, 10))), e.idle_in_transaction_session_timeout && (t.idle_in_transaction_session_timeout = String(parseInt(e.idle_in_transaction_session_timeout, 10))), e.options && (t.options = e.options), t;
        }
        cancel(e, t) {
          if (e.activeQuery === t) {
            var n = this.connection;
            this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
              n.cancel(
                e.processID,
                e.secretKey
              );
            });
          } else e.queryQueue.indexOf(t) !== -1 && e.queryQueue.splice(e.queryQueue.indexOf(t), 1);
        }
        setTypeParser(e, t, n) {
          return this._types.setTypeParser(e, t, n);
        }
        getTypeParser(e, t) {
          return this._types.getTypeParser(e, t);
        }
        escapeIdentifier(e) {
          return '"' + e.replace(/"/g, '""') + '"';
        }
        escapeLiteral(e) {
          for (var t = false, n = "'", i = 0; i < e.length; i++) {
            var s = e[i];
            s === "'" ? n += s + s : s === "\\" ? (n += s + s, t = true) : n += s;
          }
          return n += "'", t === true && (n = " E" + n), n;
        }
        _pulseQueryQueue() {
          if (this.readyForQuery === true) if (this.activeQuery = this.queryQueue.shift(), this.activeQuery) {
            this.readyForQuery = false, this.hasExecuted = true;
            let e = this.activeQuery.submit(this.connection);
            e && y.nextTick(() => {
              this.activeQuery.handleError(e, this.connection), this.readyForQuery = true, this._pulseQueryQueue();
            });
          } else this.hasExecuted && (this.activeQuery = null, this.emit("drain"));
        }
        query(e, t, n) {
          var i, s, o, u, c;
          if (e == null) throw new TypeError(
            "Client was passed a null or undefined query"
          );
          return typeof e.submit == "function" ? (o = e.query_timeout || this.connectionParameters.query_timeout, s = i = e, typeof t == "function" && (i.callback = i.callback || t)) : (o = this.connectionParameters.query_timeout, i = new oo(e, t, n), i.callback || (s = new this._Promise((l, f) => {
            i.callback = (m, g) => m ? f(m) : l(g);
          }))), o && (c = i.callback, u = setTimeout(() => {
            var l = new Error("Query read timeout");
            y.nextTick(
              () => {
                i.handleError(l, this.connection);
              }
            ), c(l), i.callback = () => {
            };
            var f = this.queryQueue.indexOf(i);
            f > -1 && this.queryQueue.splice(f, 1), this._pulseQueryQueue();
          }, o), i.callback = (l, f) => {
            clearTimeout(u), c(l, f);
          }), this.binary && !i.binary && (i.binary = true), i._result && !i._result._types && (i._result._types = this._types), this._queryable ? this._ending ? (y.nextTick(() => {
            i.handleError(new Error("Client was closed and is not queryable"), this.connection);
          }), s) : (this.queryQueue.push(i), this._pulseQueryQueue(), s) : (y.nextTick(() => {
            i.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
          }), s);
        }
        ref() {
          this.connection.ref();
        }
        unref() {
          this.connection.unref();
        }
        end(e) {
          if (this._ending = true, !this.connection._connecting) if (e) e();
          else return this._Promise.resolve();
          if (this.activeQuery || !this._queryable ? this.connection.stream.destroy() : this.connection.end(), e) this.connection.once("end", e);
          else return new this._Promise((t) => {
            this.connection.once("end", t);
          });
        }
      };
      a(Pn, "Client");
      var Ut = Pn;
      Ut.Query = oo;
      ao.exports = Ut;
    });
    var ho = T((zp, fo) => {
      "use strict";
      h();
      var Tl = Se().EventEmitter, co = a(function() {
      }, "NOOP"), lo = a((r, e) => {
        let t = r.findIndex(e);
        return t === -1 ? void 0 : r.splice(t, 1)[0];
      }, "removeWhere"), Bn = class Bn {
        static {
          __name(this, "Bn");
        }
        static {
          __name2(this, "Bn");
        }
        constructor(e, t, n) {
          this.client = e, this.idleListener = t, this.timeoutId = n;
        }
      };
      a(Bn, "IdleItem");
      var Rn = Bn, Fn = class Fn {
        static {
          __name(this, "Fn");
        }
        static {
          __name2(this, "Fn");
        }
        constructor(e) {
          this.callback = e;
        }
      };
      a(Fn, "PendingItem");
      var He = Fn;
      function Il() {
        throw new Error("Release called on client which has already been released to the pool.");
      }
      __name(Il, "Il");
      __name2(Il, "Il");
      a(Il, "throwOnDoubleRelease");
      function Dt(r, e) {
        if (e)
          return { callback: e, result: void 0 };
        let t, n, i = a(function(o, u) {
          o ? t(o) : n(u);
        }, "cb"), s = new r(function(o, u) {
          n = o, t = u;
        }).catch((o) => {
          throw Error.captureStackTrace(o), o;
        });
        return { callback: i, result: s };
      }
      __name(Dt, "Dt");
      __name2(Dt, "Dt");
      a(Dt, "promisify");
      function Pl(r, e) {
        return a(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function t(n) {
          n.client = e, e.removeListener("error", t), e.on("error", () => {
            r.log(
              "additional client error after disconnection due to error",
              n
            );
          }), r._remove(e), r.emit("error", n, e);
        }, "t"), "t"), "idleListener");
      }
      __name(Pl, "Pl");
      __name2(Pl, "Pl");
      a(Pl, "makeIdleListener");
      var Mn = class Mn extends Tl {
        static {
          __name(this, "Mn");
        }
        static {
          __name2(this, "Mn");
        }
        constructor(e, t) {
          super(), this.options = Object.assign({}, e), e != null && "password" in e && Object.defineProperty(this.options, "password", {
            configurable: true,
            enumerable: false,
            writable: true,
            value: e.password
          }), e != null && e.ssl && e.ssl.key && Object.defineProperty(this.options.ssl, "key", { enumerable: false }), this.options.max = this.options.max || this.options.poolSize || 10, this.options.min = this.options.min || 0, this.options.maxUses = this.options.maxUses || 1 / 0, this.options.allowExitOnIdle = this.options.allowExitOnIdle || false, this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0, this.log = this.options.log || function() {
          }, this.Client = this.options.Client || t || ct().Client, this.Promise = this.options.Promise || b.Promise, typeof this.options.idleTimeoutMillis > "u" && (this.options.idleTimeoutMillis = 1e4), this._clients = [], this._idle = [], this._expired = /* @__PURE__ */ new WeakSet(), this._pendingQueue = [], this._endCallback = void 0, this.ending = false, this.ended = false;
        }
        _isFull() {
          return this._clients.length >= this.options.max;
        }
        _isAboveMin() {
          return this._clients.length > this.options.min;
        }
        _pulseQueue() {
          if (this.log("pulse queue"), this.ended) {
            this.log("pulse queue ended");
            return;
          }
          if (this.ending) {
            this.log("pulse queue on ending"), this._idle.length && this._idle.slice().map((t) => {
              this._remove(t.client);
            }), this._clients.length || (this.ended = true, this._endCallback());
            return;
          }
          if (!this._pendingQueue.length) {
            this.log("no queued requests");
            return;
          }
          if (!this._idle.length && this._isFull()) return;
          let e = this._pendingQueue.shift();
          if (this._idle.length) {
            let t = this._idle.pop();
            clearTimeout(
              t.timeoutId
            );
            let n = t.client;
            n.ref && n.ref();
            let i = t.idleListener;
            return this._acquireClient(n, e, i, false);
          }
          if (!this._isFull()) return this.newClient(e);
          throw new Error("unexpected condition");
        }
        _remove(e) {
          let t = lo(
            this._idle,
            (n) => n.client === e
          );
          t !== void 0 && clearTimeout(t.timeoutId), this._clients = this._clients.filter(
            (n) => n !== e
          ), e.end(), this.emit("remove", e);
        }
        connect(e) {
          if (this.ending) {
            let i = new Error("Cannot use a pool after calling end on the pool");
            return e ? e(i) : this.Promise.reject(i);
          }
          let t = Dt(this.Promise, e), n = t.result;
          if (this._isFull() || this._idle.length) {
            if (this._idle.length && y.nextTick(() => this._pulseQueue()), !this.options.connectionTimeoutMillis) return this._pendingQueue.push(new He(t.callback)), n;
            let i = a((u, c, l) => {
              clearTimeout(o), t.callback(u, c, l);
            }, "queueCallback"), s = new He(i), o = setTimeout(() => {
              lo(
                this._pendingQueue,
                (u) => u.callback === i
              ), s.timedOut = true, t.callback(new Error("timeout exceeded when trying to connect"));
            }, this.options.connectionTimeoutMillis);
            return o.unref && o.unref(), this._pendingQueue.push(s), n;
          }
          return this.newClient(new He(t.callback)), n;
        }
        newClient(e) {
          let t = new this.Client(this.options);
          this._clients.push(
            t
          );
          let n = Pl(this, t);
          this.log("checking client timeout");
          let i, s = false;
          this.options.connectionTimeoutMillis && (i = setTimeout(() => {
            this.log("ending client due to timeout"), s = true, t.connection ? t.connection.stream.destroy() : t.end();
          }, this.options.connectionTimeoutMillis)), this.log("connecting new client"), t.connect((o) => {
            if (i && clearTimeout(i), t.on("error", n), o) this.log("client failed to connect", o), this._clients = this._clients.filter((u) => u !== t), s && (o = new Error("Connection terminated due to connection timeout", { cause: o })), this._pulseQueue(), e.timedOut || e.callback(o, void 0, co);
            else {
              if (this.log("new client connected"), this.options.maxLifetimeSeconds !== 0) {
                let u = setTimeout(() => {
                  this.log("ending client due to expired lifetime"), this._expired.add(t), this._idle.findIndex((l) => l.client === t) !== -1 && this._acquireClient(
                    t,
                    new He((l, f, m) => m()),
                    n,
                    false
                  );
                }, this.options.maxLifetimeSeconds * 1e3);
                u.unref(), t.once("end", () => clearTimeout(u));
              }
              return this._acquireClient(t, e, n, true);
            }
          });
        }
        _acquireClient(e, t, n, i) {
          i && this.emit("connect", e), this.emit("acquire", e), e.release = this._releaseOnce(e, n), e.removeListener("error", n), t.timedOut ? i && this.options.verify ? this.options.verify(e, e.release) : e.release() : i && this.options.verify ? this.options.verify(e, (s) => {
            if (s) return e.release(s), t.callback(s, void 0, co);
            t.callback(void 0, e, e.release);
          }) : t.callback(void 0, e, e.release);
        }
        _releaseOnce(e, t) {
          let n = false;
          return (i) => {
            n && Il(), n = true, this._release(e, t, i);
          };
        }
        _release(e, t, n) {
          if (e.on("error", t), e._poolUseCount = (e._poolUseCount || 0) + 1, this.emit("release", n, e), n || this.ending || !e._queryable || e._ending || e._poolUseCount >= this.options.maxUses) {
            e._poolUseCount >= this.options.maxUses && this.log("remove expended client"), this._remove(e), this._pulseQueue();
            return;
          }
          if (this._expired.has(e)) {
            this.log("remove expired client"), this._expired.delete(e), this._remove(e), this._pulseQueue();
            return;
          }
          let s;
          this.options.idleTimeoutMillis && this._isAboveMin() && (s = setTimeout(() => {
            this.log("remove idle client"), this._remove(e);
          }, this.options.idleTimeoutMillis), this.options.allowExitOnIdle && s.unref()), this.options.allowExitOnIdle && e.unref(), this._idle.push(new Rn(
            e,
            t,
            s
          )), this._pulseQueue();
        }
        query(e, t, n) {
          if (typeof e == "function") {
            let s = Dt(this.Promise, e);
            return x(function() {
              return s.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
            }), s.result;
          }
          typeof t == "function" && (n = t, t = void 0);
          let i = Dt(this.Promise, n);
          return n = i.callback, this.connect((s, o) => {
            if (s) return n(s);
            let u = false, c = a((l) => {
              u || (u = true, o.release(l), n(l));
            }, "onError");
            o.once("error", c), this.log("dispatching query");
            try {
              o.query(e, t, (l, f) => {
                if (this.log("query dispatched"), o.removeListener(
                  "error",
                  c
                ), !u) return u = true, o.release(l), l ? n(l) : n(void 0, f);
              });
            } catch (l) {
              return o.release(l), n(l);
            }
          }), i.result;
        }
        end(e) {
          if (this.log("ending"), this.ending) {
            let n = new Error("Called end on pool more than once");
            return e ? e(n) : this.Promise.reject(n);
          }
          this.ending = true;
          let t = Dt(this.Promise, e);
          return this._endCallback = t.callback, this._pulseQueue(), t.result;
        }
        get waitingCount() {
          return this._pendingQueue.length;
        }
        get idleCount() {
          return this._idle.length;
        }
        get expiredCount() {
          return this._clients.reduce((e, t) => e + (this._expired.has(t) ? 1 : 0), 0);
        }
        get totalCount() {
          return this._clients.length;
        }
      };
      a(Mn, "Pool");
      var Ln = Mn;
      fo.exports = Ln;
    });
    var po = {};
    X(po, { default: /* @__PURE__ */ __name2(() => Rl, "default") });
    var Rl;
    var yo = K(() => {
      "use strict";
      h();
      Rl = {};
    });
    var mo = T((Xp, Ll) => {
      Ll.exports = { name: "pg", version: "8.8.0", description: "PostgreSQL client - pure javascript & libpq with the same API", keywords: [
        "database",
        "libpq",
        "pg",
        "postgre",
        "postgres",
        "postgresql",
        "rdbms"
      ], homepage: "https://github.com/brianc/node-postgres", repository: { type: "git", url: "git://github.com/brianc/node-postgres.git", directory: "packages/pg" }, author: "Brian Carlson <brian.m.carlson@gmail.com>", main: "./lib", dependencies: { "buffer-writer": "2.0.0", "packet-reader": "1.0.0", "pg-connection-string": "^2.5.0", "pg-pool": "^3.5.2", "pg-protocol": "^1.5.0", "pg-types": "^2.1.0", pgpass: "1.x" }, devDependencies: {
        async: "2.6.4",
        bluebird: "3.5.2",
        co: "4.6.0",
        "pg-copy-streams": "0.3.0"
      }, peerDependencies: { "pg-native": ">=3.0.1" }, peerDependenciesMeta: { "pg-native": { optional: true } }, scripts: { test: "make test-all" }, files: ["lib", "SPONSORS.md"], license: "MIT", engines: { node: ">= 8.0.0" }, gitHead: "c99fb2c127ddf8d712500db2c7b9a5491a178655" };
    });
    var bo = T((ed, wo) => {
      "use strict";
      h();
      var go = Se().EventEmitter, Bl = (at(), O(ot)), kn = st(), je = wo.exports = function(r, e, t) {
        go.call(this), r = kn.normalizeQueryConfig(r, e, t), this.text = r.text, this.values = r.values, this.name = r.name, this.callback = r.callback, this.state = "new", this._arrayMode = r.rowMode === "array", this._emitRowEvents = false, this.on("newListener", function(n) {
          n === "row" && (this._emitRowEvents = true);
        }.bind(this));
      };
      Bl.inherits(je, go);
      var Fl = { sqlState: "code", statementPosition: "position", messagePrimary: "message", context: "where", schemaName: "schema", tableName: "table", columnName: "column", dataTypeName: "dataType", constraintName: "constraint", sourceFile: "file", sourceLine: "line", sourceFunction: "routine" };
      je.prototype.handleError = function(r) {
        var e = this.native.pq.resultErrorFields();
        if (e) for (var t in e) {
          var n = Fl[t] || t;
          r[n] = e[t];
        }
        this.callback ? this.callback(r) : this.emit("error", r), this.state = "error";
      };
      je.prototype.then = function(r, e) {
        return this._getPromise().then(
          r,
          e
        );
      };
      je.prototype.catch = function(r) {
        return this._getPromise().catch(r);
      };
      je.prototype._getPromise = function() {
        return this._promise ? this._promise : (this._promise = new Promise(function(r, e) {
          this._once("end", r), this._once("error", e);
        }.bind(this)), this._promise);
      };
      je.prototype.submit = function(r) {
        this.state = "running";
        var e = this;
        this.native = r.native, r.native.arrayMode = this._arrayMode;
        var t = a(function(s, o, u) {
          if (r.native.arrayMode = false, x(function() {
            e.emit("_done");
          }), s) return e.handleError(s);
          e._emitRowEvents && (u.length > 1 ? o.forEach(
            (c, l) => {
              c.forEach((f) => {
                e.emit("row", f, u[l]);
              });
            }
          ) : o.forEach(function(c) {
            e.emit("row", c, u);
          })), e.state = "end", e.emit("end", u), e.callback && e.callback(null, u);
        }, "after");
        if (y.domain && (t = y.domain.bind(t)), this.name) {
          this.name.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", this.name, this.name.length), console.error("This can cause conflicts and silent errors executing queries"));
          var n = (this.values || []).map(kn.prepareValue);
          if (r.namedQueries[this.name]) {
            if (this.text && r.namedQueries[this.name] !== this.text) {
              let s = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
              return t(s);
            }
            return r.native.execute(this.name, n, t);
          }
          return r.native.prepare(this.name, this.text, n.length, function(s) {
            return s ? t(s) : (r.namedQueries[e.name] = e.text, e.native.execute(e.name, n, t));
          });
        } else if (this.values) {
          if (!Array.isArray(
            this.values
          )) {
            let s = new Error("Query values must be an array");
            return t(s);
          }
          var i = this.values.map(kn.prepareValue);
          r.native.query(this.text, i, t);
        } else r.native.query(this.text, t);
      };
    });
    var Eo = T((id, So) => {
      "use strict";
      h();
      var Ml = (yo(), O(po)), kl = _t(), nd = mo(), xo = Se().EventEmitter, Ol = (at(), O(ot)), Ul = Lt(), vo = bo(), Y = So.exports = function(r) {
        xo.call(this), r = r || {}, this._Promise = r.Promise || b.Promise, this._types = new kl(r.types), this.native = new Ml({ types: this._types }), this._queryQueue = [], this._ending = false, this._connecting = false, this._connected = false, this._queryable = true;
        var e = this.connectionParameters = new Ul(r);
        this.user = e.user, Object.defineProperty(this, "password", { configurable: true, enumerable: false, writable: true, value: e.password }), this.database = e.database, this.host = e.host, this.port = e.port, this.namedQueries = {};
      };
      Y.Query = vo;
      Ol.inherits(Y, xo);
      Y.prototype._errorAllQueries = function(r) {
        let e = a((t) => {
          y.nextTick(() => {
            t.native = this.native, t.handleError(r);
          });
        }, "enqueueError");
        this._hasActiveQuery() && (e(this._activeQuery), this._activeQuery = null), this._queryQueue.forEach(e), this._queryQueue.length = 0;
      };
      Y.prototype._connect = function(r) {
        var e = this;
        if (this._connecting) {
          y.nextTick(() => r(new Error("Client has already been connected. You cannot reuse a client.")));
          return;
        }
        this._connecting = true, this.connectionParameters.getLibpqConnectionString(function(t, n) {
          if (t) return r(t);
          e.native.connect(n, function(i) {
            if (i) return e.native.end(), r(i);
            e._connected = true, e.native.on("error", function(s) {
              e._queryable = false, e._errorAllQueries(s), e.emit("error", s);
            }), e.native.on("notification", function(s) {
              e.emit("notification", { channel: s.relname, payload: s.extra });
            }), e.emit("connect"), e._pulseQueryQueue(true), r();
          });
        });
      };
      Y.prototype.connect = function(r) {
        if (r) {
          this._connect(r);
          return;
        }
        return new this._Promise((e, t) => {
          this._connect((n) => {
            n ? t(n) : e();
          });
        });
      };
      Y.prototype.query = function(r, e, t) {
        var n, i, s, o, u;
        if (r == null) throw new TypeError("Client was passed a null or undefined query");
        if (typeof r.submit == "function") s = r.query_timeout || this.connectionParameters.query_timeout, i = n = r, typeof e == "function" && (r.callback = e);
        else if (s = this.connectionParameters.query_timeout, n = new vo(r, e, t), !n.callback) {
          let c, l;
          i = new this._Promise((f, m) => {
            c = f, l = m;
          }), n.callback = (f, m) => f ? l(f) : c(m);
        }
        return s && (u = n.callback, o = setTimeout(() => {
          var c = new Error(
            "Query read timeout"
          );
          y.nextTick(() => {
            n.handleError(c, this.connection);
          }), u(c), n.callback = () => {
          };
          var l = this._queryQueue.indexOf(n);
          l > -1 && this._queryQueue.splice(l, 1), this._pulseQueryQueue();
        }, s), n.callback = (c, l) => {
          clearTimeout(o), u(c, l);
        }), this._queryable ? this._ending ? (n.native = this.native, y.nextTick(() => {
          n.handleError(
            new Error("Client was closed and is not queryable")
          );
        }), i) : (this._queryQueue.push(n), this._pulseQueryQueue(), i) : (n.native = this.native, y.nextTick(() => {
          n.handleError(new Error("Client has encountered a connection error and is not queryable"));
        }), i);
      };
      Y.prototype.end = function(r) {
        var e = this;
        this._ending = true, this._connected || this.once("connect", this.end.bind(this, r));
        var t;
        return r || (t = new this._Promise(function(n, i) {
          r = a((s) => s ? i(s) : n(), "cb");
        })), this.native.end(function() {
          e._errorAllQueries(new Error("Connection terminated")), y.nextTick(() => {
            e.emit("end"), r && r();
          });
        }), t;
      };
      Y.prototype._hasActiveQuery = function() {
        return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
      };
      Y.prototype._pulseQueryQueue = function(r) {
        if (this._connected && !this._hasActiveQuery()) {
          var e = this._queryQueue.shift();
          if (!e) {
            r || this.emit("drain");
            return;
          }
          this._activeQuery = e, e.submit(this);
          var t = this;
          e.once("_done", function() {
            t._pulseQueryQueue();
          });
        }
      };
      Y.prototype.cancel = function(r) {
        this._activeQuery === r ? this.native.cancel(function() {
        }) : this._queryQueue.indexOf(r) !== -1 && this._queryQueue.splice(this._queryQueue.indexOf(r), 1);
      };
      Y.prototype.ref = function() {
      };
      Y.prototype.unref = function() {
      };
      Y.prototype.setTypeParser = function(r, e, t) {
        return this._types.setTypeParser(
          r,
          e,
          t
        );
      };
      Y.prototype.getTypeParser = function(r, e) {
        return this._types.getTypeParser(r, e);
      };
    });
    var On = T((ad, Ao) => {
      "use strict";
      h();
      Ao.exports = Eo();
    });
    var ct = T((cd, lt) => {
      "use strict";
      h();
      var Dl = uo(), Ql = it(), ql = Tn(), Nl = ho(), { DatabaseError: Wl } = An(), Hl = a(
        (r) => {
          var e;
          return e = class extends Nl {
            static {
              __name(this, "e");
            }
            static {
              __name2(this, "e");
            }
            constructor(n) {
              super(n, r);
            }
          }, a(e, "BoundPool"), e;
        },
        "poolFactory"
      ), Un = a(
        function(r) {
          this.defaults = Ql, this.Client = r, this.Query = this.Client.Query, this.Pool = Hl(this.Client), this._pools = [], this.Connection = ql, this.types = tt(), this.DatabaseError = Wl;
        },
        "PG"
      );
      typeof y.env.NODE_PG_FORCE_NATIVE < "u" ? lt.exports = new Un(On()) : (lt.exports = new Un(Dl), Object.defineProperty(lt.exports, "native", {
        configurable: true,
        enumerable: false,
        get() {
          var r = null;
          try {
            r = new Un(On());
          } catch (e) {
            if (e.code !== "MODULE_NOT_FOUND") throw e;
          }
          return Object.defineProperty(lt.exports, "native", { value: r }), r;
        }
      }));
    });
    var Vl = {};
    X(Vl, {
      Client: /* @__PURE__ */ __name2(() => $e, "Client"),
      DatabaseError: /* @__PURE__ */ __name2(() => pe.DatabaseError, "DatabaseError"),
      NeonDbError: /* @__PURE__ */ __name2(() => q, "NeonDbError"),
      NeonQueryPromise: /* @__PURE__ */ __name2(() => me, "NeonQueryPromise"),
      Pool: /* @__PURE__ */ __name2(() => Qt, "Pool"),
      SqlTemplate: /* @__PURE__ */ __name2(() => Me, "SqlTemplate"),
      UnsafeRawSql: /* @__PURE__ */ __name2(() => ke, "UnsafeRawSql"),
      _bundleExt: /* @__PURE__ */ __name2(() => Kl, "_bundleExt"),
      defaults: /* @__PURE__ */ __name2(() => pe.defaults, "defaults"),
      errorFields: /* @__PURE__ */ __name2(() => er, "errorFields"),
      escapeIdentifier: /* @__PURE__ */ __name2(() => pe.escapeIdentifier, "escapeIdentifier"),
      escapeLiteral: /* @__PURE__ */ __name2(() => pe.escapeLiteral, "escapeLiteral"),
      neon: /* @__PURE__ */ __name2(() => mr, "neon"),
      neonConfig: /* @__PURE__ */ __name2(() => he, "neonConfig"),
      parseIntoClientConfig: /* @__PURE__ */ __name2(() => Po, "parseIntoClientConfig"),
      types: /* @__PURE__ */ __name2(() => pe.types, "types"),
      warnIfBrowser: /* @__PURE__ */ __name2(() => Ve, "warnIfBrowser")
    });
    module.exports = O(Vl);
    h();
    h();
    h();
    var ya = Object.defineProperty;
    var ma = Object.defineProperties;
    var ga = Object.getOwnPropertyDescriptors;
    var ui = Object.getOwnPropertySymbols;
    var wa = Object.prototype.hasOwnProperty;
    var ba = Object.prototype.propertyIsEnumerable;
    var ci = a(
      (r, e, t) => e in r ? ya(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t,
      "__defNormalProp"
    );
    var xa = a((r, e) => {
      for (var t in e || (e = {})) wa.call(e, t) && ci(r, t, e[t]);
      if (ui) for (var t of ui(e)) ba.call(e, t) && ci(r, t, e[t]);
      return r;
    }, "__spreadValues");
    var va = a((r, e) => ma(r, ga(e)), "__spreadProps");
    var Sa = 1008e3;
    var li = new Uint8Array(
      new Uint16Array([258]).buffer
    )[0] === 2;
    var Ea = new TextDecoder();
    var Zt = new TextEncoder();
    var dt = Zt.encode("0123456789abcdef");
    var yt = Zt.encode("0123456789ABCDEF");
    var Aa = Zt.encode("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
    var fi = Aa.slice();
    fi[62] = 45;
    fi[63] = 95;
    var Ke;
    var mt;
    function Ca(r, { alphabet: e, scratchArr: t } = {}) {
      if (!Ke) if (Ke = new Uint16Array(256), mt = new Uint16Array(256), li) for (let S = 0; S < 256; S++) Ke[S] = dt[S & 15] << 8 | dt[S >>> 4], mt[S] = yt[S & 15] << 8 | yt[S >>> 4];
      else for (let S = 0; S < 256; S++) Ke[S] = dt[S & 15] | dt[S >>> 4] << 8, mt[S] = yt[S & 15] | yt[S >>> 4] << 8;
      r.byteOffset % 4 !== 0 && (r = new Uint8Array(r));
      let n = r.length, i = n >>> 1, s = n >>> 2, o = t || new Uint16Array(n), u = new Uint32Array(
        r.buffer,
        r.byteOffset,
        s
      ), c = new Uint32Array(o.buffer, o.byteOffset, i), l = e === "upper" ? mt : Ke, f = 0, m = 0, g;
      if (li)
        for (; f < s; ) g = u[f++], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255];
      else for (; f < s; )
        g = u[f++], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255];
      for (f <<= 2; f < n; ) o[f] = l[r[f++]];
      return Ea.decode(o.subarray(0, n));
    }
    __name(Ca, "Ca");
    __name2(Ca, "Ca");
    a(Ca, "_toHex");
    function _a(r, e = {}) {
      let t = "", n = r.length, i = Sa >>> 1, s = Math.ceil(n / i), o = new Uint16Array(s > 1 ? i : n), u = va(xa({}, e), { scratchArr: o });
      for (let c = 0; c < s; c++) {
        let l = c * i, f = l + i;
        t += Ca(r.subarray(l, f), u);
      }
      return t;
    }
    __name(_a, "_a");
    __name2(_a, "_a");
    a(_a, "_toHexChunked");
    function hi(r, e = {}) {
      return e.alphabet !== "upper" && typeof r.toHex == "function" ? r.toHex() : _a(r, e);
    }
    __name(hi, "hi");
    __name2(hi, "hi");
    a(hi, "toHex");
    h();
    h();
    var Jt = class Jt {
      static {
        __name(this, "Jt");
      }
      static {
        __name2(this, "Jt");
      }
      constructor(e, t, n) {
        E(this, "execute", e);
        E(this, "queryData", t);
        E(this, "opts", n);
      }
      then(e, t) {
        return this.execute(this.queryData, this.opts).then(e, t);
      }
      catch(e) {
        return this.execute(
          this.queryData,
          this.opts
        ).catch(e);
      }
      finally(e) {
        return this.execute(this.queryData, this.opts).finally(e);
      }
    };
    a(Jt, "NeonQueryPromise");
    var me = Jt;
    var gt = class gt2 {
      static {
        __name(this, "gt2");
      }
      static {
        __name2(this, "gt");
      }
      constructor(e, t) {
        E(this, "strings", e);
        E(this, "values", t);
      }
      toParameterizedQuery(e = {
        query: "",
        params: []
      }) {
        let { strings: t, values: n } = this;
        for (let i = 0, s = t.length; i < s; i++) if (e.query += t[i], i < n.length) {
          let o = n[i];
          if (o instanceof ke) e.query += o.sql;
          else if (o instanceof me) if (o.queryData instanceof gt2) o.queryData.toParameterizedQuery(e);
          else {
            if (o.queryData.params?.length) throw new Error("This query is not composable");
            e.query += o.queryData.query;
          }
          else {
            let { params: u } = e;
            u.push(o), e.query += "$" + u.length, (o instanceof d || ArrayBuffer.isView(o)) && (e.query += "::bytea");
          }
        }
        return e;
      }
    };
    a(gt, "SqlTemplate");
    var Me = gt;
    var Xt = class Xt {
      static {
        __name(this, "Xt");
      }
      static {
        __name2(this, "Xt");
      }
      constructor(e) {
        E(this, "sql", e);
      }
    };
    a(Xt, "UnsafeRawSql");
    var ke = Xt;
    h();
    function Ve() {
      typeof window < "u" && typeof document < "u" && typeof console < "u" && typeof console.warn == "function" && console.warn(`          
        ************************************************************
        *                                                          *
        *  WARNING: Running SQL directly from the browser can have *
        *  security implications. Even if your database is         *
        *  protected by Row-Level Security (RLS), use it at your   *
        *  own risk. This approach is great for fast prototyping,  *
        *  but ensure proper safeguards are in place to prevent    *
        *  misuse or execution of expensive SQL queries by your    *
        *  end users.                                              *
        *                                                          *
        *  If you've assessed the risks, suppress this message     *
        *  using the disableWarningInBrowsers configuration        *
        *  parameter.                                              *
        *                                                          *
        ************************************************************`);
    }
    __name(Ve, "Ve");
    __name2(Ve, "Ve");
    a(Ve, "warnIfBrowser");
    h();
    h();
    var wt = class wt2 extends Error {
      static {
        __name(this, "wt2");
      }
      static {
        __name2(this, "wt");
      }
      constructor(t) {
        super(t);
        E(this, "name", "NeonDbError");
        E(this, "severity");
        E(this, "code");
        E(this, "detail");
        E(this, "hint");
        E(this, "position");
        E(this, "internalPosition");
        E(
          this,
          "internalQuery"
        );
        E(this, "where");
        E(this, "schema");
        E(this, "table");
        E(this, "column");
        E(this, "dataType");
        E(this, "constraint");
        E(this, "file");
        E(this, "line");
        E(this, "routine");
        E(this, "sourceError");
        "captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, wt2);
      }
    };
    a(
      wt,
      "NeonDbError"
    );
    var q = wt;
    var er = ["severity", "code", "detail", "hint", "position", "internalPosition", "internalQuery", "where", "schema", "table", "column", "dataType", "constraint", "file", "line", "routine"];
    function pi(r, e) {
      let t, n;
      try {
        t = new URL(r).protocol, n = new URL("http:" + r.slice(t.length));
      } catch {
        throw new q(
          `Database connection string provided to neon() is not a valid URL (connection string: ${r})`
        );
      }
      let {
        username: i,
        hostname: s,
        pathname: o
      } = n;
      if (t !== "postgres:" && t !== "postgresql:" || e && (!i || !s || s === "-" || !o || o === "/")) throw new q(
        "Wrong URL scheme or missing user, host or database in connection parameters"
      );
      return n;
    }
    __name(pi, "pi");
    __name2(pi, "pi");
    a(pi, "URLFromPgConnectionString");
    function Ta(r) {
      return "postgresql:" + r.href.slice(r.protocol.length);
    }
    __name(Ta, "Ta");
    __name2(Ta, "Ta");
    a(Ta, "pgConnectionStringFromURL");
    var Ia = ["connectionString", "user", "username", "password", "host", "hostname", "port", "database"];
    var Pa = { database: "pathname", user: "username", host: "hostname" };
    function di(...r) {
      let e = {};
      for (let t of r) e = t.connectionString !== void 0 ? t : { ...e, ...t };
      return e;
    }
    __name(di, "di");
    __name2(di, "di");
    a(di, "mergeConnectionParams");
    async function yi(r = "postgresql://-", e = {}, t = {}) {
      if (e.connectionString !== void 0 && (r = e.connectionString), typeof r == "function" && (r = await r()), typeof r != "string") throw new q("Connection string must be a string or a function resolving to one");
      if (e.user !== void 0 && e.username !== void 0) throw new q("Please specify one only of user and username");
      if (e.host !== void 0 && e.hostname !== void 0) throw new q("Please specify one only of host and hostname");
      let n = pi(r, false);
      await Promise.all(Ia.map(async (u) => {
        if (u === "connectionString") return;
        let c = e[u];
        if (typeof c == "function" && (c = await c()), c === void 0) return;
        if (typeof c != "string" && !(u === "port" && typeof c == "number")) {
          let f = u === "port" ? " or a number" : "";
          throw new q(`Connection parameter "${u}" must be a string${f} or a function resolving to one`);
        }
        let l = Pa[u] ?? u;
        n[l] = c;
      }));
      let { searchParams: i } = n;
      for (let u in t) i.has(u) || i.append(u, t[u]);
      let s = Ta(n), o = pi(s, true);
      return { resolvedConnectionString: s, resolvedURL: o };
    }
    __name(yi, "yi");
    __name2(yi, "yi");
    a(yi, "resolveConnectionParams");
    ze();
    h();
    var vt = "pkg:npm/%40neondatabase/serverless@1.2.2";
    var ds = xe(_t());
    var ys = xe(st());
    var ls = "transaction() expects an array of queries, or a function returning an array of queries";
    function Hu(r) {
      return r instanceof d ? "\\x" + hi(r) : r;
    }
    __name(Hu, "Hu");
    __name2(Hu, "Hu");
    a(Hu, "encodeBuffersAsBytea");
    function fs(r) {
      return typeof r != "string" ? r : String.prototype.toWellFormed ? r.toWellFormed() : r.replace(
        /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g,
        (e) => e.length === 2 ? e : "\uFFFD"
      );
    }
    __name(fs, "fs");
    __name2(fs, "fs");
    a(fs, "stringToWellFormed");
    function hs(r) {
      let { query: e, params: t } = r instanceof Me ? r.toParameterizedQuery() : r;
      return { query: fs(e), params: t.map((n) => Hu(fs((0, ys.prepareValue)(n)))) };
    }
    __name(hs, "hs");
    __name2(hs, "hs");
    a(
      hs,
      "prepareQuery"
    );
    function mr(r, e = {}) {
      typeof r != "string" && (e = r ?? {}, r = void 0);
      let {
        arrayMode: t,
        fullResults: n,
        fetchOptions: i,
        isolationLevel: s,
        readOnly: o,
        deferrable: u,
        authToken: c,
        disableWarningInBrowsers: l
      } = e;
      function f(g, ...w) {
        if (!(Array.isArray(g) && Array.isArray(g.raw) && Array.isArray(w))) throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');
        return new me(m, new Me(g, w));
      }
      __name(f, "f");
      __name2(f, "f");
      a(f, "templateFn"), f.query = (g, w, S) => new me(
        m,
        { query: g, params: w ?? [] },
        S
      ), f.unsafe = (g) => new ke(g), f.transaction = async (g, w) => {
        if (typeof g == "function" && (g = g(f)), !Array.isArray(g)) throw new Error(ls);
        g.forEach((Q) => {
          if (!(Q instanceof me)) throw new Error(ls);
        });
        let S = g.map((Q) => Q.queryData), k = g.map((Q) => Q.opts ?? {});
        return m(S, k, w);
      };
      async function m(g, w, S) {
        let {
          fetchEndpoint: k,
          fetchFunction: Q
        } = he, de = Array.isArray(g) ? { queries: g.map((G) => hs(G)) } : hs(g), I = i ?? {}, C = t ?? false, ne = n ?? false, ie = s, j = o, oe = u;
        S !== void 0 && (S.fetchOptions !== void 0 && (I = { ...I, ...S.fetchOptions }), S.arrayMode !== void 0 && (C = S.arrayMode), S.fullResults !== void 0 && (ne = S.fullResults), S.isolationLevel !== void 0 && (ie = S.isolationLevel), S.readOnly !== void 0 && (j = S.readOnly), S.deferrable !== void 0 && (oe = S.deferrable)), w !== void 0 && !Array.isArray(
          w
        ) && w.fetchOptions !== void 0 && (I = { ...I, ...w.fetchOptions });
        let ae = c;
        !Array.isArray(w) && w?.authToken !== void 0 && (ae = w.authToken);
        let we = di(e, S ?? {}, Array.isArray(w) || !w ? {} : w), { resolvedConnectionString: R, resolvedURL: $ } = await yi(
          r,
          we,
          { application_name: vt }
        ), Ae = typeof k == "function" ? k($.hostname, $.port, { jwtAuth: ae !== void 0 }) : k, ue = {
          "Neon-Connection-String": R,
          "Neon-Raw-Text-Output": "true",
          "Neon-Array-Mode": "true"
        }, Ie = await ju(ae);
        Ie && (ue.Authorization = `Bearer ${Ie}`), Array.isArray(g) && (ie !== void 0 && (ue["Neon-Batch-Isolation-Level"] = ie), j !== void 0 && (ue["Neon-Batch-Read-Only"] = String(j)), oe !== void 0 && (ue["Neon-Batch-Deferrable"] = String(
          oe
        ))), l || he.disableWarningInBrowsers || Ve();
        let ce;
        try {
          ce = await (Q ?? fetch)(Ae, { method: "POST", body: JSON.stringify(de), headers: ue, ...I });
        } catch (G) {
          let N = new q(`Error connecting to database: ${G}`);
          throw N.sourceError = G, N;
        }
        if (ce.ok) {
          let G = await ce.json();
          if (Array.isArray(g)) {
            let N = G.results;
            if (!Array.isArray(N)) throw new q(
              "Neon internal error: unexpected result format"
            );
            return N.map((be, J) => {
              let se = w[J] ?? {}, qt = se.arrayMode ?? C, Ro = se.fullResults ?? ne;
              return ps(be, { arrayMode: qt, fullResults: Ro, types: se.types });
            });
          } else {
            let N = w ?? {}, be = N.arrayMode ?? C, J = N.fullResults ?? ne;
            return ps(G, { arrayMode: be, fullResults: J, types: N.types });
          }
        } else {
          let { status: G } = ce;
          if (G === 400) {
            let N = await ce.json(), be = new q(N.message);
            for (let J of er) be[J] = N[J] ?? void 0;
            throw be;
          } else {
            let N = await ce.text();
            throw new q(`Server error (HTTP status ${G}): ${N}`);
          }
        }
      }
      __name(m, "m");
      __name2(m, "m");
      return a(
        m,
        "execute"
      ), f;
    }
    __name(mr, "mr");
    __name2(mr, "mr");
    a(mr, "neon");
    function ps(r, { arrayMode: e, fullResults: t, types: n }) {
      let i = new ds.default(
        n
      ), s = r.fields.map((c) => c.name), o = r.fields.map((c) => i.getTypeParser(c.dataTypeID)), u = e === true ? r.rows.map((c) => c.map((l, f) => l === null ? null : o[f](l))) : r.rows.map((c) => Object.fromEntries(c.map((l, f) => [s[f], l === null ? null : o[f](l)])));
      return t ? (r.viaNeonFetch = true, r.rowAsArray = e, r.rows = u, r._parsers = o, r._types = i, r) : u;
    }
    __name(ps, "ps");
    __name2(ps, "ps");
    a(ps, "processQueryResult");
    async function ju(r) {
      if (typeof r == "string") return r;
      if (typeof r == "function") try {
        return await Promise.resolve(r());
      } catch (e) {
        let t = new q("Error getting auth token.");
        throw e instanceof Error && (t = new q(`Error getting auth token: ${e.message}`)), t;
      }
    }
    __name(ju, "ju");
    __name2(ju, "ju");
    a(ju, "getAuthToken");
    h();
    h();
    var _o = xe(ct());
    h();
    var Co = xe(ct());
    var Dn = class Dn extends Co.Client {
      static {
        __name(this, "Dn");
      }
      static {
        __name2(this, "Dn");
      }
      constructor(t) {
        let n = typeof t == "string" ? { connectionString: t } : {
          ...t,
          ...t && "password" in t ? { password: t.password } : {}
        };
        super({ fallback_application_name: vt, ...n });
        E(this, "config", t);
      }
      get neonConfig() {
        return this.connection.stream;
      }
      connect(t) {
        let { neonConfig: n } = this;
        n.forceDisablePgSSL && (this.ssl = this.connection.ssl = false), this.ssl && n.useSecureWebSocket && console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");
        let i = typeof this.config != "string" && this.config?.host !== void 0 || typeof this.config != "string" && this.config?.connectionString !== void 0 || y.env.PGHOST !== void 0, s = y.env.USER ?? y.env.USERNAME;
        if (!i && this.host === "localhost" && this.user === s && this.database === s && this.password === null) throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${s}, db: ${s}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);
        let o = super.connect(
          t
        ), u = n.pipelineTLS && this.ssl, c = n.pipelineConnect === "password";
        if (!u && !n.pipelineConnect) return o;
        let l = this.connection;
        if (u && l.on("connect", () => l.stream.emit("data", "S")), c) {
          l.removeAllListeners("authenticationCleartextPassword"), l.removeAllListeners("readyForQuery"), l.once("readyForQuery", () => l.on("readyForQuery", this._handleReadyForQuery.bind(this)));
          let f = this.password, m = Promise.resolve(typeof f == "function" ? f() : f), g = this.ssl ? "sslconnect" : "connect";
          l.on(g, () => {
            this.neonConfig.disableWarningInBrowsers || Ve(), m.then((w) => {
              this.password = w, this._handleAuthCleartextPassword(), this._handleReadyForQuery();
            }).catch(
              (w) => l.emit("error", w)
            );
          });
        }
        return o;
      }
      async _handleAuthSASLContinue(t) {
        if (typeof crypto > "u" || crypto.subtle === void 0 || crypto.subtle.importKey === void 0) throw new Error("Cannot use SASL auth when `crypto.subtle` is not defined");
        let n = crypto.subtle, i = this.saslSession, s = this.password, o = t.data;
        if (i.message !== "SASLInitialResponse" || typeof s != "string" || typeof o != "string") throw new Error("SASL: protocol error");
        let u = Object.fromEntries(o.split(",").map((J) => {
          if (!/^.=/.test(J)) throw new Error("SASL: Invalid attribute pair entry");
          let se = J[0], qt = J.substring(2);
          return [se, qt];
        })), c = u.r, l = u.s, f = u.i;
        if (!c || !/^[!-+--~]+$/.test(c))
          throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");
        if (!l || !/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(l)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");
        if (!f || !/^[1-9][0-9]*$/.test(f)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");
        if (!c.startsWith(
          i.clientNonce
        )) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
        if (c.length === i.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
        let m = parseInt(f, 10), g = d.from(l, "base64"), w = new TextEncoder(), S = w.encode(s), k = await n.importKey("raw", S, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await n.sign("HMAC", k, d.concat([g, d.from([0, 0, 0, 1])]))), de = Q;
        for (var I = 0; I < m - 1; I++) Q = new Uint8Array(await n.sign("HMAC", k, Q)), de = d.from(de.map((J, se) => de[se] ^ Q[se]));
        let C = de, ne = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), ie = new Uint8Array(await n.sign("HMAC", ne, w.encode("Client Key"))), j = await n.digest("SHA-256", ie), oe = "n=*,r=" + i.clientNonce, ae = "r=" + c + ",s=" + l + ",i=" + m, we = "c=biws,r=" + c, R = oe + "," + ae + "," + we, $ = await n.importKey("raw", j, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
        var Ae = new Uint8Array(await n.sign("HMAC", $, w.encode(R))), ue = d.from(ie.map((J, se) => ie[se] ^ Ae[se])), Ie = ue.toString("base64");
        let ce = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), G = await n.sign("HMAC", ce, w.encode("Server Key")), N = await n.importKey("raw", G, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
        var be = d.from(await n.sign("HMAC", N, w.encode(R)));
        i.message = "SASLResponse", i.serverSignature = be.toString("base64"), i.response = we + ",p=" + Ie, this.connection.sendSCRAMClientFinalMessage(
          this.saslSession.response
        );
      }
    };
    a(Dn, "NeonClient");
    var $e = Dn;
    ze();
    var To = xe(Lt());
    var jl = ["options", "application_name", "fallback_application_name", "replication", "statement_timeout", "lock_timeout", "idle_in_transaction_session_timeout", "query_timeout"];
    var Qn = class Qn extends _o.Pool {
      static {
        __name(this, "Qn");
      }
      static {
        __name2(this, "Qn");
      }
      constructor() {
        super(...arguments);
        E(this, "Client", $e);
        E(this, "hasFetchUnsupportedListeners", false);
        E(this, "addListener", this.on);
      }
      on(t, n) {
        return t !== "error" && (this.hasFetchUnsupportedListeners = true), super.on(t, n);
      }
      query(t, n, i) {
        if (!he.poolQueryViaFetch || this.hasFetchUnsupportedListeners || typeof t == "function") return super.query(
          t,
          n,
          i
        );
        let s;
        try {
          s = new To.default(this.options);
        } catch {
          return super.query(t, n, i);
        }
        if (jl.some((c) => s[c]))
          return super.query(t, n, i);
        typeof n == "function" && (i = n, n = void 0);
        let o = a(async () => {
          let c = encodeURIComponent, l = encodeURI, f = `postgresql://${c(s.user)}@${c(s.host)}/${l(s.database)}`;
          return mr(f, { password: s.password ?? void 0, fullResults: true, arrayMode: t.rowMode === "array" }).query(typeof t == "string" ? t : t.text, n ?? t.values ?? [], { types: t.types ?? this.options?.types });
        }, "queryViaFetch"), u = new this.Promise((c) => c(o()));
        if (i) {
          u.then(
            (c) => i(void 0, c),
            (c) => i(c)
          );
          return;
        }
        return u;
      }
    };
    a(Qn, "NeonPool");
    var Qt = Qn;
    ze();
    var pe = xe(ct());
    h();
    var Io = xe(Lr());
    function $l(r) {
      return Object.entries(r).reduce((t, [n, i]) => (i != null && (t[n] = i), t), /* @__PURE__ */ Object.create(null));
    }
    __name($l, "$l");
    __name2($l, "$l");
    a($l, "toConnectionOptions");
    function Gl(r) {
      return Object.entries(r).reduce((t, [n, i]) => {
        if (n === "ssl") {
          let s = i;
          typeof s == "boolean" && (t[n] = s), typeof s == "object" && (t[n] = $l(s));
        } else if (i != null) if (n === "port") {
          if (i !== "") {
            let s = parseInt(i, 10);
            if (isNaN(s)) throw new Error(`Invalid ${n}: ${i}`);
            t[n] = s;
          }
        } else t[n] = i;
        return t;
      }, /* @__PURE__ */ Object.create(null));
    }
    __name(Gl, "Gl");
    __name2(Gl, "Gl");
    a(Gl, "toClientConfig");
    function Po(r) {
      return Gl((0, Io.parse)(r));
    }
    __name(Po, "Po");
    __name2(Po, "Po");
    a(
      Po,
      "parseIntoClientConfig"
    );
    var Kl = "js";
  }
});
var require_pg = __commonJS({
  "../api/_pg.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { STATEMENTS, SCHEMA_VERSION, ROLES } = require_schema();
    var client = null;
    var ready = null;
    var env2 = /* @__PURE__ */ __name2((k) => globalThis.process && process.env ? process.env[k] : void 0, "env");
    var has = /* @__PURE__ */ __name2(() => !!(globalThis.__PGLITE__ || env2("DATABASE_URL")), "has");
    function appEnv() {
      const e = env2("APP_ENV") || env2("VERCEL_ENV") || (env2("CF_PAGES_BRANCH") ? env2("CF_PAGES_BRANCH") === "main" ? "production" : "preview" : "development");
      return e === "production" ? "production" : e === "preview" ? "preview" : "development";
    }
    __name(appEnv, "appEnv");
    __name2(appEnv, "appEnv");
    function getClient() {
      if (globalThis.__PGLITE__) return { query: /* @__PURE__ */ __name2((t, p) => globalThis.__PGLITE__.query(t, p).then((r) => r.rows), "query") };
      const { neon, neonConfig } = require_serverless();
      if (env2("NEON_LOCAL_PROXY")) neonConfig.fetchEndpoint = () => env2("NEON_LOCAL_PROXY");
      const sql = neon(env2("DATABASE_URL"));
      return { query: /* @__PURE__ */ __name2((t, p) => sql.query(t, p), "query") };
    }
    __name(getClient, "getClient");
    __name2(getClient, "getClient");
    async function q(text, params = []) {
      client = client || getClient();
      try {
        return await client.query(text, params.map((v) => v !== null && typeof v === "object" && !(v instanceof Date) ? JSON.stringify(v) : v));
      } catch (e) {
        if (e && (e.code === "42P01" || /relation "[^"]+" does not exist/.test(e.message || ""))) ready = null;
        throw e;
      }
    }
    __name(q, "q");
    __name2(q, "q");
    var one = /* @__PURE__ */ __name2(async (text, params) => (await q(text, params))[0] || null, "one");
    async function ensure() {
      if (!ready) ready = (async () => {
        let v = 0;
        try {
          const r = await one("SELECT value FROM meta WHERE key = 'schema_version'");
          v = r ? Number(r.value) : 0;
        } catch (e) {
        }
        let tag = null;
        try {
          tag = await one("SELECT value FROM meta WHERE key = 'db_env'");
        } catch (e) {
        }
        if (tag && tag.value !== appEnv()) throw Object.assign(new Error("DB_ENV_MISMATCH: database is '" + tag.value + "' but this deployment is '" + appEnv() + "'"), { code: "DB_ENV_MISMATCH" });
        if (v >= SCHEMA_VERSION && tag) return;
        for (const s of STATEMENTS) await q(s);
        for (const r of ROLES) await q("INSERT INTO roles(id, name, perms, builtin) VALUES ($1, $2, $3, true) ON CONFLICT (id) DO UPDATE SET name = excluded.name, perms = excluded.perms", [r.id, r.name, r.perms]);
        await q("INSERT INTO meta(key, value) VALUES ('schema_version', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [SCHEMA_VERSION]);
        await q("INSERT INTO meta(key, value) VALUES ('db_env', $1) ON CONFLICT (key) DO NOTHING", [JSON.stringify(appEnv())]);
      })().catch((e) => {
        ready = null;
        throw e;
      });
      return ready;
    }
    __name(ensure, "ensure");
    __name2(ensure, "ensure");
    async function rate(key, max, sec) {
      const r = await one(`INSERT INTO rate_limits(key, count, reset_at) VALUES ($1, 1, now() + make_interval(secs => $2))
    ON CONFLICT (key) DO UPDATE SET count = CASE WHEN rate_limits.reset_at < now() THEN 1 ELSE rate_limits.count + 1 END,
      reset_at = CASE WHEN rate_limits.reset_at < now() THEN excluded.reset_at ELSE rate_limits.reset_at END RETURNING count`, [key, sec]);
      return Number(r.count) <= max;
    }
    __name(rate, "rate");
    __name2(rate, "rate");
    async function audit(actor, action, entity, entityId, before, after, ip) {
      try {
        await q("INSERT INTO audit_logs(actor, action, entity, entity_id, before, after, ip) VALUES ($1,$2,$3,$4,$5,$6,$7)", [actor, action, entity, entityId == null ? null : String(entityId), before ?? null, after ?? null, ip || null]);
      } catch (e) {
      }
    }
    __name(audit, "audit");
    __name2(audit, "audit");
    var num = /* @__PURE__ */ __name2((v) => v === null || v === void 0 || v === "" ? null : Number(v), "num");
    module.exports = { has, q, one, ensure, rate, audit, num, appEnv, env: env2, _reset: /* @__PURE__ */ __name2(() => {
      ready = null;
    }, "_reset") };
  }
});
var require_auth = __commonJS({
  "../api/_auth.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_pg();
    var COOKIE = "sham_admin";
    var DAYS = 14;
    var IDLE_HOURS = 12;
    var BCRYPT_COST = 12;
    var MODULES = ["dashboard", "orders", "returns", "collections", "inventory", "catalog", "customers", "marketing", "shipping", "content", "reports"];
    var ACTIONS = ["view", "edit", "export", "approve", "publish"];
    var enc = new TextEncoder();
    var subtle = /* @__PURE__ */ __name2(() => globalThis.crypto.subtle, "subtle");
    var env2 = /* @__PURE__ */ __name2((k) => globalThis.process && process.env ? process.env[k] : void 0, "env");
    var b64u = /* @__PURE__ */ __name2((bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
    var hex = /* @__PURE__ */ __name2((bytes) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join(""), "hex");
    var sha256 = /* @__PURE__ */ __name2(async (s) => new Uint8Array(await subtle().digest("SHA-256", enc.encode(String(s)))), "sha256");
    var randomId = /* @__PURE__ */ __name2(() => {
      const a = new Uint8Array(32);
      globalThis.crypto.getRandomValues(a);
      return b64u(a);
    }, "randomId");
    async function same(a, b) {
      const [x, y] = await Promise.all([sha256(a), sha256(b)]);
      let d = 0;
      for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
      return d === 0;
    }
    __name(same, "same");
    __name2(same, "same");
    var keyCache = null;
    async function hmacKey() {
      const secret = env2("SESSION_SECRET") || "sham|" + env2("ADMIN_PASSWORD") + "|" + (env2("DATABASE_URL") || "") + "|" + (env2("GITHUB_TOKEN") || "");
      if (keyCache && keyCache.s === secret) return keyCache.k;
      const k = await subtle().importKey("raw", await sha256(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      keyCache = { s: secret, k };
      return k;
    }
    __name(hmacKey, "hmacKey");
    __name2(hmacKey, "hmacKey");
    var mac = /* @__PURE__ */ __name2(async (s) => b64u(await subtle().sign("HMAC", await hmacKey(), enc.encode(s))), "mac");
    var configured = /* @__PURE__ */ __name2(() => !!(env2("ADMIN_EMAIL") && env2("ADMIN_PASSWORD")), "configured");
    var ownerEmail = /* @__PURE__ */ __name2(() => env2("ADMIN_EMAIL").trim().toLowerCase(), "ownerEmail");
    var cookieStr = /* @__PURE__ */ __name2((v, age) => COOKIE + "=" + encodeURIComponent(v) + "; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=" + age, "cookieStr");
    var ownerUser = /* @__PURE__ */ __name2(() => ({ email: ownerEmail(), name: "\u0627\u0644\u0645\u0627\u0644\u0643", role: "owner", roleName: "\u0627\u0644\u0645\u0627\u0644\u0643", perms: ["*"] }), "ownerUser");
    var COMMON = ["password", "12345678", "123456789", "1234567890", "qwerty", "iloveyou", "admin123", "password1", "11111111", "00000000", "sham", "shamfashion", "abc12345"];
    function pwProblem(pw, email) {
      pw = String(pw || "");
      if (pw.length < 10) return "short";
      if (pw.length > 64) return "long";
      const low = pw.toLowerCase();
      if (COMMON.some((c) => low.includes(c)) || /^(.)\1+$/.test(pw)) return "weak";
      const local = String(email || "").split("@")[0].toLowerCase();
      if (local.length >= 4 && low.includes(local)) return "weak";
      return null;
    }
    __name(pwProblem, "pwProblem");
    __name2(pwProblem, "pwProblem");
    async function hashPw(pw) {
      return { alg: "bcrypt", hash: (await db.one("SELECT crypt($1, gen_salt('bf', $2)) AS h", [String(pw), BCRYPT_COST])).h };
    }
    __name(hashPw, "hashPw");
    __name2(hashPw, "hashPw");
    async function checkPw(pw, rec) {
      if (!rec || rec.alg !== "bcrypt" || !rec.hash) return false;
      return !!(await db.one("SELECT crypt($1, $2) = $2 AS ok", [String(pw).slice(0, 72), rec.hash])).ok;
    }
    __name(checkPw, "checkPw");
    __name2(checkPw, "checkPw");
    async function staffUser(email) {
      const u = await db.one("SELECT u.*, r.name AS role_name, r.perms AS role_perms FROM admin_users u LEFT JOIN roles r ON r.id = u.role WHERE u.email = $1", [email]);
      if (!u || !u.active) return null;
      const perms = [.../* @__PURE__ */ new Set([...u.role_perms || [], ...u.extra_perms || []])];
      return { email, name: u.name || email, role: u.role, roleName: u.role_name || u.role, perms, pw: u.pw };
    }
    __name(staffUser, "staffUser");
    __name2(staffUser, "staffUser");
    async function verify(email, password) {
      email = String(email || "").trim().toLowerCase();
      password = String(password || "").slice(0, 128);
      if (await same(email, ownerEmail())) {
        const over = db.has() ? await db.one("SELECT value FROM meta WHERE key = 'owner_pw'") : null;
        return (over ? await checkPw(password, over.value) : await same(password, env2("ADMIN_PASSWORD"))) ? ownerUser() : null;
      }
      if (!db.has()) return null;
      const u = await staffUser(email);
      if (!u) {
        await db.one("SELECT crypt('x', gen_salt('bf', $1)) AS h", [BCRYPT_COST]);
        return null;
      }
      return await checkPw(password, u.pw) ? (delete u.pw, u) : null;
    }
    __name(verify, "verify");
    __name2(verify, "verify");
    async function accountLocked(email) {
      if (!db.has()) return false;
      const r = await db.one("SELECT count(*)::int n FROM login_attempts WHERE email = $1 AND NOT ok AND at > now() - interval '15 minutes'", [String(email || "").trim().toLowerCase()]);
      return r.n >= 5;
    }
    __name(accountLocked, "accountLocked");
    __name2(accountLocked, "accountLocked");
    async function startSession(ctx, user) {
      if (db.has()) {
        const sid = randomId();
        await db.q("INSERT INTO sessions(sid, email, expires, ua, ip) VALUES ($1, $2, now() + make_interval(days => $3), $4, $5)", [hex(await sha256(sid)), user.email, DAYS, String(ctx.headers["user-agent"] || "").slice(0, 200), ctx.ip]);
        return cookieStr("d." + sid + "." + await mac("d." + sid), DAYS * 86400);
      }
      const body = b64u(enc.encode(JSON.stringify({ exp: Date.now() + IDLE_HOURS * 36e5 })));
      return cookieStr("s." + body + "." + await mac("s." + body), IDLE_HOURS * 3600);
    }
    __name(startSession, "startSession");
    __name2(startSession, "startSession");
    async function auth(ctx) {
      if (!configured()) return null;
      const [kind, val, sig] = ctx.cookie(COOKIE).split(".");
      if (!kind || !val || !sig || !await same(sig, await mac(kind + "." + val))) return null;
      if (kind === "s") {
        try {
          const p = JSON.parse(atob(val.replace(/-/g, "+").replace(/_/g, "/")));
          return p.exp > Date.now() ? { user: ownerUser(), sid: null } : null;
        } catch (e) {
          return null;
        }
      }
      if (kind !== "d" || !db.has()) return null;
      const hid = hex(await sha256(val));
      const s = await db.one("SELECT * FROM sessions WHERE sid = $1 AND expires > now() AND seen > now() - make_interval(hours => $2)", [hid, IDLE_HOURS]);
      if (!s) return null;
      const user = s.email === ownerEmail() ? ownerUser() : await staffUser(s.email);
      if (!user) return null;
      delete user.pw;
      if (Date.now() - new Date(s.seen).getTime() > 5 * 6e4) await db.q("UPDATE sessions SET seen = now(), ip = $2 WHERE sid = $1", [hid, ctx.ip]);
      return { user, sid: hid };
    }
    __name(auth, "auth");
    __name2(auth, "auth");
    var can = /* @__PURE__ */ __name2((a, perm) => !!a && (a.user.perms.includes("*") || a.user.perms.includes(perm)), "can");
    var isOwner = /* @__PURE__ */ __name2((a) => !!a && a.user.role === "owner", "isOwner");
    module.exports = { configured, same, pwProblem, hashPw, checkPw, verify, accountLocked, startSession, auth, can, isOwner, ownerEmail, cookieStr, sha256, hex, MODULES, ACTIONS, DAYS, IDLE_HOURS };
  }
});
var require_catalog = __commonJS({
  "../api/_catalog.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_pg();
    var cfgCache = { t: 0, S: null };
    function parseData(txt) {
      const i = txt.indexOf("=");
      return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, ""));
    }
    __name(parseData, "parseData");
    __name2(parseData, "parseData");
    function baseUrl(ctx) {
      const h = ctx.headers["x-forwarded-host"] || ctx.headers.host || "";
      return (/^(localhost|127\.)/.test(h) ? "http://" : "https://") + h;
    }
    __name(baseUrl, "baseUrl");
    __name2(baseUrl, "baseUrl");
    async function staticFile(ctx, name) {
      return parseData(await (await fetch(baseUrl(ctx) + "/" + name)).text());
    }
    __name(staticFile, "staticFile");
    __name2(staticFile, "staticFile");
    async function config2(ctx) {
      if (cfgCache.S && Date.now() - cfgCache.t < 6e4) return cfgCache.S;
      cfgCache = { t: Date.now(), S: await staticFile(ctx, "config.js") };
      return cfgCache.S;
    }
    __name(config2, "config2");
    __name2(config2, "config");
    function h4(s) {
      if (!s) return "00";
      let h = 2166136261;
      for (const b of new TextEncoder().encode(String(s))) {
        h ^= b;
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h.toString(16).padStart(8, "0").slice(0, 6).toUpperCase();
    }
    __name(h4, "h4");
    __name2(h4, "h4");
    var skuOf = /* @__PURE__ */ __name2((pid2, color, size) => String(pid2).toUpperCase() + "-" + h4(color) + "-" + h4(size), "skuOf");
    var rowToProduct = /* @__PURE__ */ __name2((r) => ({
      id: r.id,
      code: r.code || "",
      name: r.name,
      type: r.type,
      colors: r.colors || [],
      price: db.num(r.price),
      comparePrice: db.num(r.compare_price),
      note: r.note || "",
      images: r.images || [],
      image: (r.images || [])[0] || "",
      image2: (r.images || [])[1] || "",
      video: r.video || "",
      attrs: r.attrs || {},
      isNew: !!r.is_new,
      soldOut: !!r.sold_out,
      hidden: !!r.hidden,
      freeSize: !!r.free_size,
      archived: !!r.archived,
      sort: r.sort,
      updated: r.updated
    }), "rowToProduct");
    function sizesFor(p, S) {
      if (p.freeSize) return ["\u0641\u0631\u064A \u0633\u0627\u064A\u0632"];
      if (p.type === "\u0623\u0637\u0641\u0627\u0644\u064A") return [""];
      return S.sizes && S.sizes.length ? S.sizes : [""];
    }
    __name(sizesFor, "sizesFor");
    __name2(sizesFor, "sizesFor");
    async function syncVariants(p, S) {
      const colors = p.colors && p.colors.length ? p.colors : [""];
      const rows = [];
      for (const c of colors) for (const s of sizesFor(p, S)) rows.push([skuOf(p.id, c, s), p.id, c, s]);
      for (const r of rows) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO UPDATE SET active = true", r);
      const skus = rows.map((r) => r[0]);
      await db.q("UPDATE variants SET active = false WHERE product_id = $1 AND NOT (sku = ANY($2::text[]))", [p.id, "{" + skus.map((s) => '"' + s + '"').join(",") + "}"]);
      return skus.length;
    }
    __name(syncVariants, "syncVariants");
    __name2(syncVariants, "syncVariants");
    module.exports = { config: config2, staticFile, skuOf, rowToProduct, sizesFor, syncVariants, parseData };
  }
});
var require_orders = __commonJS({
  "../api/_orders.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_pg();
    var STATUSES = ["new", "pending", "confirmed", "preparing", "ready", "shipped", "transit", "delivered", "cancelled", "failed", "returned", "exchange"];
    var FLOW = {
      new: ["pending", "confirmed", "cancelled"],
      pending: ["confirmed", "cancelled"],
      confirmed: ["preparing", "ready", "shipped", "cancelled"],
      preparing: ["ready", "shipped", "cancelled"],
      ready: ["shipped", "cancelled"],
      shipped: ["transit", "delivered", "failed"],
      transit: ["delivered", "failed"],
      failed: ["shipped", "returned", "cancelled"],
      delivered: ["returned", "exchange"],
      exchange: ["delivered", "returned"],
      returned: [],
      cancelled: []
    };
    async function changeStatus(id, to, actor, extra) {
      extra = extra || {};
      const o = await db.one("SELECT * FROM orders WHERE id = $1", [id]);
      if (!o) throw Object.assign(new Error("not_found"), { status: 404 });
      if (o.status === to) return o;
      if (!(FLOW[o.status] || []).includes(to)) throw Object.assign(new Error("bad_transition"), { status: 400, from: o.status, to });
      if (to === "cancelled" && !extra.reason) throw Object.assign(new Error("reason_required"), { status: 400 });
      if (["confirmed", "preparing", "ready"].includes(to)) await db.q("SELECT order_stock($1, 'fix', $2)", [id, actor]);
      if (to === "shipped") {
        await db.q("SELECT order_stock($1, 'deduct', $2)", [id, actor]);
        await db.q("UPDATE orders SET shipped_at = coalesce(shipped_at, now()) WHERE id = $1", [id]);
      }
      if (to === "delivered") await db.q("UPDATE orders SET delivered_at = now(), collected_amount = CASE WHEN collected_amount = 0 THEN coalesce(cod_amount, 0) ELSE collected_amount END, collected_at = CASE WHEN coalesce(cod_amount,0) > 0 AND collected_at IS NULL THEN now() ELSE collected_at END WHERE id = $1", [id]);
      if (to === "cancelled") {
        if (["held", "fixed"].includes(o.reservation)) await db.q("SELECT order_stock($1, 'release', $2)", [id, actor]);
        else if (o.reservation === "deducted") await db.q("SELECT order_stock($1, 'restock', $2)", [id, actor]);
        await db.q("UPDATE orders SET cancel_reason = $2 WHERE id = $1", [id, extra.reason]);
      }
      if (["returned", "exchange"].includes(to) || to === "failed") {
        const has = await db.one("SELECT id FROM returns WHERE order_id = $1 AND status NOT IN ('closed','rejected')", [id]);
        if (!has && to !== "failed") {
          const items = await db.q("SELECT product_id, sku, name, color, size, qty, price FROM order_items WHERE order_id = $1", [id]);
          await db.q(
            "INSERT INTO returns(order_id, type, items, reason, history) VALUES ($1, $2, $3, $4, $5)",
            [id, to === "exchange" ? "exchange" : o.status === "failed" ? "failed_delivery" : "return", items, extra.reason || null, [{ at: (/* @__PURE__ */ new Date()).toISOString(), status: "requested", by: actor }]]
          );
        }
      }
      await db.q("UPDATE orders SET status = $2, updated = now() WHERE id = $1", [id, to]);
      await db.q("INSERT INTO order_history(order_id, status, actor, note) VALUES ($1, $2, $3, $4)", [id, to, actor, extra.reason || extra.note || null]);
      return db.one("SELECT * FROM orders WHERE id = $1", [id]);
    }
    __name(changeStatus, "changeStatus");
    __name2(changeStatus, "changeStatus");
    function shape(o, items, history) {
      const n = db.num;
      return {
        id: String(o.id),
        created: o.created,
        updated: o.updated,
        status: o.status,
        channel: o.channel,
        customer: o.customer || {},
        sub: n(o.sub),
        discount: n(o.discount),
        coupon: o.coupon,
        shipping: n(o.shipping),
        total: n(o.total),
        hasAsk: !!o.has_ask,
        pay: o.pay_method,
        reservation: o.reservation,
        company: o.company,
        tracking: o.tracking,
        shippedAt: o.shipped_at,
        deliveredAt: o.delivered_at,
        cod: n(o.cod_amount) || 0,
        collected: n(o.collected_amount) || 0,
        collectedAt: o.collected_at,
        remitted: n(o.remitted_amount) || 0,
        remittedAt: o.remitted_at,
        courierFee: n(o.courier_fee) || 0,
        returnFee: n(o.return_fee) || 0,
        cancelReason: o.cancel_reason,
        note: o.note,
        waOpenedAt: o.wa_opened_at,
        externalRef: o.external_ref,
        items: (items || []).map((i) => ({ id: i.id, productId: i.product_id, sku: i.sku, type: i.ptype, name: i.name, code: i.code, image: i.image, color: i.color, size: i.size, age: i.age, qty: Number(i.qty), price: n(i.price) })),
        history: (history || []).map((h) => ({ at: h.at, status: h.status, by: h.actor, note: h.note }))
      };
    }
    __name(shape, "shape");
    __name2(shape, "shape");
    async function full(id) {
      const o = await db.one("SELECT * FROM orders WHERE id = $1", [id]);
      if (!o) return null;
      return shape(o, await db.q("SELECT * FROM order_items WHERE order_id = $1 ORDER BY id", [id]), await db.q("SELECT * FROM order_history WHERE order_id = $1 ORDER BY at, id", [id]));
    }
    __name(full, "full");
    __name2(full, "full");
    module.exports = { STATUSES, FLOW, changeStatus, shape, full };
  }
});
var require_http = __commonJS({
  "../api/_http.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    function ctxFromNode(req) {
      let body = req.body || {};
      if (typeof body === "string") {
        try {
          body = JSON.parse(body);
        } catch (e) {
          body = {};
        }
      }
      return {
        method: req.method,
        query: req.query || {},
        body,
        headers: req.headers || {},
        ip: String(req.headers["x-forwarded-for"] || req.socket && req.socket.remoteAddress || "").split(",")[0].trim(),
        cookie: /* @__PURE__ */ __name2((name) => {
          const m = (req.headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
          return m ? decodeURIComponent(m[1]) : "";
        }, "cookie")
      };
    }
    __name(ctxFromNode, "ctxFromNode");
    __name2(ctxFromNode, "ctxFromNode");
    function errorOut2(e) {
      const m = String(e && e.message || e);
      if (e && e.code === "DB_ENV_MISMATCH") return { status: 503, body: { error: "db_env_mismatch" } };
      if (/fetch failed|ECONN|ETIMEDOUT|timeout|quota|exceeded|too many connections|compute time|Control plane|endpoint is disabled|Couldn't connect|terminating connection|Error connecting to database|Network connection lost|Server error \(HTTP status 5|network error|socket hang up/i.test(m)) return { status: 503, body: { error: "db_unavailable" } };
      return { status: 500, body: { error: "server_error" } };
    }
    __name(errorOut2, "errorOut2");
    __name2(errorOut2, "errorOut");
    async function run2(handler, ctx) {
      try {
        return await handler(ctx);
      } catch (e) {
        if (e && (e.code === "42P01" || /relation "[^"]+" does not exist/.test(e.message || ""))) return await handler(ctx);
        throw e;
      }
    }
    __name(run2, "run2");
    __name2(run2, "run");
    var vercel = /* @__PURE__ */ __name2((handler) => async (req, res) => {
      let out;
      try {
        out = await run2(handler, ctxFromNode(req));
      } catch (e) {
        console.error(e);
        out = errorOut2(e);
      }
      res.setHeader("Cache-Control", out.headers && out.headers["Cache-Control"] || "no-store");
      for (const [k, v] of Object.entries(out.headers || {})) if (k !== "Cache-Control") res.setHeader(k, v);
      if (out.cookie) res.setHeader("Set-Cookie", out.cookie);
      res.status(out.status || 200).json(out.body ?? {});
    }, "vercel");
    var ok = /* @__PURE__ */ __name2((body, headers) => ({ status: 200, body: body || { ok: true }, headers }), "ok");
    var err = /* @__PURE__ */ __name2((status, error3, extra) => ({ status, body: { error: error3, ...extra || {} } }), "err");
    var clean = /* @__PURE__ */ __name2((s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n), "clean");
    module.exports = { vercel, ok, err, clean, errorOut: errorOut2, run: run2 };
  }
});
var require_data = __commonJS({
  "../api/data.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_pg();
    var A = require_auth();
    var C = require_catalog();
    var O = require_orders();
    var { vercel, ok, err, clean } = require_http();
    var n = db.num;
    var PERM = {
      meta: null,
      stats: "dashboard:view",
      orders: "orders:view",
      order: "orders:view",
      orders_bulk: "orders:edit",
      orders_export: "orders:export",
      returns: "returns:view",
      return: "returns:edit",
      collections: "collections:view",
      collection: "collections:edit",
      inventory: "inventory:view",
      variant: "inventory:edit",
      stock: "inventory:edit",
      movements: "inventory:view",
      sync_variants: "inventory:edit",
      products: "catalog:view",
      product: "catalog:edit",
      products_bulk: "catalog:edit",
      product_dup: "catalog:edit",
      products_reorder: "catalog:edit",
      products_import: "owner",
      customers: "customers:view",
      customer: "customers:edit",
      customer_orders: "customers:view",
      customers_delete: "owner",
      reviews: "customers:view",
      review: "customers:edit",
      coupons: "marketing:view",
      coupon: "marketing:edit",
      audit: "owner",
      usage: "owner",
      backup: "owner",
      readiness: "owner",
      orders_mode: "owner",
      verify_migration: "owner"
    };
    var WRITE_OVERRIDE = { order: "orders:edit", review: "customers:edit", coupon: "marketing:edit" };
    function range(q) {
      const to = q.to ? /* @__PURE__ */ new Date(q.to + "T23:59:59") : /* @__PURE__ */ new Date();
      const from = q.from ? /* @__PURE__ */ new Date(q.from + "T00:00:00") : new Date(to.getTime() - 29 * 864e5);
      from.setHours(0, 0, 0, 0);
      const len = to.getTime() - from.getTime();
      return { from, to, pfrom: new Date(from.getTime() - len - 1), pto: new Date(from.getTime() - 1) };
    }
    __name(range, "range");
    __name2(range, "range");
    var pgArr = /* @__PURE__ */ __name2((a) => "{" + a.map((x) => '"' + String(x).replace(/["\\]/g, "") + '"').join(",") + "}", "pgArr");
    async function kpis(from, to) {
      const r = await db.one(`SELECT count(*)::int orders,
    count(*) FILTER (WHERE status = 'new')::int new, count(*) FILTER (WHERE status IN ('pending'))::int pending,
    count(*) FILTER (WHERE status = 'confirmed')::int confirmed, count(*) FILTER (WHERE status IN ('preparing','ready'))::int preparing,
    count(*) FILTER (WHERE status IN ('shipped','transit'))::int shipped, count(*) FILTER (WHERE status = 'delivered')::int delivered,
    count(*) FILTER (WHERE status = 'cancelled')::int cancelled, count(*) FILTER (WHERE status IN ('returned','exchange'))::int returned,
    count(*) FILTER (WHERE status = 'failed')::int failed,
    coalesce(sum(total) FILTER (WHERE status <> 'cancelled'), 0) value,
    coalesce(sum(total) FILTER (WHERE status = 'delivered'), 0) delivered_value,
    coalesce(sum(discount) FILTER (WHERE status = 'delivered'), 0) discounts,
    coalesce(sum(collected_amount), 0) collected, coalesce(sum(remitted_amount), 0) remitted,
    coalesce(sum(cod_amount) FILTER (WHERE status = 'delivered'), 0) - coalesce(sum(collected_amount) FILTER (WHERE status = 'delivered'), 0) uncollected,
    count(DISTINCT customer_phone)::int customers
    FROM orders WHERE created BETWEEN $1 AND $2`, [from, to]);
      const pieces = await db.one("SELECT coalesce(sum(i.qty), 0)::int q FROM order_items i JOIN orders o ON o.id = i.order_id WHERE o.status = 'delivered' AND o.created BETWEEN $1 AND $2", [from, to]);
      const ret = await db.one("SELECT coalesce(sum(refund_amount), 0) v FROM returns WHERE created BETWEEN $1 AND $2 AND status IN ('received','closed')", [from, to]);
      const nc = await db.one("SELECT count(*)::int n FROM customers WHERE first_at BETWEEN $1 AND $2", [from, to]);
      const out = {};
      for (const [k, v] of Object.entries(r)) out[k] = Number(v);
      out.pieces = pieces.q;
      out.refunds = Number(ret.v);
      out.newCustomers = nc.n;
      out.repeatCustomers = Math.max(0, out.customers - nc.n);
      out.net = out.delivered_value - out.refunds;
      out.avg = out.delivered ? Math.round(out.delivered_value / out.delivered) : 0;
      return out;
    }
    __name(kpis, "kpis");
    __name2(kpis, "kpis");
    async function handler(ctx) {
      const me = await A.auth(ctx);
      if (!me) return err(401, "login");
      if (!db.has()) return err(503, "no_db");
      await db.ensure();
      const a = String(ctx.query.a || ""), m = ctx.method, b = ctx.body || {}, q = ctx.query, actor = me.user.email;
      if (!(a in PERM)) return err(404, "unknown");
      let perm = PERM[a];
      if (m !== "GET" && WRITE_OVERRIDE[a]) perm = WRITE_OVERRIDE[a];
      if (perm === "owner" ? !A.isOwner(me) : perm && !A.can(me, perm)) return err(403, "no_permission");
      const audit = /* @__PURE__ */ __name2((action, entity, id, before, after) => db.audit(actor, action, entity, id, before, after, ctx.ip), "audit");
      if (a === "meta") return ok({ statuses: O.STATUSES, flow: O.FLOW });
      if (a === "stats") {
        await db.q("SELECT release_expired()");
        const { from, to, pfrom, pto } = range(q);
        const cur = await kpis(from, to), prev = await kpis(pfrom, pto);
        const series = await db.q(`SELECT to_char(date_trunc('day', created), 'YYYY-MM-DD') d, count(*)::int orders, coalesce(sum(total) FILTER (WHERE status <> 'cancelled'), 0) value, coalesce(sum(total) FILTER (WHERE status = 'delivered'), 0) delivered
      FROM orders WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 1`, [from, to]);
        const by = /* @__PURE__ */ __name2((col) => db.q(`SELECT ${col} k, count(*)::int n, coalesce(sum(total), 0) v FROM orders WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]), "by");
        const top = await db.q(`SELECT i.product_id id, max(i.name) name, max(i.image) image, sum(i.qty)::int qty, coalesce(sum(i.qty * i.price), 0) v FROM order_items i JOIN orders o ON o.id = i.order_id
      WHERE o.status NOT IN ('cancelled') AND o.created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 4 DESC LIMIT 8`, [from, to]);
        const cats = await db.q(`SELECT coalesce(i.ptype, '\u2014') k, sum(i.qty)::int n, coalesce(sum(i.qty * i.price), 0) v FROM order_items i JOIN orders o ON o.id = i.order_id
      WHERE o.status NOT IN ('cancelled') AND o.created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
        const reasons = await db.q(`SELECT coalesce(cancel_reason, '\u0628\u062F\u0648\u0646 \u0633\u0628\u0628') k, count(*)::int n FROM orders WHERE status = 'cancelled' AND created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
        const retReasons = await db.q(`SELECT coalesce(reason, '\u0628\u062F\u0648\u0646 \u0633\u0628\u0628') k, count(*)::int n FROM returns WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
        const inv = await db.one(`SELECT count(*) FILTER (WHERE tracked)::int tracked, count(*) FILTER (WHERE NOT tracked)::int untracked,
      count(*) FILTER (WHERE tracked AND on_hand - reserved <= 0)::int out, count(*) FILTER (WHERE tracked AND on_hand - reserved > 0 AND on_hand - reserved <= min_stock)::int low FROM variants WHERE active`);
        const alerts = {
          unconfirmed: (await db.one("SELECT count(*)::int n FROM orders WHERE status IN ('new','pending') AND created < now() - interval '24 hours'")).n,
          late: (await db.one("SELECT count(*)::int n FROM orders WHERE status IN ('shipped','transit') AND shipped_at < now() - interval '7 days'")).n,
          failed: (await db.one("SELECT count(*)::int n FROM orders WHERE status = 'failed'")).n,
          overdueCollections: (await db.one("SELECT count(*)::int n FROM orders WHERE status = 'delivered' AND cod_amount > 0 AND remitted_amount < collected_amount AND delivered_at < now() - interval '14 days'")).n,
          expiringCoupons: (await db.one("SELECT count(*)::int n FROM coupons WHERE active AND expires BETWEEN current_date AND current_date + 3")).n,
          pendingReviews: (await db.one("SELECT count(*)::int n FROM reviews WHERE status = 'pending'")).n,
          openReturns: (await db.one("SELECT count(*)::int n FROM returns WHERE status IN ('requested','approved')")).n,
          lowStock: inv.low,
          outOfStock: inv.out
        };
        const recent = await db.q("SELECT id, created, status, customer, total FROM orders ORDER BY created DESC LIMIT 6");
        return ok({
          from,
          to,
          cur,
          prev,
          series,
          byStatus: await by("status"),
          byChannel: await by("channel"),
          byGov: await by("customer->>'gov'"),
          top,
          cats,
          reasons,
          retReasons,
          inv,
          alerts,
          recent: recent.map((o) => ({ id: String(o.id), created: o.created, status: o.status, name: (o.customer || {}).name, total: Number(o.total) }))
        });
      }
      if (a === "orders" || a === "orders_export") {
        const w = [], p = [];
        const add = /* @__PURE__ */ __name2((sql, v) => {
          p.push(v);
          w.push(sql.replace("?", "$" + p.length));
        }, "add");
        if (q.status && q.status !== "all") add("o.status = ?", q.status);
        if (q.channel) add("o.channel = ?", q.channel);
        if (q.gov) add("o.customer->>'gov' = ?", q.gov);
        if (q.product) add("EXISTS (SELECT 1 FROM order_items i WHERE i.order_id = o.id AND i.product_id = ?)", q.product);
        if (q.ptype) add("EXISTS (SELECT 1 FROM order_items i WHERE i.order_id = o.id AND i.ptype = ?)", q.ptype);
        if (q.phone) add("o.customer_phone = ?", q.phone);
        if (q.from) add("o.created >= ?", /* @__PURE__ */ new Date(q.from + "T00:00:00"));
        if (q.to) add("o.created <= ?", /* @__PURE__ */ new Date(q.to + "T23:59:59"));
        if (q.q) {
          const s = clean(q.q, 60).replace(/^#/, "");
          add("(o.id::text = ? OR o.tracking = $" + (p.length + 1) + " OR o.customer_phone LIKE '%' || $" + (p.length + 1) + " || '%' OR o.customer->>'name' ILIKE '%' || $" + (p.length + 1) + " || '%')", s);
        }
        const where = w.length ? "WHERE " + w.join(" AND ") : "";
        const limit = a === "orders_export" ? 5e3 : Math.min(200, parseInt(q.limit, 10) || 50), offset = parseInt(q.offset, 10) || 0;
        const rows = await db.q(`SELECT o.* FROM orders o ${where} ORDER BY o.created DESC LIMIT ${limit} OFFSET ${offset}`, p);
        const total = (await db.one(`SELECT count(*)::int n FROM orders o ${where}`, p)).n;
        const ids = rows.map((r) => r.id);
        const items = ids.length ? await db.q("SELECT * FROM order_items WHERE order_id = ANY($1::bigint[]) ORDER BY id", ["{" + ids.join(",") + "}"]) : [];
        const counts = await db.q("SELECT status, count(*)::int n FROM orders GROUP BY 1");
        if (a === "orders_export") await audit("export", "orders", null, null, { count: rows.length, filters: q });
        return ok({ orders: rows.map((o) => O.shape(o, items.filter((i) => String(i.order_id) === String(o.id)))), total, counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) });
      }
      if (a === "order" && m === "GET") {
        const o = await O.full(parseInt(q.id, 10));
        return o ? ok({ order: o }) : err(404, "not_found");
      }
      if (a === "order" && m === "POST") {
        if (!b.id) {
          const prods = (await db.q("SELECT * FROM products")).map(C.rowToProduct);
          const items = (b.items || []).slice(0, 30).map((l) => {
            const pr = prods.find((x) => x.id === l.id) || {};
            const color = clean(l.color, 40), size = clean(l.size, 40);
            return { product_id: pr.id || null, sku: pr.id ? C.skuOf(pr.id, pr.colors && pr.colors.length ? color : "", pr.freeSize ? "\u0641\u0631\u064A \u0633\u0627\u064A\u0632" : size) : null, ptype: pr.type || null, name: pr.name || clean(l.name, 80), code: pr.code || "", image: pr.image || "", color, size, age: "", qty: Math.max(1, parseInt(l.qty, 10) || 1), price: l.price === "" || l.price == null ? null : Number(l.price) };
          }).filter((l) => l.name);
          if (!items.length) return err(400, "empty");
          for (const it of items) if (it.sku) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO NOTHING", [it.sku, it.product_id, it.color, it.size]);
          const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0), shipping = n(b.shipping), discount = Number(b.discount) || 0;
          const c = b.customer || {};
          try {
            const r = (await db.one("SELECT place_order($1::jsonb) AS r", [{
              idem: clean(b.idem, 60),
              channel: clean(b.channel, 20) || "shop",
              coupon: "",
              sub,
              discount,
              shipping,
              total: sub - discount + (shipping || 0),
              has_ask: items.some((l) => l.price == null),
              items,
              actor: me.user.name + " (\u064A\u062F\u0648\u064A)",
              customer: { name: clean(c.name, 80), phone: clean(c.phone, 20).replace(/[\s-]/g, ""), gov: clean(c.gov, 40), addr: clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) },
              reserve_hours: 72
            }])).r;
            await audit("order_create_manual", "order", r.id, null, { channel: b.channel, total: sub - discount + (shipping || 0) });
            return ok({ order: await O.full(r.id) });
          } catch (e) {
            if (String(e.message).includes("OUT_OF_STOCK")) return err(409, "out_of_stock");
            throw e;
          }
        }
        const id = parseInt(b.id, 10), before = await O.full(id);
        if (!before) return err(404, "not_found");
        const sets = [], p = [id];
        const set = /* @__PURE__ */ __name2((col, v) => {
          p.push(v);
          sets.push(col + " = $" + p.length);
        }, "set");
        if (b.customer) {
          const c = b.customer;
          set("customer", { name: clean(c.name, 80), phone: clean(c.phone, 20).replace(/[\s-]/g, ""), gov: clean(c.gov, 40), addr: clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) });
          set("customer_phone", clean(c.phone, 20).replace(/[\s-]/g, ""));
        }
        for (const [k, col, len] of [["company", "company", 60], ["tracking", "tracking", 60], ["note", "note", 1e3], ["externalRef", "external_ref", 60]]) if (b[k] !== void 0) set(col, clean(b[k], len));
        for (const [k, col] of [["shipping", "shipping"], ["discount", "discount"], ["cod", "cod_amount"], ["courierFee", "courier_fee"], ["returnFee", "return_fee"]]) if (b[k] !== void 0) set(col, k === "shipping" ? n(b[k]) : Number(b[k]) || 0);
        if (sets.length) await db.q("UPDATE orders SET " + sets.join(", ") + ", updated = now() WHERE id = $1", p);
        if (Array.isArray(b.prices)) {
          for (const [i, it] of before.items.entries()) if (b.prices[i] !== void 0 && b.prices[i] !== "" && Number(b.prices[i]) !== it.price) await db.q("UPDATE order_items SET price = $2 WHERE id = $1", [it.id, Number(b.prices[i])]);
        }
        await db.q(`UPDATE orders o SET sub = s.sub, has_ask = s.ask, total = s.sub - o.discount + coalesce(o.shipping, 0) FROM (SELECT coalesce(sum(qty * price), 0) sub, bool_or(price IS NULL) ask FROM order_items WHERE order_id = $1) s WHERE o.id = $1`, [id]);
        if (b.status && b.status !== before.status) {
          try {
            await O.changeStatus(id, b.status, me.user.name, { reason: clean(b.reason, 200), note: clean(b.statusNote, 200) });
          } catch (e) {
            if (e.status) return err(e.status, e.message, { from: e.from, to: e.to });
            if (String(e.message).includes("OUT_OF_STOCK")) return err(409, "out_of_stock");
            throw e;
          }
        }
        const after = await O.full(id);
        await audit("order_update", "order", id, { status: before.status, total: before.total, shipping: before.shipping, discount: before.discount }, { status: after.status, total: after.total, shipping: after.shipping, discount: after.discount });
        return ok({ order: after });
      }
      if (a === "order" && m === "DELETE") {
        if (!A.isOwner(me)) return err(403, "owner_only");
        const id = parseInt(q.id, 10), reason = clean(q.reason, 200), o = await O.full(id);
        if (!o) return err(404, "not_found");
        if (o.status !== "cancelled" || !reason) return err(400, "only_cancelled_with_reason");
        await audit("order_delete", "order", id, o, { reason });
        await db.q("DELETE FROM returns WHERE order_id = $1", [id]);
        await db.q("DELETE FROM orders WHERE id = $1", [id]);
        return ok();
      }
      if (a === "orders_bulk") {
        const res = [];
        for (const id of (b.ids || []).slice(0, 200)) {
          try {
            await O.changeStatus(parseInt(id, 10), b.status, me.user.name, { reason: clean(b.reason, 200) });
            res.push({ id, ok: true });
          } catch (e) {
            res.push({ id, ok: false, error: e.message });
          }
        }
        await audit("orders_bulk_status", "order", null, null, { status: b.status, count: res.filter((r) => r.ok).length });
        return ok({ results: res });
      }
      if (a === "returns") return ok({ returns: (await db.q("SELECT r.*, o.customer FROM returns r JOIN orders o ON o.id = r.order_id ORDER BY r.created DESC LIMIT 300")).map((r) => ({ ...r, id: String(r.id), order_id: String(r.order_id), refund_amount: Number(r.refund_amount), price_diff: Number(r.price_diff), shipping_cost: Number(r.shipping_cost) })) });
      if (a === "return") {
        let r = b.id ? await db.one("SELECT * FROM returns WHERE id = $1", [parseInt(b.id, 10)]) : null;
        if (!r) {
          const o = await O.full(parseInt(b.orderId, 10));
          if (!o) return err(404, "not_found");
          r = await db.one("INSERT INTO returns(order_id, type, items, reason, history) VALUES ($1,$2,$3,$4,$5) RETURNING *", [o.id, b.type === "exchange" ? "exchange" : "return", b.items && b.items.length ? b.items : o.items.map((i) => ({ product_id: i.productId, sku: i.sku, name: i.name, color: i.color, size: i.size, qty: i.qty, price: i.price })), clean(b.reason, 200), [{ at: (/* @__PURE__ */ new Date()).toISOString(), status: "requested", by: me.user.name }]]);
        }
        const before = { ...r };
        const next = clean(b.status, 20) || r.status;
        const FLOWR = { requested: ["approved", "rejected"], approved: ["received", "rejected"], received: ["closed"], closed: [], rejected: [] };
        if (next !== r.status) {
          if (!FLOWR[r.status].includes(next)) return err(400, "bad_transition");
          if (["approved", "rejected"].includes(next) && !A.can(me, "returns:approve")) return err(403, "no_permission");
        }
        const hist = (r.history || []).concat(next !== r.status ? [{ at: (/* @__PURE__ */ new Date()).toISOString(), status: next, by: me.user.name }] : []);
        await db.q(
          `UPDATE returns SET status = $2, reason = $3, condition = $4, restock = $5, refund_method = $6, refund_amount = $7, price_diff = $8, shipping_cost = $9, note = $10, history = $11, approved_by = CASE WHEN $2 = 'approved' THEN $12 ELSE approved_by END WHERE id = $1`,
          [
            r.id,
            next,
            b.reason !== void 0 ? clean(b.reason, 200) : r.reason,
            b.condition !== void 0 ? clean(b.condition, 40) : r.condition,
            b.restock !== void 0 ? !!b.restock : r.restock,
            b.refundMethod !== void 0 ? clean(b.refundMethod, 40) : r.refund_method,
            b.refundAmount !== void 0 ? Number(b.refundAmount) || 0 : r.refund_amount,
            b.priceDiff !== void 0 ? Number(b.priceDiff) || 0 : r.price_diff,
            b.shippingCost !== void 0 ? Number(b.shippingCost) || 0 : r.shipping_cost,
            b.note !== void 0 ? clean(b.note, 500) : r.note,
            hist,
            me.user.name
          ]
        );
        r = await db.one("SELECT * FROM returns WHERE id = $1", [r.id]);
        if (r.status === "received" && !r.stock_done) {
          for (const it of r.items || []) {
            const v = it.sku ? await db.one("SELECT tracked FROM variants WHERE sku = $1", [it.sku]) : null;
            if (!v || !v.tracked) continue;
            if (r.restock && r.condition !== "damaged") await db.q("SELECT stock_move($1, 'return', $2, $3, $4)", [it.sku, Number(it.qty) || 1, "\u0645\u0631\u062A\u062C\u0639 \u0637\u0644\u0628 #" + r.order_id, actor]);
            else await db.q("INSERT INTO inventory_movements(sku, type, qty, return_id, order_id, note, actor) VALUES ($1, 'damage_return', $2, $3, $4, $5, $6)", [it.sku, Number(it.qty) || 1, r.id, r.order_id, "\u0645\u0631\u062A\u062C\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0644\u0644\u0628\u064A\u0639", actor]);
          }
          await db.q("UPDATE returns SET stock_done = true WHERE id = $1", [r.id]);
        }
        await audit("return_update", "return", r.id, { status: before.status }, { status: r.status, refund: Number(r.refund_amount) });
        return ok({ return: r });
      }
      if (a === "collections") {
        const rows = await db.q("SELECT * FROM orders WHERE status IN ('shipped','transit','delivered','failed','returned') AND (cod_amount > 0 OR collected_amount > 0) ORDER BY coalesce(delivered_at, shipped_at, created) DESC LIMIT 500");
        const list = rows.map((o) => O.shape(o));
        const sum = /* @__PURE__ */ __name2((f) => list.reduce((s, o) => s + f(o), 0), "sum");
        return ok({ orders: list, totals: { toCollect: sum((o) => ["shipped", "transit"].includes(o.status) ? o.cod : 0), collected: sum((o) => o.collected), remitted: sum((o) => o.remitted), fees: sum((o) => o.courierFee + o.returnFee), due: sum((o) => o.collected - o.remitted) } });
      }
      if (a === "collection") {
        for (const id of (b.ids || []).slice(0, 300)) {
          const o = await db.one("SELECT * FROM orders WHERE id = $1", [parseInt(id, 10)]);
          if (!o) continue;
          if (b.markRemitted) await db.q("UPDATE orders SET remitted_amount = collected_amount - courier_fee - return_fee, remitted_at = now() WHERE id = $1", [o.id]);
          else await db.q(
            "UPDATE orders SET collected_amount = $2, remitted_amount = $3, courier_fee = $4, return_fee = $5, collected_at = CASE WHEN $2 > 0 THEN coalesce(collected_at, now()) ELSE NULL END, remitted_at = CASE WHEN $3 > 0 THEN coalesce(remitted_at, now()) ELSE NULL END WHERE id = $1",
            [o.id, Number(b.collected ?? o.collected_amount) || 0, Number(b.remitted ?? o.remitted_amount) || 0, Number(b.courierFee ?? o.courier_fee) || 0, Number(b.returnFee ?? o.return_fee) || 0]
          );
        }
        await audit("collection_update", "order", (b.ids || []).join(","), null, b);
        return ok();
      }
      if (a === "inventory") {
        const w = ["v.active"], p = [];
        const add = /* @__PURE__ */ __name2((sql, val) => {
          p.push(val);
          w.push(sql.split("?").join("$" + p.length));
        }, "add");
        if (q.product) add("v.product_id = ?", q.product);
        if (q.q) add("(p.name ILIKE '%' || ? || '%' OR p.code = ? OR v.sku ILIKE '%' || ? || '%' OR v.color ILIKE '%' || ? || '%')", clean(q.q, 60));
        const F = { tracked: "v.tracked", untracked: "NOT v.tracked", low: "v.tracked AND v.on_hand - v.reserved > 0 AND v.on_hand - v.reserved <= v.min_stock", out: "v.tracked AND v.on_hand - v.reserved <= 0", reserved: "v.reserved > 0" };
        if (F[q.filter]) w.push(F[q.filter]);
        const where = "WHERE " + w.join(" AND "), limit = Math.min(1e3, parseInt(q.limit, 10) || 300), offset = parseInt(q.offset, 10) || 0;
        const rows = await db.q(`SELECT v.*, p.name, p.code, p.type, (p.images->>0) image FROM variants v LEFT JOIN products p ON p.id = v.product_id ${where} ORDER BY p.sort, v.product_id, v.color, v.size LIMIT ${limit} OFFSET ${offset}`, p);
        const total = (await db.one(`SELECT count(*)::int n FROM variants v LEFT JOIN products p ON p.id = v.product_id ${where}`, p)).n;
        const sum = await db.one(`SELECT count(*)::int all_n, count(*) FILTER (WHERE tracked)::int tracked, coalesce(sum(greatest(on_hand - reserved, 0)) FILTER (WHERE tracked), 0)::int avail, coalesce(sum(reserved) FILTER (WHERE tracked), 0)::int reserved, count(*) FILTER (WHERE tracked AND on_hand - reserved <= 0)::int out FROM variants WHERE active`);
        return ok({ total, summary: sum, variants: rows.map((v) => ({ sku: v.sku, productId: v.product_id, name: v.name, code: v.code, type: v.type, image: v.image, color: v.color, size: v.size, barcode: v.barcode, tracked: v.tracked, onHand: Number(v.on_hand), reserved: Number(v.reserved), available: Number(v.on_hand) - Number(v.reserved), min: Number(v.min_stock), price: n(v.price), externalRef: v.external_ref, updated: v.updated })) });
      }
      if (a === "variant") {
        const v = await db.one("SELECT * FROM variants WHERE sku = $1", [clean(b.sku, 60)]);
        if (!v) return err(404, "not_found");
        await db.q(
          "UPDATE variants SET tracked = $2, min_stock = $3, price = $4, barcode = $5, external_ref = $6, updated = now() WHERE sku = $1",
          [v.sku, b.tracked !== void 0 ? !!b.tracked : v.tracked, b.min !== void 0 ? Math.max(0, parseInt(b.min, 10) || 0) : v.min_stock, b.price !== void 0 ? n(b.price) : v.price, b.barcode !== void 0 ? clean(b.barcode, 40) || null : v.barcode, b.externalRef !== void 0 ? clean(b.externalRef, 60) || null : v.external_ref]
        );
        await audit("variant_update", "variant", v.sku, { tracked: v.tracked, min: v.min_stock, price: n(v.price) }, { tracked: b.tracked, min: b.min, price: b.price });
        return ok();
      }
      if (a === "stock") {
        const type = clean(b.type, 20), qty = parseInt(b.qty, 10);
        if (!["opening", "add", "damage", "count"].includes(type) || !(qty >= 0)) return err(400, "data");
        try {
          const r = (await db.one("SELECT stock_move($1, $2, $3, $4, $5) AS r", [clean(b.sku, 60), type, qty, clean(b.note, 200), actor])).r;
          await audit("stock_" + type, "variant", b.sku, null, { qty, ...r });
          return ok(r);
        } catch (e) {
          const msg = String(e.message);
          if (msg.includes("NEGATIVE_STOCK")) return err(400, "negative_stock");
          if (msg.includes("NOT_FOUND")) return err(404, "not_found");
          throw e;
        }
      }
      if (a === "movements") return ok({ movements: await db.q(`SELECT m.*, v.product_id, v.color, v.size FROM inventory_movements m LEFT JOIN variants v ON v.sku = m.sku ${q.sku ? "WHERE m.sku = $1" : ""} ORDER BY m.at DESC, m.id DESC LIMIT 300`, q.sku ? [q.sku] : []) });
      if (a === "sync_variants") {
        const S = await C.config(ctx);
        let count3 = 0;
        for (const r of await db.q("SELECT * FROM products WHERE NOT archived")) count3 += await C.syncVariants(C.rowToProduct(r), S);
        await audit("variants_sync", "variant", null, null, { count: count3 });
        return ok({ count: count3 });
      }
      if (a === "products") return ok({ products: (await db.q("SELECT * FROM products ORDER BY sort, id")).map(C.rowToProduct) });
      if (a === "product") {
        const p = b.product || {};
        const id = clean(p.id, 30).toLowerCase().replace(/[^a-z0-9_-]/g, "") || "p" + Date.now().toString(36);
        if (!clean(p.name, 120)) return err(400, "name");
        const code = clean(p.code, 30) || null;
        if (code) {
          const dup = await db.one("SELECT id FROM products WHERE code = $1 AND id <> $2", [code, id]);
          if (dup) return err(409, "code_exists", { id: dup.id });
        }
        const before = await db.one("SELECT * FROM products WHERE id = $1", [id]);
        const vals = [
          id,
          code,
          clean(p.name, 120),
          clean(p.type, 30),
          (p.colors || []).map((c) => clean(c, 40)).filter(Boolean),
          n(p.price),
          n(p.comparePrice),
          clean(p.note, 400),
          (p.images || []).map((s) => clean(s, 200)).filter((s) => /^(images|videos)\/[\w./-]+$|^https:\/\//.test(s)),
          clean(p.video, 200) || null,
          p.attrs && typeof p.attrs === "object" ? p.attrs : {},
          !!p.isNew,
          !!p.soldOut,
          !!p.hidden,
          !!p.freeSize,
          !!p.archived,
          before ? before.sort : (await db.one("SELECT coalesce(min(sort), 0) - 1 s FROM products")).s
        ];
        await db.q(`INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, video, attrs, is_new, sold_out, hidden, free_size, archived, sort) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
      ON CONFLICT (id) DO UPDATE SET code = excluded.code, name = excluded.name, type = excluded.type, colors = excluded.colors, price = excluded.price, compare_price = excluded.compare_price, note = excluded.note, images = excluded.images, video = excluded.video, attrs = excluded.attrs,
      is_new = excluded.is_new, sold_out = excluded.sold_out, hidden = excluded.hidden, free_size = excluded.free_size, archived = excluded.archived, updated = now()`, vals);
        const after = await db.one("SELECT * FROM products WHERE id = $1", [id]);
        await C.syncVariants(C.rowToProduct(after), await C.config(ctx));
        const pick = /* @__PURE__ */ __name2((r) => r && { name: r.name, code: r.code, price: n(r.price), comparePrice: n(r.compare_price), type: r.type, hidden: r.hidden, archived: r.archived, soldOut: r.sold_out }, "pick");
        await audit(before ? n(before.price) !== n(after.price) ? "price_change" : "product_update" : "product_create", "product", id, pick(before), pick(after));
        return ok({ product: C.rowToProduct(after) });
      }
      if (a === "products_bulk") {
        const ids = pgArr((b.ids || []).slice(0, 1e3)), v = b.value;
        const ops = {
          price_set: ["price = $2", [n(v)]],
          price_pct: ["price = round(price * (1 + $2::numeric / 100))", [Number(v) || 0]],
          price_add: ["price = price + $2::numeric", [Number(v) || 0]],
          compare_set: ["compare_price = $2", [n(v)]],
          type: ["type = $2", [clean(v, 30)]],
          hide: ["hidden = true", []],
          show: ["hidden = false", []],
          archive: ["archived = true, hidden = true", []],
          unarchive: ["archived = false", []],
          new_on: ["is_new = true", []],
          new_off: ["is_new = false", []],
          sold_on: ["sold_out = true", []],
          sold_off: ["sold_out = false", []],
          free_on: ["free_size = true", []],
          free_off: ["free_size = false", []]
        };
        const op = ops[b.op];
        if (!op) return err(400, "op");
        const before = await db.q("SELECT id, price, type, hidden FROM products WHERE id = ANY($1::text[])", [ids]);
        await db.q(`UPDATE products SET ${op[0]}, updated = now() WHERE id = ANY($1::text[])`, [ids, ...op[1]]);
        await audit("products_bulk_" + b.op, "product", null, { count: before.length, sample: before.slice(0, 20) }, { value: v });
        if (["free_on", "free_off"].includes(b.op)) {
          const S = await C.config(ctx);
          for (const r of await db.q("SELECT * FROM products WHERE id = ANY($1::text[])", [ids])) await C.syncVariants(C.rowToProduct(r), S);
        }
        return ok({ count: before.length });
      }
      if (a === "product_dup") {
        const src = await db.one("SELECT * FROM products WHERE id = $1", [clean(b.id, 30)]);
        if (!src) return err(404, "not_found");
        const id = src.id + "-" + Date.now().toString(36).slice(-4);
        await db.q("INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, video, attrs, is_new, sold_out, hidden, free_size, archived, sort) SELECT $2, NULL, name || ' (\u0646\u0633\u062E\u0629)', type, colors, price, compare_price, note, images, video, attrs, is_new, false, true, free_size, false, sort FROM products WHERE id = $1", [src.id, id]);
        await audit("product_duplicate", "product", id, { from: src.id }, null);
        return ok({ id });
      }
      if (a === "products_reorder") {
        const ids = (b.ids || []).slice(0, 2e3);
        for (let i = 0; i < ids.length; i++) await db.q("UPDATE products SET sort = $2 WHERE id = $1", [clean(ids[i], 30), i]);
        return ok();
      }
      if (a === "products_import") {
        const P = b.source === "rows" ? b.rows || [] : await C.staticFile(ctx, "products.js");
        const existing = (await db.one("SELECT count(*)::int n FROM products")).n;
        if (existing && b.source !== "rows" && !b.force) return err(409, "not_empty", { existing });
        let i = 0;
        for (const p of P) {
          await db.q(
            `INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, is_new, sold_out, hidden, free_size, sort, attrs) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
        ON CONFLICT (id) DO UPDATE SET code = excluded.code, name = excluded.name, type = excluded.type, colors = excluded.colors, price = excluded.price, compare_price = excluded.compare_price, note = excluded.note, images = excluded.images, is_new = excluded.is_new, sold_out = excluded.sold_out, hidden = excluded.hidden, free_size = excluded.free_size, attrs = excluded.attrs, updated = now()`,
            [clean(p.id, 30), clean(p.code, 30) || null, clean(p.name, 120), clean(p.type, 30), p.colors || [], n(p.price), n(p.comparePrice), clean(p.note, 400), p.images && p.images.length ? p.images : [p.image, p.image2].filter(Boolean), !!p.isNew, !!p.soldOut, !!p.hidden, !!p.freeSize, b.source === "rows" ? parseInt(p.sort, 10) || i : i, p.attrs || {}]
          );
          i++;
        }
        const after = (await db.one("SELECT count(*)::int n FROM products")).n;
        const S = await C.config(ctx);
        let variants = 0;
        for (const r of await db.q("SELECT * FROM products")) variants += await C.syncVariants(C.rowToProduct(r), S);
        await audit("products_import", "product", null, { count: existing }, { source: b.source || "static", rows: P.length, count: after, variants });
        return ok({ source: P.length, before: existing, after, variants });
      }
      if (a === "customers") {
        const rows = await db.q(`SELECT c.*, count(o.id)::int orders, count(o.id) FILTER (WHERE o.status = 'delivered')::int delivered, count(o.id) FILTER (WHERE o.status IN ('cancelled','returned','failed'))::int problems,
      coalesce(sum(o.total) FILTER (WHERE o.status = 'delivered'), 0) spent, min(o.created) first_order, max(o.created) last_order
      FROM customers c LEFT JOIN orders o ON o.customer_phone = c.phone GROUP BY c.phone ORDER BY max(o.created) DESC NULLS LAST LIMIT 2000`);
        return ok({ customers: rows.map((c) => ({
          phone: c.phone,
          name: c.name,
          gov: c.gov,
          addresses: c.addresses,
          tags: c.tags,
          note: c.note,
          blocked: c.blocked,
          orders: c.orders,
          delivered: c.delivered,
          problems: c.problems,
          spent: Number(c.spent),
          first: c.first_order,
          last: c.last_order,
          segment: (c.tags || []).includes("wholesale") ? "wholesale" : (c.tags || []).includes("vip") || Number(c.spent) >= 5e3 ? "vip" : c.orders > 1 ? "repeat" : "new"
        })) });
      }
      if (a === "customer") {
        const phone = clean(b.phone, 20);
        const before = await db.one("SELECT tags, note, blocked FROM customers WHERE phone = $1", [phone]);
        await db.q("UPDATE customers SET tags = $2, note = $3, blocked = $4 WHERE phone = $1", [phone, (b.tags || []).map((t) => clean(t, 20)).slice(0, 10), clean(b.note, 500), !!b.blocked]);
        await audit("customer_update", "customer", phone.slice(-4), before, { tags: b.tags, blocked: !!b.blocked });
        return ok();
      }
      if (a === "customer_orders") {
        const rows = await db.q("SELECT * FROM orders WHERE customer_phone = $1 ORDER BY created DESC LIMIT 100", [clean(q.phone, 20)]);
        return ok({ orders: rows.map((o) => O.shape(o)) });
      }
      if (a === "customers_delete") {
        const phones = (b.phones || []).map((x) => clean(x, 20)).slice(0, 500);
        for (const ph of phones) await db.q("DELETE FROM customers WHERE phone = $1", [ph]);
        await audit("customers_delete", "customer", null, null, { count: phones.length });
        return ok({ count: phones.length });
      }
      if (a === "reviews" && m === "GET") return ok({ reviews: await db.q("SELECT * FROM reviews ORDER BY created DESC LIMIT 500") });
      if (a === "review" && m === "POST") {
        if (!b.id) {
          await db.q("INSERT INTO reviews(id, product_id, name, rating, text, status) VALUES ($1,$2,$3,$4,$5,'approved')", [Date.now().toString(36) + Math.random().toString(36).slice(2, 6), clean(b.productId, 30) || null, clean(b.name, 40), Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5)), clean(b.text, 600)]);
          return ok();
        }
        const r = await db.one("SELECT * FROM reviews WHERE id = $1", [clean(b.id, 30)]);
        if (!r) return err(404, "not_found");
        await db.q("UPDATE reviews SET status = $2, reply = $3 WHERE id = $1", [r.id, ["approved", "pending", "hidden"].includes(b.status) ? b.status : r.status, b.reply !== void 0 ? clean(b.reply, 400) : r.reply]);
        await audit("review_" + (b.status || "update"), "review", r.id, { status: r.status }, { status: b.status });
        return ok();
      }
      if (a === "review" && m === "DELETE") {
        await db.q("DELETE FROM reviews WHERE id = $1", [clean(q.id, 30)]);
        await audit("review_delete", "review", q.id);
        return ok();
      }
      if (a === "coupons" && m === "GET") {
        const k = await db.one("SELECT count(*)::int orders, coalesce(sum(discount), 0) disc, coalesce(sum(total), 0) net FROM orders WHERE coupon IS NOT NULL AND status <> 'cancelled'");
        const act = await db.one("SELECT count(*)::int n FROM coupons WHERE active AND (expires IS NULL OR expires >= current_date) AND (max_uses = 0 OR used < max_uses)");
        return ok({ coupons: (await db.q("SELECT * FROM coupons ORDER BY created DESC")).map((c) => ({ ...c, value: Number(c.value), min_total: Number(c.min_total), max_discount: Number(c.max_discount) })), stats: { active: act.n, orders: k.orders, discounts: Number(k.disc), net: Number(k.net) } });
      }
      if (a === "coupon" && m === "POST") {
        const code = clean(b.code, 30).toUpperCase().replace(/\s+/g, "");
        if (!/^[A-Z0-9\u0600-\u06FF_-]{2,30}$/.test(code)) return err(400, "code");
        const before = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
        const d = /* @__PURE__ */ __name2((x) => /^\d{4}-\d{2}-\d{2}$/.test(x || "") ? x : null, "d");
        await db.q(
          `INSERT INTO coupons(code, type, value, min_total, max_uses, starts, expires, free_shipping, scope, active, buy_qty, get_qty, max_groups, max_discount, once_per_customer) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      ON CONFLICT (code) DO UPDATE SET type = excluded.type, value = excluded.value, min_total = excluded.min_total, max_uses = excluded.max_uses, starts = excluded.starts, expires = excluded.expires, free_shipping = excluded.free_shipping, scope = excluded.scope, active = excluded.active,
      buy_qty = excluded.buy_qty, get_qty = excluded.get_qty, max_groups = excluded.max_groups, max_discount = excluded.max_discount, once_per_customer = excluded.once_per_customer`,
          [
            code,
            ["percent", "fixed", "shipping", "bxgy"].includes(b.type) ? b.type : "percent",
            Math.max(0, Number(b.value) || 0),
            Math.max(0, Number(b.minTotal) || 0),
            Math.max(0, parseInt(b.maxUses, 10) || 0),
            d(b.starts),
            d(b.expires),
            !!b.freeShipping,
            { products: b.scope && b.scope.products || [], types: b.scope && b.scope.types || [] },
            b.active !== false,
            Math.max(0, parseInt(b.buyQty, 10) || 0),
            Math.max(0, parseInt(b.getQty, 10) || 0),
            Math.max(0, parseInt(b.maxGroups, 10) || 0),
            Math.max(0, Number(b.maxDiscount) || 0),
            !!b.oncePerCustomer
          ]
        );
        await audit(before ? "coupon_update" : "coupon_create", "coupon", code, before, b);
        return ok();
      }
      if (a === "coupon" && m === "DELETE") {
        await db.q("DELETE FROM coupons WHERE code = $1", [clean(q.code, 30).toUpperCase()]);
        await audit("coupon_delete", "coupon", q.code);
        return ok();
      }
      if (a === "readiness" || a === "orders_mode") {
        const S = await C.config(ctx);
        const govs = (S.governorates || []).filter((g) => g.active !== false);
        const noFee = govs.filter((g) => g.fee === "" || g.fee == null).map((g) => g.name);
        const untracked = await db.q(`SELECT p.id, p.name, count(*)::int n FROM variants v JOIN products p ON p.id = v.product_id WHERE v.active AND NOT v.tracked AND NOT p.hidden AND NOT p.archived GROUP BY p.id, p.name ORDER BY p.name`);
        const noPrice = await db.q("SELECT id, name FROM products WHERE price IS NULL AND NOT hidden AND NOT archived ORDER BY name");
        const totalP = (await db.one("SELECT count(*)::int n FROM products WHERE NOT hidden AND NOT archived")).n;
        const live = await db.one("SELECT value FROM meta WHERE key = 'orders_live'");
        const checks = [
          { key: "products", ok: totalP > 0, label: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u0646\u0642\u0648\u0644\u0629 \u0644\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", detail: totalP + " \u0645\u0646\u062A\u062C \u0645\u0646\u0634\u0648\u0631" },
          { key: "shipping", ok: govs.length > 0 && noFee.length === 0, label: "\u0645\u0635\u0627\u0631\u064A\u0641 \u0627\u0644\u0634\u062D\u0646 \u0645\u062A\u062D\u0637\u0629 \u0644\u0643\u0644 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629", detail: noFee.length ? noFee.length + " \u0645\u062D\u0627\u0641\u0638\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0633\u0639\u0631: " + noFee.slice(0, 8).join("\u060C ") : "\u062A\u0645\u0627\u0645" },
          { key: "inventory", ok: totalP > 0 && untracked.length === 0, label: "\u062C\u0631\u062F \u0627\u0641\u062A\u062A\u0627\u062D\u064A \u0641\u0639\u0644\u064A \u0644\u0643\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629", detail: untracked.length ? untracked.length + " \u0645\u0646\u062A\u062C \u0641\u064A\u0647 \u0645\u0642\u0627\u0633\u0627\u062A \u0645\u0646 \u063A\u064A\u0631 \u062C\u0631\u062F (\u0627\u0644\u0643\u0645\u064A\u0629 \u0645\u0634 \u0645\u0639\u0644\u0648\u0645\u0629)" : "\u062A\u0645\u0627\u0645" }
        ];
        const warnings = noPrice.length ? [noPrice.length + ' \u0645\u0646\u062A\u062C \u0645\u0646\u0634\u0648\u0631 \u0645\u0646 \u063A\u064A\u0631 \u0633\u0639\u0631 (\u0647\u064A\u0638\u0647\u0631 "\u0627\u0644\u0633\u0639\u0631 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628")'] : [];
        if (a === "readiness") return ok({ env: db.appEnv(), live: !!(live && live.value === true), checks, warnings, untracked: untracked.slice(0, 50), noFee });
        const want = !!b.live;
        if (want && checks.some((c) => !c.ok)) return err(400, "not_ready", { checks });
        await db.q("INSERT INTO meta(key, value) VALUES ('orders_live', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [JSON.stringify(want)]);
        await audit(want ? "orders_live_on" : "orders_live_off", "system", null, { live: !!(live && live.value) }, { live: want });
        return ok({ live: want });
      }
      if (a === "verify_migration") {
        const src = await C.staticFile(ctx, "products.js");
        const rows = (await db.q("SELECT * FROM products")).map(C.rowToProduct);
        const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
        const norm = /* @__PURE__ */ __name2((v) => JSON.stringify(v ?? null), "norm");
        const diffs = [], missing = [];
        for (const p of src) {
          const r = byId[p.id];
          if (!r) {
            missing.push(p.id);
            continue;
          }
          const imgs = p.images && p.images.length ? p.images : [p.image, p.image2].filter(Boolean);
          const pairs = [["code", p.code || "", r.code || ""], ["name", p.name, r.name], ["type", p.type, r.type], ["price", p.price ?? null, r.price], ["colors", p.colors || [], r.colors], ["note", p.note || "", r.note || ""], ["images", imgs, r.images], ["isNew", !!p.isNew, r.isNew], ["soldOut", !!p.soldOut, r.soldOut], ["hidden", !!p.hidden, r.hidden]];
          for (const [f, x, y] of pairs) if (norm(x) !== norm(y)) diffs.push({ id: p.id, field: f, source: x, db: y });
        }
        const extra = rows.filter((r) => !src.some((p) => p.id === r.id)).map((r) => r.id);
        return ok({ source: src.length, db: rows.length, missing, extra, diffs: diffs.slice(0, 300), diffCount: diffs.length });
      }
      if (a === "audit") {
        const p = [], w = [];
        if (q.actor) {
          p.push(q.actor);
          w.push("actor = $" + p.length);
        }
        if (q.entity) {
          p.push(q.entity);
          w.push("entity = $" + p.length);
        }
        return ok({ logs: await db.q(`SELECT * FROM audit_logs ${w.length ? "WHERE " + w.join(" AND ") : ""} ORDER BY at DESC LIMIT 500`, p) });
      }
      if (a === "usage") {
        const size = await db.one("SELECT pg_database_size(current_database())::bigint b");
        const counts = await db.one(`SELECT (SELECT count(*) FROM products)::int products, (SELECT count(*) FROM variants)::int variants, (SELECT count(*) FROM orders)::int orders,
      (SELECT count(*) FROM orders WHERE created >= date_trunc('month', now()))::int orders_month, (SELECT count(*) FROM customers)::int customers, (SELECT count(*) FROM inventory_movements)::int movements, (SELECT count(*) FROM audit_logs)::int audit`);
        let repo = null;
        if (process.env.GITHUB_TOKEN) {
          try {
            const r = await (await fetch("https://api.github.com/repos/elseadymohamed146-spec/sham-fashion", { headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, "User-Agent": "sham-admin" } })).json();
            repo = { sizeKB: r.size };
          } catch (e) {
          }
        }
        let neon = null;
        if (process.env.NEON_API_KEY && process.env.NEON_PROJECT_ID) {
          try {
            const r = await fetch("https://console.neon.tech/api/v2/projects/" + encodeURIComponent(process.env.NEON_PROJECT_ID), { headers: { Authorization: "Bearer " + process.env.NEON_API_KEY, Accept: "application/json" } });
            const pj = r.ok ? (await r.json()).project : null;
            if (pj) neon = { computeSeconds: pj.compute_time_seconds ?? null, activeSeconds: pj.active_time_seconds ?? null, storageBytes: pj.synthetic_storage_size ?? null, periodStart: pj.consumption_period_start ?? null, at: (/* @__PURE__ */ new Date()).toISOString() };
            else neon = { error: "HTTP " + r.status };
          } catch (e) {
            neon = { error: "unreachable" };
          }
        }
        let images = null;
        try {
          const P = await db.one("SELECT count(*)::int n, coalesce(sum(jsonb_array_length(images)), 0)::int imgs FROM products");
          images = P.imgs;
        } catch (e) {
        }
        return ok({ db: { bytes: Number(size.b), limit: 1024 * 1024 * 1024 }, counts, repo, images, neon, env: db.appEnv(), limits: { repoKB: 1024 * 1024, dbBytes: 1024 * 1024 * 1024, neonComputeHours: 100 } });
      }
      if (a === "backup") {
        const tables = ["products", "variants", "inventory_movements", "customers", "orders", "order_items", "order_history", "returns", "coupons", "reviews", "roles", "audit_logs"];
        const out = { app: "sham-fashion", version: 1, at: (/* @__PURE__ */ new Date()).toISOString() };
        for (const t of tables) out[t] = await db.q(`SELECT * FROM ${t}`);
        out.admin_users = await db.q("SELECT email, name, role, extra_perms, active, created FROM admin_users");
        await audit("backup_export", "system", null, null, { tables: tables.length });
        return ok(out);
      }
      return err(404, "unknown");
    }
    __name(handler, "handler");
    __name2(handler, "handler");
    module.exports = vercel(handler);
    module.exports.handler = handler;
  }
});
function cf(handler) {
  return async ({ request, env: env2, waitUntil }) => {
    const cacheable = request.method === "GET" && new URL(request.url).pathname === "/api/shop";
    const cache = cacheable && globalThis.caches ? caches.default : null;
    if (cache) {
      const hit = await cache.match(request);
      if (hit) return hit;
    }
    globalThis.process = globalThis.process || {};
    process.env = { ...process.env || {}, ...env2 };
    const url = new URL(request.url);
    let body = {};
    if (request.method !== "GET" && request.method !== "HEAD") {
      try {
        body = await request.json();
      } catch (e) {
        body = {};
      }
    }
    const headers = {};
    request.headers.forEach((v, k) => headers[k] = v);
    const ctx = {
      method: request.method,
      query: Object.fromEntries(url.searchParams),
      body,
      headers,
      ip: request.headers.get("cf-connecting-ip") || (request.headers.get("x-forwarded-for") || "").split(",")[0].trim(),
      cookie: /* @__PURE__ */ __name2((name) => {
        const m = (headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
        return m ? decodeURIComponent(m[1]) : "";
      }, "cookie")
    };
    let out;
    try {
      out = await (0, import_http.run)(handler, ctx);
    } catch (e) {
      console.error(e);
      out = (0, import_http.errorOut)(e);
    }
    const h = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    for (const [k, v] of Object.entries(out.headers || {})) h.set(k, v);
    if (out.cookie) h.append("Set-Cookie", out.cookie);
    const resp = new Response(JSON.stringify(out.body ?? {}), { status: out.status || 200, headers: h });
    if (cache && resp.status === 200 && /s-maxage/.test(h.get("Cache-Control") || "")) {
      const p = cache.put(request, resp.clone());
      waitUntil ? waitUntil(p) : await p;
    }
    return resp;
  };
}
__name(cf, "cf");
var import_http;
var init_cf = __esm({
  "_cf.js"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_http = __toESM(require_http());
    __name2(cf, "cf");
  }
});
var import_data;
var onRequest;
var init_data = __esm({
  "api/data.js"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_data = __toESM(require_data());
    init_cf();
    onRequest = cf(import_data.default.handler);
  }
});
var require_gh = __commonJS({
  "../api/gh.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var A = require_auth();
    var db = require_pg();
    var { vercel, err } = require_http();
    var REPO = "https://api.github.com/repos/elseadymohamed146-spec/sham-fashion";
    var BRANCH = /* @__PURE__ */ __name2(() => (process.env.VERCEL_GIT_COMMIT_REF || process.env.CF_PAGES_BRANCH || "main").replace(/[^A-Za-z0-9._\/-]/g, ""), "BRANCH");
    var allowed = /* @__PURE__ */ __name2((path) => path === "" || /^\/contents\/[^?#]*$/.test(path) || /^\/git\/(commits|trees|blobs)(\/[0-9a-f]{40})?$/.test(path) || path === "/git/ref/heads/" + BRANCH() || path === "/git/refs/heads/" + BRANCH(), "allowed");
    async function handler(ctx) {
      if (!A.configured()) return err(503, "not_configured");
      if (!process.env.GITHUB_TOKEN) return err(503, "no_github");
      if (db.has()) await db.ensure();
      const me = await A.auth(ctx);
      if (!me) return err(401, "login");
      if (ctx.method !== "GET" && !["catalog:publish", "content:publish", "content:edit", "catalog:edit", "shipping:edit"].some((p2) => A.can(me, p2))) return err(403, "no_permission");
      const p = String(ctx.query.p || ""), path = p.split("?")[0], qs = p.split("?")[1] || "";
      if (!allowed(path) || path.includes("..") || qs && !qs.split("&").every((kv) => kv === "ref=" + BRANCH() || /^t=\d+$/.test(kv))) return err(400, "path not allowed");
      if (!["GET", "POST", "PATCH"].includes(ctx.method)) return err(405, "method");
      const r = await fetch(REPO + p, {
        method: ctx.method,
        headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "sham-admin", ...ctx.method !== "GET" ? { "Content-Type": "application/json" } : {} },
        body: ctx.method === "GET" ? void 0 : JSON.stringify(ctx.body || {})
      });
      let body = {};
      try {
        body = await r.json();
      } catch (e) {
      }
      if (ctx.method === "PATCH" && r.ok && db.has()) await db.audit(me.user.email, "publish_static", "github", BRANCH(), null, null, ctx.ip);
      return { status: r.status, body };
    }
    __name(handler, "handler");
    __name2(handler, "handler");
    module.exports = vercel(handler);
    module.exports.handler = handler;
  }
});
var import_gh;
var onRequest2;
var init_gh = __esm({
  "api/gh.js"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_gh = __toESM(require_gh());
    init_cf();
    onRequest2 = cf(import_gh.default.handler);
  }
});
var require_login = __commonJS({
  "../api/login.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var A = require_auth();
    var db = require_pg();
    var { vercel, ok, err, clean } = require_http();
    async function handler(ctx) {
      if (!A.configured()) return err(503, "not_configured");
      if (db.has()) await db.ensure();
      const a = String(ctx.query.a || ""), b = ctx.body || {}, m = ctx.method;
      if (!a && m === "POST") {
        const email = clean(b.email, 120).toLowerCase();
        if (db.has() && !await db.rate("login:" + ctx.ip, 10, 600)) return err(429, "too_many");
        if (await A.accountLocked(email)) {
          if (db.has()) await db.q("INSERT INTO login_attempts(email, ip, ok) VALUES ($1, $2, false)", [email, ctx.ip]);
          return err(429, "too_many");
        }
        const user = await A.verify(email, b.password);
        if (db.has()) await db.q("INSERT INTO login_attempts(email, ip, ok) VALUES ($1, $2, $3)", [email, ctx.ip, !!user]);
        if (!user) {
          await new Promise((r) => setTimeout(r, 1200));
          return err(401, "wrong");
        }
        const cookie = await A.startSession(ctx, user);
        if (db.has()) await db.audit(user.email, "login", "session", null, null, null, ctx.ip);
        return { status: 200, body: { ok: true }, cookie };
      }
      const me = await A.auth(ctx);
      if (!me) return err(401, "login");
      const actor = me.user.email;
      if (!a && m === "GET") return ok({ user: me.user, sid: me.sid, db: db.has(), github: !!process.env.GITHUB_TOKEN, branch: process.env.VERCEL_GIT_COMMIT_REF || process.env.CF_PAGES_BRANCH || "main", env: db.appEnv(), modules: A.MODULES, actions: A.ACTIONS });
      if (!a && m === "DELETE") {
        if (me.sid) await db.q("DELETE FROM sessions WHERE sid = $1", [me.sid]);
        if (db.has()) await db.audit(actor, "logout", "session", null, null, null, ctx.ip);
        return { status: 200, body: { ok: true }, cookie: A.cookieStr("", 0) };
      }
      if (!db.has()) return err(503, "no_db");
      if (a === "password" && m === "POST") {
        const nw = String(b.next || "");
        const prob = A.pwProblem(nw, actor);
        if (prob) return err(400, prob);
        if (!await A.verify(actor, b.current)) return err(401, "wrong");
        if (A.isOwner(me)) await db.q("INSERT INTO meta(key, value) VALUES ('owner_pw', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [await A.hashPw(nw)]);
        else await db.q("UPDATE admin_users SET pw = $2 WHERE email = $1", [actor, await A.hashPw(nw)]);
        await db.q("DELETE FROM sessions WHERE email = $1 AND sid <> $2", [actor, me.sid || ""]);
        await db.audit(actor, "password_change", "user", actor, null, null, ctx.ip);
        return ok();
      }
      if (a === "profile" && m === "POST") {
        if (A.isOwner(me)) await db.q("INSERT INTO meta(key, value) VALUES ('owner_profile', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [{ name: clean(b.name, 60), phone: clean(b.phone, 20) }]);
        else await db.q("UPDATE admin_users SET name = $2, phone = $3 WHERE email = $1", [actor, clean(b.name, 60), clean(b.phone, 20)]);
        return ok();
      }
      if (a === "sessions" && m === "GET") {
        const rows = A.isOwner(me) ? await db.q("SELECT sid, email, created, seen, ua, ip FROM sessions WHERE expires > now() ORDER BY seen DESC") : await db.q("SELECT sid, email, created, seen, ua, ip FROM sessions WHERE expires > now() AND email = $1 ORDER BY seen DESC", [actor]);
        return ok({ sessions: rows.map((s) => ({ ...s, current: s.sid === me.sid })) });
      }
      if (a === "revoke" && m === "POST") {
        const cur = me.sid || "", sid = clean(b.sid, 80);
        if (A.isOwner(me)) {
          if (b.all) await db.q("DELETE FROM sessions WHERE sid <> $1", [cur]);
          else await db.q("DELETE FROM sessions WHERE sid = $1 AND sid <> $2", [sid, cur]);
        } else if (b.all) await db.q("DELETE FROM sessions WHERE sid <> $1 AND email = $2", [cur, actor]);
        else await db.q("DELETE FROM sessions WHERE sid = $1 AND sid <> $2 AND email = $3", [sid, cur, actor]);
        await db.audit(actor, "session_revoke", "session", b.all ? "all" : null, null, null, ctx.ip);
        return ok();
      }
      if (!A.isOwner(me)) return err(403, "owner_only");
      if (a === "attempts" && m === "GET") return ok({ attempts: await db.q("SELECT at, email, ip, ok FROM login_attempts ORDER BY at DESC LIMIT 200") });
      if (a === "users" && m === "GET") {
        return ok({
          users: await db.q("SELECT u.email, u.name, u.role, u.extra_perms, u.active, u.created, r.name AS role_name FROM admin_users u LEFT JOIN roles r ON r.id = u.role ORDER BY u.created"),
          roles: await db.q("SELECT id, name, perms, builtin FROM roles ORDER BY builtin DESC, name")
        });
      }
      if (a === "user" && m === "POST") {
        const email = clean(b.email, 120).toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email === A.ownerEmail()) return err(400, "email");
        const role = await db.one("SELECT id FROM roles WHERE id = $1", [clean(b.role, 40)]);
        if (!role) return err(400, "role");
        const extra = (Array.isArray(b.extra_perms) ? b.extra_perms : []).filter((p) => /^[a-z]+:[a-z]+$/.test(p));
        const old = await db.one("SELECT email, role, extra_perms, active FROM admin_users WHERE email = $1", [email]);
        if (!old || b.password) {
          const prob = A.pwProblem(b.password, email);
          if (prob) return err(400, prob);
        }
        if (old) await db.q(
          "UPDATE admin_users SET name = $2, role = $3, extra_perms = $4, active = $5" + (b.password ? ", pw = $6" : "") + " WHERE email = $1",
          [email, clean(b.name, 60), role.id, extra, b.active !== false].concat(b.password ? [await A.hashPw(b.password)] : [])
        );
        else await db.q("INSERT INTO admin_users(email, name, role, extra_perms, active, pw) VALUES ($1,$2,$3,$4,$5,$6)", [email, clean(b.name, 60), role.id, extra, b.active !== false, await A.hashPw(b.password)]);
        if (b.active === false || b.password) await db.q("DELETE FROM sessions WHERE email = $1", [email]);
        await db.audit(actor, old ? "user_update" : "user_create", "user", email, old, { role: role.id, extra_perms: extra, active: b.active !== false }, ctx.ip);
        return ok();
      }
      if (a === "user" && m === "DELETE") {
        const email = clean(ctx.query.email, 120).toLowerCase();
        await db.q("DELETE FROM admin_users WHERE email = $1", [email]);
        await db.q("DELETE FROM sessions WHERE email = $1", [email]);
        await db.audit(actor, "user_delete", "user", email, null, null, ctx.ip);
        return ok();
      }
      if (a === "role" && m === "POST") {
        const id = clean(b.id, 40).toLowerCase().replace(/[^a-z0-9_]/g, "_") || "custom_" + Date.now().toString(36);
        const perms = (Array.isArray(b.perms) ? b.perms : []).filter((p) => /^[a-z]+:[a-z]+$/.test(p));
        const old = await db.one("SELECT * FROM roles WHERE id = $1", [id]);
        if (old && old.builtin && b.id) {
        }
        await db.q("INSERT INTO roles(id, name, perms, builtin) VALUES ($1, $2, $3, false) ON CONFLICT (id) DO UPDATE SET name = excluded.name, perms = excluded.perms", [id, clean(b.name, 60) || id, perms]);
        await db.audit(actor, "role_save", "role", id, old, { perms }, ctx.ip);
        return ok({ id });
      }
      if (a === "role" && m === "DELETE") {
        const id = clean(ctx.query.id, 40);
        const used = await db.one("SELECT count(*)::int n FROM admin_users WHERE role = $1", [id]);
        if (used.n) return err(400, "role_in_use");
        await db.q("DELETE FROM roles WHERE id = $1 AND NOT builtin", [id]);
        await db.audit(actor, "role_delete", "role", id, null, null, ctx.ip);
        return ok();
      }
      return err(404, "unknown");
    }
    __name(handler, "handler");
    __name2(handler, "handler");
    module.exports = vercel(handler);
    module.exports.handler = handler;
  }
});
var import_login;
var onRequest3;
var init_login = __esm({
  "api/login.js"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_login = __toESM(require_login());
    init_cf();
    onRequest3 = cf(import_login.default.handler);
  }
});
var require_shop = __commonJS({
  "../api/shop.js"(exports, module) {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_pg();
    var { vercel, ok, err, clean } = require_http();
    var C = require_catalog();
    var CHANNELS = ["website", "facebook", "instagram", "whatsapp", "tiktok", "telegram", "shop", "other"];
    function couponCalc(c, items, sub) {
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      if (!c || !c.active) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0645\u0634 \u0634\u063A\u0627\u0644" };
      if (c.starts && today < String(c.starts).slice(0, 10)) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0644\u0633\u0647 \u0645\u0627\u0628\u062F\u0623\u0634" };
      if (c.expires && today > String(c.expires).slice(0, 10)) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u062E\u0644\u0635" };
      if (c.max_uses && Number(c.used) >= Number(c.max_uses)) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0627\u062A\u0633\u062A\u062E\u062F\u0645 \u0644\u0644\u0622\u062E\u0631" };
      if (Number(c.min_total) && sub < Number(c.min_total)) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0646 " + Number(c.min_total) + " \u062C.\u0645" };
      const sc = c.scope || {};
      const base = sc.products && sc.products.length || sc.types && sc.types.length ? items.filter((l) => (sc.products || []).includes(l.product_id) || (sc.types || []).includes(l.ptype)).reduce((s, l) => s + (l.price || 0) * l.qty, 0) : sub;
      if (!base) return { ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0645\u0634 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u0633\u0644\u0629" };
      const v = Number(c.value) || 0;
      let discount;
      if (c.type === "bxgy") {
        const units = items.filter((l) => !(sc.products && sc.products.length || sc.types && sc.types.length) || (sc.products || []).includes(l.product_id) || (sc.types || []).includes(l.ptype)).flatMap((l) => Array(l.qty).fill(l.price || 0)).sort((x, y) => x - y);
        const per = (Number(c.buy_qty) || 1) + (Number(c.get_qty) || 1);
        let groups = Math.floor(units.length / per);
        if (Number(c.max_groups)) groups = Math.min(groups, Number(c.max_groups));
        if (!groups) return { ok: false, why: "\u0627\u0644\u0639\u0631\u0636 \u0645\u062D\u062A\u0627\u062C " + per + " \u0642\u0637\u0639 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" };
        discount = units.slice(0, groups * (Number(c.get_qty) || 1)).reduce((s, x) => s + x, 0);
      } else discount = c.type === "fixed" ? Math.min(base, v) : c.type === "shipping" ? 0 : Math.round(base * Math.min(100, v) / 100);
      if (Number(c.max_discount)) discount = Math.min(discount, Number(c.max_discount));
      return { ok: true, discount, freeShipping: !!c.free_shipping || c.type === "shipping" };
    }
    __name(couponCalc, "couponCalc");
    __name2(couponCalc, "couponCalc");
    async function handler(ctx) {
      const a = String(ctx.query.a || ""), m = ctx.method, b = ctx.body || {};
      if (!db.has()) return err(503, "no_db");
      await db.ensure();
      if (a === "catalog" && m === "GET") {
        const rows = await db.q("SELECT * FROM products WHERE NOT hidden AND NOT archived ORDER BY sort, id");
        const stock = await db.q("SELECT product_id, color, size, on_hand - reserved AS avail FROM variants WHERE tracked AND active");
        const byP = {};
        for (const s of stock) (byP[s.product_id] = byP[s.product_id] || []).push({ color: s.color, size: s.size, avail: Number(s.avail) });
        const products = rows.map(C.rowToProduct).map((p) => {
          const st = byP[p.id];
          if (st) {
            p.stock = st.map((x) => ({ color: x.color, size: x.size, out: x.avail <= 0 }));
            if (st.every((x) => x.avail <= 0)) p.soldOut = true;
          }
          delete p.archived;
          delete p.hidden;
          return p;
        });
        return ok({ products, at: Date.now() }, { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" });
      }
      if (a === "order" && m === "POST") {
        if (db.appEnv() === "production") {
          const live = await db.one("SELECT value FROM meta WHERE key = 'orders_live'");
          if (!live || live.value !== true) return err(503, "orders_disabled");
        }
        if (clean(b.idem, 60)) {
          const ex = await db.one("SELECT id, sub, discount, shipping, total FROM orders WHERE idem_key = $1", [clean(b.idem, 60)]);
          if (ex) return ok({ id: String(ex.id), sub: Number(ex.sub), discount: Number(ex.discount), shipping: db.num(ex.shipping), total: Number(ex.total), duplicate: true });
        }
        if (!await db.rate("order:" + ctx.ip, 8, 600)) return err(429, "too_many");
        const S = await C.config(ctx);
        const c = b.customer || {};
        const phone = clean(c.phone, 20).replace(/[\s-]/g, "");
        if (!clean(c.name, 80) || !/^01[0125]\d{8}$/.test(phone) || !clean(c.gov, 40) || !clean(c.addr, 300)) return err(400, "data");
        const ids = [...new Set((Array.isArray(b.items) ? b.items : []).map((l) => clean(l.id, 30)))];
        if (!ids.length) return err(400, "empty");
        const prods = (await db.q("SELECT * FROM products WHERE id = ANY($1::text[]) AND NOT archived", ["{" + ids.map((i) => '"' + i.replace(/"/g, "") + '"').join(",") + "}"])).map(C.rowToProduct);
        const items = [];
        for (const l of b.items.slice(0, 30)) {
          const p = prods.find((x) => x.id === l.id);
          if (!p || p.hidden) continue;
          if (p.soldOut) return err(409, "sold_out", { product: p.name });
          const color = clean(l.color, 40), size = p.freeSize ? "\u0641\u0631\u064A \u0633\u0627\u064A\u0632" : p.type === "\u0623\u0637\u0641\u0627\u0644\u064A" ? "" : clean(l.size, 40);
          const sku = C.skuOf(p.id, p.colors.length ? color : "", size);
          const v = await db.one("SELECT price FROM variants WHERE sku = $1", [sku]);
          const price = v && v.price != null ? Number(v.price) : p.price;
          items.push({ product_id: p.id, sku, ptype: p.type, name: p.name, code: p.code, image: p.image, color, size, age: clean(l.age, 20), qty: Math.max(1, Math.min(20, parseInt(l.qty, 10) || 1)), price });
        }
        if (!items.length) return err(400, "empty");
        for (const it of items) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO NOTHING", [it.sku, it.product_id, it.color, it.size]);
        const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0);
        const gov = (S.governorates || []).find((g) => g.name === clean(c.gov, 40) && g.active !== false);
        const city = gov && (gov.cities || []).find((x) => x.name === clean(c.city, 60));
        let shipping = city && city.fee !== "" && city.fee != null ? Number(city.fee) : gov && gov.fee !== "" && gov.fee != null ? Number(gov.fee) : null;
        if (S.freeShippingOver && sub >= Number(S.freeShippingOver)) shipping = 0;
        let discount = 0, coupon = "";
        if (b.coupon) {
          const code = clean(b.coupon, 30).toUpperCase();
          const cpRow = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
          const used = cpRow && cpRow.once_per_customer ? await db.one("SELECT 1 FROM orders WHERE coupon = $1 AND customer_phone = $2 AND status <> 'cancelled' LIMIT 1", [code, phone]) : null;
          const r = used ? { ok: false } : couponCalc(cpRow, items, sub);
          if (r.ok) {
            discount = r.discount;
            coupon = code;
            if (r.freeShipping) shipping = 0;
          }
        }
        const total = sub - discount + (shipping || 0);
        const payload = {
          idem: clean(b.idem, 60),
          channel: CHANNELS.includes(b.src) ? b.src : "website",
          coupon,
          sub,
          discount,
          shipping,
          total,
          has_ask: items.some((l) => l.price == null),
          items,
          customer: { name: clean(c.name, 80), phone, gov: clean(c.gov, 40), city: city ? city.name : "", addr: (city ? city.name + " \u2014 " : "") + clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) },
          src_detail: { utm: clean(b.utm, 200), ref: clean(b.ref, 200) },
          reserve_hours: Number(S.reserveHours) || 48
        };
        try {
          const r = (await db.one("SELECT place_order($1::jsonb) AS r", [payload])).r;
          const o = await db.one("SELECT id, sub, discount, shipping, total FROM orders WHERE id = $1", [r.id]);
          return ok({ id: String(o.id), sub: Number(o.sub), discount: Number(o.discount), shipping: db.num(o.shipping), total: Number(o.total), duplicate: r.duplicate });
        } catch (e) {
          const msg = String(e.message || e);
          if (msg.includes("OUT_OF_STOCK")) {
            const sku = msg.split("OUT_OF_STOCK:")[1];
            const it = items.find((x) => x.sku === sku.trim());
            return err(409, "out_of_stock", { product: it ? it.name + " " + [it.color, it.size].filter(Boolean).join(" ") : "" });
          }
          if (msg.includes("COUPON_EXHAUSTED")) return err(409, "coupon_exhausted");
          throw e;
        }
      }
      if (a === "wa" && m === "POST") {
        await db.q("UPDATE orders SET wa_opened_at = coalesce(wa_opened_at, now()) WHERE id = $1 AND right(customer_phone, 4) = $2", [parseInt(b.id, 10) || 0, clean(b.p4, 4)]);
        return ok();
      }
      if (a === "coupon" && m === "GET") {
        if (!await db.rate("cp:" + ctx.ip, 20, 600)) return ok({ ok: false, why: "\u0627\u0633\u062A\u0646\u064A \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628\u064A \u062A\u0627\u0646\u064A" });
        const code = clean(ctx.query.code, 30).toUpperCase();
        const cp = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
        if (!cp) return ok({ ok: false, why: "\u0627\u0644\u0643\u0648\u0628\u0648\u0646 \u062F\u0647 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
        let items = [];
        try {
          items = JSON.parse(ctx.query.items || "[]");
        } catch (e) {
        }
        items = items.slice(0, 30).map((l) => ({ product_id: clean(l.id, 30), ptype: clean(l.type, 30), price: Number(l.price) || 0, qty: parseInt(l.qty, 10) || 1 }));
        const sub = Number(ctx.query.sub) || items.reduce((s, l) => s + l.price * l.qty, 0);
        return ok({ ...couponCalc(cp, items, sub), code });
      }
      if (a === "reviews" && m === "GET") {
        const p = clean(ctx.query.p, 30);
        const rows = p ? await db.q("SELECT name, rating, text, created, verified, reply, product_id FROM reviews WHERE status = 'approved' AND product_id = $1 ORDER BY created DESC LIMIT 30", [p]) : await db.q("SELECT name, rating, text, created, verified, reply, product_id FROM reviews WHERE status = 'approved' ORDER BY created DESC LIMIT 12");
        return ok({ reviews: rows }, { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" });
      }
      if (a === "review" && m === "POST") {
        if (!await db.rate("rv:" + ctx.ip, 3, 3600)) return err(429, "too_many");
        const rating = Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5));
        if (!clean(b.name, 40) || clean(b.text, 600).length < 3) return err(400, "data");
        const phone = clean(b.phone, 20).replace(/[\s-]/g, ""), pid2 = clean(b.p, 30);
        const ver = phone ? await db.one("SELECT o.id FROM orders o JOIN order_items i ON i.order_id = o.id WHERE o.customer_phone = $1 AND o.status = 'delivered' AND i.product_id = $2 LIMIT 1", [phone, pid2]) : null;
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        await db.q("INSERT INTO reviews(id, product_id, name, phone, rating, text, verified, order_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)", [id, pid2, clean(b.name, 40), phone || null, rating, clean(b.text, 600), !!ver, ver ? ver.id : null]);
        return ok();
      }
      return err(404, "unknown");
    }
    __name(handler, "handler");
    __name2(handler, "handler");
    module.exports = vercel(handler);
    module.exports.handler = handler;
    module.exports.couponCalc = couponCalc;
  }
});
var import_shop;
var onRequest4;
var init_shop = __esm({
  "api/shop.js"() {
    init_functionsRoutes_0_39321127810135725();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    import_shop = __toESM(require_shop());
    init_cf();
    onRequest4 = cf(import_shop.default.handler);
  }
});
var routes;
var init_functionsRoutes_0_39321127810135725 = __esm({
  "../.wrangler/tmp/pages-oLxP5a/functionsRoutes-0.39321127810135725.mjs"() {
    init_data();
    init_gh();
    init_login();
    init_shop();
    routes = [
      {
        routePath: "/api/data",
        mountPath: "/api",
        method: "",
        middlewares: [],
        modules: [onRequest]
      },
      {
        routePath: "/api/gh",
        mountPath: "/api",
        method: "",
        middlewares: [],
        modules: [onRequest2]
      },
      {
        routePath: "/api/login",
        mountPath: "/api",
        method: "",
        middlewares: [],
        modules: [onRequest3]
      },
      {
        routePath: "/api/shop",
        mountPath: "/api",
        method: "",
        middlewares: [],
        modules: [onRequest4]
      }
    ];
  }
});
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod5 = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod5);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
__name2(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name2(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var drainBody = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
init_functionsRoutes_0_39321127810135725();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  static {
    __name(this, "___Facade_ScheduledController__");
  }
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name2(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name2((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name2((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// ../tools/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// ../tools/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError2(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-ivayNT/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = middleware_loader_entry_default;

// ../tools/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env2, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-ivayNT/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class ___Facade_ScheduledController__2 {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
/*! Bundled license information:

@neondatabase/serverless/index.js:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)
*/
//# sourceMappingURL=functionsWorker-0.7544515104486265.js.map
