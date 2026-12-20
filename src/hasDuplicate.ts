export const hasDuplicate = <T>(arr: T[]): boolean => {
  const set = new Set<T>();

  for (let a of arr) {
    if (set.has(a)) {
      return true;
    }

    set.add(a);
  }

  return false;
};
