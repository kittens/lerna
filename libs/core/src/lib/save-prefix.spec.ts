import { getSavePrefix } from "./save-prefix";

describe("getSavePrefix", () => {
  it("defaults to a caret", () => {
    expect(getSavePrefix({})).toBe("^");
  });

  it("returns an empty prefix for exact", () => {
    expect(getSavePrefix({ exact: true })).toBe("");
  });

  it.each(["^", "~", ""])("accepts %j", (savePrefix) => {
    expect(getSavePrefix({ savePrefix })).toBe(savePrefix);
  });

  it("prefers exact over savePrefix", () => {
    expect(getSavePrefix({ exact: true, savePrefix: "~" })).toBe("");
  });

  it.each([">=", "~1", "*", "/home/user"])("throws for %j", (savePrefix) => {
    expect(() => getSavePrefix({ savePrefix })).toThrow(
      `Invalid --save-prefix ${JSON.stringify(savePrefix)}. Use "^", "~" or "" (exact).`
    );
  });
});
