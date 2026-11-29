/* PadKit in Harvest Race (rig toys server on :5181). Harvest Race already uses the
   View button for "back", so here View must NOT open the check; the pause menu's
   "Controller check" item does. View closes it, and that closing press must not
   reach the game. Run: node _tests/padkit-harvest.js */
const path = require("path");
const puppeteer = require("C:/Users/chedo/Dropbox/claude/skills/site-status/node_modules/puppeteer-core");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--mute-audio"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  await page.goto("http://localhost:5181/harvest-race/?t=" + Date.now(), { waitUntil: "domcontentloaded" });
  await page.bringToFront();
  await wait(1500);
  const out = {};
  try {
    out.off = await page.$eval(".pk-pill", (e) => e.textContent);
    await page.evaluate(() => {
      const pad = window.__pad = { connected: true, id: "Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)",
        index: 0, mapping: "standard", axes: [0, 0, 0, 0], timestamp: 0,
        buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0, touched: false })) };
      PadKit._get = () => [pad];
    });
    const hold = (i, on) => page.evaluate((i, on) => { __pad.buttons[i].pressed = on; __pad.buttons[i].value = on ? 1 : 0; }, i, on);
    const frames = (n) => page.evaluate(async (n) => { for (let i = 0; i < n; i++) await new Promise((r) => requestAnimationFrame(r)); }, n);
    const tap = async (i) => { await hold(i, true); await frames(4); await hold(i, false); await frames(4); };
    await wait(300);
    out.on = await page.$eval(".pk-pill", (e) => e.textContent + "|" + e.classList.contains("pk-on"));
    await tap(0);                                                     // A joins
    await wait(200);
    out.joined = await page.evaluate(() => G.players.filter((p) => p.input.type === "pad").length);
    await page.screenshot({ path: path.join(__dirname, "pk-harvest-lobby.png") });
    await tap(8);                                                     // View: must not open the check here
    out.viewDoesNotOpen = await page.evaluate(() => !PadKit.isOpen);
    out.menuItem = await page.evaluate(() => pauseItems().some((i) => i.label === "Controller check"));
    const before = await page.evaluate(() => G.state);
    await page.evaluate(() => pauseItems().find((i) => i.label === "Controller check").act());
    await frames(3);
    out.menuOpens = await page.evaluate(() => PadKit.isOpen);
    out.gameSeesPadWhileOpen = await page.evaluate(() => [...navigator.getGamepads()].filter(Boolean).length);
    await hold(0, true); await frames(3);
    await page.screenshot({ path: path.join(__dirname, "pk-harvest-check.png") });
    await hold(0, false); await frames(3);
    await hold(8, true); await frames(4);                             // View closes it...
    out.viewCloses = await page.evaluate(() => !PadKit.isOpen);
    out.gameSeesPadWhileStillHeld = await page.evaluate(() => [...navigator.getGamepads()].filter(Boolean).length);
    await hold(8, false); await frames(4);
    out.gameSeesPadAfterRelease = await page.evaluate(() => [...navigator.getGamepads()].filter(Boolean).length);
    out.stateUnchanged = (await page.evaluate(() => G.state)) === before;   // ...and the game never saw that press
  } catch (e) { errors.push(String(e.message).split("\n")[0]); }
  const ok = !errors.length && out.off === "No controller" && out.on === "Controller|true" && out.joined === 1 &&
    out.viewDoesNotOpen && out.menuItem && out.menuOpens && out.gameSeesPadWhileOpen === 0 && out.viewCloses &&
    out.gameSeesPadWhileStillHeld === 0 && out.gameSeesPadAfterRelease === 1 && out.stateUnchanged;
  console.log((ok ? "PASS" : "FAIL") + " — harvest-race", JSON.stringify(out), errors.length ? "errors: " + errors.join(" | ") : "");
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
