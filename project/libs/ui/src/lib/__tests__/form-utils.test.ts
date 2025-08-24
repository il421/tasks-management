import { getIsFieldDirty } from "../form.utils";
import { describe, it, expect } from "vitest";

describe("getIsFieldDirty", () => {
  it("should return true if types are different", () => {
    expect(getIsFieldDirty("123", 123)).toBe(true);
    expect(getIsFieldDirty([], {})).toBe(true);
    expect(getIsFieldDirty(null, "null")).toBe(true);
  });

  it("should return false if primitives are equal", () => {
    expect(getIsFieldDirty("hello", "hello")).toBe(false);
    expect(getIsFieldDirty(42, 42)).toBe(false);
    expect(getIsFieldDirty(true, true)).toBe(false);
  });

  it("should return true if primitives are different", () => {
    expect(getIsFieldDirty("hello", "world")).toBe(true);
    expect(getIsFieldDirty(42, 24)).toBe(true);
    expect(getIsFieldDirty(true, false)).toBe(true);
  });

  it("should return false if arrays have the same values (order independent)", () => {
    expect(getIsFieldDirty([1, 2, 3], [3, 2, 1])).toBe(false);
    expect(getIsFieldDirty(["a", "b"], ["b", "a"])).toBe(false);
  });

  it("should return true if arrays have different lengths", () => {
    expect(getIsFieldDirty([1, 2], [1, 2, 3])).toBe(true);
    expect(getIsFieldDirty([], [1])).toBe(true);
  });

  it("should return true if arrays have same length but different values", () => {
    expect(getIsFieldDirty([1, 2, 3], [1, 2, 4])).toBe(true);
    expect(getIsFieldDirty(["a", "b"], ["a", "c"])).toBe(true);
  });

  it("should handle empty arrays correctly", () => {
    expect(getIsFieldDirty([], [])).toBe(false);
    expect(getIsFieldDirty([], [1])).toBe(true);
  });
});
