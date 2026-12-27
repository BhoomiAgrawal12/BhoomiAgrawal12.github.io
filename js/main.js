(function () {
  "use strict";
  const D = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGSAP && !reduced;
  if (!animate) document.documentElement.classList.add("reduced");
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- tiny seeded RNG so visuals look the same every load ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* =======================================================
     RENDER CONTENT
  ======================================================= */
  // marquee
  function marqueeHTML(items) {
    return items.map((s) => `<span class="marquee__item">${s}<i>✦</i></span>`).join("");
  }
  const half = Math.ceil(D.skills.length / 2);
  const rowA = D.skills.slice(0, half), rowB = D.skills.slice(half);
  $("#marquee1").innerHTML = marqueeHTML(rowA) + marqueeHTML(rowA);
  $("#marquee2").innerHTML = marqueeHTML(rowB) + marqueeHTML(rowB);

  // experience
  const total = D.experience.length;
  $("#timeline").insertAdjacentHTML("beforeend", D.experience.map((j, i) => `
    <article class="card job reveal">
      <span class="job__node">${String(total - i).padStart(2, "0")}</span>
      <div class="job__meta">
        <div class="job__period">${j.period}</div>
        <div class="job__company">${j.company}</div>
        <div class="job__role">${j.role}</div>
        ${j.current ? '<span class="job__now"><span class="dot dot--live"></span>current</span>' : ""}
      </div>
      <div>
        <ul class="job__points">${j.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        <div class="job__metrics">${j.metrics.map((m) => `
          <div class="metric">
            <div class="metric__v">${m.prefix || ""}<span data-count="${m.value}" data-decimals="${m.decimals || 0}">${m.value}</span>${m.suffix || ""}</div>
            <div class="metric__l">${m.label}</div>
          </div>`).join("")}</div>
        <div class="tags">${j.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
    </article>`).join(""));

  // project visuals (inline animated SVG, one style per project)
  const V = {
    graph(r) {
      const pts = Array.from({ length: 15 }, () => [30 + r() * 340, 40 + r() * 160]);
      let edges = "";
      pts.forEach((p, i) => {
        const near = pts.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 2);
        near.forEach(([j]) => {
          const flow = r() < 0.4;
          edges += `<line x1="${p[0]}" y1="${p[1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" class="${flow ? "v-stroke v-flow" : "v-dim"}" stroke-width="1.2"/>`;
        });
      });
      const nodes = pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${3 + r() * 3}" class="v-node" style="animation-delay:${(-r() * 2.6).toFixed(2)}s"/>`).join("");
      return edges + nodes;
    },
    mask(r) {
      let s = "";
      for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) {
        const anim = r() < 0.22;
        s += `<rect x="${x * 25 + 2}" y="${y * 25 + 2}" width="21" height="21" rx="3" fill="rgba(255,255,255,0.04)" ${anim ? `class="v-cell" style="animation-delay:${(-r() * 3.2).toFixed(2)}s"` : ""}/>`;
      }
      return s + `<rect x="110" y="96" width="180" height="38" rx="8" fill="#0b0b11" stroke="var(--c)"/><text x="200" y="120" text-anchor="middle" font-family="JetBrains Mono" font-size="13" class="v-fill">PII:AADHAAR#1</text>`;
    },
    wave() {
      const path = (amp, f, ph) => {
        let d = "M0 115";
        for (let x = 0; x <= 800; x += 4) d += ` L${x} ${(115 + Math.sin((x / 200) * Math.PI * 2 * f + ph) * amp * (0.6 + 0.4 * Math.sin((x / 200) * Math.PI * 2))).toFixed(1)}`;
        return d;
      };
      let grid = "";
      for (let x = 0; x <= 400; x += 40) grid += `<line x1="${x}" y1="0" x2="${x}" y2="230" class="v-dim" stroke-width="0.6"/>`;
      return grid + `<g class="v-wave"><path d="${path(55, 2, 0)}" class="v-stroke" stroke-width="2"/><path d="${path(30, 4, 1)}" class="v-dim" stroke-width="1.4"/></g>`;
    },
    rain(r) {
      let drops = "";
      for (let i = 0; i < 34; i++) {
        const x = r() * 400;
        drops += `<line x1="${x}" y1="0" x2="${x - 3}" y2="14" class="v-stroke v-drop" stroke-width="1.2" opacity=".7" style="animation-delay:${(-r() * 1.4).toFixed(2)}s;animation-duration:${(1.1 + r() * 0.8).toFixed(2)}s"/>`;
      }
      return drops + `<path d="M130 130 Q200 40 270 130 Q258 120 246 130 Q234 120 223 130 Q211 120 200 130 Q189 120 177 130 Q166 120 154 130 Q142 120 130 130Z" class="v-fill" fill-opacity=".18" stroke="var(--c)" stroke-width="2"/><path d="M200 130 L200 186 Q200 198 188 196" class="v-stroke" stroke-width="2.4" stroke-linecap="round"/>`;
    },
    docs(r) {
      let docs = "";
      [[40, 40], [62, 58], [84, 76]].forEach(([x, y], i) => {
        docs += `<g class="v-doc" style="animation-delay:${-i * 0.7}s"><rect x="${x}" y="${y}" width="74" height="96" rx="6" fill="#15151e" stroke="rgba(255,255,255,.18)"/>`;
        for (let l = 0; l < 6; l++) docs += `<rect x="${x + 10}" y="${y + 14 + l * 12}" width="${30 + r() * 34}" height="4" rx="2" fill="rgba(255,255,255,.14)"/>`;
        docs += "</g>";
      });
      let table = "";
      for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++)
        table += `<rect x="${250 + x * 30}" y="${50 + y * 26}" width="26" height="22" rx="3" fill="rgba(255,255,255,0.05)" ${r() < 0.5 ? `class="v-cell" style="animation-delay:${(-r() * 3).toFixed(2)}s"` : ""}/>`;
      return docs + `<path d="M178 115 L238 115" class="v-stroke v-flow" stroke-width="2"/><path d="M232 109 L240 115 L232 121" class="v-stroke" stroke-width="2"/>` + table;
    },
    pulse() {
      let grid = "";
      for (let y = 20; y < 230; y += 30) grid += `<line x1="0" y1="${y}" x2="400" y2="${y}" class="v-dim" stroke-width="0.6"/>`;
      const d = "M0 125 L80 125 L95 125 L105 95 L115 150 L127 50 L139 180 L150 125 L220 125 L235 125 L245 100 L255 145 L267 65 L279 168 L290 125 L400 125";
      return grid + `<path d="${d}" class="v-dim" stroke-width="1.5"/><path d="${d}" class="v-stroke v-ecg" stroke-width="2.6" stroke-linejoin="round"/>`;
    },
    chat() {
      const b = [[24, 26, 170, "l"], [206, 66, 170, "r"], [24, 106, 140, "l"], [176, 146, 200, "r"]];
      let s = b.map(([x, y, w, side], i) => `<g class="v-bubble" style="animation-delay:${i * 0.55}s"><rect x="${x}" y="${y}" width="${w}" height="30" rx="14" ${side === "r" ? 'class="v-fill" fill-opacity=".85"' : 'fill="#1d1d28"'}/><rect x="${x + 14}" y="${y + 13}" width="${w * 0.55}" height="4" rx="2" fill="${side === "r" ? "#0a0a0a" : "rgba(255,255,255,.3)"}" opacity=".6"/></g>`).join("");
      return s + `<g class="v-bubble" style="animation-delay:2.4s"><rect x="24" y="186" width="352" height="30" rx="8" fill="none" stroke="var(--c)" stroke-dasharray="4 4"/><text x="40" y="205" font-family="JetBrains Mono" font-size="11" class="v-fill">✦ digest: 3 decisions, 2 links, 1 meme</text></g>`;
    },
    wipe(r) {
      let s = "";
      for (let i = 0; i < 8; i++) {
        const y = 22 + i * 25, w = 200 + r() * 150;
        s += `<rect x="24" y="${y}" width="352" height="12" rx="3" fill="rgba(255,255,255,.04)"/><rect x="24" y="${y}" width="${w}" height="12" rx="3" class="v-fill v-wipe" fill-opacity=".75" style="animation-delay:${i * 0.12}s"/>`;
      }
      return s;
    },
    bars(r) {
      let s = `<line x1="20" y1="70" x2="380" y2="70" class="v-stroke" stroke-dasharray="5 6" stroke-width="1" opacity=".6"/>`;
      for (let i = 0; i < 12; i++) {
        const h = 40 + r() * 140;
        s += `<rect x="${26 + i * 30}" y="${210 - h}" width="20" height="${h}" rx="3" class="${i % 3 === 0 ? "v-fill" : ""} v-bar" ${i % 3 ? 'fill="rgba(255,255,255,.12)"' : ""} style="animation-delay:${(-r() * 3).toFixed(2)}s"/>`;
      }
      return s;
    },
  };
  const svg = (inner, fit = "slice") => `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true">${inner}</svg>`;

  $("#projTrack").innerHTML = D.projects.map((p, i) => `
    <article class="card proj reveal" data-accent="${p.accent}">
      <div class="proj__visual">
        <span class="proj__idx">P/${String(i + 1).padStart(2, "0")}</span>
        <span class="proj__badge">${p.badge}</span>
        ${svg(V[p.visual](rng(i * 977 + 13)))}
      </div>
      <div class="proj__body">
        <h3 class="proj__name">${p.name}</h3>
        <div class="proj__metric">${p.metric}</div>
        <p class="proj__blurb">${p.blurb}</p>
        <div class="proj__foot">
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <a class="proj__link" href="${p.url}" target="_blank" rel="noopener" aria-label="${p.name} on GitHub" data-cursor="code">↗</a>
        </div>
      </div>
    </article>`).join("") + `
    <div class="proj__end reveal">
      <span class="sec-idx mono">and 60+ more</span>
      <h3>Hackathon builds, experiments &amp; <em>2 AM ideas</em>.</h3>
      <a class="btn btn--ghost magnetic" href="https://github.com/BhoomiAgrawal12?tab=repositories" target="_blank" rel="noopener">all repos on GitHub <span class="arr">↗</span></a>
    </div>`;
  $("#projTotal").textContent = String(D.projects.length).padStart(2, "0");

  // open source
  $("#ossOrgs").innerHTML = D.oss.orgs.map((o) => `
    <a class="card org reveal" data-c="${o.color}" href="${o.url}" target="_blank" rel="noopener" data-cursor="repo">
      <div class="org__name">${o.name}</div>
      <div class="org__repo">${o.repo}</div>
      <div class="org__note">${o.note}</div>
      <div class="org__count"><b>${o.merged}</b><span>${o.merged ? "merged" : "in review"}</span></div>
    </a>`).join("");
  $("#gitLines").innerHTML = D.oss.prs.map((p) => `
    <a class="gl" data-c="${p.color}" href="${p.url}" target="_blank" rel="noopener">
      <span class="gl__g">${p.state === "merged" ? "●" : "○"}</span>
      <span class="gl__n">#${p.n}</span>
      <span class="gl__t"><small>${p.repo}</small>${p.title}</span>
      <span class="gl__s ${p.state}">${p.state}</span>
    </a>`).join("") + `<p class="gl-end">(END) <span class="caret"></span></p>`;

  // wins board
  const tilts = [-6, 4, -3, 5, -4, 7, -2, 3];
  $("#board").innerHTML = D.wins.map((w, i) => {
    return `
    <figure class="polaroid" style="--r:${tilts[i % tilts.length]}deg;z-index:${i + 1};animation:bob ${6 + (i % 3)}s ease-in-out ${-i * 1.1}s infinite">
      <span class="polaroid__tape"></span>
      <div class="polaroid__img">
        <div class="polaroid__ph"><span>${w.icon}</span></div>
        <img src="${w.photo}" alt="${w.title} ${w.year}" loading="lazy" draggable="false" style="object-position:${w.pos || "50% 50%"}" onerror="this.remove()" />
      </div>
      <figcaption>
        <div class="polaroid__cap">${w.title}</div>
        <div class="polaroid__meta"><span>${w.detail}</span><b>${w.year}</b></div>
      </figcaption>
    </figure>`;
  }).join("") + `<span class="board__hint">↻ drag the polaroids</span>`;
  $("#achv").innerHTML = D.achievements.map((a) => a.url
    ? `<li class="card reveal"><a href="${a.url}" target="_blank" rel="noopener"><b>${a.k} <span class="achv__arr">↗</span></b><span>${a.v}</span></a></li>`
    : `<li class="card reveal"><b>${a.k}</b><span>${a.v}</span></li>`).join("");

  // every hackathon win on one path, oldest to newest
  $("#hattrick").innerHTML = `
    <div class="hattrick__head">
      <div class="hattrick__n">${D.hackathons.length}×</div>
      <p><b>Hackathon winner.</b><span>${D.hackathons.length} wins since 2024, including a Smart India → Singapore hat-trick.</span></p>
    </div>
    <ol class="hattrick__path">${D.hackathons.map((h) => `
      <li class="${h.sih ? "is-sih" : ""}">
        <span class="hattrick__dot">🏆</span>
        <span class="hattrick__year mono">${h.year}</span>
        <b>${h.title}</b>
        <span class="hattrick__what">${h.what}</span>
        <span class="hattrick__where mono">${h.where}${h.url ? ` · <a href="${h.url}" target="_blank" rel="noopener">post ↗</a>` : ""}</span>
        ${h.sih ? '<span class="hattrick__tag mono">hat-trick</span>' : ""}
      </li>`).join("")}
    </ol>`;

  // Singapore-India Hackathon selection funnel. Bars use a log scale so the last step stays visible.
  (function funnel() {
    const F = D.sgFunnel, steps = F.steps;
    const top = Math.log(steps[0].n), bottom = Math.log(steps[steps.length - 1].n);
    const width = (n) => (6 + 94 * (Math.log(n) - bottom) / (top - bottom)).toFixed(1);
    const champs = steps[steps.length - 1].n;
    const pct = (champs / steps[0].n) * 100;
    $("#funnel").innerHTML = `
      <div class="funnel__story">
        <p class="card__label mono">how rare is the Singapore win?</p>
        <div class="funnel__pct"><span data-count="${pct.toFixed(5)}" data-decimals="5">${pct.toFixed(5)}</span>%</div>
        <p class="funnel__lead">Of <b>${steps[0].n.toLocaleString("en-IN")}</b> students who entered Smart India Hackathon,
          only <b>${champs}</b> became international champions at the Singapore-India Hackathon 2026. My team, Point Blank, was one of them.</p>
        <div class="funnel__facts">${F.facts.map((f) => `<div class="funnel__fact"><b>${f.v}</b><span>${f.k}</span></div>`).join("")}</div>
      </div>
      <div>
        <ol class="funnel__steps">${steps.map((s) => `
          <li class="funnel__row${s.you ? " is-you" : ""}">
            <div class="funnel__top">
              <span class="funnel__n">${s.approx ? '<span class="funnel__approx">~</span>' : ""}<span data-count="${s.n}" data-locale="en-IN">${s.n.toLocaleString("en-IN")}</span>${s.you ? '<span class="funnel__you">us</span>' : ""}</span>
              <span class="funnel__l">${s.label}</span>
            </div>
            <div class="funnel__bar"><i style="--w:${width(s.n)}%"></i></div>
          </li>`).join("")}
        </ol>
        <p class="funnel__note mono">bars on a log scale · sources: SIH figures &amp; <a href="${F.source}" target="_blank" rel="noopener">SMU ↗</a></p>
      </div>`;
  })();

  // blogs
  const blogCover = svg(`
    <defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,.08)"/></pattern></defs>
    <rect width="400" height="230" fill="url(#dots)"/>
    <g font-family="JetBrains Mono" font-size="10" text-anchor="middle">
      ${[["ears", "STT", 80], ["brain", "LLM", 200], ["mouth", "TTS", 320]].map(([a, b, x], i) => `
        <rect x="${x - 46}" y="88" width="92" height="56" rx="12" fill="#15151e" stroke="${i === 1 ? "var(--violet)" : "var(--c)"}" stroke-width="1.4"/>
        <text x="${x}" y="111" fill="rgba(255,255,255,.5)">${a}</text>
        <text x="${x}" y="130" font-size="15" font-weight="700" fill="${i === 1 ? "var(--violet)" : "var(--c)"}">${b}</text>`).join("")}
    </g>
    <path d="M126 116 L154 116 M246 116 L274 116" class="v-stroke v-flow" stroke-width="2"/>
    <g class="v-wave" opacity=".8"><path d="${(() => { let d = "M0 190"; for (let x = 0; x <= 800; x += 4) d += ` L${x} ${(190 + Math.sin(x / 14) * 10 * Math.abs(Math.sin(x / 70))).toFixed(1)}`; return d; })()}" class="v-stroke" stroke-width="1.4"/></g>
    <text x="24" y="44" font-family="Syne" font-weight="800" font-size="34" class="v-fill">−88%</text>
    <text x="24" y="62" font-family="JetBrains Mono" font-size="10" fill="rgba(255,255,255,.45)">monthly voice bill · $6,000 → $700</text>`, "meet");
  $("#blogs").innerHTML = D.blogs.map((b) => `
    <a class="card blog reveal" href="${b.url}" target="_blank" rel="noopener" data-cursor="read">
      <div class="blog__cover">${blogCover}</div>
      <div class="blog__body">
        <div class="blog__meta mono"><span>${b.date}</span><span>·</span><span>${b.read}</span><span>·</span><span>dev.to</span></div>
        <h3 class="blog__title">${b.title}</h3>
        <p class="blog__blurb">${b.blurb}</p>
        <div class="tags">${b.tags.map((t) => `<span>#${t}</span>`).join("")}</div>
        <span class="blog__cta">read the article <span>→</span></span>
      </div>
    </a>`).join("") + `
    <div class="card blogs__more reveal">
      <p>More deep-dives on voice AI, RAG and production ML are on the way.</p>
      <a class="btn btn--ghost magnetic" href="https://dev.to/bhoomi_agrawal_d99bf7a78e" target="_blank" rel="noopener">follow on dev.to <span class="arr">↗</span></a>
    </div>`;

  // socials
  $("#socials").innerHTML = D.socials.map((s) => `
    <a class="social" href="${s.url}" target="_blank" rel="noopener">
      <span><span class="social__l">${s.label}</span><span class="social__h">${s.handle}</span></span>
      <span class="social__a">↗</span>
    </a>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* =======================================================
     TEXT EFFECTS
  ======================================================= */
  const GLYPHS = "!<>-_\\/[]{}=+*^?#01";
  function scramble(el, to, dur = 700) {
    const from = el.textContent;
    const len = Math.max(from.length, to.length);
    const start = performance.now();
    cancelAnimationFrame(el._scr);
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      let out = "";
      for (let i = 0; i < len; i++) {
        const reveal = i / len < p;
        if (reveal) out += to[i] || "";
        else out += i < to.length ? (to[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]) : "";
      }
      el.textContent = out;
      if (p < 1) el._scr = requestAnimationFrame(tick);
    };
    el._scr = requestAnimationFrame(tick);
  }

  // rotating role words in hero
  const rot = $("#rotator");
  let ri = 0;
  setInterval(() => {
    ri = (ri + 1) % D.rotating.length;
    if (reduced) rot.textContent = D.rotating[ri];
    else scramble(rot, D.rotating[ri], 650);
  }, 2600);

  // split hero name into characters
  $$("[data-split]").forEach((el) => {
    el.innerHTML = el.textContent.split("").map((c) => `<span class="char">${c}</span>`).join("");
  });

  /* =======================================================
     CLOCKS
  ======================================================= */
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: D.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const moods = [
    [0, 5, "probably debugging something 🐛"], [5, 9, "asleep (finally)"], [9, 13, "deep work mode"],
    [13, 18, "shipping & reviewing PRs"], [18, 21, "reading papers · writing"], [21, 24, "“one more commit…”"],
  ];
  function tickClock() {
    const [h, m, s] = fmt.format(new Date()).split(":");
    $("#heroClock").textContent = `${h}:${m}`;
    $("#bigClock").innerHTML = `${h}<span>:</span>${m}`;
    const hr = +h;
    $("#clockStatus").textContent = "→ " + (moods.find(([a, b]) => hr >= a && hr < b) || moods[0])[2];
  }
  // a (very honest) 24h activity profile, with the current IST hour lit up
  const activity = [7, 5, 4, 2, 1, 1, 1, 2, 4, 7, 9, 10, 8, 9, 10, 10, 9, 8, 6, 7, 8, 9, 9, 8];
  $("#dayline").innerHTML = activity.map((a) => `<i style="height:${a * 10}%"></i>`).join("");
  function tickDay() {
    const hr = +fmt.format(new Date()).split(":")[0];
    $$("#dayline i").forEach((b, i) => b.classList.toggle("on", i === hr));
  }
  tickClock(); tickDay(); setInterval(tickClock, 1000); setInterval(tickDay, 60000);

  /* =======================================================
     CHESS KNIGHT
  ======================================================= */
  (function chess() {
    const N = 6, board = $("#chess");
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++)
      board.insertAdjacentHTML("beforeend", `<span class="chess__sq ${(r + c) % 2 ? "dark" : ""}" data-rc="${r}-${c}"></span>`);
    const k = document.createElement("span");
    k.className = "chess__knight"; k.textContent = "♞";
    board.appendChild(k);
    let pos = [0, 0];
    const recent = [];
    const moves = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
    function place() {
      const sz = board.firstElementChild.offsetWidth;
      k.style.transform = `translate(${pos[1] * sz}px, ${pos[0] * sz}px)`;
      const sq = $(`[data-rc="${pos[0]}-${pos[1]}"]`, board);
      sq.classList.add("trail");
      setTimeout(() => sq.classList.remove("trail"), 1600);
    }
    function hop() {
      const opts = moves.map(([a, b]) => [pos[0] + a, pos[1] + b]).filter(([r, c]) => r >= 0 && c >= 0 && r < N && c < N);
      const fresh = opts.filter((o) => !recent.some((x) => x[0] === o[0] && x[1] === o[1]));
      const pool = fresh.length ? fresh : opts;
      pos = pool[(Math.random() * pool.length) | 0];
      recent.push(pos); if (recent.length > 8) recent.shift();
      place();
    }
    place();
    if (!reduced) setInterval(hop, 1100);
  })();

  /* =======================================================
     POINTER FX: cursor, magnetic, spotlight, tilt
  ======================================================= */
  if (finePointer && !reduced) {
    document.body.classList.add("has-cursor");
    const cur = $("#cursor"), dot = $("#cursorDot"), lab = $("#cursorLabel");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    (function loop() {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", (e) => {
      const lbl = e.target.closest("[data-cursor]");
      const hov = e.target.closest("a, button, .polaroid, input");
      cur.classList.toggle("is-label", !!lbl);
      cur.classList.toggle("is-hover", !lbl && !!hov);
      lab.textContent = lbl ? lbl.dataset.cursor : "";
    });
    document.addEventListener("pointerleave", () => { cur.style.opacity = 0; dot.style.opacity = 0; });
    document.addEventListener("pointerenter", () => { cur.style.opacity = 1; dot.style.opacity = 1; });

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transition = "transform .15s";
        el.style.transform = `translate(${x * 0.28}px, ${y * 0.38}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
      });
    });

    $$(".tilt").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform .25s ease-out";
        el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; });
    });

    // hero chip parallax
    const chips = $$(".chip-float");
    $("#hero").addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      chips.forEach((c) => { const d = +c.dataset.depth; c.style.transform = `translate(${-x * 40 * d}px, ${-y * 30 * d}px)`; });
    });
  }
  // spotlight follows the pointer on every card
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* =======================================================
     DRAGGABLE POLAROIDS
  ======================================================= */
  // scatter polaroids over a 3-column grid sized to the board (until someone drags one)
  function layoutBoard() {
    const board = $("#board");
    const ps = $$(".polaroid", board);
    if (!ps.length) return;
    if (window.matchMedia("(max-width: 640px)").matches) { board.style.height = ""; return; }
    const r = rng(42);
    const cols = 3, rows = Math.ceil(ps.length / cols);
    const tallest = Math.max(...ps.map((p) => p.offsetHeight));
    board.style.height = rows * (tallest + 24) + 40 + "px";
    const bw = board.clientWidth, bh = board.clientHeight;
    const cw = bw / cols, ch = bh / rows;
    ps.forEach((p, i) => {
      const jx = r(), jy = r();
      if (p.dataset.moved) return;
      const row = Math.floor(i / cols);
      // a shorter last row is centred instead of leaving a gap on the right
      const inRow = Math.min(cols, ps.length - row * cols);
      const c = (i % cols) + (cols - inRow) / 2;
      const pw = p.offsetWidth, ph = p.offsetHeight;
      const x = c * cw + (cw - pw) / 2 + (jx - 0.5) * Math.max(0, cw - pw) * 0.7;
      const y = row * ch + (ch - ph) / 2 + (jy - 0.5) * Math.max(0, ch - ph) * 0.7 + (c === 1 ? -12 : 10);
      p.style.left = Math.round(Math.max(8, Math.min(bw - pw - 8, x))) + "px";
      p.style.top = Math.round(Math.max(14, Math.min(bh - ph - 30, y))) + "px";
    });
  }
  layoutBoard();
  addEventListener("resize", layoutBoard);
  if (document.fonts) document.fonts.ready.then(layoutBoard);

  (function drag() {
    const board = $("#board");
    let z = 20;
    const mobile = window.matchMedia("(max-width: 640px)");
    $$(".polaroid", board).forEach((p) => {
      p.addEventListener("pointerdown", (e) => {
        if (mobile.matches) return;
        e.preventDefault();
        p.setPointerCapture(e.pointerId);
        const b = board.getBoundingClientRect(), r = p.getBoundingClientRect();
        const ox = e.clientX - r.left, oy = e.clientY - r.top;
        const baseR = parseFloat(getComputedStyle(p).getPropertyValue("--r")) || 0;
        p.classList.add("is-drag"); p.style.zIndex = ++z; p.style.animationPlayState = "paused";
        let lastX = e.clientX;
        const move = (ev) => {
          const x = Math.max(-20, Math.min(b.width - r.width + 20, ev.clientX - b.left - ox));
          const y = Math.max(-20, Math.min(b.height - r.height + 20, ev.clientY - b.top - oy));
          p.style.left = x + "px"; p.style.top = y + "px";
          const vx = ev.clientX - lastX; lastX = ev.clientX;
          p.style.setProperty("--r", `${Math.max(-14, Math.min(14, baseR + vx * 0.6))}deg`);
        };
        const up = () => {
          p.dataset.moved = "1";
          p.classList.remove("is-drag"); p.style.animationPlayState = "";
          p.style.transition = "transform .5s cubic-bezier(.22,1,.36,1)";
          p.style.setProperty("--r", `${(Math.random() * 12 - 6).toFixed(1)}deg`);
          setTimeout(() => (p.style.transition = ""), 500);
          p.removeEventListener("pointermove", move); p.removeEventListener("pointerup", up); p.removeEventListener("pointercancel", up);
        };
        p.addEventListener("pointermove", move); p.addEventListener("pointerup", up); p.addEventListener("pointercancel", up);
      });
    });
  })();

  /* =======================================================
     NAV, MENU, MAIL
  ======================================================= */
  const nav = $("#nav"), burger = $("#burger"), menu = $("#mobileMenu");
  let lastY = 0;
  function onScroll(y) {
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > 600 && y > lastY && !menu.classList.contains("is-open"));
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progressBar").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", () => { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }));

  const links = $$(".nav__links a");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "work", "projects", "oss", "wins", "writing"].forEach((id) => io.observe(document.getElementById(id)));

  $("#mailBtn").addEventListener("click", async () => {
    const hint = $("#mailHint");
    try { await navigator.clipboard.writeText(D.email); hint.textContent = "copied to clipboard ✓"; }
    catch { location.href = "mailto:" + D.email; }
    setTimeout(() => (hint.textContent = "click to copy"), 2200);
  });

  /* =======================================================
     SMOOTH SCROLL (Lenis) + marquee
  ======================================================= */
  let lenis = null;
  if (animate && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15, smoothWheel: true,
      // sideways gestures over the project slider scroll the slider, not the page
      virtualScroll: ({ deltaX, deltaY, event }) =>
        !(event.type === "wheel" && event.target.closest && event.target.closest("#projTrack") && (event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY))),
    });
    lenis.on("scroll", (e) => { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    addEventListener("scroll", () => onScroll(scrollY), { passive: true });
  }
  function goTo(hash) {
    const el = hash === "#top" ? document.body : $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(hash === "#top" ? 0 : el, { offset: hash === "#top" ? 0 : -20 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    goTo(a.getAttribute("href"));
  });

  (function marquee() {
    const rows = $$(".marquee__row").map((row) => ({ track: $(".marquee__track", row), dir: +row.dataset.dir, x: 0 }));
    if (reduced) return;
    function frame() {
      const v = lenis ? Math.min(Math.abs(lenis.velocity), 40) : 0;
      rows.forEach((r) => {
        const w = r.track.scrollWidth / 2;
        r.x -= (0.5 + v * 0.25) * r.dir;
        if (r.x <= -w) r.x += w;
        if (r.x > 0) r.x -= w;
        r.track.style.transform = `translate3d(${r.x}px,0,0)`;
      });
      requestAnimationFrame(frame);
    }
    rows.forEach((r) => { if (r.dir < 0) r.x = -r.track.scrollWidth / 4; });
    requestAnimationFrame(frame);
  })();

  /* =======================================================
     PROJECT SLIDER: native horizontal scroll + drag + arrows
  ======================================================= */
  (function slider() {
    const track = $("#projTrack"), prev = $("#projPrev"), next = $("#projNext");
    const n = D.projects.length;
    const stepSize = () => {
      const card = $(".proj", track);
      return card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 22);
    };
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    function update() {
      const x = track.scrollLeft, max = maxScroll();
      const idx = x >= max - 2 ? n : Math.min(n, Math.round(x / stepSize()) + 1);
      $("#projIdx").textContent = String(idx).padStart(2, "0");
      $("#projBar").style.transform = `scaleX(${Math.max(1 / n, max > 0 ? x / max : 1)})`;
      prev.disabled = x <= 2;
      next.disabled = x >= max - 2;
      track.classList.toggle("is-scrolled", x > 2);
      track.classList.toggle("at-end", x >= max - 2);
    }
    const go = (dir) => track.scrollBy({ left: dir * stepSize(), behavior: reduced ? "auto" : "smooth" });
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);

    // shift + mouse wheel scrolls sideways
    track.addEventListener("wheel", (e) => {
      if (e.shiftKey && !e.deltaX && e.deltaY) { e.preventDefault(); track.scrollLeft += e.deltaY; }
    }, { passive: false });

    // click-and-drag with a mouse (touch already swipes natively)
    let startX = 0, startScroll = 0, moved = false, down = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = startScroll - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      track.classList.remove("is-dragging");
    });
    // a drag should not also count as a click on a card link
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

    update();
  })();

  /* =======================================================
     COUNTERS
  ======================================================= */
  function countUp(el) {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.decimals || 0;
    const show = (v) => el.dataset.locale ? Math.round(v).toLocaleString(el.dataset.locale) : v.toFixed(dec);
    if (!animate) { el.textContent = show(to); return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = show(o.v)) });
  }

  /* =======================================================
     TERMINAL
  ======================================================= */
  (function terminal() {
    const term = $("#term"), out = $("#termOut"), input = $("#termInput"), form = $("#termForm");
    const hist = []; let hi = 0;
    const print = (html) => { out.insertAdjacentHTML("beforeend", html + "\n"); out.scrollTop = out.scrollHeight; };
    const sections = { about: "#about", work: "#work", experience: "#work", projects: "#projects", oss: "#oss", "open-source": "#oss", wins: "#wins", hackathons: "#wins", writing: "#writing", blog: "#writing", contact: "#contact" };
    const cmds = {
      help: () => print(`<span class="c">available commands</span>
  <span class="v">whoami</span>        who is bhoomi?
  <span class="v">ls</span>            list sections        <span class="v">cd &lt;section&gt;</span>  jump to it
  <span class="v">projects</span>      things I've built     <span class="v">oss</span>           upstream PRs
  <span class="v">skills</span>        the toolbox           <span class="v">socials</span>       find me online
  <span class="v">resume</span>        open my résumé        <span class="v">cat chess.txt</span> a confession
  <span class="v">neofetch</span>      system info           <span class="v">sudo hire-bhoomi</span>
  <span class="v">clear</span> · <span class="v">exit</span>`),
      whoami: () => print(`<span class="c">bhoomi agrawal</span> — AI engineer @ Vel Labs. Voice agents, RAG, privacy-first ML, backends.
6× hackathon winner (incl. Singapore-India 2026) · lead @ Point Blank, Bengaluru's top tech community · open-source contributor (mesa, kubeflow) · 2× state-level chess player.
Curious by default. Finishes what she starts.`),
      ls: () => print(Object.keys(sections).filter((k, i, a) => a.findIndex((x) => sections[x] === sections[k]) === i).map((s) => `<span class="v">${s}/</span>`).join("  ")),
      cd: (arg) => {
        const t = sections[(arg || "").replace(/\/$/, "")];
        if (!t) return print(`<span class="e">cd: no such section: ${arg || ""}</span>  (try <span class="v">ls</span>)`);
        close(); goTo(t);
      },
      projects: () => print(D.projects.map((p) => `<span class="c">▸ ${p.name.padEnd(14)}</span><span class="m">${p.metric}</span>  <a href="${p.url}" target="_blank" rel="noopener">code</a>`).join("\n")),
      oss: () => print(D.oss.prs.map((p) => `<span class="${p.state === "merged" ? "v" : "c"}">${p.state.padEnd(7)}</span> <span class="m">${p.repo}#${p.n}</span> ${p.title}`).join("\n")),
      skills: () => print(D.skills.map((s) => `<span class="c">${s}</span>`).join(" · ")),
      socials: () => print(D.socials.map((s) => `${s.label.padEnd(12)} <a href="${s.url}" target="_blank" rel="noopener">${s.url.replace(/^https?:\/\//, "")}</a>`).join("\n")),
      resume: () => { print("opening résumé…"); window.open(D.resume, "_blank"); },
      "cat": (arg) => arg === "chess.txt"
        ? print(`<span class="m"># chess.txt</span>\n2× state-level player. I still open with e4 and I still think\nthree moves ahead — in chess, in system design, in PR reviews.\n<span class="c">♞ knights move in L's. so do good careers.</span>`)
        : print(`<span class="e">cat: ${arg || ""}: no such file</span>  (try <span class="v">cat chess.txt</span>)`),
      neofetch: () => print(`<span class="c">       ◉───◉        </span> <span class="c">bhoomi</span>@<span class="c">portfolio</span>
<span class="c">      ╱ ╲ ╱ ╲       </span> ---------------
<span class="v">     ◉───◉───◉      </span> <span class="v">OS</span>: Curiosity v21
<span class="v">      ╲ ╱ ╲ ╱       </span> <span class="v">Role</span>: AI Engineer @ Vel Labs
<span class="c">       ◉───◉        </span> <span class="v">Shell</span>: zsh · python · typescript
                     <span class="v">Uptime</span>: since the last 2 AM bug
                     <span class="v">Packages</span>: pytorch, langgraph, fastapi, k8s
                     <span class="v">Location</span>: ${D.location}`),
      sudo: (arg) => {
        if (arg === "hire-bhoomi") {
          print(`[sudo] password for recruiter: ********\n<span class="c">✓ access granted.</span> excellent decision.\nopening a mail draft…`);
          setTimeout(() => (location.href = `mailto:${D.email}?subject=${encodeURIComponent("Let's work together")}`), 900);
        } else print(`<span class="e">sudo: ${arg || ""}: permission denied</span> — nice try 😄`);
      },
      rm: () => print(`<span class="e">rm: refusing to delete my portfolio.</span> I worked hard on it.`),
      date: () => print(new Date().toString()),
      echo: (arg) => print(arg || ""),
      clear: () => (out.innerHTML = ""),
      exit: () => close(),
      coffee: () => print("☕ brewing… dependency resolved."),
    };
    Object.keys(sections).forEach((s) => { if (!cmds[s]) cmds[s] = () => { close(); goTo(sections[s]); }; });

    function open() {
      term.hidden = false;
      if (!out.innerHTML) { print(`<span class="m">welcome to bhoomi's terminal. type</span> <span class="c">help</span> <span class="m">to begin.</span>`); }
      if (lenis) lenis.stop();
      setTimeout(() => input.focus(), 30);
    }
    function close() { term.hidden = true; if (lenis) lenis.start(); }
    window.__openTerm = open;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = input.value.trim(); input.value = "";
      print(`<span class="c">bhoomi@portfolio ~ $</span> ${raw.replace(/</g, "&lt;")}`);
      if (!raw) return;
      hist.push(raw); hi = hist.length;
      const [cmd, ...rest] = raw.split(/\s+/);
      const fn = cmds[cmd.toLowerCase()];
      if (fn) fn(rest.join(" ")); else print(`<span class="e">command not found: ${cmd.replace(/</g, "&lt;")}</span>. try <span class="c">help</span>`);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
      if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; }
    });
    $("#openTerm").addEventListener("click", open);
    $("#termClose").addEventListener("click", close);
    term.addEventListener("click", (e) => { if (e.target === term) close(); });
    document.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "`" && !typing)) { e.preventDefault(); term.hidden ? open() : close(); }
      else if (e.key === "Escape" && !term.hidden) close();
    });
  })();

  /* =======================================================
     LOADER → INTRO → SCROLL ANIMATIONS
  ======================================================= */
  function runLoader(done) {
    const loader = $("#loader");
    if (!animate || sessionStorageSafe("seenLoader")) { loader.remove(); done(); return; }
    document.body.classList.add("is-loading");
    const log = $("#loaderLog"), bar = $("#loaderBar"), pct = $("#loaderPct");
    const lines = [
      "import <b>curiosity</b> as c", "loading weights: <b>bhoomi-v21.safetensors</b>", "warming up voice pipeline <b>STT → LLM → TTS</b>",
      "indexing projects into <b>FAISS</b>", "resolving 2 AM bugs <b>✓</b>", "epoch 12/12 · loss <b>0.0213</b> · ready",
    ];
    const o = { p: 0 };
    let shown = 0;
    gsap.to(o, {
      p: 100, duration: 1.5, ease: "power2.inOut",
      onUpdate() {
        pct.textContent = Math.round(o.p);
        bar.style.width = o.p + "%";
        const want = Math.min(lines.length, Math.floor((o.p / 100) * lines.length) + 1);
        while (shown < want) { log.insertAdjacentHTML("beforeend", `<p>&gt; ${lines[shown++]}</p>`); }
      },
      onComplete() {
        gsap.to(loader, {
          clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut", delay: 0.15,
          onStart: () => { document.body.classList.remove("is-loading"); done(); },
          onComplete: () => loader.remove(),
        });
        try { sessionStorage.setItem("seenLoader", "1"); } catch (e) {}
      },
    });
    setTimeout(() => { if (document.body.contains(loader) && document.body.classList.contains("is-loading")) { loader.remove(); document.body.classList.remove("is-loading"); done(); } }, 5000);
  }
  function sessionStorageSafe(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  let introDone = false;
  function intro() {
    if (introDone) return; introDone = true;
    if (!animate) { $$("[data-count]").forEach(countUp); return; }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__title .char", { yPercent: 115, rotate: 8, duration: 1.2, stagger: 0.035 })
      .from(".hero__kicker", { y: 20, opacity: 0, duration: 0.8 }, 0.2)
      .from(".hero__sub, .hero__cta, .hero__meta", { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, 0.45)
      .from(".chip-float", { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6)
      .from(".nav", { opacity: 0, duration: 0.8, clearProps: "opacity" }, 0.3);
    setupScroll();
  }

  function setupScroll() {
    // hero parallax out
    gsap.to(".hero__content", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // section titles + scramble labels
    $$(".sec-title").forEach((t) => gsap.from(t, { y: 70, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 88%" } }));
    $$("[data-scramble]").forEach((el) => {
      const txt = el.textContent;
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => scramble(el, txt, 900) });
    });

    // about: words light up as you scroll
    const lead = $("#aboutLead");
    lead.innerHTML = lead.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    gsap.to($$(".w", lead), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: lead, start: "top 80%", end: "bottom 50%", scrub: true } });

    // generic reveals
    ScrollTrigger.batch($$(".reveal, .bento > .card"), {
      start: "top 90%", once: true,
      onEnter: (b) => gsap.fromTo(b, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, overwrite: true }),
    });

    // counters
    $$("[data-count]").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => countUp(el) }));

    // experience rail + active nodes
    gsap.to("#railFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 65%", end: "bottom 65%", scrub: true } });
    $$(".job").forEach((j) => ScrollTrigger.create({ trigger: j, start: "top 65%", onEnter: () => j.classList.add("is-active"), onLeaveBack: () => j.classList.remove("is-active") }));

    // funnel bars grow in, one stage after another
    gsap.fromTo(".funnel__bar i", { scaleX: 0 }, { scaleX: 1, duration: 1.3, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: "#funnel", start: "top 75%" } });

    // git log types in line by line
    gsap.from(".gl, .gl-end", { opacity: 0, x: -14, duration: 0.5, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: "#gitlog", start: "top 75%" } });

    // polaroids drop onto the board
    gsap.from(".polaroid", { y: -120, opacity: 0, rotate: () => gsap.utils.random(-30, 30), duration: 1.1, stagger: 0.12, ease: "bounce.out", clearProps: "transform,opacity", scrollTrigger: { trigger: "#board", start: "top 75%" } });

    // contact headline
    $$(".contact__title .line").forEach((l) => { l.innerHTML = `<span>${l.innerHTML}</span>`; });
    gsap.from(".contact__title .line > span", { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".contact__title", start: "top 85%" } });

    // social rows slide in
    gsap.from(".social", { y: 30, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: "#socials", start: "top 92%" } });

    addEventListener("load", () => ScrollTrigger.refresh());
  }

  runLoader(intro);
})();
