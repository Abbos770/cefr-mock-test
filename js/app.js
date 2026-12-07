/* CEFR Mock Test — app logic. Plain JavaScript, no build step. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const LANGS = ["en", "ru", "uz"];
let lang = store.get("cefr_lang", null);
if (!LANGS.includes(lang)) lang = "ru";
const t = (k, vars) => {
  let s = (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
  if (vars) for (const v in vars) s = s.replace("{" + v + "}", vars[v]);
  return s;
};
const SKILLS = ["reading", "listening", "writing", "speaking"];
const ICONS = {
  reading: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6v14"/></svg>',
  listening: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/></svg>',
  writing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5L8 21H3v-5z"/><path d="M13 6l5 5"/></svg>',
  speaking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>'
};
const levelById = id => LEVELS.find(l => l.id === id);
const app = $("#app");

/* ---------- history ---------- */
const getHist = () => { const h = store.get("cefr_history", []); return Array.isArray(h) ? h : []; };
const addHist = rec => { const h = getHist(); h.unshift(rec); store.set("cefr_history", h.slice(0, 300)); };
const best = (lv, sk) => { const s = getHist().filter(r => r.level === lv && r.section === sk).map(r => r.score); return s.length ? Math.max(...s) : null; };
const levelPct = lv => Math.round(SKILLS.reduce((a, s) => a + (best(lv, s) || 0), 0) / 4);

