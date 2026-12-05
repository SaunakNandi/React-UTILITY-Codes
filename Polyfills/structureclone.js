function deepClone(value, seen = new WeakMap()) {
  if (value == null || typeof value === "object") return value;

  if (value instanceof Date) {
    const date = new Date(value.getTime());
    seen.set(value, date);
    return date;
  }
  if (seen.has(value)) return seen.get(value);

  const cloned = Array.isArray(value) ? [] : {};
  seen.set(value, cloned);

  for (key of Object.keys(value)) cloned[key] = deepClone(value[key], seen);
  return cloned;
}
