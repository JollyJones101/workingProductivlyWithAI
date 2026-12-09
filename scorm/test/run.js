/*
 * Generieke test voor een SCORM-pakket van deze cursus.
 * Gebruik: node scorm/test/run.js <pad/naar/package>
 * Vereist jsdom: npm install jsdom (in scorm/test of een bovenliggende map).
 */
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const pkg = path.resolve(process.argv[2] || ".");
const html = fs.readFileSync(path.join(pkg, "index.html"), "utf8");

function makeAPI(store) {
  return {
    LMSInitialize: () => "true",
    LMSGetValue: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : ""),
    LMSSetValue: (k, v) => { store[k] = String(v); return "true"; },
    LMSCommit: () => "true",
    LMSFinish: () => "true",
    LMSGetLastError: () => "0",
    LMSGetErrorString: () => "",
    LMSGetDiagnostic: () => ""
  };
}

function load(store, useApi) {
  if (useApi === undefined) { useApi = true; }
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => {
    if (!/Not implemented/.test(e.message)) { errors.push(e.message); }
  });
  vc.on("error", (m) => errors.push(String(m)));
  const dom = new JSDOM(html, {
    url: "file://" + path.join(pkg, "index.html"),
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      if (useApi) { window.API = makeAPI(store); }
      window.scrollTo = () => {};
    }
  });
  return { dom, errors };
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fire = (el, type) => el.dispatchEvent(new el.ownerDocument.defaultView.Event(type, { bubbles: true }));

function answerItem(item) {
  const selfcheck = item.querySelector(".selfcheck input[type=checkbox]");
  if (selfcheck) {
    selfcheck.checked = true;
    fire(selfcheck, "change");
    return true;
  }
  const textarea = item.querySelector("textarea");
  const radios = Array.from(item.querySelectorAll("input[type=radio]"));
  const checks = Array.from(item.querySelectorAll("input[type=checkbox]"));
  const number = item.querySelector("input[type=number]");
  const btn = item.querySelector(".item-actions button");

  if (number) {
    for (let n = 0; n <= 10; n++) {
      number.value = String(n);
      btn.click();
      if (item.querySelector(".feedback.ok")) { return true; }
    }
    return false;
  }

  if (radios.length && textarea && btn) {
    for (const r of radios) {
      r.checked = true;
      fire(r, "change");
      textarea.value = "Omdat ik dit zelf kan controleren in de bron.";
      fire(textarea, "input");
      btn.click();
      if (item.querySelector(".feedback.ok")) { return true; }
    }
    return false;
  }

  if (radios.length && btn) {
    for (const r of radios) {
      r.checked = true;
      fire(r, "change");
      btn.click();
      if (item.querySelector(".feedback.ok")) { return true; }
    }
    return false;
  }

  if (checks.length && btn) {
    const n = checks.length;
    for (let mask = 1; mask < (1 << n); mask++) {
      checks.forEach((c, i) => { c.checked = !!(mask & (1 << i)); });
      btn.click();
      if (item.querySelector(".feedback.ok")) { return true; }
    }
    return false;
  }

  if (textarea) {
    textarea.value = "Dit is een voldoende lang antwoord voor de controle.";
    fire(textarea, "input");
    return true;
  }
  return true;
}

function answerStep(doc) {
  const items = Array.from(doc.querySelectorAll(".checkpoint .item"));
  return items.map(answerItem).every(Boolean);
}

function orderTexts(itemEl) {
  return Array.from(itemEl.querySelectorAll(".order-text")).map((el) => el.textContent);
}

function answerOrder(itemEl, item) {
  const expected = item.correct
    ? item.correct.map((idx) => item.items[idx])
    : item.items.slice();
  for (let target = 0; target < expected.length; target++) {
    let texts = orderTexts(itemEl);
    let idx = texts.indexOf(expected[target]);
    if (idx < 0) { return false; }
    while (idx > target) {
      const rows = Array.from(itemEl.querySelectorAll(".order-item"));
      const up = rows[idx].querySelector(".order-controls button");
      up.click();
      texts = orderTexts(itemEl);
      idx = texts.indexOf(expected[target]);
    }
  }
  const btn = itemEl.querySelector(".item-actions button");
  btn.click();
  return !!itemEl.querySelector(".feedback.ok");
}

function answerBonus(doc) {
  const bonus = doc.defaultView.COURSE.bonus;
  if (!bonus || !bonus.items || !bonus.items.length) { return true; }
  const els = Array.from(doc.querySelectorAll(".bonus-checkpoint .item"));
  if (els.length !== bonus.items.length) { return false; }
  for (let i = 0; i < bonus.items.length; i++) {
    const item = bonus.items[i];
    const el = els[i];
    if (item.type === "order") {
      if (!answerOrder(el, item)) { return false; }
    } else if (item.type === "match" || item.type === "bucket") {
      const selects = Array.from(el.querySelectorAll("select"));
      item.correct.forEach((value, index) => {
        selects[index].value = String(value);
        fire(selects[index], "change");
      });
      el.querySelector(".item-actions button").click();
      if (!el.querySelector(".feedback.ok")) { return false; }
    } else if (item.type === "single" || item.type === "multi" || item.type === "number" || item.type === "choiceReason") {
      if (!answerItem(el)) { return false; }
    }
  }
  return true;
}

