export const PUBLIC_ORIGIN = (process.env.CHANSHUI_PUBLIC_ORIGIN?.trim() || "https://chanshui.dev").replace(/\/$/, "");
export const PUBLIC_HOST = PUBLIC_ORIGIN.replace(/^https?:\/\//, "");

export function publicReportURL(id: string, signature?: string): string {
  const params = new URLSearchParams({ id });
  if (signature) params.set("verify", signature);
  return PUBLIC_ORIGIN + "/history?" + params.toString();
}
