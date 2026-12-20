import { test, expect } from "vitest";
import { hasDuplicate } from "../src/index.js";

test("returns false for an empty array", () => {
  expect(hasDuplicate([])).toBe(false);
  expect(hasDuplicate([1, 2, 3, 3])).toBe(true);
  expect(hasDuplicate([1, 2, 3, 4])).toBe(false);
  expect(hasDuplicate(["duplicate", "duplication", "duplicate", 4])).toBe(true);
});
test("returns true when a number appears more than once", () => {
  expect(hasDuplicate([1, 2, 3, 3])).toBe(true);
});
test("returns false when all numbers are unique", () => {
  expect(hasDuplicate([1, 2, 3, 4])).toBe(false);
});
test("returns true when a string appears more than once", () => {
  expect(hasDuplicate(["duplicate", "duplication", "duplicate", 4])).toBe(true);
});
