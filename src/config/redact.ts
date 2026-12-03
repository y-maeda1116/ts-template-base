export const REDACTED = "[REDACTED]";

/**
 * 設定オブジェクトの値をすべて伏せ字にしたコピーを返す。
 * ログにはキー名の有無だけを出し、値（トークンや API キー）は出さない。
 * 空文字は未設定と区別できるよう、そのまま空文字として残す。
 */
export function redact<T extends Record<string, unknown>>(obj: T): Record<keyof T, string> {
  const entries = Object.entries(obj).map(([key, value]) => [
    key,
    value === "" || value === undefined || value === null ? "" : REDACTED,
  ]);
  return Object.fromEntries(entries) as Record<keyof T, string>;
}
