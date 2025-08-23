export const getIsFieldDirty = (prev: unknown, value: unknown) => {
  if (typeof prev !== typeof value) {
    return true;
  }

  if (Array.isArray(prev) && Array.isArray(value)) {
    return (
      prev.length !== value.length || !prev.every((v) => value.includes(v))
    );
  }
  return value !== prev;
};
