export const LOGIN_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export const isValidLogin = (s: string) => LOGIN_RE.test(s);

/** Accepts "name", "@name" or a pasted github.com/name link. */
export function normalizeLogin(raw: string) {
  return raw
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[\/?#].*$/, "");
}
