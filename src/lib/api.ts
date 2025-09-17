const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function getApiUrl(path: string): string {
  const trimmed = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${trimmed}`;
}
