// Renders app icons, splash screens and the Play Store feature graphic from the brand SVGs.
// Usage (repository root): node tools/make-app-assets.cjs   (needs Playwright + Chromium, see tools/qa/README.md)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const path = require("path");
const R = path.resolve(__dirname, "..");
const svg = (f) => fs.readFileSync(path.join(R, f), "utf8");
const ICON = svg("assets/icons/app-icon.svg"), FG = svg("assets/icons/app-icon-foreground.svg"), LOGO = svg("assets/logo.svg");
const NAVY = "#0b2a5b";
const box = (inner, w, h, bg) => `<html><body style="margin:0;width:${w}px;height:${h}px;background:${bg || "transparent"};display:flex;align-items:center;justify-content:center;overflow:hidden">${inner}</body></html>`;
const sized = (s, w, h) => s.replace("<svg ", `<svg width="${w}" height="${h}" `);
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage();
  async function shot(out, html, w, h, transparent) {
    await p.setViewportSize({ width: w, height: h });
    const tmp = path.join(require("os").tmpdir(), "sos-asset.html");
    fs.writeFileSync(tmp, html);
    await p.goto("file://" + tmp);
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
    fs.mkdirSync(path.dirname(path.join(R, out)), { recursive: true });
    await p.screenshot({ path: path.join(R, out), omitBackground: !!transparent, clip: { x: 0, y: 0, width: w, height: h } });
  }
  // Web and stores
  for (const [out, n] of [["assets/icons/icon-1024.png", 1024], ["assets/icons/icon-512.png", 512], ["assets/icons/icon-192.png", 192], ["assets/icons/apple-touch-icon.png", 180]]) await shot(out, box(sized(ICON, n, n), n, n), n, n);
  for (const n of [192, 512]) await shot(`assets/icons/maskable-${n}.png`, box(sized(FG, n, n), n, n, NAVY), n, n);
  // Android launcher icons (legacy square/round) and adaptive foreground
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  const RES = "app/android/app/src/main/res";
  for (const [d, k] of Object.entries(dens)) {
    const n = Math.round(48 * k), f = Math.round(108 * k);
    await shot(`${RES}/mipmap-${d}/ic_launcher.png`, box(sized(ICON, n, n), n, n), n, n);
    await shot(`${RES}/mipmap-${d}/ic_launcher_round.png`, box(`<div style="width:${n}px;height:${n}px;border-radius:50%;overflow:hidden">${sized(ICON, n, n)}</div>`, n, n), n, n, true);
    await shot(`${RES}/mipmap-${d}/ic_launcher_foreground.png`, box(sized(FG, f, f), f, f), f, f, true);
  }
  // Android splash (portrait and landscape drawables Capacitor generated)
  for (const dir of fs.readdirSync(path.join(R, RES)).filter((x) => /^drawable(-port|-land)?(-\w+dpi)?$/.test(x))) {
    const file = path.join(R, RES, dir, "splash.png");
    if (!fs.existsSync(file)) continue;
    const { w, h } = await p.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); return { w: i.naturalWidth, h: i.naturalHeight }; }, "data:image/png;base64," + fs.readFileSync(file).toString("base64"));
    const lw = Math.round(Math.min(w, h) * 0.55);
    await shot(path.relative(R, file), box(sized(LOGO, lw, Math.round(lw * 84 / 235)), w, h, NAVY), w, h);
  }
  // iOS app icon and splash
  await shot("app/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png", box(sized(ICON, 1024, 1024), 1024, 1024), 1024, 1024);
  const splashDir = path.join(R, "app/ios/App/App/Assets.xcassets/Splash.imageset");
  if (fs.existsSync(splashDir)) for (const f of fs.readdirSync(splashDir).filter((x) => x.endsWith(".png"))) await shot(path.relative(R, path.join(splashDir, f)), box(sized(LOGO, 1300, Math.round(1300 * 84 / 235)), 2732, 2732, NAVY), 2732, 2732);
  // Google Play feature graphic 1024x500
  await shot("store/graphics/play-feature-graphic.png", `<html><body style="margin:0;width:1024px;height:500px;overflow:hidden;font-family:'Fira Sans',sans-serif;background:#0b2a5b;color:#fff;position:relative"><img src="file://${R}/assets/photos/hero.webp" style="position:absolute;right:0;top:0;height:500px;width:640px;object-fit:cover;object-position:70% 55%"><div style="position:absolute;inset:0;background:linear-gradient(90deg,#081e46 0%,#0b2a5b 42%,rgba(11,42,91,0.55) 58%,rgba(11,42,91,0) 72%)"></div>
    <style>@font-face{font-family:'Fira Sans';font-weight:700;src:url('file://${R}/assets/fonts/fira-sans-latin-700-normal.woff2')}@font-face{font-family:'Fira Sans';font-weight:500;src:url('file://${R}/assets/fonts/fira-sans-latin-500-normal.woff2')}</style>
    <div style="position:absolute;left:56px;top:70px;width:560px">${sized(LOGO, 300, 107)}
    <div style="font-size:46px;font-weight:700;line-height:1.08;margin-top:26px">Practical emergency preparedness for real life</div>
    <div style="font-size:24px;font-weight:500;margin-top:16px;color:#dbe5f6">Free checklists and plans. Saved on your device. Works offline.</div></div></body></html>`, 1024, 500);
  await b.close();
  console.log("app assets written");
})();
