/* Checks PadKit in the toys (served by the rig's toys server on :5181).
   For each toy: page loads with no errors, the pill says "No controller"; a fake
   Xbox pad turns it on; the View button opens the check; while it is open the
   toy sees no pads; View closes it. Saves a screenshot of each.
   Run: node _tests/padkit-check.js */
const path = require("path");
const puppeteer = require("C:/Users/chedo/Dropbox/claude/skills/site-status/node_modules/puppeteer-core");
const BASE = "http://localhost:5181/";
const TOYS = process.argv.length > 2 ? process.argv.slice(2) : ["nigiri-drop", "sushi-ladder", "look-test"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new",
    args: ["--mute-audio"] });
  let failed = false;
  for (const toy of TOYS) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewport({ width: 1100, height: 680, deviceScaleFactor: 1 });
    await page.goto(BASE + toy + "/?t=" + Date.now(), { waitUntil: "domcontentloaded" });
    await page.bringToFront();
    await wait(1500);
    const out = {};
    try {
      out.off = await page.$eval(".pk-pill", (e) => e.textContent);
      await page.evaluate(() => {
        const pad = window.__pad = { connected: true, id: "Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)",
          index: 0, mapping: "standard", axes: [0, 0, 0, 0], timestamp: 0,
          buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0, touched: false })) };
        // install UNDER the shield: PadKit kept the real function, so swap what it calls
        PadKit._get = () => [pad];
      });
      const tap = (i) => page.evaluate(async (i) => {
        const f = () => new Promise((r) => requestAnimationFrame(r));
        __pad.buttons[i].pressed = true; __pad.buttons[i].value = 1; await f(); await f(); await f();
        __pad.buttons[i].pressed = false; __pad.buttons[i].value = 0; await f(); await f(); await f();
      }, i);
      await wait(200);
      out.on = await page.$eval(".pk-pill", (e) => e.textContent + "|" + e.classList.contains("pk-on"));
      out.toySeesPad = await page.evaluate(() => [...navigator.getGamepads()].filter(Boolean).length);
      await page.screenshot({ path: path.join(__dirname, "pk-" + toy + ".png") });
      await tap(8);
      out.viewOpens = await page.evaluate(() => PadKit.isOpen);
      out.toySeesPadWhileOpen = await page.evaluate(() => [...navigator.getGamepads()].filter(Boolean).length);
      await page.screenshot({ path: path.join(__dirname, "pk-" + toy + "-check.png") });
      await tap(8);
      out.viewCloses = await page.evaluate(() => !PadKit.isOpen);
    } catch (e) { errors.push(String(e.message).split("\n")[0]); }
    const ok = !errors.length && out.off === "No controller" && out.on === "Controller|true" && out.toySeesPad === 1 &&
      out.viewOpens === true && out.toySeesPadWhileOpen === 0 && out.viewCloses === true;
    if (!ok) failed = true;
    console.log((ok ? "PASS" : "FAIL") + " — " + toy, JSON.stringify(out), errors.length ? "errors: " + errors.join(" | ") : "");
    await page.close();
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
