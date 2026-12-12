import { cacheLife } from "next/cache";
import { SYLAR_FALLBACK_RATING } from "@/data";

/** Sylar's current blitz rating on Lichess, refreshed every hour or so. */
export async function getSylarRating(): Promise<number> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("https://lichess.org/api/user/sylarbot", { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return SYLAR_FALLBACK_RATING;
    const blitz = (await res.json())?.perfs?.blitz;
    return typeof blitz?.rating === "number" && !blitz.prov ? blitz.rating : SYLAR_FALLBACK_RATING;
  } catch {
    return SYLAR_FALLBACK_RATING;
  }
}
