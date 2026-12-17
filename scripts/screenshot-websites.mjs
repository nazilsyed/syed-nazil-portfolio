// Takes fresh screenshots of the live websites shown in the "Websites" section.
// Usage: npm run screenshots   (uses the locally installed Chrome or Edge)
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SITES = [
  { name: "bluebay", url: "https://bluebay-iota.vercel.app/" },
  { name: "basebuilders", url: "https://basebuildersco.com" },
  { name: "cocomom", url: "https://cocomomcakes.ae/" },
  { name: "alphahealthkare", url: "https://alphahealthkare.com" },
];
const only = process.argv.slice(2);
const OUT = path.join(process.cwd(), "public/assets/websites");
const BROWSERS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const executablePath = BROWSERS.find((p) => fs.existsSync(p));
const MAX_HEIGHT = 7000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function settle(page) {
  // scroll through the page so lazy images / reveal animations load
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
  });
  await sleep(1500);
  // hide common cookie / chat widgets that would cover the shot
  await page.addStyleTag({
    content: `#cookie-law-info-bar,.cky-consent-container,.cookie-notice-container,#moove_gdpr_cookie_info_bar,.joinchat,[class*="whatsapp-float"]{display:none!important}`,
  });
}

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--hide-scrollbars"] });
for (const site of SITES.filter((s) => !only.length || only.includes(s.name))) {
  const page = await browser.newPage();
  try {
    // desktop: full page at 1440 wide
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await page.goto(site.url, { waitUntil: "networkidle2", timeout: 90000 });
    await settle(page);
    const full = await page.screenshot({ fullPage: true, type: "png" });
    const meta = await sharp(full).metadata();
    await sharp(full)
      .extract({ left: 0, top: 0, width: meta.width, height: Math.min(meta.height, MAX_HEIGHT) })
      .resize({ width: 1200 })
      .webp({ quality: 78 })
      .toFile(path.join(OUT, `${site.name}-desktop.webp`));

    // mobile: above the fold at 390x844
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.setUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    );
    await page.goto(site.url, { waitUntil: "networkidle2", timeout: 90000 });
    await settle(page);
    const mob = await page.screenshot({ type: "png" });
    await sharp(mob).resize({ width: 520 }).webp({ quality: 80 }).toFile(path.join(OUT, `${site.name}-mobile.webp`));
    console.log("ok", site.name, `${meta.width}x${meta.height}`);
  } catch (e) {
    console.error("FAILED", site.name, e.message);
  } finally {
    await page.close();
  }
}
await browser.close();
