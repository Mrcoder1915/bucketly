import { test, expect } from "vitest";
import { isValidAnagram } from "../src/index.js";

test("return true if same length and have same letters", () => {
  expect(isValidAnagram("silent", "listen")).toBe(true);
});
test("return true with empty string", () => {
  expect(isValidAnagram("", "")).toBe(true);
});
test("return false if same length with different letters", () => {
  expect(isValidAnagram("aab", "bba")).toBe(false);
});
test("return false if different length", () => {
  expect(isValidAnagram("silents", "listen")).toBe(false);
});
test("return false for different case", () => {
  expect(isValidAnagram("Silent", "Listen")).toBe(false);
});
