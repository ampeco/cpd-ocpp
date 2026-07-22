let adapter = {
  runNew: (fn) => fn(),
  runAs: (traceId, fn) => fn(),
  current: () => undefined
};

export function setTraceContextAdapter (customAdapter) {
  adapter = customAdapter;
}

export function traceContext () {
  return adapter;
}
