"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.setTraceContextAdapter = setTraceContextAdapter;
exports.traceContext = traceContext;
var adapter = {
  runNew: function runNew(fn) {
    return fn();
  },
  runAs: function runAs(traceId, fn) {
    return fn();
  },
  current: function current() {
    return undefined;
  }
};

function setTraceContextAdapter(customAdapter) {
  adapter = customAdapter;
}

function traceContext() {
  return adapter;
}
//# sourceMappingURL=traceContext.js.map