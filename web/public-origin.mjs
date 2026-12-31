export function readPublicOrigin() {
  const value = process.env.CHANSHUI_PUBLIC_ORIGIN?.trim() || "https://chanshui.dev";
  if (!/^https?:\/\/[^/?#]+\/?$/.test(value)) {
    throw new Error("CHANSHUI_PUBLIC_ORIGIN must be an HTTP(S) origin without a path, query, or fragment");
  }
  const origin = new URL(value);
  if (origin.username || origin.password || value.includes("@") || !origin.hostname || origin.pathname !== "/") {
    throw new Error("CHANSHUI_PUBLIC_ORIGIN must be an HTTP(S) origin without user info or a path");
  }
  return origin.origin;
}