async function run() {
  const store = {};
  const { dom, errors } = load(store, true);
  await new Promise((r) => dom.window.addEventListener("load", r));
  await wait(60);
  const doc = dom.window.document;
  const COURSE = dom.window.COURSE;
  if (!COURSE || !COURSE.steps) { throw new Error("COURSE niet geladen"); }
  const N = COURSE.steps.length;
  const log = [];
  function assert(cond, msg) {
    if (!cond) { throw new Error("FAIL: " + msg); }
    log.push("ok - " + msg);
  }

  assert(doc.querySelector("h1"), "intro titel zichtbaar");
  assert(doc.querySelector(".mission-card"), "missiekaart zichtbaar");
  assert(doc.getElementById("streakWrap"), "reeks-teller zichtbaar");
  assert(doc.getElementById("btnNext").textContent.includes("Start"), "startknop");
  doc.getElementById("btnNext").click();
  await wait(10);

  for (let step = 1; step <= N; step++) {
    const eyebrow = doc.querySelector(".eyebrow");
    assert(eyebrow && eyebrow.textContent.includes("Stap " + step), "bij stap " + step);
    if (doc.querySelector(".route-choice")) {
      const route = doc.querySelector(".route-choice input[type=radio]");
      route.checked = true;
      fire(route, "change");
      await wait(10);
    }
    assert(answerStep(doc), "items van stap " + step + " beantwoord");
    await wait(10);
    assert(!doc.getElementById("btnNext").disabled, "volgende actief na stap " + step);
    doc.getElementById("btnNext").click();
    await wait(10);
  }

  assert(doc.querySelector(".eyebrow").textContent.includes("Eindcontrole"), "eindcontrole bereikt");
  assert(doc.getElementById("btnNext").disabled, "voltooiing geblokkeerd voor eindcontrole");
  assert(answerStep(doc), "eindcontrole-items beantwoord");
  await wait(10);
  assert(doc.querySelector(".bonus-card"), "bonusmissie zichtbaar");
  assert(answerBonus(doc), "bonusmissie beantwoord");
  await wait(20);
  assert(doc.getElementById("bonusState").textContent.includes("Verslagen"), "baas verslagen");
  assert(!doc.getElementById("btnNext").disabled, "voltooien actief");
  doc.getElementById("btnNext").click();
  await wait(10);
  assert(doc.querySelector(".completion"), "voltooiingsscherm zichtbaar");
  assert(store["cmi.core.lesson_status"] === "completed", "LMS-status completed");

  const sd = JSON.parse(store["cmi.suspend_data"]);
  assert(sd.completed === true, "suspend_data completed");
  assert(Object.keys(sd.checkpoints).length >= N, "checkpoints bewaard");
  assert(typeof sd.xp === "number" && sd.xp > 0, "XP bewaard");
  assert(!store["cmi.suspend_data"].includes("Dit is een voldoende lang antwoord"), "vrije tekst niet in suspend_data");
  assert(!store["cmi.suspend_data"].includes("Omdat ik dit zelf kan controleren"), "reden niet in suspend_data");

  // Hervatten
  const store2 = Object.assign({}, store);
  store2["cmi.core.lesson_location"] = "2";
  const r2 = load(store2, true);
  await new Promise((r) => r2.dom.window.addEventListener("load", r));
  await wait(60);
  const doc2 = r2.dom.window.document;
  assert(doc2.querySelector(".eyebrow").textContent.includes("Stap 2"), "hervat op stap 2");
  assert(!doc2.getElementById("btnNext").disabled, "hervat met afgerond controlepunt");

  // Fout antwoord geeft feedback en herkansing
  const store3 = {};
  const r3 = load(store3, true);
  await new Promise((r) => r3.dom.window.addEventListener("load", r));
  await wait(60);
  const doc3 = r3.dom.window.document;
  doc3.getElementById("btnNext").click();
  await wait(10);
  const firstRadio = doc3.querySelector(".checkpoint .item input[type=radio]");
  if (firstRadio) {
    const item3 = firstRadio.closest(".item");
    const radios3 = item3.querySelectorAll("input[type=radio]");
    radios3[radios3.length - 1].checked = true;
    fire(radios3[radios3.length - 1], "change");
    item3.querySelector("button").click();
    assert(item3.querySelector(".feedback.no"), "fout antwoord geeft feedback");
    assert(!item3.querySelector("button").disabled, "herkansing mogelijk");
  }

  if (errors.length) { throw new Error("JS-fouten: " + errors.join(" | ")); }

  console.log(log.join("\n"));
  console.log("\nPASS — " + path.basename(pkg));
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
