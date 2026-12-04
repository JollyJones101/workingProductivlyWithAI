/*
 * Generieke SCORM 1.2-motor voor de cursus Productief werken met AI.
 * De inhoud staat in content.js als window.COURSE.
 * Geen externe scripts, geen AI-API.
 */
(function () {
  "use strict";

  var COURSE = null;
  var TOTAL_STEPS = 0;
  var FINAL_SCREEN = 0;
  var LOCAL_KEY = "scorm.localAnswers";
  var commitTimer = null;
  var toastTimer = null;

  var state = {
    screen: 0,
    maxReached: 0,
    route: null,
    checkpoints: {},
    answers: {},
    attempts: {},
    completed: false,
    xp: 0,
    badges: {},
    awarded: {}
  };

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function copyBlock(text) {
    return (
      '<div class="copy-block">' +
      '<button type="button" class="copy-btn" data-copy>Kopieer</button>' +
      "<pre><code>" + escapeHtml(text) + "</code></pre>" +
      "</div>"
    );
  }

  function fig(svg, caption) {
    return (
      '<figure class="diagram-figure">' + svg +
      (caption ? "<figcaption>" + caption + "</figcaption>" : "") +
      "</figure>"
    );
  }

  window.SCORM_UI = {
    escapeHtml: escapeHtml,
    copyBlock: copyBlock,
    fig: fig
  };

  /* ------------------------------------------------------------------ */
  /* Gamification                                                       */
  /* ------------------------------------------------------------------ */

  function stepXp(step) {
    if (step === FINAL_SCREEN) {
      return typeof COURSE.final.xp === "number" ? COURSE.final.xp : 50;
    }
    var c = COURSE.steps[step - 1];
    return c && typeof c.xp === "number" ? c.xp : 10;
  }

  function totalXp() {
    var sum = 0;
    for (var i = 1; i <= TOTAL_STEPS; i++) { sum += stepXp(i); }
    sum += stepXp(FINAL_SCREEN);
    return sum || 1;
  }

  function levelFor(xp) {
    var pct = xp / totalXp();
    if (pct >= 1) { return "Meester"; }
    if (pct >= 0.75) { return "Controleur"; }
    if (pct >= 0.5) { return "Bouwer"; }
    if (pct >= 0.25) { return "Verkenner"; }
    return "Starter";
  }

  function showToast(text, badge) {
    var el = document.getElementById("toast");
    if (!el) { return; }
    el.innerHTML =
      (badge && badge.icon ? '<span class="toast-icon" aria-hidden="true">' + badge.icon + "</span>" : "") +
      "<span>" + text + "</span>";
    el.classList.add("show");
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3400);
  }

  function award(step) {
    if (state.awarded[step]) { return; }
    var c = step === FINAL_SCREEN ? COURSE.final : COURSE.steps[step - 1];
    var xp = stepXp(step);
    state.awarded[step] = true;
    state.xp += xp;
    var parts = ["+" + xp + " XP"];
    if (c.badge && c.badge.id) {
      state.badges[c.badge.id] = true;
      parts.push("Badge: " + c.badge.label);
    }
    showToast(parts.join(" · "), c.badge);
    renderGamification();
  }

  function renderGamification() {
    var xpValue = document.getElementById("xpValue");
    var xpLevel = document.getElementById("xpLevel");
    if (xpValue) { xpValue.textContent = state.xp + " XP"; }
    if (xpLevel) { xpLevel.textContent = levelFor(state.xp); }
    renderBadges();
  }

  function renderBadges() {
    var box = document.getElementById("badgePanel");
    if (!box) { return; }
    var items = [];
    COURSE.steps.forEach(function (s) {
      if (s.badge && s.badge.id) { items.push(s.badge); }
    });
    if (COURSE.final.badge && COURSE.final.badge.id) { items.push(COURSE.final.badge); }
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = "<h2>Badges</h2>";
    items.forEach(function (b) {
      var unlocked = !!state.badges[b.id];
      var div = document.createElement("div");
      div.className = "badge" + (unlocked ? " unlocked" : " locked");
      div.innerHTML =
        '<span class="badge-icon" aria-hidden="true">' + (b.icon || "★") + "</span>" +
        '<span class="badge-label">' + b.label + "</span>" +
        '<span class="badge-state">' + (unlocked ? "behaald" : "vergrendeld") + "</span>";
      box.appendChild(div);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Opslag                                                             */
  /* ------------------------------------------------------------------ */

  function saveLocalAnswers() {
    try {
      var local = {};
      Object.keys(state.answers).forEach(function (k) {
        var a = state.answers[k];
        if (typeof a === "string") {
          local[k] = a;
        } else if (a && typeof a.reason === "string") {
          local[k] = { reason: a.reason };
        }
      });
      window.localStorage.setItem(LOCAL_KEY, JSON.stringify(local));
    } catch (e) { /* localStorage kan geblokkeerd zijn */ }
  }

  function loadLocalAnswers() {
    try {
      var raw = window.localStorage.getItem(LOCAL_KEY);
      if (!raw) { return; }
      var local = JSON.parse(raw);
      Object.keys(local).forEach(function (k) {
        var v = local[k];
        if (typeof v === "string") {
          state.answers[k] = v;
        } else if (v && typeof v.reason === "string") {
          var a = state.answers[k];
          if (a && typeof a === "object") { a.reason = v.reason; }
          else { state.answers[k] = { reason: v.reason }; }
        }
      });
    } catch (e) { /* localStorage kan geblokkeerd zijn */ }
  }

  // Vrije tekst verlaat het toestel niet: alleen een vlag gaat naar het LMS.
  function sanitizeAnswers() {
    var out = {};
    Object.keys(state.answers).forEach(function (k) {
      var a = state.answers[k];
      if (typeof a === "string") {
        out[k] = { satisfied: a.trim().length > 0 };
      } else if (a && typeof a === "object" && typeof a.reason === "string") {
        out[k] = {
          choice: a.choice,
          correct: a.correct,
          hasReason: a.reason.trim().length > 0
        };
      } else {
        out[k] = a;
      }
    });
    return out;
  }

  function saveState(commitNow) {
    saveLocalAnswers();
    Scorm.set("cmi.core.lesson_location", String(state.screen));
    Scorm.set(
      "cmi.suspend_data",
      JSON.stringify({
        screen: state.screen,
        maxReached: state.maxReached,
        route: state.route,
        checkpoints: state.checkpoints,
        answers: sanitizeAnswers(),
        attempts: state.attempts,
        completed: state.completed,
        xp: state.xp,
        badges: state.badges,
        awarded: state.awarded
      })
    );
    if (commitNow) {
      if (commitTimer) { clearTimeout(commitTimer); commitTimer = null; }
      Scorm.commit();
    } else {
      if (commitTimer) { clearTimeout(commitTimer); }
      commitTimer = setTimeout(function () { Scorm.commit(); }, 500);
    }
  }

  function loadState() {
    var raw = Scorm.get("cmi.suspend_data");
    if (raw) {
      try {
        var d = JSON.parse(raw);
        if (d && typeof d === "object") {
          if (typeof d.screen === "number") { state.screen = d.screen; }
          if (typeof d.maxReached === "number") { state.maxReached = d.maxReached; }
          if (d.route === "chat" || d.route === "offline") { state.route = d.route; }
          if (d.checkpoints && typeof d.checkpoints === "object") { state.checkpoints = d.checkpoints; }
          if (d.answers && typeof d.answers === "object") { state.answers = d.answers; }
          if (d.attempts && typeof d.attempts === "object") { state.attempts = d.attempts; }
          state.completed = !!d.completed;
          if (typeof d.xp === "number") { state.xp = d.xp; }
          if (d.badges && typeof d.badges === "object") { state.badges = d.badges; }
          if (d.awarded && typeof d.awarded === "object") { state.awarded = d.awarded; }
        }
      } catch (e) { /* ongeldige suspend_data negeren */ }
    }
    var loc = Scorm.get("cmi.core.lesson_location");
    if (loc !== "" && !isNaN(parseInt(loc, 10))) {
      var s = parseInt(loc, 10);
      if (s >= 0 && s <= FINAL_SCREEN) { state.screen = s; }
    }
    if (state.screen > state.maxReached) { state.maxReached = state.screen; }
  }

  /* ------------------------------------------------------------------ */
  /* Controlepunten                                                     */
  /* ------------------------------------------------------------------ */

  function itemSatisfied(item, key) {
    var a = state.answers[key];
    switch (item.type) {
      case "selfcheck":
        return a === true;
      case "text":
        return (
          (typeof a === "string" && a.trim().length >= (item.min || 1)) ||
          !!(a && a.satisfied === true)
        );
      case "single":
      case "multi":
      case "number":
        return !!(a && a.correct);
      case "choiceReason":
        return !!(
          a &&
          a.correct &&
          (a.hasReason === true || (a.reason && a.reason.trim().length > 0))
        );
      default:
        return true;
    }
  }

  function contentFor(step) {
    return step === FINAL_SCREEN ? COURSE.final : COURSE.steps[step - 1];
  }

  function isStepComplete(step) {
    var c = contentFor(step);
    if (!c || !c.items) { return true; }
    if (c.requiresRoute && !state.route) { return false; }
    for (var i = 0; i < c.items.length; i++) {
      if (!itemSatisfied(c.items[i], "s" + step + "i" + i)) { return false; }
    }
    return true;
  }

  function isFinalComplete() {
    return isStepComplete(FINAL_SCREEN);
  }

  function allStepsComplete() {
    for (var s = 1; s <= TOTAL_STEPS; s++) {
      if (!isStepComplete(s)) { return false; }
    }
    return true;
  }

  function updateCheckpoint(step) {
    var done = isStepComplete(step);
    state.checkpoints[step] = done;
    if (done) { award(step); }
    var badge = document.getElementById("cpState");
    if (badge) {
      badge.textContent = done ? "Afgerond" : "Nog niet afgerond";
      badge.classList.toggle("done", done);
    }
    saveState();
    updateProgress();
    updateNavButtons();
    updateNavStatus();
  }

  function maybeRevealSolution(step) {
    var c = contentFor(step);
    if (!c || !c.solution) { return; }
    var keys = [];
    c.items.forEach(function (it, i) {
      if (it.type === "single" || it.type === "multi" || it.type === "number") {
        keys.push("s" + step + "i" + i);
      }
    });
    var allAttempted = keys.every(function (k) { return (state.attempts[k] || 0) >= 1; });
    var el = document.getElementById("solutionStep" + step);
    if (el && allAttempted) { el.hidden = false; }
  }

  /* ------------------------------------------------------------------ */
  /* Item-rendering                                                     */
  /* ------------------------------------------------------------------ */

  function showFeedback(slot, ok, text) {
    slot.innerHTML =
      '<div class="feedback ' + (ok ? "ok" : "no") + '">' +
      '<span class="fb-title">' + (ok ? "Goed" : "Nog niet") + "</span>" +
      text +
      "</div>";
  }

  function renderItem(item, key, step) {
    var wrap = document.createElement("div");
    wrap.className = "item";
    var stored = state.answers[key];

    if (item.type === "selfcheck") {
      var lbl = document.createElement("label");
      lbl.className = "selfcheck";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = stored === true;
      var span = document.createElement("span");
      span.innerHTML = '<span class="tag">Zelfcontrole</span><br>' + item.text;
      lbl.appendChild(cb);
      lbl.appendChild(span);
      cb.addEventListener("change", function () {
        state.answers[key] = cb.checked;
        saveState();
        updateCheckpoint(step);
      });
      wrap.appendChild(lbl);
      return wrap;
    }

    if (item.type === "text") {
      var q = document.createElement("p");
      q.className = "item-q";
      q.textContent = item.q;
      wrap.appendChild(q);
      var ta = document.createElement("textarea");
      ta.placeholder = item.placeholder || "";
      ta.value = typeof stored === "string" ? stored : "";
      ta.setAttribute("aria-label", item.q);
      var help = document.createElement("p");
      help.className = "field-help";
      help.textContent = "Dit antwoord blijft op je eigen toestel en gaat niet naar het LMS.";
      var status = document.createElement("p");
      status.className = "field-help";
      status.setAttribute("aria-live", "polite");
      function updText() {
        state.answers[key] = ta.value;
        var ok = ta.value.trim().length >= (item.min || 1);
        status.textContent = ok ? "✔ Genoteerd." : "";
        saveState();
        updateCheckpoint(step);
      }
      ta.addEventListener("input", updText);
      if (
        (typeof stored === "string" && stored.trim().length >= (item.min || 1)) ||
        (stored && stored.satisfied === true)
      ) {
        status.textContent = "✔ Genoteerd.";
      }
      wrap.appendChild(ta);
      wrap.appendChild(help);
      wrap.appendChild(status);
      return wrap;
    }

    if (item.type === "single" || item.type === "multi") {
      var q2 = document.createElement("p");
      q2.className = "item-q";
      q2.textContent = item.q;
      wrap.appendChild(q2);

      var opts = document.createElement("div");
      var inputs = [];
      item.options.forEach(function (opt, idx) {
        var label = document.createElement("label");
        label.className = "option";
        var inp = document.createElement("input");
        inp.type = item.type === "single" ? "radio" : "checkbox";
        inp.name = key;
        inp.value = String(idx);
        var txt = document.createElement("span");
        txt.textContent = opt;
        label.appendChild(inp);
        label.appendChild(txt);
        opts.appendChild(label);
        inputs.push({ input: inp, label: label });
      });
      wrap.appendChild(opts);

      var actions = document.createElement("div");
      actions.className = "item-actions";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-small btn-primary";
      btn.textContent = "Controleer antwoord";
      actions.appendChild(btn);
      wrap.appendChild(actions);

      var slot = document.createElement("div");
      slot.setAttribute("aria-live", "polite");
      wrap.appendChild(slot);

      function markCorrect() {
        inputs.forEach(function (o, i) {
          o.label.classList.remove("correct", "incorrect");
          if (item.type === "single") {
            if (i === item.correct) { o.label.classList.add("correct"); }
          } else if (item.correct.indexOf(i) !== -1) {
            o.label.classList.add("correct");
          }
        });
      }

      function applyLock() {
        inputs.forEach(function (o) { o.input.disabled = true; });
        btn.disabled = true;
      }

      if (stored) {
        if (item.type === "single" && typeof stored.value === "number" && inputs[stored.value]) {
          inputs[stored.value].input.checked = true;
        }
        if (item.type === "multi" && Array.isArray(stored.value)) {
          stored.value.forEach(function (v) { if (inputs[v]) { inputs[v].input.checked = true; } });
        }
        if (stored.correct) {
          markCorrect();
          showFeedback(slot, true, item.ok);
          applyLock();
        }
      }

      btn.addEventListener("click", function () {
        var selected = [];
        inputs.forEach(function (o, i) { if (o.input.checked) { selected.push(i); } });
        if (selected.length === 0) {
          showFeedback(slot, false, "Kies eerst een antwoord.");
          return;
        }
        state.attempts[key] = (state.attempts[key] || 0) + 1;
        var correct;
        if (item.type === "single") {
          correct = selected.length === 1 && selected[0] === item.correct;
        } else {
          var a = selected.slice().sort().join(",");
          var b = item.correct.slice().sort().join(",");
          correct = a === b;
        }
        state.answers[key] = {
          value: item.type === "single" ? selected[0] : selected,
          correct: correct
        };
        inputs.forEach(function (o) { o.label.classList.remove("correct", "incorrect"); });
        if (correct) {
          markCorrect();
          showFeedback(slot, true, item.ok);
          applyLock();
        } else {
          selected.forEach(function (i) { inputs[i].label.classList.add("incorrect"); });
          showFeedback(slot, false, item.no);
        }
        saveState();
        updateCheckpoint(step);
        maybeRevealSolution(step);
      });

      return wrap;
    }

    if (item.type === "number") {
      var q3 = document.createElement("p");
      q3.className = "item-q";
      q3.textContent = item.q;
      wrap.appendChild(q3);
      var num = document.createElement("input");
      num.type = "number";
      num.inputMode = "numeric";
      num.setAttribute("aria-label", item.q);
      if (stored && typeof stored.value !== "undefined") { num.value = stored.value; }
      wrap.appendChild(num);
      var actions3 = document.createElement("div");
      actions3.className = "item-actions";
      var btn3 = document.createElement("button");
      btn3.type = "button";
      btn3.className = "btn btn-small btn-primary";
      btn3.textContent = "Controleer antwoord";
      actions3.appendChild(btn3);
      wrap.appendChild(actions3);
      var slot3 = document.createElement("div");
      slot3.setAttribute("aria-live", "polite");
      wrap.appendChild(slot3);

      if (stored && stored.correct) {
        showFeedback(slot3, true, item.ok);
        num.disabled = true;
        btn3.disabled = true;
      }

      btn3.addEventListener("click", function () {
        if (num.value === "") {
          showFeedback(slot3, false, "Vul eerst een getal in.");
          return;
        }
        state.attempts[key] = (state.attempts[key] || 0) + 1;
        var val = parseInt(num.value, 10);
        var correct = val === item.answer;
        state.answers[key] = { value: val, correct: correct };
        if (correct) {
          showFeedback(slot3, true, item.ok);
          num.disabled = true;
          btn3.disabled = true;
        } else {
          showFeedback(slot3, false, item.no);
        }
        saveState();
        updateCheckpoint(step);
        maybeRevealSolution(step);
      });
      return wrap;
    }

    if (item.type === "choiceReason") {
      var q4 = document.createElement("p");
      q4.className = "item-q";
      q4.textContent = item.q;
      wrap.appendChild(q4);

      var opts4 = document.createElement("div");
      var inputs4 = [];
      item.options.forEach(function (opt, idx) {
        var label = document.createElement("label");
        label.className = "option";
        var inp = document.createElement("input");
        inp.type = "radio";
        inp.name = key;
        inp.value = String(idx);
        var txt = document.createElement("span");
        txt.textContent = opt;
        label.appendChild(inp);
        label.appendChild(txt);
        opts4.appendChild(label);
        inputs4.push({ input: inp, label: label });
      });
      wrap.appendChild(opts4);

      var rl = document.createElement("label");
      rl.className = "field-label";
      rl.textContent = item.reasonLabel || "Waarom?";
      rl.setAttribute("for", key + "-reason");
      wrap.appendChild(rl);
      var reason = document.createElement("textarea");
      reason.id = key + "-reason";
      reason.placeholder = "Schrijf kort je reden.";
      if (stored && typeof stored.reason === "string") { reason.value = stored.reason; }
      wrap.appendChild(reason);

      var actions4 = document.createElement("div");
      actions4.className = "item-actions";
      var btn4 = document.createElement("button");
      btn4.type = "button";
      btn4.className = "btn btn-small btn-primary";
      btn4.textContent = "Controleer";
      actions4.appendChild(btn4);
      wrap.appendChild(actions4);
      var slot4 = document.createElement("div");
      slot4.setAttribute("aria-live", "polite");
      wrap.appendChild(slot4);

      if (stored) {
        if (typeof stored.choice === "number" && inputs4[stored.choice]) {
          inputs4[stored.choice].input.checked = true;
        }
        if (stored.correct) {
          inputs4.forEach(function (o, i) {
            if (item.correct.indexOf(i) !== -1) { o.label.classList.add("correct"); }
          });
          showFeedback(slot4, true, item.ok);
          inputs4.forEach(function (o) { o.input.disabled = true; });
          btn4.disabled = true;
        }
      }

      btn4.addEventListener("click", function () {
        var chosen = -1;
        inputs4.forEach(function (o, i) { if (o.input.checked) { chosen = i; } });
        var reasonText = reason.value.trim();
        if (chosen === -1) {
          showFeedback(slot4, false, "Kies eerst een aanpak.");
          return;
        }
        if (reasonText.length === 0) {
          showFeedback(slot4, false, "Schrijf eerst een reden. Daarna krijg je feedback.");
          return;
        }
        state.attempts[key] = (state.attempts[key] || 0) + 1;
        var correct = item.correct.indexOf(chosen) !== -1;
        state.answers[key] = { choice: chosen, reason: reasonText, correct: correct };
        inputs4.forEach(function (o) { o.label.classList.remove("correct", "incorrect"); });
        if (correct) {
          inputs4.forEach(function (o, i) {
            if (item.correct.indexOf(i) !== -1) { o.label.classList.add("correct"); }
          });
          showFeedback(slot4, true, item.ok);
          inputs4.forEach(function (o) { o.input.disabled = true; });
          btn4.disabled = true;
        } else {
          inputs4[chosen].label.classList.add("incorrect");
          showFeedback(slot4, false, item.no);
        }
        saveState();
        updateCheckpoint(step);
      });
      return wrap;
    }

    return wrap;
  }

  function routeSelector() {
    var wrap = document.createElement("div");
    wrap.className = "route-choice";
    wrap.setAttribute("role", "radiogroup");
    wrap.setAttribute("aria-label", "Kies je route");
    var routes = COURSE.routes || [
      { v: "chat", t: "Met een toegelaten chatdienst", d: "Je voert de prompts uit in een nieuw gesprek." },
      { v: "offline", t: "Zonder chatdienst (oefenroute)", d: "Je leest de oefenantwoorden. Je verstuurt niets." }
    ];
    routes.forEach(function (r) {
      var label = document.createElement("label");
      label.className = "route-option" + (state.route === r.v ? " selected" : "");
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "route";
      inp.value = r.v;
      inp.checked = state.route === r.v;
      var span = document.createElement("span");
      span.innerHTML = "<strong>" + r.t + "</strong>" + r.d;
      label.appendChild(inp);
      label.appendChild(span);
      inp.addEventListener("change", function () {
        state.route = r.v;
        saveState(true);
        var y = window.scrollY;
        render();
        window.scrollTo(0, y);
        var selected = document.querySelector(".route-choice input[type=radio]:checked");
        if (selected) { selected.focus(); }
      });
      wrap.appendChild(label);
    });
    return wrap;
  }

  /* ------------------------------------------------------------------ */
  /* Schermen                                                           */
  /* ------------------------------------------------------------------ */

  function buildIntro() {
    var c = COURSE.intro;
    var main = document.getElementById("main");
    main.innerHTML = "";
    var card = document.createElement("section");
    card.className = "card";
    card.innerHTML =
      '<p class="eyebrow">' + (c.eyebrow || COURSE.kicker) + "</p>" +
      "<h1>" + (c.title || COURSE.title) + "</h1>" +
      (c.lead ? '<p class="lead">' + c.lead + "</p>" : "") +
      (c.body || "");
    main.appendChild(card);
  }

  function buildStep(step) {
    var c = COURSE.steps[step - 1];
    var main = document.getElementById("main");
    main.innerHTML = "";

    var card = document.createElement("section");
    card.className = "card";
    var doHtml = typeof c.do === "function" ? c.do(state.route) : c.do;
    card.innerHTML =
      '<p class="eyebrow">Stap ' + step + " van " + TOTAL_STEPS + "</p>" +
      "<h1>" + c.title + "</h1>" +
      '<div class="block learn"><h3>Wat je leert</h3>' + c.learn + "</div>" +
      "<h2>Wat je op je laptop doet</h2>" + doHtml +
      '<div class="block success"><h3>Waaraan zie je dat het gelukt is?</h3><p>' + c.success + "</p></div>";
    main.appendChild(card);

    if (c.requiresRoute) {
      var slot = card.querySelector("#routeSlot");
      if (slot) { slot.appendChild(routeSelector()); }
    }

    var cp = document.createElement("section");
    cp.className = "checkpoint";
    var done = isStepComplete(step);
    cp.innerHTML =
      "<h2>Controlepunt <span class=\"cp-state" + (done ? " done" : "") + "\" id=\"cpState\">" +
      (done ? "Afgerond" : "Nog niet afgerond") +
      "</span></h2>";
    c.items.forEach(function (item, i) {
      cp.appendChild(renderItem(item, "s" + step + "i" + i, step));
    });
    if (c.solution) {
      var det = document.createElement("details");
      det.className = "solution";
      det.id = "solutionStep" + step;
      det.hidden = true;
      det.innerHTML =
        "<summary>Toon de oplossing (nadat je een poging deed)</summary>" + c.solution;
      cp.appendChild(det);
    }
    main.appendChild(cp);

    maybeRevealSolution(step);
  }

  function buildFinal() {
    var c = COURSE.final;
    var main = document.getElementById("main");
    main.innerHTML = "";

    if (state.completed) {
      var doneCard = document.createElement("section");
      doneCard.className = "card completion";
      var badgeList = [];
      COURSE.steps.forEach(function (s) {
        if (s.badge && s.badge.id && state.badges[s.badge.id]) {
          badgeList.push('<span class="badge-chip">' + (s.badge.icon || "★") + " " + s.badge.label + "</span>");
        }
      });
      if (c.badge && c.badge.id && state.badges[c.badge.id]) {
        badgeList.push('<span class="badge-chip">' + (c.badge.icon || "★") + " " + c.badge.label + "</span>");
      }
      doneCard.innerHTML =
        '<p class="big">🏆</p>' +
        "<h1>Je bent klaar</h1>" +
        "<p>Je hebt alle " + TOTAL_STEPS + " controlepunten en de eindcontrole afgerond.</p>" +
        '<div class="xp-summary"><span class="level-chip">' + levelFor(state.xp) + "</span> " +
        state.xp + " XP</div>" +
        (badgeList.length ? '<div class="badge-summary">' + badgeList.join("") + "</div>" : "") +
        (c.completionHtml || "");
      main.appendChild(doneCard);
      return;
    }

    var card = document.createElement("section");
    card.className = "card";
    card.innerHTML =
      '<p class="eyebrow">Eindcontrole</p><h1>' + c.title + "</h1>" + (c.body || "");
    main.appendChild(card);

    var cp = document.createElement("section");
    cp.className = "checkpoint";
    var done = isFinalComplete();
    cp.innerHTML =
      "<h2>Eindcontrole <span class=\"cp-state" + (done ? " done" : "") + "\" id=\"cpState\">" +
      (done ? "Afgerond" : "Nog niet afgerond") +
      "</span></h2>";
    c.items.forEach(function (item, i) {
      cp.appendChild(renderItem(item, "s" + FINAL_SCREEN + "i" + i, FINAL_SCREEN));
    });
    main.appendChild(cp);
  }

  /* ------------------------------------------------------------------ */
  /* Navigatie                                                          */
  /* ------------------------------------------------------------------ */

  function renderNav() {
    var nav = document.getElementById("stepNav");
    nav.innerHTML = "<h2>Stappen</h2>";
    var entries = [{ s: 0, t: "Start" }];
    for (var i = 1; i <= TOTAL_STEPS; i++) {
      entries.push({ s: i, t: COURSE.steps[i - 1].title });
    }
    entries.push({ s: FINAL_SCREEN, t: "Eindcontrole" });

    entries.forEach(function (e) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "step-link";
      b.setAttribute("data-screen", String(e.s));
      if (e.s === state.screen) { b.setAttribute("aria-current", "step"); }
      var dot = document.createElement("span");
      dot.className = "step-dot";
      dot.textContent = e.s === 0 ? "★" : (e.s === FINAL_SCREEN ? "✓" : String(e.s));
      var lbl = document.createElement("span");
      lbl.className = "step-label";
      lbl.textContent = e.t;
      b.appendChild(dot);
      b.appendChild(lbl);
      b.addEventListener("click", function () { goTo(e.s); });
      nav.appendChild(b);
    });

    var badgeBox = document.createElement("div");
    badgeBox.id = "badgePanel";
    badgeBox.className = "badge-panel";
    nav.appendChild(badgeBox);

    updateNavStatus();
  }

  function updateNavStatus() {
    var nav = document.getElementById("stepNav");
    Array.prototype.forEach.call(nav.querySelectorAll(".step-link"), function (b) {
      var s = parseInt(b.getAttribute("data-screen"), 10);
      b.disabled = s > state.maxReached;
      var done = (s >= 1 && s <= TOTAL_STEPS)
        ? !!state.checkpoints[s]
        : (s === FINAL_SCREEN ? state.completed : false);
      b.classList.toggle("done", done);
      if (s === state.screen) { b.setAttribute("aria-current", "step"); }
      else { b.removeAttribute("aria-current"); }
    });
  }

  function updateProgress() {
    var count = 0;
    for (var s = 1; s <= TOTAL_STEPS; s++) { if (state.checkpoints[s]) { count++; } }
    var fill = document.getElementById("progressFill");
    var bar = document.getElementById("progressBar");
    var label = document.getElementById("progressLabel");
    fill.style.width = (count / TOTAL_STEPS) * 100 + "%";
    bar.setAttribute("aria-valuemax", String(TOTAL_STEPS));
    bar.setAttribute("aria-valuenow", String(count));
    if (state.screen === 0) {
      label.textContent = "Start";
    } else if (state.screen <= TOTAL_STEPS) {
      label.textContent = "Stap " + state.screen + " van " + TOTAL_STEPS + " · " + count + "/" + TOTAL_STEPS + " controlepunten";
    } else {
      label.textContent = "Eindcontrole · " + count + "/" + TOTAL_STEPS + " controlepunten";
    }
  }

  function updateNavButtons() {
    var prev = document.getElementById("btnPrev");
    var next = document.getElementById("btnNext");
    var status = document.getElementById("navStatus");
    prev.disabled = state.screen === 0;

    if (state.screen === 0) {
      next.disabled = false;
      next.textContent = "Start →";
      status.textContent = "";
    } else if (state.screen >= 1 && state.screen <= TOTAL_STEPS) {
      var done = isStepComplete(state.screen);
      next.disabled = !done;
      next.textContent = "Volgende →";
      status.textContent = done
        ? "Controlepunt afgerond. Je kunt verder."
        : "Rond het controlepunt af om verder te gaan.";
    } else if (state.screen === FINAL_SCREEN) {
      if (state.completed) {
        next.disabled = true;
        next.textContent = "Voltooid";
        status.textContent = "Pakket voltooid.";
      } else {
        var fd = isFinalComplete() && allStepsComplete();
        next.disabled = !fd;
        next.textContent = "Voltooien";
        status.textContent = fd
          ? "Eindcontrole afgerond. Je kunt het pakket voltooien."
          : "Rond de eindcontrole af om het pakket te voltooien.";
      }
    }
  }

  function canAdvance() {
    if (state.screen === 0) { return true; }
    if (state.screen >= 1 && state.screen <= TOTAL_STEPS) {
      return isStepComplete(state.screen);
    }
    return false;
  }

  function goTo(screen) {
    if (screen < 0 || screen > FINAL_SCREEN) { return; }
    if (screen > state.maxReached) {
      if (!canAdvance()) { return; }
      state.maxReached = screen;
    }
    state.screen = screen;
    saveState(true);
    render();
    window.scrollTo(0, 0);
    var main = document.getElementById("main");
    if (main) { main.focus(); }
  }

  function next() {
    if (state.screen === FINAL_SCREEN) {
      if (!state.completed && isFinalComplete() && allStepsComplete()) { completeCourse(); }
      return;
    }
    if (!canAdvance()) { return; }
    goTo(state.screen + 1);
  }

  function prev() {
    if (state.screen > 0) { goTo(state.screen - 1); }
  }

  function completeCourse() {
    state.completed = true;
    state.checkpoints[FINAL_SCREEN] = true;
    award(FINAL_SCREEN);
    Scorm.set("cmi.core.lesson_status", "completed");
    saveState(true);
    Scorm.commit();
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    renderNav();
    if (state.screen === 0) {
      buildIntro();
    } else if (state.screen >= 1 && state.screen <= TOTAL_STEPS) {
      buildStep(state.screen);
    } else {
      buildFinal();
    }
    updateProgress();
    updateNavButtons();
    updateNavStatus();
    renderGamification();
  }

  /* ------------------------------------------------------------------ */
  /* Kopiëren                                                           */
  /* ------------------------------------------------------------------ */

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb(); } catch (e) { /* stil falen */ }
    document.body.removeChild(ta);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy]") : null;
    if (!btn) { return; }
    var block = btn.closest(".copy-block");
    var code = block ? block.querySelector("pre code") : null;
    if (!code) { return; }
    var text = code.textContent;
    function done() {
      btn.textContent = "Gekopieerd";
      setTimeout(function () { btn.textContent = "Kopieer"; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Volledig scherm                                                    */
  /* ------------------------------------------------------------------ */

  function setupFullscreen() {
    var fsBtn = document.getElementById("btnFullscreen");
    if (!fsBtn) { return; }

    function fsElement() {
      return (
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement ||
        null
      );
    }

    function updateFsButton() {
      var on = !!fsElement();
      fsBtn.setAttribute("aria-pressed", on ? "true" : "false");
      var label = fsBtn.querySelector(".fs-label");
      var icon = fsBtn.querySelector(".fs-icon");
      if (label) { label.textContent = on ? "Sluit volledig scherm" : "Volledig scherm"; }
      if (icon) { icon.textContent = on ? "⤢" : "⛶"; }
    }

    function flashFs(message) {
      var label = fsBtn.querySelector(".fs-label");
      if (!label) { return; }
      label.textContent = message;
      setTimeout(updateFsButton, 1800);
    }

    function toggleFullscreen() {
      var el = document.documentElement;
      if (!fsElement()) {
        var request = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (!request) { flashFs("Niet ondersteund"); return; }
        try {
          var result = request.call(el);
          if (result && result.catch) { result.catch(function () { flashFs("Geblokkeerd"); }); }
        } catch (e) { flashFs("Geblokkeerd"); }
      } else {
        var exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
        if (!exit) { return; }
        try {
          var result2 = exit.call(document);
          if (result2 && result2.catch) { result2.catch(function () {}); }
        } catch (e) { /* stil falen */ }
      }
    }

    var canFullscreen = !!(
      document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen ||
      document.documentElement.msRequestFullscreen
    );
    if (!canFullscreen) {
      fsBtn.hidden = true;
    } else {
      fsBtn.addEventListener("click", toggleFullscreen);
      ["fullscreenchange", "webkitfullscreenchange", "msfullscreenchange"].forEach(function (ev) {
        document.addEventListener(ev, updateFsButton);
      });
      updateFsButton();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                              */
  /* ------------------------------------------------------------------ */

  function boot() {
    COURSE = window.COURSE;
    if (!COURSE || !COURSE.steps || !COURSE.final) {
      var main = document.getElementById("main");
      if (main) { main.innerHTML = "<p>De cursusinhoud kon niet worden geladen.</p>"; }
      return;
    }
    TOTAL_STEPS = COURSE.steps.length;
    FINAL_SCREEN = TOTAL_STEPS + 1;
    LOCAL_KEY = "scorm.localAnswers." + (COURSE.id || "course");

    var kicker = document.getElementById("brandKicker");
    var title = document.getElementById("brandTitle");
    if (kicker) { kicker.textContent = COURSE.kicker || ""; }
    if (title) { title.textContent = COURSE.title || ""; }
    document.title = (COURSE.title || "Cursus") + " — SCORM";

    Scorm.init();
    if (Scorm.isPreview()) {
      var banner = document.getElementById("previewBanner");
      if (banner) { banner.hidden = false; }
    }
    loadState();
    loadLocalAnswers();
    Scorm.set("cmi.core.lesson_status", state.completed ? "completed" : "incomplete");

    document.getElementById("btnPrev").addEventListener("click", prev);
    document.getElementById("btnNext").addEventListener("click", next);
    window.addEventListener("beforeunload", function () {
      saveState(true);
      Scorm.finish();
    });

    setupFullscreen();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
