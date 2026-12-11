/* JustAct project page. Reads window.PAGE_DATA (assets/js/data.js, written by build/export.py). */
(() => {
  const D = window.PAGE_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ------------------------------------------------------------ chrome: nav, progress, reveal, backdrop */
  const nav = $("#nav"), bar = $(".progress i");
  const navLinks = $$(".links a");
  const veil = $(".backdrop .veil"), bgwall = $("#bgwall");
  const onScroll = () => {
    const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("solid", y > 30);
    bar.style.width = (100 * y / Math.max(1, H)) + "%";
    let cur = null;
    for (const a of navLinks) { const s = $(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = a; }
    navLinks.forEach(a => a.classList.toggle("on", a === cur));
    // the wall of rollouts behind the page: clear behind the hero, veiled under the sections; its films play only there
    veil.style.opacity = Math.min(1, y / (innerHeight * .7)).toFixed(3);
    const live = y < innerHeight * .9 && !document.hidden;
    if (live !== onScroll.live) { onScroll.live = live; $$("video", bgwall).forEach(v => live ? v.play().catch(() => {}) : v.pause()); }
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  document.addEventListener("visibilitychange", () => { onScroll.live = null; onScroll(); });

  const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  const watchReveal = el => { el.classList.add("reveal"); rev.observe(el); };
  $$(".reveal").forEach(el => rev.observe(el));

  // a soft light follows the pointer over glass cards
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  // videos load and play only while seen (little CPU when scrolled away)
  const lazy = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }), { threshold: .2 });
  const lazyPlay = (v, rate) => { v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; if (rate) v.addEventListener("loadedmetadata", () => v.playbackRate = rate); lazy.observe(v); };
  $$("video.lazyplay").forEach(v => lazyPlay(v));

  /* ------------------------------------------------------------ lightbox */
  const lb = $("#lightbox");
  const openLB = (src, isImg) => {
    lb.querySelector("video, img")?.remove();
    const m = isImg ? h("img") : h("video");
    m.src = src; if (!isImg) { m.controls = true; m.autoplay = true; m.muted = true; m.playsInline = true; }
    lb.prepend(m); lb.hidden = false;
  };
  lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "BUTTON") { lb.hidden = true; lb.querySelector("video")?.pause(); } });
  addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  /* ------------------------------------------------------------ the wall: four rows of rollouts, opposite ways */
  (() => {
    const tiles = [...D.gallery.map(g => ({ img: `assets/gal/${g.id}.jpg`, vid: `assets/gal/${g.id}.mp4` })),
      ...D.atoms.map(a => ({ img: `assets/atom/${a.atom}.jpg`, vid: `assets/atom/${a.atom}.mp4` })),
      ...D.featured.map(e => ({ img: `assets/ep/${e.id}.jpg`, top: true }))];
    const ROWS = 4, DUR = [96, 118, 104, 126];
    for (let r = 0; r < ROWS; r++) {
      const row = h("div", "wrow" + (r % 2 ? " rev" : "")), track = h("div", "wtrack");
      track.style.setProperty("--dur", DUR[r] + "s");
      const mine = tiles.filter((_, i) => i % ROWS === r);
      const live = mine.findIndex(t => t.vid);
      [...mine, ...mine].forEach((t, i) => {
        const c = h("div", "wt");
        if (i === live + 2 && t.vid) { const v = h("video"); v.src = t.vid; v.poster = t.img; v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; c.append(v); }
        else { const im = h("img"); im.src = t.img; im.alt = ""; if (t.top) im.className = "top"; c.append(im); }
        track.append(c);
      });
      row.append(track); bgwall.append(row);
    }
    onScroll.live = null; onScroll();
  })();

  /* ------------------------------------------------------------ atomic moves */
  const agrid = $("#agrid");
  D.atoms.forEach((a, i) => {
    const c = h("article", "acard");
    const v = h("video"); v.dataset.src = `assets/atom/${a.atom}.mp4`; v.poster = `assets/atom/${a.atom}.jpg`;
    const where = (a.task || "").split(":")[0].replace(/_/g, " ");
    c.append(v, h("div", "ab", `<b>${esc(a.atom)}</b><span>${esc(a.what)}</span><em>${esc(where)} · ${a.speed}×</em>`));
    c.addEventListener("click", () => openLB(v.dataset.src));
    agrid.append(c); c.style.transitionDelay = (i % 4) * 60 + "ms"; watchReveal(c);
    lazyPlay(v);
  });

  /* ------------------------------------------------------------ a call, as text */
  function callHTML(c) {
    const parts = Object.entries(c).map(([k, v]) => {
      let val;
      if (typeof v === "string") val = `<span class="s">"${esc(v)}"</span>`;
      else if (typeof v === "number") val = `<span class="n">${+v.toFixed(1) === Math.round(v) ? Math.round(v) : +v.toFixed(1)}</span>`;
      else val = `<span class="n">${esc(JSON.stringify(v).replace(/\.0(?=[,\]])/g, ""))}</span>`;
      return k === "call" ? `<span class="k">${esc(v)}</span>` : `<span class="p">${esc(k)}=</span>${val}`;
    });
    if (c.line) return `<span class="k">${esc(c.call)}</span><span class="p">${esc(c.line.slice(c.call.length))}</span>`;
    return parts[0] + "(" + parts.slice(1).join(", ") + ")";
  }
  const wrap = (s, n = 64) => { const out = []; let line = ""; for (const w of s.split(/\s+/)) { if ((line + " " + w).trim().length > n) { out.push(line.trim()); line = w; } else line += " " + w; } if (line.trim()) out.push(line.trim()); return out; };

  const coin = D.featured.find(e => e.id.includes("coin")) || D.featured[0];
  $("#idea-calls").innerHTML = [...wrap(coin.instruction, 52).map(l => `<span class="c0"># ${esc(l)}</span>`), "",
    ...coin.asks[0].calls.map(callHTML)].join("\n");

  /* ------------------------------------------------------------ visual servo: tabs */
  const svTabs = $("#sv-tabs"), svImg = $("#sv-img"), strip = $("#sv-strip"), chart = $("#sv-chart");
  const svVid = $("#sv-vid"), svV = $("video", svVid);
  const TAKE_STEPS = [
    ["P onto Q", "The move knows where the jaws should close, from the thing's box, and sets off straight in."],
    ["Look with the wrist", "Every few ticks the wrist camera takes a picture and the thing is outlined in it; the robot's own fingers are masked out."],
    ["Measure across", "The camera sits on the grip line (pink). How far the outline's middle lies from it, across the jaws, is what a look says (the curve)."],
    ["Move the goal, keep going", "The goal moves by what was seen and the hand keeps going in. A look cut by the frame or the fingers says nothing and moves nothing."]];
  const SV = [
    ...D.servo.takes.map(t => ({ kind: "take", tab: t.name, h: "Take · " + t.name, lbl: `${t.arm} wrist · ${t.task.replace(/_/g, " ")}`, looks: t.looks.map(l => l.img), take: t, steps: TAKE_STEPS,
      legend: [["lm", "the grip line"], ["ly", "the offset across, look by look"]] })),
    { kind: "hang", tab: "mug onto a rack · hang", h: "Hang · the handle shown to the other hand", lbl: "the other hand's wrist", looks: D.servo.hang.looks, video: "assets/servo/hang.mp4",
      steps: [["Where is the hole?", "Once the mug is taken, where the hole of its handle is in the hand is only a guess from how it was taken (red)."],
        ["Show it", "So the holding hand turns the handle toward the free hand's wrist camera, which finds the hole of the handle (green)."],
        ["Hang by what is seen", "The hang goes by the hole as seen — one mug after another."]],
      legend: [["lr", "the hole, as thought"], ["lg", "the hole, as seen"]] },
    { kind: "plug", tab: "charger into a strip · insert", h: "Insert · led from above by the free hand", lbl: "the other hand's wrist, over the slots", looks: D.servo.plug.looks, video: "assets/servo/plug.mp4", stacked: true,
      steps: [["The holding hand is blind", "A charger held in the jaws hides the strip from its own wrist."],
        ["The free hand looks", "The other arm brings its camera over the slots and watches from above."],
        ["Pressed in by that view", "The blades are lined up over the slots and the press goes down led by that view. The slots are 1.8 mm wide."]],
      legend: [["lc", "the other hand's view"]] },
  ];
  let sv = null, svK = 0, svHold = 0;
  // the chart is drawn at the size it is shown (no stretching: round dots, straight text)
  const drawChart = looks => {
    const W = Math.max(200, chart.clientWidth || 600), Hh = 70, xs = looks.map((_, i) => 16 + i * (W - 32) / Math.max(1, looks.length - 1));
    chart.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
    const vals = looks.map(s => s.across_mm), mx = Math.max(...vals.filter(v => v != null).map(Math.abs), 1);
    const y = v => Hh / 2 - (v / mx) * (Hh / 2 - 10);
    let p = ""; vals.forEach((v, i) => { if (v != null) p += (p ? "L" : "M") + xs[i].toFixed(1) + " " + y(v).toFixed(1); });
    chart.innerHTML = `<line x1="0" x2="${W}" y1="${Hh / 2}" y2="${Hh / 2}" stroke="#FF2E88" stroke-dasharray="4 5" stroke-width="1.2" opacity=".8"/>
      <path d="${p}" fill="none" stroke="#FFB800" stroke-width="2.4" stroke-linejoin="round"/>` +
      vals.map((v, i) => v == null ? "" : `<circle cx="${xs[i]}" cy="${y(v)}" r="3.6" fill="${looks[i].used ? "#FFB800" : "#0e1116"}" stroke="#FFB800" stroke-width="1.6"/>`).join("") +
      `<circle id="sv-dot" r="7" fill="none" stroke="#00D1E8" stroke-width="2"/>`;
    chart.dataset.xs = JSON.stringify(xs); chart.dataset.ys = JSON.stringify(vals.map(v => v == null ? Hh / 2 : y(v)));
  };
  addEventListener("resize", () => { if (sv && sv.take) { drawChart(sv.take.looks); showLook(svK); } });
  const showLook = k => {
    svK = k = (k + sv.looks.length) % sv.looks.length;
    svImg.src = sv.looks[k];
    $$("i", strip).forEach((el, i) => el.classList.toggle("on", i <= k));
    const [t, a, u] = [$("#sv-tick"), $("#sv-across"), $("#sv-used")];
    if (sv.take) {
      const s = sv.take.looks[k];
      t.textContent = "look " + (k + 1) + " · tick " + s.tick;
      a.textContent = s.across_mm == null ? "across: cut" : `across ${s.across_mm > 0 ? "+" : ""}${s.across_mm.toFixed(1)} mm`;
      u.textContent = s.used ? "used ✓" : (s.cut ? "cut · not used" : "not used"); u.className = "u " + (s.used ? "yes" : "no");
      const xs = JSON.parse(chart.dataset.xs), ys = JSON.parse(chart.dataset.ys), dot = $("#sv-dot");
      dot.setAttribute("cx", xs[k]); dot.setAttribute("cy", ys[k]);
      const on = k === 0 ? 0 : k < 2 ? 1 : k < sv.looks.length - 2 ? 2 : 3;
      $$("li", $("#sv-steps")).forEach((li, i) => li.classList.toggle("on", i === on));
    } else {
      t.textContent = "look " + (k + 1) + " of " + sv.looks.length; a.textContent = ""; u.textContent = "";
      $$("li", $("#sv-steps")).forEach((li, i) => li.classList.toggle("on", i === Math.min(k, sv.steps.length - 1)));
    }
    [a, u].forEach(x => x.style.display = x.textContent ? "" : "none");
  };
  const pickSV = (it, b) => {
    sv = it;
    $$("button", svTabs).forEach(x => x.classList.toggle("on", x === b));
    it.looks.forEach(src => { const i = new Image(); i.src = src; });
    strip.innerHTML = ""; it.looks.forEach((_, i) => { const s = h("i"); s.addEventListener("click", () => { svHold = 6; showLook(i); }); strip.append(s); });
    $("#sv-chartbox").style.display = it.take ? "" : "none"; strip.classList.toggle("low", !it.take);
    if (it.take) drawChart(it.take.looks);
    $("#sv-lbl").textContent = it.lbl; $("#sv-h").textContent = it.h;
    $("#sv-steps").innerHTML = it.steps.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("");
    $("#sv-legend").innerHTML = it.legend.map(([c, t]) => `<span><i class="${c}"></i>${esc(t)}</span>`).join("");
    svVid.hidden = !it.video; svVid.classList.toggle("stacked", !!it.stacked);
    if (it.video) { svV.src = it.video; svV.play().catch(() => {}); } else { svV.pause(); svV.removeAttribute("src"); svV.load(); }
    showLook(0);
  };
  SV.forEach((it, i) => {
    const b = h("button", "", esc(it.tab) + (it.kind !== "take" ? "" : ""));
    if (it.kind !== "take") b.classList.add("alt");
    b.addEventListener("click", () => pickSV(it, b)); svTabs.append(b);
    if (!i) pickSV(it, b);
  });
  let svSeen = false;
  new IntersectionObserver(es => es.forEach(e => { svSeen = e.isIntersecting; if (svSeen && sv.video) svV.play().catch(() => {}); else svV.pause(); }), { threshold: .2 }).observe($(".svbox"));
  setInterval(() => { if (!svSeen || document.hidden) return; if (svHold > 0) { svHold--; return; } showLook(svK + 1); }, 1000);

  /* ------------------------------------------------------------ calls ↔ scene */
  const KIND = { direct: "the move, called directly (no model in this one)", first: "first answer", next: "the next calls", "not made": "after a call that was not made", wrong: "after the plan was checked" };
  const vid = $("#vid"), code = $("#code"), segs = $("#segs"), playhead = $("#playhead"), stamp = $("#stamp");
  let cur = null, lines = [], speed = 2, lastActive = -1, lastStamp = -1;

  function build(ep) {
    cur = ep; lines = []; code.innerHTML = ""; lastActive = -1; lastStamp = -1; tick.ask = -1;
    $("#file").textContent = ep.task + ".calls";
    $("#note").textContent = ep.note;
    let no = 0;
    const add = (cls, html, extra = {}) => { const el = h("div", "ln " + cls, `<span class="no">${++no}</span><span class="tx">${html}</span><span class="res"></span>`); code.append(el); lines.push(Object.assign({ el }, extra)); return el; };
    wrap("task: " + ep.instruction, 54).forEach(l => add("cm", "# " + esc(l)));
    add("cm", "");
    const runByAsk = {};
    ep.calls.forEach(c => (runByAsk[c.ask] ||= []).push(c));
    ep.asks.forEach((a, i) => {
      if (i > 0) add("cm", "");
      (a.told || []).forEach(t => wrap("told: " + t, 56).forEach(l => add("told", esc(l))));
      add("hd", a.kind === "direct" ? esc(KIND.direct) : `ask ${i + 1} · ${esc(KIND[a.kind] || a.kind)}`, { ask: i, t: a.t });
      wrap(a.reasoning, 56).forEach(l => add("cm", "# " + esc(l)));
      const ran = runByAsk[i] || [];
      let j = 0;
      a.calls.forEach(pc => {
        if (pc.call === "done") { add("call", callHTML(pc), { done: true }); return; }
        const jj = j++, r = ran.find(c => c.of_ask === jj);
        const el = add("call" + (r ? "" : " skip"), callHTML(pc), r ? { run: r } : {});
        if (r) el.addEventListener("click", () => { vid.currentTime = r.t0 + .05; vid.play(); });
      });
    });
    segs.innerHTML = "";
    const T = ep.seconds;
    ep.calls.forEach(c => { const s = h("i", c.ok === false && c.why !== "ended" ? "bad" : ""); s.style.left = (100 * c.t0 / T) + "%"; s.style.width = Math.max(.6, 100 * (c.t1 - c.t0) / T - .4) + "%"; segs.append(s); });
    ep.asks.forEach(a => { if (a.t != null) { const s = h("i", "ask"); s.style.left = (100 * a.t / T) + "%"; segs.append(s); } });
    vid.src = `assets/ep/${ep.id}.mp4`; vid.poster = `assets/ep/${ep.id}.jpg`;
    vid.playbackRate = speed; vid.load();
    showAsk(0);
  }
  function showAsk(i) {
    const a = cur.asks[i]; if (!a) return;
    $("#askimg").src = a.image ? `assets/ep/${cur.id}-ask${a.n}.jpg` : "";
    $("#asked").style.display = a.image ? "" : "none";
    $("#askcap").innerHTML = `<b>ask ${i + 1}</b> — the head picture the model answered from, its things numbered.`;
  }
  $("#askimg").addEventListener("click", e => openLB(e.target.src, true));

  function tick() {
    if (!cur) return;
    const t = vid.currentTime, T = cur.seconds;
    playhead.style.left = (100 * Math.min(1, t / T)) + "%";
    $("#clock").textContent = t.toFixed(1) + " s";
    let active = -1, askNow = 0;
    lines.forEach((L, k) => {
      if (L.ask != null && L.t != null && t >= L.t - .01) askNow = L.ask;
      if (L.run) {
        const ran = t >= L.run.t1 - .05, now = t >= L.run.t0 && t < L.run.t1 - .05;
        L.el.classList.toggle("ran", ran);
        if (ran && !L.el.dataset.set) {
          const ok = L.run.ok !== false || L.run.why === "ended";
          const r = L.el.querySelector(".res"); r.className = "res " + (ok ? "ok" : "bad");
          r.textContent = (ok ? "✓ " : "✗ ") + (L.run.why === "ended" ? "task done" : (L.run.why || "done"));
          L.el.dataset.set = 1;
        }
        if (!ran && L.el.dataset.set) delete L.el.dataset.set;
        if (now) active = k;
      }
      if (L.done) { const ran = t >= T - .3; L.el.classList.toggle("ran", ran); const r = L.el.querySelector(".res"); r.className = "res ok"; r.textContent = "✓"; }
    });
    lines.forEach((L, k) => L.el.classList.toggle("now", k === active));
    if (active !== lastActive && active >= 0) code.scrollTo({ top: lines[active].el.offsetTop - code.clientHeight * .38, behavior: "smooth" });
    lastActive = active;
    const ended = cur.calls.findIndex(c => t >= c.t1 - .05 && t < c.t1 + 1.6);
    if (ended !== lastStamp) {
      lastStamp = ended;
      if (ended >= 0) {
        const c = cur.calls[ended], ok = c.ok !== false || c.why === "ended";
        stamp.className = "stamp show " + (ok ? "ok" : "bad");
        stamp.textContent = (ok ? "✓ " : "✗ ") + (c.why === "ended" ? "task done" : (c.why || "done"));
      } else stamp.className = "stamp";
    }
    if (askNow !== tick.ask) { tick.ask = askNow; showAsk(askNow); }
    const st = $("#state"); const fin = t >= T - .3; st.textContent = fin ? "done · simulator says success" : "running"; st.classList.toggle("done", fin);
  }
  const loop = () => { tick(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);

  const tabs = $("#tabs");
  D.featured.forEach((ep, i) => {
    const b = h("button", i ? "" : "on", esc(ep.title));
    b.addEventListener("click", () => { $$("button", tabs).forEach(x => x.classList.toggle("on", x === b)); build(ep); vid.play().catch(() => {}); });
    tabs.append(b);
  });
  build(D.featured[0]);
  const play = $("#play");
  play.addEventListener("click", () => vid.paused ? vid.play() : vid.pause());
  vid.addEventListener("play", () => play.textContent = "❚❚"); vid.addEventListener("pause", () => play.textContent = "▶");
  vid.addEventListener("ended", () => setTimeout(() => { vid.currentTime = 0; vid.play().catch(() => {}); }, 2500));
  $$("#speeds button").forEach(b => b.addEventListener("click", () => { speed = +b.dataset.s; vid.playbackRate = speed; $$("#speeds button").forEach(x => x.classList.toggle("on", x === b)); }));
  vid.addEventListener("loadedmetadata", () => vid.playbackRate = speed);
  $("#bar").addEventListener("click", e => { const r = e.currentTarget.getBoundingClientRect(); vid.currentTime = cur.seconds * (e.clientX - r.left) / r.width; });
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vid.play().catch(() => {}) : vid.pause()), { threshold: .3 }).observe($("#stage"));

  /* ------------------------------------------------------------ another way */
  const againEl = $("#againcards");
  // the same five beats for every example: the call that was not made, what the model was told, its answer, the
  // first call of that answer, and how the episode ended
  const short = (t, n) => t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + " …" : t;
  const callText = c => { const t = document.createElement("div"); t.innerHTML = callHTML(c.call); return t.textContent; };
  const chainOf = ep => {
    const bad = ep.calls.find(c => c.ok === false && c.why !== "ended");
    const next = ep.asks[bad.ask + 1];
    const after = ep.calls.filter(c => c.ask === bad.ask + 1);
    const last = ep.calls[ep.calls.length - 1];
    const told = short((next.told[0] || "").replace(/^\{.*?\} came to /, "came to "), 150);
    const rest = ep.calls.length - ep.calls.indexOf(after[0]) - 1;
    return [
      { k: "bad", x: `${esc(callText(bad))}<em>${esc(bad.why)}</em>` },
      { k: "told", x: `<b>told</b> — ${esc(told)}` },
      { k: "ask", x: `<b>answers</b> — “${esc(short(next.reasoning.split(/(?<=\.)\s/)[0], 150))}”` },
      { k: "ok", x: `${esc(callText(after[0]))}<em>${esc(after[0].why)}</em>` },
      { k: "ok", x: `<em>${rest ? rest + " more call" + (rest === 1 ? "" : "s") + " · " : ""}done · the simulator says success</em>` },
    ];
  };
  D.again.forEach(ep => {
    const c = h("article", "card acard2");
    const v = h("video"); v.dataset.src = `assets/ep/${ep.id}.mp4`; v.poster = `assets/ep/${ep.id}.jpg`;
    const fig = h("div", "av"); fig.append(v, h("span", "hud h1", "HEAD"));
    lazyPlay(v, 3);
    c.append(fig, h("h3", null, esc(ep.title)), h("p", "q", esc(ep.note)));
    const ch = h("div", "chain");
    chainOf(ep).forEach((it, i) => { const lk = h("div", "lk " + it.k, `<span class="b">${{ ok: "✓", bad: "✗", ask: "↻", told: "↩", chk: "!", more: "⋯" }[it.k]}</span><span class="x">${it.x}</span>`); lk.style.transitionDelay = (i * 80) + "ms"; ch.append(lk); });
    c.append(ch);
    const go = h("button", "go", "Watch it with the calls →");
    go.addEventListener("click", () => { $$("#tabs button").forEach(x => x.classList.remove("on")); build(ep); $("#rollouts").scrollIntoView(); vid.play().catch(() => {}); });
    c.append(go);
    againEl.append(c); watchReveal(c);
  });

  /* ------------------------------------------------------------ libero: small cards, all successes */
  const lib = $("#lib");
  D.libero.forEach((L, i) => {
    const c = h("article", "lcard");
    const v = h("video"); v.dataset.src = `assets/lib/${L.id}.mp4`; v.poster = `assets/lib/${L.id}.jpg`;
    const skills = [...new Set(L.plans.flatMap(p => p.plan.map(s => s.skill)))].slice(0, 4);
    c.append(v, h("div", "lb", `<span class="suite">${esc(L.suite.replace("LIBERO-Pro · ", ""))}${L.plans.length > 1 ? `<i>planned again</i>` : ""}</span><b>${esc(L.task)}</b><span class="sks">${skills.map(s => `<u>${esc(s)}</u>`).join("")}</span>`));
    c.addEventListener("click", () => openLB(v.dataset.src));
    lib.append(c); c.style.transitionDelay = (i % 6) * 50 + "ms"; watchReveal(c);
    lazyPlay(v);
  });

  /* ------------------------------------------------------------ wall */
  const grid = $("#grid");
  D.gallery.forEach((g, i) => {
    const c = h("div", "gcard");
    const img = h("img"); img.src = `assets/gal/${g.id}.jpg`; img.alt = g.title; img.loading = "lazy";
    const v = h("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.dataset.src = `assets/gal/${g.id}.mp4`;
    c.append(img, v, h("div", "cap", `<b>${esc(g.title)}</b>`));
    grid.append(c); c.style.transitionDelay = (i % 4) * 70 + "ms"; watchReveal(c);
    const start = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => c.classList.add("live")).catch(() => {}); };
    const stop = () => { v.pause(); c.classList.remove("live"); };
    c.addEventListener("pointerenter", start); c.addEventListener("pointerleave", stop);
    c.addEventListener("click", () => openLB(v.dataset.src));
  });

})();
