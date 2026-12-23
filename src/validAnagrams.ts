export const isValidAnagram = (f: string, l: string): boolean => {
  if (f.length !== l.length) {
    return false;
  }
  const chCountMap = new Map<string, number>();

  for (let ch of f) {
    if (!chCountMap.has(ch)) {
      chCountMap.set(ch, 0);
    }

    const count = chCountMap.get(ch) ?? 0;

    chCountMap.set(ch, count + 1);
  }

  for (let ch of l) {
    if (!chCountMap.has(ch)) {
      return false;
    }

    const count = chCountMap.get(ch) ?? 0;

    if (count === 0) {
      return false;
    }

    chCountMap.set(ch, count - 1);
  }

  return true;
};
