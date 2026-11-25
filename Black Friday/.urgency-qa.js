const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const { spawn } = require("child_process");

const urgencyPath = path.resolve("black-friday-urgency-bar.html");
const pagePath = path.resolve("black-friday-offer-2.html");
const urgency = fs.readFileSync(urgencyPath, "utf8");
const page = fs.readFileSync(pagePath, "utf8");
const scripts = [...urgency.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
scripts.forEach((match) => new Function(match[1]));

const tempRoot = os.tmpdir();
const harnessPath = path.join(tempRoot, "bf-urgency-harness.html");
const screenshotPath = path.join(tempRoot, "bf-urgency-390.png");
const profilePath = path.join(tempRoot, "bf-urgency-profile");
fs.writeFileSync(harnessPath, `${urgency}\n${page}`);

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9241;
const browser = spawn(edge, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profilePath}`,
  "--no-first-run",
  "--disable-extensions",
  "--hide-scrollbars",
  pathToFileURL(harnessPath).href,
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function findPage() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json());
      const target = pages.find((candidate) => candidate.type === "page");
      if (target) return target;
    } catch (_) {}
    await wait(250);
  }
  throw new Error("Edge debugging endpoint did not become ready.");
}

async function run() {
  const target = await findPage();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let requestId = 0;

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const handlers = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) handlers.reject(new Error(message.error.message));
    else handlers.resolve(message.result);
  };

  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++requestId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });

  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
  await wait(1800);

  const audit = await send("Runtime.evaluate", {
    expression: `(async () => {
      document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
      const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const result = {};
      const read = () => ({
        text: document.getElementById("bfuText").textContent,
        fill: document.getElementById("bfuRoot").style.getPropertyValue("--bfu-fill"),
      });
      const visit = async (key, selector) => {
        const section = document.querySelector(selector);
        const y = section.getBoundingClientRect().top + scrollY - innerHeight * 0.4;
        scrollTo(0, Math.max(0, y));
        await pause(140);
        result[key] = read();
      };
      scrollTo(0, 0);
      await pause(140);
      result.hero = read();
      await visit("packages", "#packages");
      await visit("prizes", "#prizes");
      await visit("closer", "#bfCL");
      await visit("proof", 'section[aria-labelledby="bf-proof-t"]');
      await visit("faq", "#faq");
      scrollTo(0, document.documentElement.scrollHeight);
      await pause(180);
      result.bottom = read();
      result.viewport = [innerWidth, innerHeight];
      result.overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      result.ready = document.getElementById("bfuRoot").getAttribute("data-bfu-ready");
      const fill = document.querySelector(".bfuFill");
      result.fillMetrics = {
        rect: [fill.getBoundingClientRect().left, fill.getBoundingClientRect().top, fill.getBoundingClientRect().width, fill.getBoundingClientRect().height],
        width: getComputedStyle(fill).width,
        background: getComputedStyle(fill).backgroundImage,
        display: getComputedStyle(fill).display,
        opacity: getComputedStyle(fill).opacity,
        zIndex: getComputedStyle(fill).zIndex,
        stack: document.elementsFromPoint(20, 30).map((element) => element.className || element.tagName),
        variable: getComputedStyle(document.getElementById("bfuRoot")).getPropertyValue("--bfu-fill")
      };
      return result;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  });

  await send("Runtime.evaluate", { expression: "scrollTo(0, 0)" });
  await wait(120);
  const visual = await send("Runtime.evaluate", {
    expression: `(() => {
      const fill = document.querySelector(".bfuFill");
      const rect = fill.getBoundingClientRect();
      const style = getComputedStyle(fill);
      return {
        rect: [rect.left, rect.top, rect.width, rect.height],
        background: style.backgroundImage,
        opacity: style.opacity,
        display: style.display,
        zIndex: style.zIndex,
        stack: document.elementsFromPoint(20, 30).map((element) => element.className || element.tagName),
        copy: document.getElementById("bfuText").textContent,
        variable: getComputedStyle(document.getElementById("bfuRoot")).getPropertyValue("--bfu-fill")
      };
    })()`,
    returnByValue: true,
  });
  const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
  fs.writeFileSync(screenshotPath, Buffer.from(shot.data, "base64"));
  console.log(JSON.stringify({ syntax: "ok", states: audit.result.value, visual: visual.result.value, screenshotPath, profilePath, harnessPath }, null, 2));
  await send("Browser.close");
  socket.close();
}

run().catch((error) => {
  browser.kill();
  console.error(error);
  process.exitCode = 1;
});
