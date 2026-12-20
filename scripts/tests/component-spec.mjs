// Model WeChat's behavior composition: observers/lifetimes compose, methods override.
export function composeSpec(spec) {
  const layers = [
    ...(spec.behaviors ?? []).filter(Boolean).map(composeSpec),
    spec,
  ];
  const result = {
    properties: {},
    data: {},
    methods: {},
    observers: {},
    lifetimes: {},
  };
  for (const layer of layers) {
    for (const key of ["properties", "data", "methods"])
      Object.assign(result[key], layer[key]);
    for (const key of ["observers", "lifetimes"]) {
      for (const [name, fn] of Object.entries(layer[key] ?? {})) {
        const previous = result[key][name];
        result[key][name] = previous
          ? function (...args) {
              previous.apply(this, args);
              fn.apply(this, args);
            }
          : fn;
      }
    }
  }
  return { ...spec, ...result };
}
