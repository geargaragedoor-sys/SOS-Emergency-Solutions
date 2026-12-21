// A sitemap can be byte-identical across multiple releases on the same UTC day.
// Wait for both the sitemap and the service-worker release identifier, plus the public verification key.
export async function waitForPublishedRelease({ site, key, sitemap, worker, attempts = 8, retryMs = 15000, readLive }) {
  const read = readLive || (async (url) => {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    return res.ok ? res.text() : "";
  });
  for (let i = 0; i < attempts; i++) {
    const release = Date.now();
    const [liveSitemap, liveWorker, liveKey] = await Promise.all(["sitemap.xml", "sw.js", key + ".txt"].map(async (file) => {
      try { return await read(`${site}${file}?v=${release}`); } catch { return ""; }
    }));
    if (liveSitemap === sitemap && liveWorker === worker && liveKey.trim() === key) return true;
    if (i < attempts - 1) await new Promise(resolve => setTimeout(resolve, retryMs));
  }
  return false;
}
