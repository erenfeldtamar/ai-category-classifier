import { Classification } from "./types";

export async function classify(text: string): Promise<Classification> {
  const res = await fetch("/api/classify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "Classification failed");
  }

  return res.json();
}

export async function fetchHistory(): Promise<Classification[]> {
  const res = await fetch("/api/history");
  if (!res.ok) {
    throw new Error("Failed to load history");
  }
  return res.json();
}
