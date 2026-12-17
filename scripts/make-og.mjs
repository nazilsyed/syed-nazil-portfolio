// Renders public/og.png (1200x630 social preview) from the brand assets.
// Usage: npm run og
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const url = (p) => pathToFileURL(path.join(root, p)).href;
const BROWSERS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const html = `<!doctype html><html><head><style>
@font-face{font-family:Clash;src:url(${url("app/fonts/ClashDisplay-Semibold.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0B0612;color:#F5F3FA;font-family:Clash,sans-serif;overflow:hidden;position:relative}
.silk{position:absolute;inset:0;background:url(${url("public/assets/brand/purple-silk-background.webp")}) center/cover;opacity:.45}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#0B0612 0%,rgba(11,6,18,.85) 50%,rgba(11,6,18,.2) 100%)}
.waves{position:absolute;right:-120px;top:-60px;width:760px;opacity:.35;mix-blend-mode:screen}
.photo{position:absolute;right:70px;top:65px;width:400px;height:500px;border-radius:28px;overflow:hidden;border:1px solid rgba(255,255,255,.15);box-shadow:0 40px 80px -30px rgba(123,47,247,.7)}
.photo img{width:100%;height:100%;object-fit:cover}
.txt{position:absolute;left:72px;top:80px;width:640px}
.label{font-family:Arial,sans-serif;font-size:20px;color:#A99BBF;letter-spacing:.06em}
h1{font-size:84px;line-height:.95;letter-spacing:-.025em;margin-top:28px;font-weight:600}
em{font-family:Georgia,serif;font-style:italic;font-weight:400;color:#C6FF3D}
.kpi{position:absolute;left:72px;bottom:70px;display:flex;gap:44px}
.kpi b{display:block;font-size:46px;color:#C6FF3D;font-weight:600;letter-spacing:-.02em}
.kpi span{font-family:Arial,sans-serif;font-size:17px;color:#A99BBF}
</style></head><body>
<div class="silk"></div><div class="fade"></div>
<img class="waves" src="${url("public/assets/brand/neon-wave-lines.webp")}">
<div class="photo"><img src="${url("public/assets/brand/syed-nazil-portrait.webp")}"></div>
<div class="txt"><p class="label">[ SYED NAZIL · DIGITAL MARKETING STRATEGIST ]</p>
<h1>I turn ad spend<br>into <em>real leads.</em></h1></div>
<div class="kpi"><div><b>2,655</b><span>leads generated</span></div><div><b>₹5.3L+</b><span>ad spend managed</span></div><div><b>1M+</b><span>organic reach</span></div></div>
</body></html>`;
const tmp = path.join(root, "scripts", ".og.html");
fs.writeFileSync(tmp, html);
const browser = await puppeteer.launch({ executablePath: BROWSERS.find((p) => fs.existsSync(p)), headless: true, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og.png") });
await browser.close();
fs.unlinkSync(tmp);
console.log("wrote public/og.png");