/* ---------- cleanup between views (timers, speech, mic) ---------- */
let cleanups = [];
const onLeave = fn => cleanups.push(fn);
const cleanup = () => { cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = []; };
function countdown(sec, tick, end) {
  const stopAt = Date.now() + sec * 1000;
  let done = false;
  const step = () => {
    const left = Math.max(0, Math.ceil((stopAt - Date.now()) / 1000));
    tick(left);
    if (left <= 0 && !done) { done = true; clearInterval(id); end && end(); }
  };
  const id = setInterval(step, 250); step();
  const stop = () => { done = true; clearInterval(id); };
  onLeave(stop);
  return stop;
}
const mmss = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
const fmtDate = ts => new Date(ts).toLocaleString(lang === "uz" ? "uz-UZ" : lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/* ---------- header / language ---------- */
function renderChrome() {
  document.documentElement.lang = lang;
  $$("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  $$(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}
$$(".langs button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; store.set("cefr_lang", lang);
  renderChrome();
  if (!busy) render(); else updateStaticTexts();
}));
let busy = false; // true while a test is running: switching language must not reset answers
function updateStaticTexts() { $$("[data-tk]").forEach(el => el.textContent = t(el.dataset.tk)); }

/* ---------- views ---------- */
function home() {
document.title = "English Level Practice — " + t("hero_title");
  const cards = LEVELS.map(l => {
    const p = levelPct(l.id);
    return `<a class="lv" style="--c:${l.color}" href="#level-${l.id}">
      <b>${l.id.toUpperCase()}</b><span class="nm">${esc(l.name[lang])}</span><span class="ds">${esc(l.desc[lang])}</span>
      <span class="bar"><i style="width:${p}%"></i></span><span class="pc">${p ? t("level_progress") + ": " + p + "%" : t("not_tried")}</span></a>`;
  }).join("");
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div class="lead"><h1>${t("hero_title")}</h1><p class="sub">${t("hero_sub")}</p>
    <p class="hn">${t("hero_note")} ${t("levels_sub")}</p></div>
    <nav class="stairs" id="levels" aria-label="${t("levels_title")}">${cards}</nav>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>${t("skills_title")}</h2>
    <div class="grid4" style="margin-top:22px">${SKILLS.map(s => `<div class="tile"><div class="ico">${ICONS[s]}</div><h3>${t(s)}</h3><p class="mut" style="margin:0">${t(s + "_d")}</p></div>`).join("")}</div>
  </div></section>
  <section class="band soft" id="how"><div class="wrap">
    <h2>${t("how_title")}</h2>
    <div class="grid3" style="margin-top:22px">${[1, 2, 3].map(i => `<div class="step"><span class="n">${i}</span><div><h3>${t("how" + i + "_t")}</h3><p class="mut">${t("how" + i)}</p></div></div>`).join("")}</div>
  </div></section>`;
}

function levelPage(id) {
  const l = levelById(id), B = BANK[id];
document.title = `${id.toUpperCase()} ${l.name.en} — English Level Practice`;
  const meta = s => {
    const d = B[s];
    if (s === "reading") return `${d.time} ${t("min")} · ${d.q.length} ${t("questions")}`;
    if (s === "listening") return `${d.time} ${t("min")} · ${d.parts.reduce((a, p) => a + p.q.length, 0)} ${t("questions")}`;
    if (s === "writing") return `${d.time} ${t("min")} · ${d.min}–${d.max} ${t("words")}`;
    return `${Math.ceil(d.tasks.reduce((a, x) => a + x.prep + x.speak, 0) / 60)} ${t("min")} · ${d.tasks.length} ${t("tasks")}`;
  };
  app.innerHTML = `
  <section class="band lvhead" style="--c:${l.color}"><div class="wrap">
    <a class="crumb" href="#">← ${t("all_levels")}</a>
    <div class="row" style="gap:24px;align-items:flex-end"><span class="big">${id.toUpperCase()}</span>
    <div><h1 style="margin:0">${esc(l.name[lang])}</h1><p style="margin:6px 0 0;opacity:.9">${esc(l.desc[lang])}</p></div></div>
  </div></section>
  <section class="band"><div class="wrap grid4">
    ${SKILLS.map(s => { const b = best(id, s); return `<div class="tile sk"><div class="ico">${ICONS[s]}</div><h3>${t(s)}</h3>
      <span class="meta">${meta(s)}</span><p class="mut" style="font-size:15px;margin:0">${t(s + "_d")}</p>
      <span class="best">${b == null ? t("not_tried") : t("best") + ": " + b + "%"}</span>
      <a class="btn" style="background:${l.color}" href="#${id}-${s}">${t("start")}</a></div>`; }).join("")}
  </div></section>`;
}

function testShell(id, sk, inner) {
  const l = levelById(id);
  app.innerHTML = `
  <div class="tbar" style="--c:${l.color}"><div class="wrap">
    <span class="chip">${id.toUpperCase()}</span><strong data-tk="${sk}">${t(sk)}</strong>
    <span class="timer" id="timer" aria-live="off"></span>
  </div></div>
  <section class="band"><div class="wrap" id="tbody">${inner}</div></section>`;
}
function introScreen(id, sk, metaLine, onStart) {
  const l = levelById(id);
  testShell(id, sk, `<div class="col prompt" style="text-align:center;padding:40px 24px">
    <div class="ico" style="margin:0 auto 14px">${ICONS[sk]}</div>
    <h1>${id.toUpperCase()} · ${t(sk)}</h1><p class="mut">${metaLine}</p><p>${t("intro_" + sk)}</p>
    <div class="row" style="justify-content:center;margin-top:18px"><a class="btn ghost" href="#level-${id}">${t("back_level")}</a>
    <button class="btn" id="go" style="background:${l.color}">${t("begin")}</button></div></div>`);
  $("#go").onclick = onStart;
}
function runTimer(min, onEnd) {
  const el = $("#timer");
  return countdown(min * 60, left => { if (el) { el.textContent = t("time_left") + " " + mmss(left); el.classList.toggle("low", left <= 60); } }, onEnd);
}

/* ---------- questions (reading + listening) ---------- */
function qHTML(q, n) {
  const name = "q" + n;
  let body = "";
  if (q.t === "mc") body = q.o.map((o, i) => `<label class="opt"><input type="radio" name="${name}" value="${i}">${esc(o)}</label>`).join("");
  else if (q.t === "tf") body = `<div class="tf">${[["T", "True"], ["F", "False"], ["NG", "Not given"]].map(([v, l]) => `<label class="opt"><input type="radio" name="${name}" value="${v}">${l}</label>`).join("")}</div>`;
  else body = `<input type="text" name="${name}" autocomplete="off" spellcheck="false" aria-label="${esc(q.q)}">`;
  return `<div class="q"><div class="qt"><span>${n + 1}.</span>${esc(q.q)}</div>${body}</div>`;
}
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function readAnswer(q, n) {
  if (q.t === "gap") { const el = $(`[name=q${n}]`); return el ? el.value.trim() : ""; }
  const el = $(`[name=q${n}]:checked`); return el ? el.value : "";
}
function isRight(q, a) {
  if (q.t === "mc") return a !== "" && +a === q.a;
  if (q.t === "tf") return a === q.a;
  const v = norm(a); return !!v && q.a.some(x => norm(x) === v || v.replace(/^(the|a|an) /, "") === norm(x));
}
const showAns = (q, a) => {
  if (a === "" || a == null) return t("no_answer");
  if (q.t === "mc") return q.o[+a];
  if (q.t === "tf") return { T: "True", F: "False", NG: "Not given" }[a];
  return a;
};
const rightAns = q => q.t === "mc" ? q.o[q.a] : q.t === "tf" ? { T: "True", F: "False", NG: "Not given" }[q.a] : q.a[0];

function verdict(p) { return p >= 80 ? t("v_excellent") : p >= 60 ? t("v_pass") : p >= 40 ? t("v_almost") : t("v_low"); }
function resultScreen(id, sk, score, line, extra) {
  cleanup(); busy = true; // keep the result on screen if the language is switched
  const l = levelById(id);
  $("#timer").textContent = "";
  $("#tbody").innerHTML = `<div class="col">
    <div class="res" style="--c:${l.color}"><div class="ring" style="--p:${score}"><div>${score}%</div></div>
      <div><h2>${t("result")}: ${id.toUpperCase()} · ${t(sk)}</h2><p style="font-size:18px;font-weight:600">${verdict(score)}</p>
      <p class="mut">${line}</p>
      <div class="row"><a class="btn" style="background:${l.color}" href="#${id}-${sk}" id="again">${t("retry")}</a>
      <a class="btn ghost" href="#level-${id}">${t("back_level")}</a><a class="btn ghost" href="#history">${t("nav_history")}</a></div></div></div>
    ${extra || ""}</div>`;
  $("#again").onclick = e => { e.preventDefault(); render(); };
  window.scrollTo({ top: 0 });
}
function gradeAndShow(id, sk, qs, started, timeUp, after) {
  const ans = qs.map((q, n) => readAnswer(q, n));
  const right = qs.map((q, n) => isRight(q, ans[n]));
  const c = right.filter(Boolean).length, score = Math.round(c / qs.length * 100);
  const dur = Math.round((Date.now() - started) / 1000);
  addHist({ ts: Date.now(), level: id, section: sk, score, detail: `${c}/${qs.length}`, dur });
  const review = `<h3 style="margin-top:8px">${t("review")}</h3>` + qs.map((q, n) => `<div class="rv ${right[n] ? "ok" : "bad"}">
    <strong>${n + 1}. ${esc(q.q)}</strong>
    <small>${t("your_answer")}: ${esc(showAns(q, ans[n]))}${right[n] ? " ✓" : ` · ${t("correct_answer")}: <b>${esc(rightAns(q))}</b>`}</small></div>`).join("");
  resultScreen(id, sk, score, `${timeUp ? t("time_up") + " " : ""}${c} / ${qs.length} ${t("correct_of")} · ${mmss(dur)}`, review + (after || ""));
}

function reading(id) {
  const d = BANK[id].reading;
  introScreen(id, "reading", `${d.time} ${t("min")} · ${d.q.length} ${t("questions")}`, () => {
    busy = true; const started = Date.now();
    $("#tbody").innerHTML = `<div class="split"><article class="passage"><h2>${esc(d.title)}</h2>${esc(d.text)}</article>
      <form id="qf">${d.q.map(qHTML).join("")}<button class="btn" type="submit" style="width:100%" data-tk="submit">${t("submit")}</button></form></div>`;
    let finished = false;
    const finish = up => { if (finished) return; finished = true; gradeAndShow(id, "reading", d.q, started, up); };
    runTimer(d.time, () => finish(true));
    $("#qf").onsubmit = e => { e.preventDefault(); finish(false); };
  });
}

/* ---------- listening: browser speech synthesis ---------- */
const synth = window.speechSynthesis;
function enVoices() { return synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : []; }
function speakLines(lines, rate, onDone) {
  synth.cancel();
  const vs = enVoices();
  const pick = who => vs.length ? vs[(who === "A" ? 0 : Math.min(1, vs.length - 1))] : null;
  // Split into sentences: Chrome cuts off utterances longer than ~15 seconds.
  const queue = lines.flatMap(([who, text]) => (text.match(/[^.!?]+[.!?]*/g) || [text]).map(x => [who, x.trim()]).filter(x => x[1]));
  let i = 0, guard = null, finished = false, everStarted = false;
  const done = ok => { if (finished) return; finished = true; clearTimeout(guard); if (!ok) synth.cancel(); onDone(ok); };
  onLeave(() => { finished = true; clearTimeout(guard); });
  const next = () => {
    clearTimeout(guard);
    if (finished) return;
    if (i >= queue.length) { done(true); return; }
    const [who, text] = queue[i++];
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = rate; const v = pick(who); if (v) u.voice = v;
    if (vs.length < 2 && who === "B") u.pitch = 1.35;
    let moved = false, started = false;
    const go = () => { if (!moved) { moved = true; next(); } };
    u.onstart = () => { started = everStarted = true; clearTimeout(guard);
      // Safety net: if the browser never reports the end, continue anyway.
      guard = setTimeout(() => { synth.cancel(); go(); }, (text.split(/\s+/).length / (2 * rate) + 3) * 1000); };
    u.onend = go; u.onerror = go;
    // If speech never starts, the browser cannot speak: stop and tell the user.
    guard = setTimeout(() => { if (!started) done(false); }, everStarted ? 4000 : 6000);
    synth.speak(u); synth.resume();
  };
  next();
}
const VOICE_NAMES = { bf_emma: "Emma", bf_isabella: "Isabella", bm_george: "George", bm_fable: "Fable", af_heart: "Heart", af_bella: "Bella", am_michael: "Michael", am_fenrir: "Fenrir" };
const voiceLabel = v => `${VOICE_NAMES[v] || v} (${v[0] === "b" ? "UK" : "US"})`;
function listening(id) {
  const d = BANK[id].listening, all = d.parts.flatMap(p => p.q);
  const rate = { a1: .8, a2: .85, b1: .92, b2: .97, c1: 1, c2: 1.03 }[id];
  let accent = store.get("cefr_accent", "uk"); if (!["uk", "us"].includes(accent)) accent = "uk";
  introScreen(id, "listening", `${d.time} ${t("min")} · ${all.length} ${t("questions")}`, () => {
    busy = true; const started = Date.now();
    const audios = [];
    onLeave(() => { current = null; audios.forEach(a => { try { a.onerror = a.ontimeupdate = a.onplay = a.onpause = a.onended = null; a.pause(); a.removeAttribute("src"); a.load(); } catch (e) {} }); });
    if (synth) onLeave(() => synth.cancel());
    let n = 0;
    const isC = id === "c1" || id === "c2";
    $("#tbody").innerHTML = `<form id="qf" class="col">
      <div class="part"><strong data-tk="accent">${t("accent")}</strong>
        <div class="row" style="margin-top:8px" role="group" aria-label="${t("accent")}">
          <button type="button" class="btn ghost acc" data-acc="uk" aria-pressed="${accent === "uk"}">${t("accent_uk")}</button>
          <button type="button" class="btn ghost acc" data-acc="us" aria-pressed="${accent === "us"}">${t("accent_us")}</button></div>
        <p class="mut" style="margin:10px 0 0;font-size:14px">${isC ? t("accent_mix") + " " : ""}${t("accent_hint")}</p></div>
      ${d.parts.map((p, pi) => `<div class="part"><h3>${esc(p.title)}</h3>
        <div class="player"><button type="button" class="btn" data-part="${pi}"><b>▶</b> <span>${t("play")}</span></button>
          <div class="prog"><i id="pb${pi}"></i></div><span class="mut tm" id="tm${pi}">0:00</span>
          <span class="mut" id="pl${pi}">2 ${t("plays_left")}</span></div>
        <p class="mut vc" id="vc${pi}"></p>
        ${p.q.map(q => qHTML(q, n++)).join("")}</div>`).join("")}
      <button class="btn" type="submit" style="width:100%" data-tk="submit">${t("submit")}</button></form>`;
    const left = d.parts.map(() => 2);
    const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
    let current = null, usedAny = false;
    const src = pi => `audio/${id}-${pi + 1}-${accent}.mp3`;
    const showVoices = () => d.parts.forEach((p, pi) => {
      const v = (window.AUDIO_VOICES || {})[`${id}-${pi + 1}-${accent}`];
      $("#vc" + pi).textContent = v ? t("voices") + ": " + [...new Set(Object.values(v))].map(voiceLabel).join(", ") : "";
    });
    const setButtons = () => $$("[data-part]").forEach((x, xi) => {
      const mine = current && current.pi === xi, playing = mine && !current.a.paused;
      const otherPlaying = current && !mine && !current.a.paused;
      x.disabled = otherPlaying || (left[xi] <= 0 && !mine);
      x.querySelector("span").textContent = playing ? t("pause") : mine ? t("resume") : left[xi] < 2 ? t("replay") : t("play");
      x.querySelector("b").textContent = playing ? "❚❚" : "▶";
    });
    const showNote = msg => { if (!$("#ttsErr")) $("#qf").insertAdjacentHTML("afterbegin", `<p class="note" id="ttsErr">${msg}</p>`); };
    $$(".acc").forEach(b => b.onclick = () => {
      if (usedAny) return; accent = b.dataset.acc; store.set("cefr_accent", accent);
      $$(".acc").forEach(x => x.setAttribute("aria-pressed", x === b)); showVoices();
    });
    showVoices();
    const fallbackTTS = pi => { // used only if an audio file cannot be loaded
      if (!synth) { left[pi]++; showNote(t("no_tts")); setButtons(); return; }
      showNote(t("audio_fallback"));
      $$("[data-part]").forEach(x => x.disabled = true);
      speakLines(d.parts[pi].lines, rate, ok => {
        if (!ok) left[pi]++;
        $("#pl" + pi).textContent = left[pi] + " " + t("plays_left"); setButtons();
      });
    };
    $$("[data-part]").forEach(b => b.onclick = () => {
      const pi = +b.dataset.part;
      if (current && current.pi === pi) { // pause and resume do not use up a play
        if (current.a.paused) current.a.play().catch(() => {}); else current.a.pause();
        return;
      }
      if (left[pi] <= 0) return;
      left[pi]--; usedAny = true; $$(".acc").forEach(x => x.disabled = true);
      $("#pl" + pi).textContent = left[pi] + " " + t("plays_left");
      const a = new Audio(); a.preload = "auto"; a.src = src(pi); audios.push(a);
      current = { pi, a };
      a.ontimeupdate = () => { $("#pb" + pi).style.width = Math.min(100, a.currentTime / (a.duration || 1) * 100) + "%"; $("#tm" + pi).textContent = fmt(a.currentTime) + " / " + fmt(a.duration); };
      a.onplay = a.onpause = setButtons;
      a.onended = () => { current = null; $("#pb" + pi).style.width = "100%"; setButtons(); };
      a.onerror = () => { if (current && current.a === a) { current = null; fallbackTTS(pi); } };
      a.play().catch(err => { if (err && err.name === "NotAllowedError") { left[pi]++; current = null; $("#pl" + pi).textContent = left[pi] + " " + t("plays_left"); setButtons(); } });
      setButtons();
    });
    let finished = false;
    const finish = up => {
      if (finished) return; finished = true; synth && synth.cancel();
      const scripts = `<h3 style="margin-top:22px">${t("transcripts")}</h3>` + d.parts.map(p => `<details class="model"><summary>${esc(p.title)}</summary><div>${p.lines.map(([w, x]) => `<b>${w}:</b> ${esc(x)}`).join("\n")}</div></details>`).join("");
      gradeAndShow(id, "listening", all, started, up, scripts);
    };
    runTimer(d.time, () => finish(true));
    $("#qf").onsubmit = e => { e.preventDefault(); finish(false); };
  });
}

/* ---------- writing ---------- */
const wordsOf = s => (s.match(/[A-Za-z0-9'’-]+/g) || []);
const LINKERS = ["however", "moreover", "furthermore", "in addition", "therefore", "on the other hand", "on the one hand", "although", "whereas", "nevertheless", "consequently", "as a result", "for example", "for instance", "firstly", "secondly", "finally", "in conclusion", "to sum up", "because", "since", "while", "also", "besides", "thus", "ultimately", "yet"];
function runChecks(text, d) {
  const low = text.toLowerCase(), w = wordsOf(text).length;
  const paras = text.split(/\n\s*\n|\n/).filter(p => wordsOf(p).length >= 3).length;
  const linkers = LINKERS.filter(l => new RegExp("\\b" + l + "\\b").test(low)).length;
  const uniq = new Set(wordsOf(low)).size;
  const R = {
    greeting: /^\s*(hi|hello|dear|hey|good (morning|afternoon|evening))\b/i.test(text),
    closing: /(best wishes|best regards|kind regards|regards|yours sincerely|yours faithfully|see you|love,|bye|write soon|take care|cheers|all the best)/i.test(text),
    age: /\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty\w*|thirty\w*|forty\w*)\s+(years?\s+old|year-old)|\bi am \d{1,2}\b|\bi'm \d{1,2}\b/i.test(text),
    datetime: /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight|weekend|\d{1,2}\s*(am|pm|o'clock)|\d{1,2}[:.]\d{2}|january|february|march|april|may|june|july|august|september|october|november|december)\b/i.test(text),
    question: /\?/.test(text),
    apology: /\b(sorry|apologi[sz]e|apology)\b/i.test(text),
    opinion: /\b(i believe|i think|in my opinion|in my view|personally|i would argue|from my point of view)\b/i.test(text),
    conclusion: /\b(in conclusion|to sum up|to conclude|overall|all in all|ultimately|in summary)\b/i.test(text),
    recommend: /\b(recommend|suggest|propose|should|ought to|advise)\b/i.test(text),
    formal: (text.match(/\b\w+(n't|'re|'m|'ll|'ve|'d)\b|\b(it's|that's|there's|what's)\b/gi) || []).length <= 1 && w > 20,
    diversity: w >= 20 && uniq / w >= .5
  };
  const list = [{ label: t("chk_words") + ` (${d.min}–${d.max})`, ok: w >= d.min && w <= d.max }].concat(d.checks.map(c => ({
    label: t("chk_" + c.k, { n: c.n }),
    ok: c.k === "paragraphs" ? paras >= c.n : c.k === "linkers" ? linkers >= c.n : !!R[c.k]
  })));
  const sentences = Math.max(1, (text.match(/[.!?]+(\s|$)/g) || []).length);
  return { list, w, paras, linkers, uniq, sentences, avg: Math.round(w / sentences * 10) / 10 };
}
function selfForm(crits) {
  return crits.map(c => `<div class="crit"><strong>${t(c)}</strong><div class="scale">${[0, 1, 2, 3, 4, 5].map(v => `<label><input type="radio" name="${c}" value="${v}"><span>${v}</span></label>`).join("")}</div></div>`).join("");
}
function readSelf(crits) { const v = crits.map(c => $(`[name=${c}]:checked`)); return v.every(Boolean) ? v.map(x => +x.value) : null; }

function writing(id) {
  const d = BANK[id].writing, key = "cefr_draft_" + id;
  introScreen(id, "writing", `${d.time} ${t("min")} · ${d.min}–${d.max} ${t("words")}`, () => {
    busy = true; const started = Date.now();
    $("#tbody").innerHTML = `<div class="col"><div class="prompt"><span class="tag" data-tk="task">${t("task")}</span>
      <h2 style="margin-top:10px">${esc(d.prompt)}</h2><strong data-tk="include">${t("include")}</strong>
      <ul>${d.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
      <label class="sr" for="txt">${t("writing")}</label><textarea id="txt" spellcheck="false" placeholder="Start writing here…"></textarea>
      <div class="count"><span><span data-tk="word_count">${t("word_count")}</span>: <b id="wc">0</b></span>
      <span class="mut">${t("target")}: ${d.min}–${d.max}</span><span class="tag" id="wt"></span>
      <button class="btn" id="fin" style="margin-inline-start:auto" data-tk="submit">${t("submit")}</button></div></div>`;
    const ta = $("#txt");
    ta.value = store.get(key, "");
    const upd = () => {
      const w = wordsOf(ta.value).length; $("#wc").textContent = w;
      const tg = $("#wt"); tg.className = "tag " + (w >= d.min && w <= d.max ? "ok" : "bad");
      tg.textContent = w < d.min ? t("too_short") : w > d.max ? t("too_long") : t("ok_len");
      store.set(key, ta.value);
    };
    ta.oninput = upd; upd(); ta.focus();
    let finished = false;
    const finish = up => {
      if (finished) return; finished = true; cleanup(); busy = true; ta.readOnly = true;
      const text = ta.value, r = runChecks(text, d), dur = Math.round((Date.now() - started) / 1000);
      const autoPct = Math.round(r.list.filter(x => x.ok).length / r.list.length * 100);
      const crits = ["c_task", "c_org", "c_vocab", "c_grammar"];
      $("#timer").textContent = "";
      $("#tbody").innerHTML = `<div class="col">${up ? `<p class="note">${t("time_up")}</p>` : ""}
        <div class="prompt"><h3>${t("auto_checks")}: ${autoPct}%</h3><ul class="checks">${r.list.map(c => `<li class="${c.ok ? "ok" : "bad"}"><b>${c.ok ? "✓" : "✕"}</b>${esc(c.label)}</li>`).join("")}</ul>
        <h3 style="margin-top:18px">${t("stats")}</h3><div class="stats"><div><b>${r.w}</b>${t("word_count")}</div><div><b>${r.sentences}</b>${t("sentences")}</div><div><b>${r.avg}</b>${t("avg_sentence")}</div><div><b>${r.uniq}</b>${t("unique")}</div></div>
        <details class="model"><summary>${t("your_answer")}</summary><div>${esc(text) || t("no_answer")}</div></details>
        <details class="model" open><summary>${t("model")}</summary><div>${esc(d.model)}</div></details></div>
        <form class="prompt" id="sf"><h3>${t("self_title")}</h3><p class="mut">${t("self_sub")}</p>${selfForm(crits)}
        <p class="note" id="sferr" hidden>${t("rate_all")}</p><button class="btn" style="margin-top:16px">${t("save_result")}</button></form></div>`;
      window.scrollTo({ top: 0 });
      $("#sf").onsubmit = e => {
        e.preventDefault(); const v = readSelf(crits);
        if (!v) { $("#sferr").hidden = false; return; }
        const selfPct = Math.round(v.reduce((a, b) => a + b, 0) / (crits.length * 5) * 100);
        const lenFactor = Math.min(1, r.w / d.min); // a text shorter than the minimum loses points proportionally
        const score = Math.round((autoPct * .3 + selfPct * .7) * lenFactor);
        addHist({ ts: Date.now(), level: id, section: "writing", score, detail: `${r.w} ${t("words")}`, dur });
        store.set(key, "");
        resultScreen(id, "writing", score, `${t("auto_checks")}: ${autoPct}% · ${t("self_title")}: ${selfPct}% · ${r.w} ${t("words")}`);
      };
    };
    runTimer(d.time, () => finish(true));
    $("#fin").onclick = () => finish(false);
  });
}

/* ---------- speaking: MediaRecorder + Web Speech API ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
async function getMic() {
  try { if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null; return await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { return null; }
}
function speaking(id) {
  const d = BANK[id].speaking, total = d.tasks.reduce((a, x) => a + x.prep + x.speak, 0);
  introScreen(id, "speaking", `${Math.ceil(total / 60)} ${t("min")} · ${d.tasks.length} ${t("tasks")}`, async () => {
    busy = true; const started = Date.now(), results = [];
    const stream = await getMic();
    if (stream) onLeave(() => stream.getTracks().forEach(tr => tr.stop()));
    const urls = []; onLeave(() => urls.forEach(u => URL.revokeObjectURL(u)));
    const showTask = i => {
      const task = d.tasks[i];
      $("#tbody").innerHTML = `<div class="col"><span class="tag">${t("sp_task_of", { i: i + 1, n: d.tasks.length })}</span>
        <div class="prompt" style="margin-top:10px"><h2>${esc(task.prompt)}</h2></div>
        ${!stream ? `<p class="note">${t("mic_off")}</p>` : !SR ? `<p class="note">${t("no_rec")}</p>` : ""}
        <div class="phase" id="ph"><p class="mut">${t("prepare")}: ${task.prep} s · ${t("speak_now")}: ${task.speak} s</p>
        <button class="btn" id="sp">${t("start_prep")}</button></div></div>`;
      $("#sp").onclick = () => prep(i);
    };
    const prep = i => {
      const task = d.tasks[i];
      $("#ph").innerHTML = `<p><strong>${t("prepare")}</strong></p><div class="big-count" id="cd"></div><button class="btn ghost" id="skip" style="margin-top:14px">${t("skip_prep")}</button>`;
      const stop = countdown(task.prep, l => { const c = $("#cd"); if (c) c.textContent = l; $("#timer").textContent = t("prepare") + " " + mmss(l); }, () => talk(i));
      $("#skip").onclick = () => { stop(); talk(i); };
    };
    const talk = i => {
      const task = d.tasks[i], chunks = [];
      let rec = null, recog = null, finalText = "", interim = "", live = true, t0 = Date.now();
      if (stream) { try { rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data); rec.start(); } catch (e) { rec = null; } }
      if (SR && stream) {
        try {
          recog = new SR(); recog.lang = "en-US"; recog.continuous = true; recog.interimResults = true;
          recog.onresult = e => { interim = ""; for (let k = e.resultIndex; k < e.results.length; k++) { const r = e.results[k]; if (r.isFinal) finalText += r[0].transcript + " "; else interim += r[0].transcript; } const tx = $("#tx"); if (tx) tx.textContent = (finalText + interim) || "…"; };
          recog.onend = () => { if (live) try { recog.start(); } catch (e) {} };
          recog.start();
        } catch (e) { recog = null; }
      }
      onLeave(() => { live = false; try { recog && recog.stop(); } catch (e) {} try { rec && rec.state !== "inactive" && rec.stop(); } catch (e) {} });
      $("#ph").innerHTML = `<p><strong>${stream ? `<span class="dot"></span>${t("recording")}` : t("speak_now")}</strong></p><div class="big-count" id="cd"></div>
        ${recog ? `<p class="mut" id="tx" style="margin-top:12px;font-style:italic">…</p>` : ""}<button class="btn coral" id="st" style="margin-top:14px">${t("stop")}</button>`;
      let ended = false;
      const end = () => {
        if (ended) return; ended = true; stopCd(); live = false;
        const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
        try { recog && recog.stop(); } catch (e) {}
        const after = () => {
          const text = (finalText + interim).trim(), w = wordsOf(text).length;
          const url = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" })) : null;
          if (url) urls.push(url);
          results.push({ prompt: task.prompt, url, text, w, wpm: Math.round(w / secs * 60) });
          if (i + 1 < d.tasks.length) showTask(i + 1); else summary();
        };
        if (rec && rec.state !== "inactive") { rec.onstop = () => setTimeout(after, 300); rec.stop(); } else setTimeout(after, 300);
      };
      const stopCd = countdown(task.speak, l => { const c = $("#cd"); if (c) c.textContent = l; $("#timer").textContent = t("speak_now") + " " + mmss(l); }, end);
      $("#st").onclick = end;
    };
    const summary = () => {
      $("#timer").textContent = "";
      const crits = ["c_fluency", "c_vocab", "c_grammar", "c_pron", "c_task"];
      $("#tbody").innerHTML = `<div class="col">${results.map((r, i) => `<div class="prompt"><span class="tag">${t("sp_task_of", { i: i + 1, n: results.length })}</span>
        <h3 style="margin-top:10px">${esc(r.prompt)}</h3>
        ${r.url ? `<strong>${t("your_recording")}</strong><audio controls src="${r.url}"></audio>` : ""}
        ${SR && stream ? `<strong>${t("transcript")}</strong><p>${esc(r.text) || `<span class="mut">${t("no_transcript")}</span>`}</p>
        <div class="row"><span class="tag">${r.w} ${t("words")}</span><span class="tag">${r.wpm} ${t("wpm")}</span></div>` : ""}</div>`).join("")}
        <form class="prompt" id="sf"><h3>${t("self_title_sp")}</h3><p class="mut">${t("self_sub_sp")}</p>${selfForm(crits)}
        <p class="note" id="sferr" hidden>${t("rate_all")}</p><button class="btn" style="margin-top:16px">${t("save_result")}</button></form></div>`;
      window.scrollTo({ top: 0 });
      $("#sf").onsubmit = e => {
        e.preventDefault(); const v = readSelf(crits);
        if (!v) { $("#sferr").hidden = false; return; }
        const score = Math.round(v.reduce((a, b) => a + b, 0) / (crits.length * 5) * 100);
        const words = results.reduce((a, r) => a + r.w, 0);
        addHist({ ts: Date.now(), level: id, section: "speaking", score, detail: words ? `${words} ${t("words")}` : `${results.length} ${t("tasks")}`, dur: Math.round((Date.now() - started) / 1000) });
        resultScreen(id, "speaking", score, `${t("self_title_sp")}: ${score}%`);
      };
    };
    showTask(0);
  });
}

/* ---------- history ---------- */
function history() {
 document.title = t("history_title") + " — English Level Practice";
  const h = getHist();
  const avg = h.length ? Math.round(h.reduce((a, r) => a + r.score, 0) / h.length) : 0;
  app.innerHTML = `<section class="band"><div class="wrap col">
    <h1>${t("history_title")}</h1><p class="mut">${t("history_sub")}</p>
    ${!h.length ? `<div class="tile" style="text-align:center;padding:40px"><p>${t("history_empty")}</p><a class="btn" href="#levels">${t("hero_cta")}</a></div>` : `
    <div class="stats"><div><b>${h.length}</b>${t("attempts")}</div><div><b>${avg}%</b>${t("avg")}</div>
    ${SKILLS.slice(0, 2).map(s => { const x = h.filter(r => r.section === s); return `<div><b>${x.length ? Math.round(x.reduce((a, r) => a + r.score, 0) / x.length) + "%" : "–"}</b>${t(s)}</div>`; }).join("")}</div>
    <table class="stack"><thead><tr><th>${t("date")}</th><th>${t("level")}</th><th>${t("section")}</th><th>${t("result")}</th><th style="text-align:end">${t("score")}</th></tr></thead><tbody>
    ${h.map(r => `<tr><td>${esc(fmtDate(r.ts))}</td><td><span class="chip" style="--c:${levelById(r.level)?.color || "#333"}">${esc(String(r.level).toUpperCase())}</span></td><td>${esc(t(r.section))}</td><td>${esc(r.detail || "")}${r.dur ? " · " + mmss(+r.dur || 0) : ""}</td><td class="num"><strong>${+r.score || 0}%</strong></td></tr>`).join("")}
    </tbody></table>
    <button class="btn ghost" id="clr" style="margin-top:18px">${t("clear")}</button>`}
  </div></section>`;
  const c = $("#clr");
  if (c) c.onclick = () => {
    const dlg = document.createElement("div"); dlg.className = "dlg";
    dlg.innerHTML = `<div role="dialog" aria-modal="true"><h3>${t("clear_q")}</h3><div class="row" style="margin-top:18px"><button class="btn coral" id="y">${t("yes_delete")}</button><button class="btn ghost" id="n">${t("cancel")}</button></div></div>`;
    document.body.append(dlg); $("#n", dlg).focus();
    $("#n", dlg).onclick = () => dlg.remove();
    $("#y", dlg).onclick = () => { store.set("cefr_history", []); dlg.remove(); history(); };
  };
}

/* ---------- router ---------- */
function render() {
  cleanup(); busy = false; $$(".dlg").forEach(d => d.remove());
  const h = location.hash.slice(1);
  $$(".nav a").forEach(a => a.removeAttribute("aria-current"));
  let m;
  if (h === "history") { history(); $('.nav a[href="#history"]').setAttribute("aria-current", "page"); }
  else if ((m = h.match(/^level-(a1|a2|b1|b2|c1|c2)$/))) levelPage(m[1]);
  else if ((m = h.match(/^(a1|a2|b1|b2|c1|c2)-(reading|listening|writing|speaking)$/))) ({ reading, listening, writing, speaking })[m[2]](m[1]);
  else { home(); if (h === "levels" || h === "how") { const el = document.getElementById(h); el && el.scrollIntoView(); return; } }
  window.scrollTo({ top: 0 });
}
window.addEventListener("hashchange", render);
renderChrome();
render();
}
