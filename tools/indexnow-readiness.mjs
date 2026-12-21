// A sitemap can be byte-identical across multiple releases on the same UTC day, and a guide-only
// change need not touch the service worker. So, before any notice is sent, require the sitemap,
// the service-worker release identifier, the public verification key AND every page being
// submitted to be served exactly as this release built them.
//   pages: [{ url, body }]  the pages in the notice and their released bytes
export async function waitForPublishedRelease({ site, key, sitemap, worker, pages = [], attempts = 8, retryMs = 15000, readLive }) {
  const read = readLive || (async (url) => {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    return res.ok ? res.text() : "";
  });
  const get = async (url) => { try { return await read(url); } catch { return ""; } };
  for (let i = 0; i < attempts; i++) {
    const release = Date.now();
    const [liveSitemap, liveWorker, liveKey] = await Promise.all(["sitemap.xml", "sw.js", key + ".txt"].map((file) => get(`${site}${file}?v=${release}`)));
    let ready = liveSitemap === sitemap && liveWorker === worker && liveKey.trim() === key;
    if (ready && pages.length) {
      const live = await Promise.all(pages.map((p) => get(`${p.url}${p.url.includes("?") ? "&" : "?"}v=${release}`)));
      ready = live.every((body, n) => body === pages[n].body);
    }
    if (ready) return true;
    if (i < attempts - 1) await new Promise(resolve => setTimeout(resolve, retryMs));
  }
  return false;
}
