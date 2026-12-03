import { describe, it, expect } from "vitest";
import { redact, REDACTED } from "./redact.js";

describe("redact", () => {
  it("すべての値を伏せ字にし、キー名は残す", () => {
    const result = redact({
      DISCORD_TOKEN: "secret-token",
      DEEPL_AUTH_KEY: "secret-key",
    });
    expect(result).toEqual({
      DISCORD_TOKEN: REDACTED,
      DEEPL_AUTH_KEY: REDACTED,
    });
  });

  it("元の秘密値が結果の文字列表現に含まれない", () => {
    const result = redact({ DISCORD_TOKEN: "secret-token" });
    expect(JSON.stringify(result)).not.toContain("secret-token");
  });

  it("空の値は空文字のまま返す", () => {
    expect(redact({ A: "", B: undefined })).toEqual({ A: "", B: "" });
  });

  it("元のオブジェクトを変更しない", () => {
    const input = { DISCORD_TOKEN: "secret-token" };
    redact(input);
    expect(input.DISCORD_TOKEN).toBe("secret-token");
  });
});
