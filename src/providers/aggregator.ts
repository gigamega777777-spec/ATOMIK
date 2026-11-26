import type { MusicProvider } from "./MusicProvider";
import type { Track, SearchOpts } from "../types/music";

export const providers: MusicProvider[] = [];

export function registerProvider(p: MusicProvider) { providers.push(p); }

export async function aggregateSearch(opts: SearchOpts, timeoutMs = 8000) {
  const results = await Promise.allSettled(
    providers.map((p) =>
      Promise.race([
        p.search(opts),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), timeoutMs)),
      ])
    )
  );
  const all: Track[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") all.push(...(r.value as any).items);
  }
  // dedup by normalized artist+title
  const seen = new Set<string>();
  const deduped: Track[] = [];
  for (const t of all) {
    const key = (t.artist + "|" + t.title).toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(t);
  }
  return deduped;
}
