// Opens each site in your installed Chrome. Wait until it has fully loaded, then press Enter.
// Run all: node scripts/shots.mjs    Run some: node scripts/shots.mjs adeeva.com adeevainfo.com
import { chromium } from "playwright";
import { createInterface } from "node:readline/promises";
const all = ["adeeva.com", "adeevainfo.com", "bodhihealth.com", "bridgestudio.in", "richrapper.com", "thestorycabin.com", "gim-academy.com", "meschinohealth.com"];
const sites = process.argv.length > 2 ? process.argv.slice(2) : all;
const rl = createInterface({ input: process.stdin, output: process.stdout });
const browser = await chromium.launch({ channel: "chrome", headless: false });
const page = await browser.newPage({ viewport: { width: 1350, height: 900 } });
for (const d of sites) {
  await page.goto(`https://${d}/`, { timeout: 0, waitUntil: "domcontentloaded" }).catch(e => console.log(e.message));
  await rl.question(`${d}: page ready? Close popups, then press Enter `);
  await page.screenshot({ path: `public/projects/${d.split(".")[0]}.jpg`, type: "jpeg", quality: 85 });
}
await browser.close();
rl.close();
