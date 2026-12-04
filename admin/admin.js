/* BESTON admin — interactive demo. No backend: everything is sample data, and edits are kept in this browser (localStorage) so the public site shows them. */
(() => {
  const B = window.Beston, D = window.BESTON_DATA, { $, $$, esc, i, ICON } = B;
  B.init();
  const money = (v, c) => i.money(v, { compact: c });
  const store = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ---------- icons ---------- */
  const ic = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    home: ic('<path d="M3 11 12 4l9 7M5 10v10h14V10"/>'),
    list: ic('<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    book: ic('<path d="M5 4h11l3 3v13H5z"/><path d="M9 12l2 2 4-4"/>'),
    pay: ic('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'),
    lead: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.2 2.5 3.5 5.5"/>'),
    ai: ICON.spark.replace(' aria-hidden="true"', ' aria-hidden="true"'),
    web: ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>'),
    gear: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'),
    search: ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    bell: ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20a2 2 0 0 0 4 0"/>'),
    moon: ic('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    plus: ic('<path d="M12 5v14M5 12h14"/>'),
    edit: ic('<path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"/>'),
    copy: ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
    trash: ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    eye: ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    ext: ic('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    dl: ic('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    menu: ic('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    star: B.ICON.star,
    out: ic('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>'),
    trend: ic('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'),
    user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.4 4-6.5 8-6.5s7 2.1 8 6.5"/>'),
    left: ic('<path d="M15 5l-7 7 7 7"/>'), right: ic('<path d="M9 5l7 7-7 7"/>'),
    wa: ic('<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z"/><path d="M9 9.5c.4 1.8 2.2 4 4.6 4.8l1.3-1.2 2 1-.4 1.6c-3.6.6-8.7-4.2-8.3-7.6l1.6-.5 1 2-1.1 1.2"/>'),
    mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
    check: B.ICON.check, close: B.ICON.close,
  };

  /* ---------- seeded sample data ---------- */
  let seed = 20261204;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const NAMES = ["Oliver Bennett", "Sofia Lindqvist", "Lukas Hoffmann", "Emma de Vries", "James O'Connor", "Camille Laurent", "Nora Haugen", "Marco Bianchi", "Isabella Romero", "Henrik Madsen", "Charlotte Hughes", "Ahmed Al-Mansouri", "Lucía Fernández", "Thomas Peeters", "Anna Svensson", "William Clarke", "Elena Petrova", "Daniel Moreno", "Freya Johansson", "Maximilian Weber", "Grace Murphy", "Pablo Ortega", "Ingrid Berg", "Jack Thompson", "Chloé Martin", "Valentina Ruiz"];
  const CTRY = [["GB", "United Kingdom", 24], ["ES", "Spain", 17], ["DE", "Germany", 11], ["SE", "Sweden", 9], ["NL", "Netherlands", 8], ["US", "United States", 7], ["FR", "France", 6], ["NO", "Norway", 5], ["BE", "Belgium", 4], ["AE", "UAE", 4], ["IE", "Ireland", 3], ["MX", "Mexico", 2]];
  const now = new Date(2026, 11, 4, 10, 30);
  const daysAgo = (d) => new Date(now.getTime() - d * 864e5);
  const fmtD = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const fmtDT = (d) => new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  const listings = () => D.ALL;
  const saveListings = () => store.set("bst_listings", D.ALL);

  // daily series for 365 days (visits, reservations, revenue)
  const DAYS = Array.from({ length: 365 }, (_, k) => {
    const d = daysAgo(364 - k);
    const season = 1 + 0.35 * Math.sin(((d.getMonth() + 1) / 12) * Math.PI * 2 - 1.2);
    const growth = 0.55 + (k / 365) * 0.6;
    const wk = [0.82, 1.05, 1.02, 1, 0.98, 0.9, 0.8][d.getDay()];
    const visits = Math.round(1350 * season * growth * wk * (0.85 + rnd() * 0.3));
    const res = Math.max(0, Math.round(visits * (0.0016 + rnd() * 0.0012)));
    const revenue = Math.round(res * (2600 + rnd() * 5200));
    return { d, visits, res, revenue };
  });

  const STATUS = { paid: ["Paid", "ok"], confirmed: ["Confirmed", "info"], pending: ["Pending payment", "warn"], refunded: ["Refunded", "mute"], cancelled: ["Cancelled", "bad"] };
  function seedBookings() {
    const out = [];
    for (let k = 0; k < 28; k++) {
      const l = pick(D.ALL.filter((x) => x.status !== "draft"));
      const date = daysAgo(Math.floor(rnd() * 90));
      const dep = Math.min(100000, Math.max(6000, Math.round(l.price * 0.01 / 1000) * 1000));
      const c = pick(CTRY.slice(0, 10));
      const r = rnd();
      out.push({ ref: "BST-" + (4821 - k * 7), id: l.id, op: l.op, amount: l.op === "rent" ? l.price * 2 : dep, name: NAMES[k % NAMES.length], email: NAMES[k % NAMES.length].toLowerCase().replace(/[^a-z]+/g, ".") + "@mail.com", phone: "+" + (30 + Math.floor(rnd() * 20)) + " 6" + String(Math.floor(rnd() * 1e8)).padStart(8, "0"), country: c[1], pm: pick(["card", "card", "wallet", "sepa", "bank"]), movein: l.op === "rent" ? new Date(date.getTime() + (10 + Math.floor(rnd() * 40)) * 864e5).toISOString().slice(0, 10) : "", months: l.op === "rent" ? pick([12, 12, 24, 6]) : 0, date: date.toISOString(), status: r < 0.5 ? "paid" : r < 0.75 ? "confirmed" : r < 0.88 ? "pending" : r < 0.95 ? "refunded" : "cancelled" });
    }
    return out.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  const SEEDED = seedBookings();
  const bookings = () => {
    const mine = store.get("bst_bookings", []).map((b) => ({ ...b, fresh: true }));
    const st = store.get("bst_bstatus", {});
    return [...mine, ...SEEDED].map((b) => ({ ...b, status: st[b.ref] || b.status }));
  };
  const setBStatus = (ref, s) => { const st = store.get("bst_bstatus", {}); st[ref] = s; store.set("bst_bstatus", st); };

  const STAGES = [["new", "New"], ["contacted", "Contacted"], ["viewing", "Viewing booked"], ["offer", "Offer / Contract"], ["won", "Won"]];
  const SOURCES = ["AI chat", "WhatsApp", "Web form", "Idealista", "Resales-Online", "Instagram", "Viewing request"];
  function seedLeads() {
    return Array.from({ length: 22 }, (_, k) => {
      const l = pick(D.ALL);
      return { id: "L" + (300 + k), name: NAMES[(k * 5 + 3) % NAMES.length], src: pick(SOURCES), prop: l.id, budget: l.price, stage: STAGES[Math.min(4, Math.floor(rnd() * 5.6))][0], lang: pick(["EN", "EN", "ES", "DE", "SE", "NL", "FR"]), date: daysAgo(Math.floor(rnd() * 30)).toISOString(), note: pick(["Wants to move in January", "Relocating with 2 kids, needs schools", "Cash buyer, flexible on area", "Asked for a video tour", "Needs mortgage advice", "Looking for sea views only", "Has a dog", "Investor, asks about rental yield"]) };
    });
  }
  let LEADS = store.get("bst_leads", null) || seedLeads();
  const saveLeads = () => store.set("bst_leads", LEADS);

  const CONVOS = [
    { who: "Sofia L. · SE", when: daysAgo(0.1), lead: true, msgs: [["me", "Hi! Looking for a 3 bed villa to rent near international schools, max 10k a month"], ["ai", "Great choice — Benahavís and Nueva Andalucía are 10 minutes from the main international schools. I found 2 villas for rent under €10,000/month: Family villa with garden in Benahavís (€9,500, pets allowed) and..."], ["me", "Can I see the Benahavís one on Saturday?"], ["ai", "Of course. I have Saturday 10:00 or 11:30 available for an in-person viewing. Which one suits you? I'll confirm by WhatsApp."], ["me", "11:30 please"], ["ai", "Booked: Saturday 11:30 · BST-1004. Andrea will meet you there and send the location by WhatsApp."]] },
    { who: "Lukas H. · DE", when: daysAgo(0.4), lead: true, msgs: [["me", "Welche Steuern zahle ich beim Kauf einer Neubauwohnung?"], ["ai", "Bei Neubauten in Andalusien zahlen Sie 10% Mehrwertsteuer (IVA) plus 1,2% Stempelsteuer (AJD). Dazu kommen ca. 1–2% für Notar, Grundbuch und Anwalt. Sie benötigen außerdem eine NIE-Nummer."], ["me", "Und wie viel Anzahlung für die Reservierung?"], ["ai", "Die Reservierungsanzahlung beträgt in der Regel 1% des Preises (mindestens 6.000 €) und wird vom Kaufpreis abgezogen."]] },
    { who: "James O. · IE", when: daysAgo(1.2), lead: false, msgs: [["me", "How much is the deposit for a long term rental?"], ["ai", "For homes in Spain the legal deposit (fianza) is 1 month of rent; the owner may ask up to 2 extra months as guarantee. On BESTON you pay the first month + deposit online, and there's no agency fee for tenants."]] },
    { who: "Lucía F. · ES", when: daysAgo(2), lead: true, msgs: [["me", "ático con vistas al mar en Marbella hasta 2,5 millones"], ["ai", "Encontré 1 ático que encaja: Ático dúplex con vistas al mar de 180° en la Milla de Oro, 2.150.000 €. ¿Quieres agendar una visita o reservarlo?"], ["me", "Quiero hablar con un agente"], ["ai", "Perfecto, le paso tu conversación a Andrea. Te escribirá por WhatsApp en unos minutos."]] },
    { who: "Ahmed A. · AE", when: daysAgo(3), lead: true, msgs: [["me", "Do you have mansions in La Zagaleta?"], ["ai", "Yes — an 8-suite estate with views to Africa, spa, 12-car garage and nearly 1 ha of gardens, €14.5M. Would you like a private video tour?"]] },
  ];

  /* ---------- shell ---------- */
  const NAV = [
    ["overview", "Overview", I.home], ["listings", "Properties", I.list], ["bookings", "Reservations", I.book], ["payments", "Payments", I.pay],
    ["leads", "Leads & CRM", I.lead], ["calendar", "Calendar", I.cal], ["ai", "AI assistant", I.ai], ["content", "Website content", I.web], ["settings", "Settings", I.gear],
  ];
  const root = $("#adm");
  root.dataset.theme = store.get("bst_theme", "light");
  root.innerHTML = `
    <div class="a-shell">
      <aside class="a-side" id="side">
        <a class="logo" href="../" title="Open website"><img src="../assets/brand/emblem.png" alt="" width="40" height="28" /><span>BESTON</span></a>
        <nav class="a-nav" aria-label="Admin">
          ${NAV.slice(0, 7).map(([k, n, ico]) => `<a href="#${k}" data-nav="${k}">${ico}${n}${k === "bookings" ? `<b id="nb-book"></b>` : k === "leads" ? `<b id="nb-lead"></b>` : ""}</a>`).join("")}
          <div class="a-nav__sep">Website</div>
          ${NAV.slice(7).map(([k, n, ico]) => `<a href="#${k}" data-nav="${k}">${ico}${n}</a>`).join("")}
          <a href="../" target="_blank" rel="noopener">${I.ext}View website</a>
        </nav>
        <div class="a-side__foot">Demo panel with sample data. Changes are saved in this browser only. <a href="../propuesta/">See the proposal</a></div>
      </aside>
      <div class="a-main">
        <header class="a-top">
          <button class="a-ib a-burger" id="burger" aria-label="Menu">${I.menu}</button>
          <button class="a-search" id="cmdk-open" type="button">${I.search}<span>Search properties, reservations, leads…</span><kbd>Ctrl K</kbd></button>
          <div class="a-top__r">
            <div class="a-rel"><button class="a-ib" id="bell" aria-label="Notifications" aria-expanded="false">${I.bell}<i></i></button></div>
            <button class="a-ib" id="theme" aria-label="Toggle dark mode">${root.dataset.theme === "dark" ? I.sun : I.moon}</button>
            <div class="a-user"><span>AS</span><div><b>Andrea Sanchez</b><small>Owner · Admin</small></div></div>
          </div>
        </header>
        <main class="a-view" id="view" tabindex="-1"></main>
      </div>
    </div>`;

  const view = $("#view");
  const head = (title, sub, actions = "") => `<div class="a-head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div><div class="a-head__act">${actions}</div></div>`;
  const pill = (s) => `<span class="pill pill--${(STATUS[s] || ["", "mute"])[1]}">${(STATUS[s] || [s])[0]}</span>`;
  const delta = (v) => `<span class="delta${v < 0 ? " delta--down" : ""}">${v >= 0 ? "+" : ""}${v.toFixed(1)}%</span>`;

  function badges() {
    const n = bookings().filter((b) => b.status === "pending" || b.fresh).length;
    $("#nb-book").textContent = n || ""; $("#nb-book").style.display = n ? "" : "none";
    const l = LEADS.filter((x) => x.stage === "new").length;
    $("#nb-lead").textContent = l || ""; $("#nb-lead").style.display = l ? "" : "none";
  }

  /* ---------- charts ---------- */
  function lineChart(el, labels, series, fmt) {
    const W = el.clientWidth || 700, H = el.clientHeight || 260, P = { l: 52, r: 12, t: 14, b: 28 };
    const all = series.flatMap((s) => s.data);
    const max = Math.max(...all) * 1.12 || 1;
    const x = (k) => P.l + (k / Math.max(1, labels.length - 1)) * (W - P.l - P.r);
    const y = (v) => H - P.b - (v / max) * (H - P.t - P.b);
    const grid = [0, 0.25, 0.5, 0.75, 1].map((g) => `<line class="gl" x1="${P.l}" x2="${W - P.r}" y1="${y(max * g)}" y2="${y(max * g)}"/><text class="ax" x="${P.l - 8}" y="${y(max * g) + 4}" text-anchor="end">${fmt(max * g, true)}</text>`).join("");
    const step = Math.ceil(labels.length / 8);
    const xl = labels.map((lb, k) => (k % step === 0 || k === labels.length - 1) && !(k !== labels.length - 1 && labels.length - 1 - k < step / 2) ? `<text class="ax" x="${x(k)}" y="${H - 6}" text-anchor="middle">${lb}</text>` : "").join("");
    const paths = series.map((s, n) => {
      const pts = s.data.map((v, k) => [x(k), y(v)]);
      const d = pts.map((p, k) => (k ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
      const area = d + ` L${x(s.data.length - 1)} ${H - P.b} L${x(0)} ${H - P.b} Z`;
      return `<defs><linearGradient id="g${n}${el.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity="${s.fill ? .28 : 0}"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs>
        <path d="${area}" fill="url(#g${n}${el.id})"/><path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="draw"/>`;
    }).join("");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${series.map((s) => s.name).join(", ")} chart">${grid}${xl}${paths}<line id="cx${el.id}" class="gl" y1="${P.t}" y2="${H - P.b}" style="stroke:var(--tx-2);opacity:0"/>${series.map((s, n) => `<circle id="cd${n}${el.id}" r="4.5" fill="${s.color}" stroke="var(--panel)" stroke-width="2" style="opacity:0"/>`).join("")}<rect x="${P.l}" y="0" width="${W - P.l - P.r}" height="${H}" fill="transparent" id="ov${el.id}"/></svg><div class="chart-tip" id="tp${el.id}"></div>`;
    const ov = $("#ov" + el.id, el), tip = $("#tp" + el.id, el), cx = $("#cx" + el.id, el);
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * W;
      const k = Math.max(0, Math.min(labels.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (labels.length - 1))));
      cx.setAttribute("x1", x(k)); cx.setAttribute("x2", x(k)); cx.style.opacity = .35;
      series.forEach((s, n) => { const c = $("#cd" + n + el.id, el); c.setAttribute("cx", x(k)); c.setAttribute("cy", y(s.data[k])); c.style.opacity = 1; });
      tip.innerHTML = `<small>${labels[k]}</small>` + series.map((s) => `<b style="color:${s.tipColor || "#fff"}">${s.name}: ${fmt(s.data[k])}</b>`).join("");
      tip.style.left = (x(k) / W) * 100 + "%"; tip.style.top = (Math.min(...series.map((s) => y(s.data[k]))) / H) * 100 + "%"; tip.style.opacity = 1;
    };
    ov.addEventListener("pointermove", move);
    ov.addEventListener("pointerleave", () => { tip.style.opacity = 0; cx.style.opacity = 0; series.forEach((s, n) => ($("#cd" + n + el.id, el).style.opacity = 0)); });
  }
  const bars = (rows, fmt = (v) => v + "%") => { const m = Math.max(...rows.map((r) => r[1])); return `<div class="bars">${rows.map(([n, v], k) => `<div><span>${esc(n)}</span><em><i style="width:${(v / m) * 100}%;animation-delay:${k * 40}ms"></i></em><span>${fmt(v)}</span></div>`).join("")}</div>`; };

  /* ---------- views ---------- */
  let range = "30";
  function vOverview() {
    const n = range === "12m" ? 365 : +range;
    const cur = DAYS.slice(-n), prev = DAYS.slice(-2 * n, -n).length ? DAYS.slice(-2 * n, -n) : DAYS.slice(0, n);
    const sum = (a, k) => a.reduce((s, d) => s + d[k], 0);
    const pct = (a, b) => (b ? ((a - b) / b) * 100 : 0);
    const vis = sum(cur, "visits"), res = sum(cur, "res"), rev = sum(cur, "revenue");
    const pv = sum(prev, "visits"), pr = sum(prev, "res"), prv = sum(prev, "revenue");
    const conv = (res / vis) * 100, pconv = (pr / pv) * 100;
    const bk = bookings();
    const fresh = bk.filter((b) => b.fresh);
    const pub = D.ALL.filter((l) => l.status !== "draft");
    const views = Object.fromEntries(D.ALL.map((l, k) => [l.id, Math.round(800 + ((k * 7919) % 97) * 41 + (l.featured ? 2200 : 0))]));
    const top = [...pub].sort((a, b) => views[b.id] - views[a.id]).slice(0, 5);
    view.innerHTML = head(`Good morning, Andrea`, `Here is how BESTON is performing · ${now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}`,
      `<div class="seg" role="group" aria-label="Date range">${[["7", "7 days"], ["30", "30 days"], ["12m", "12 months"]].map(([v, l]) => `<button type="button" aria-pressed="${range === v}" data-range="${v}">${l}</button>`).join("")}</div>
       <a class="btn btn--dark btn--sm" href="#listings" data-new>${I.plus}Add property</a>`) + `
      <div class="a-grid g-kpi">
        <div class="a-card kpi"><small>${I.pay}Revenue (deposits & first months)</small><b data-count="${rev}" data-money>${money(rev)}</b>${delta(pct(rev, prv))}<p>vs previous period</p></div>
        <div class="a-card kpi"><small>${I.book}Reservations paid online</small><b data-count="${res + fresh.length}">${res + fresh.length}</b>${delta(pct(res, pr))}<p>${fresh.length ? `${fresh.length} new from the website today` : "Rentals + sale reservations"}</p></div>
        <div class="a-card kpi"><small>${I.eye}Visitors</small><b data-count="${vis}">${i.num(vis)}</b>${delta(pct(vis, pv))}<p>From ${CTRY.length}+ countries</p></div>
        <div class="a-card kpi"><small>${I.trend}Conversion rate</small><b>${conv.toFixed(2)}%</b>${delta(pct(conv, pconv))}<p>Visitor to paid reservation</p></div>
      </div>
      <div class="a-grid g-2" style="margin-top:16px">
        <div class="a-card"><h2>Revenue and visitors <span class="legend"><span><i style="background:var(--gold)"></i>Revenue</span><span><i style="background:#6b8fd6"></i>Visitors × 10</span></span></h2><div class="chart" id="ch1"></div></div>
        <div class="a-card"><h2>Booking funnel <small>${range === "12m" ? "12 months" : range + " days"}</small></h2>
          <div class="funnel">${[["Visitors", vis, 100], ["Viewed a property", Math.round(vis * 0.46), 46], ["Started reservation", Math.round(vis * 0.031), 31], ["Paid online", res, 18]].map(([l, v, w], k) => `<div><i style="width:${w === 100 ? 100 : Math.max(w, 8)}%;animation-delay:${k * 80}ms"></i><span>${l}</span><b>${i.num(v)}</b></div>`).join("")}</div>
          <p class="muted" style="font-size:13px;margin:14px 0 0">Average AI response time: <b>3 s</b> · Agent response: <b>4 min</b></p>
        </div>
      </div>
      <div class="a-grid g-3" style="margin-top:16px">
        <div class="a-card"><h2>Visitors by country</h2>${bars(CTRY.slice(0, 7).map(([c, n, v]) => [n, v]))}</div>
        <div class="a-card"><h2>Language used on the site</h2>${bars([["English", 46], ["Spanish", 21], ["German", 12], ["Swedish", 7], ["Dutch", 6], ["French", 5], ["Other", 3]])}</div>
        <div class="a-card"><h2>Traffic sources</h2>${bars([["Google", 38], ["Direct", 19], ["Instagram", 14], ["Idealista", 11], ["Facebook", 8], ["WhatsApp", 6], ["Email", 4]])}</div>
      </div>
      <div class="a-grid g-2" style="margin-top:16px">
        <div class="a-card"><h2>Top properties <a class="link-arrow" style="font-size:13px" href="#listings">All properties</a></h2>
          <div class="a-table-wrap"><table class="a-table"><thead><tr><th>Property</th><th>Views</th><th>Saved</th><th>Leads</th><th>Price</th></tr></thead><tbody>
          ${top.map((l, k) => `<tr data-open="${l.id}"><td><div class="a-prop"><img src="${l.img[0]}" alt="" /><div><b>${esc(l.t.en)}</b><small>${l.id} · ${esc(B.areaName(l.area))}</small></div></div></td><td>${i.num(views[l.id])}</td><td>${Math.round(views[l.id] / 31)}</td><td>${Math.round(views[l.id] / 260)}</td><td class="price" style="font-size:15px">${B.price(l, true)}</td></tr>`).join("")}
          </tbody></table></div></div>
        <div class="a-card"><h2>Latest activity</h2><ul class="feed">
          ${[...fresh.slice(0, 3).map((b) => [I.pay, `<b>${esc(b.name)}</b> paid ${money(b.amount)} for ${b.id}`, "Just now · from the website"]),
             [I.ai, "<b>BESTON AI</b> booked a viewing for Sofia L. at BST-1004", "18 min ago · Saturday 11:30"],
             [I.pay, `<b>${esc(SEEDED[0].name)}</b> paid ${money(SEEDED[0].amount)} for ${SEEDED[0].id}`, fmtDT(SEEDED[0].date)],
             [I.lead, "<b>New lead</b> from Idealista: Lukas H. (DE)", "1 h ago · budget €750k"],
             [I.wa, "<b>WhatsApp</b> conversation handed over to Andrea", "2 h ago"],
             [I.star, "<b>New review</b> 9.6 on BST-1002", "Yesterday"]].slice(0, 6).map(([ico, t, s]) => `<li><span class="dot">${ico}</span><div>${t}<small>${s}</small></div></li>`).join("")}
        </ul></div>
      </div>`;
    // chart data
    let labels, rv, vv;
    if (range === "12m") {
      const m = {};
      DAYS.forEach((d) => { const k = d.d.getFullYear() + "-" + d.d.getMonth(); m[k] = m[k] || { l: d.d.toLocaleDateString("en-GB", { month: "short" }), r: 0, v: 0 }; m[k].r += d.revenue; m[k].v += d.visits; });
      const arr = Object.values(m).slice(-12);
      labels = arr.map((a) => a.l); rv = arr.map((a) => a.r); vv = arr.map((a) => a.v);
    } else {
      const sm = (k, idx) => { const a = DAYS.slice(Math.max(0, DAYS.length - n + idx - 2), DAYS.length - n + idx + 1); return a.reduce((s, d) => s + d[k], 0) / a.length; };
      labels = cur.map((d) => fmtD(d.d)); rv = cur.map((d, k) => Math.round(sm("revenue", k))); vv = cur.map((d, k) => Math.round(sm("visits", k)));
    }
    const scale = Math.max(...rv) / Math.max(...vv);
    lineChart($("#ch1"), labels, [{ name: "Revenue", color: "#c9973f", data: rv, fill: true, tipColor: "#e8c47c" }, { name: "Visitors", color: "#6b8fd6", data: vv.map((v) => v * scale), dash: false, tipColor: "#a9c1ea", raw: vv }], (v, axis) => (axis ? money(v, true) : money(v)));
    // fix tooltip for visitors (show real number)
    const tipFix = $("#tpch1");
    new MutationObserver(() => { const b = tipFix.querySelectorAll("b")[1]; if (b && !b.dataset.f) { const k = labels.indexOf(tipFix.querySelector("small").textContent); b.dataset.f = 1; b.textContent = "Visitors: " + i.num(vv[k]); } }).observe(tipFix, { childList: true });
    $$("[data-range]").forEach((b) => b.addEventListener("click", () => { range = b.dataset.range; vOverview(); }));
    $$("tr[data-open]").forEach((tr) => tr.addEventListener("click", () => editListing(tr.dataset.open)));
    $("[data-new]").addEventListener("click", (e) => { e.preventDefault(); location.hash = "listings"; setTimeout(() => editListing(null), 30); });
    countUp();
  }

  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$("[data-count]").forEach((el) => {
      const to = +el.dataset.count, isM = el.hasAttribute("data-money"), t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 4); el.textContent = isM ? money(to * e) : i.num(Math.round(to * e)); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  /* listings */
  let lf = { q: "", op: "", st: "" };
  function vListings() {
    const L = listings().filter((l) => (!lf.op || l.op === lf.op) && (!lf.st || l.status === lf.st) && (!lf.q || (l.id + " " + l.t.en + " " + B.areaName(l.area)).toLowerCase().includes(lf.q.toLowerCase())));
    const all = listings();
    view.innerHTML = head("Properties", `${all.filter((l) => l.status === "published").length} published · ${all.filter((l) => l.status === "reserved").length} reserved · ${all.filter((l) => l.status === "draft").length} drafts. Edits appear on the website right away.`,
      `<button class="btn btn--ghost btn--sm" id="imp">${I.dl}Import from Resales-Online</button><button class="btn btn--dark btn--sm" id="add">${I.plus}Add property</button>`) + `
      <div class="a-card">
        <div class="a-toolbar">
          <input class="a-in a-in--grow" id="lq" placeholder="Search by reference, title or area" value="${esc(lf.q)}" aria-label="Search properties" />
          <select class="a-in" id="lop" aria-label="Operation"><option value="">Rent and sale</option><option value="rent" ${lf.op === "rent" ? "selected" : ""}>For rent</option><option value="sale" ${lf.op === "sale" ? "selected" : ""}>For sale</option></select>
          <select class="a-in" id="lst" aria-label="Status"><option value="">Any status</option>${["published", "reserved", "draft"].map((s) => `<option value="${s}" ${lf.st === s ? "selected" : ""}>${s[0].toUpperCase() + s.slice(1)}</option>`).join("")}</select>
        </div>
        <div class="a-table-wrap"><table class="a-table"><thead><tr><th>Property</th><th>Type</th><th>Price</th><th>Beds</th><th>Status</th><th title="Featured on the home page">Featured</th><th></th></tr></thead><tbody>
        ${L.map((l) => `<tr>
          <td><div class="a-prop"><img src="${l.img[0]}" alt="" /><div><b>${esc(l.t.en)}</b><small>${l.id} · ${esc(B.areaName(l.area))}</small></div></div></td>
          <td>${B.typeName(l.type)}<br><small class="muted">${l.op === "rent" ? "Long-term rent" : "Sale"}</small></td>
          <td class="price" style="font-size:15px">${B.price(l, true)}</td>
          <td>${l.beds || "—"}</td>
          <td><select class="a-in" data-st="${l.id}" aria-label="Status" style="height:34px">${["published", "reserved", "draft"].map((s) => `<option value="${s}" ${l.status === s ? "selected" : ""}>${s[0].toUpperCase() + s.slice(1)}</option>`).join("")}</select></td>
          <td><button class="star-btn ${l.featured ? "is-on" : ""}" data-feat="${l.id}" aria-pressed="${!!l.featured}" aria-label="Featured">${I.star}</button></td>
          <td><div class="row-act"><a href="../property/?id=${l.id}" target="_blank" rel="noopener" aria-label="View">${I.eye}</a><button data-edit="${l.id}" aria-label="Edit">${I.edit}</button><button data-dup="${l.id}" aria-label="Duplicate">${I.copy}</button><button data-del="${l.id}" aria-label="Delete">${I.trash}</button></div></td>
        </tr>`).join("") || `<tr><td colspan="7"><div class="empty-s">No properties match. <button class="btn btn--ghost btn--sm" id="lclr">Clear filters</button></div></td></tr>`}
        </tbody></table></div>
      </div>`;
    $("#lq").addEventListener("input", (e) => { lf.q = e.target.value; const pos = e.target.selectionStart; vListings(); const n = $("#lq"); n.focus(); n.setSelectionRange(pos, pos); });
    $("#lop").addEventListener("change", (e) => { lf.op = e.target.value; vListings(); });
    $("#lst").addEventListener("change", (e) => { lf.st = e.target.value; vListings(); });
    const lc = $("#lclr"); if (lc) lc.addEventListener("click", () => { lf = { q: "", op: "", st: "" }; vListings(); });
    $("#add").addEventListener("click", () => editListing(null));
    $("#imp").addEventListener("click", () => B.toast("Demo: the live platform syncs Resales-Online / Kyero XML feeds every hour"));
    $$("[data-st]").forEach((s) => s.addEventListener("change", () => { B.byId(s.dataset.st).status = s.value; saveListings(); B.toast("Status updated on the website"); vListings(); }));
    $$("[data-feat]").forEach((b) => b.addEventListener("click", () => { const l = B.byId(b.dataset.feat); l.featured = !l.featured; saveListings(); B.toast(l.featured ? "Now featured on the home page" : "Removed from featured"); vListings(); }));
    $$("[data-edit]").forEach((b) => b.addEventListener("click", () => editListing(b.dataset.edit)));
    $$("[data-dup]").forEach((b) => b.addEventListener("click", () => { const o = B.byId(b.dataset.dup); const c = JSON.parse(JSON.stringify(o)); c.id = nextId(); c.status = "draft"; c.t.en += " (copy)"; c.t.es += " (copia)"; D.ALL.unshift(c); saveListings(); B.toast("Duplicated as draft " + c.id); vListings(); }));
    $$("[data-del]").forEach((b) => b.addEventListener("click", () => {
      const l = B.byId(b.dataset.del);
      const m = B.modal(`<div class="modal__head"><h3>Delete ${l.id}?</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div><div style="padding:20px 22px"><p>“${esc(l.t.en)}” will be removed from the website.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn--ghost btn--sm" data-close>Cancel</button><button class="btn btn--dark btn--sm" id="cdel">Delete property</button></div></div>`);
      $("#cdel", m.el).addEventListener("click", () => { D.ALL.splice(D.ALL.indexOf(l), 1); saveListings(); m.close(); B.toast("Property deleted"); vListings(); });
    }));
  }
  const nextId = () => "BST-" + (Math.max(...D.ALL.map((l) => +l.id.slice(4))) + 1);

  function drawer(title, body, foot) {
    const d = document.createElement("div");
    d.className = "drawer";
    d.innerHTML = `<div class="drawer__bg" data-x></div><div class="drawer__box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="drawer__head"><h3>${title}</h3><button class="a-ib" data-x aria-label="Close">${I.close}</button></div><div class="drawer__body">${body}</div>${foot ? `<div class="drawer__foot">${foot}</div>` : ""}</div>`;
    root.appendChild(d);
    document.body.style.overflow = "hidden";
    const close = () => { d.remove(); document.body.style.overflow = ""; removeEventListener("keydown", esc_); };
    const esc_ = (e) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", esc_);
    d.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) close(); });
    setTimeout(() => { const f = d.querySelector(".drawer__body input, .drawer__body select"); if (f) f.focus(); }, 60);
    return { el: d, close };
  }

  function aiText(l, lang) {
    const feats = l.f.map((f) => B.i.T[lang]["ft_" + f] || B.i.T.en["ft_" + f]).map((s) => s.toLowerCase());
    const area = B.areaName(l.area);
    if (lang === "es") return l.type === "plot" ? `Parcela de ${i.num(l.plot)} m² en ${area}, con ${feats.join(", ")}. Ideal para construir la villa de tus sueños en una de las zonas más buscadas de la Costa del Sol.` : `${B.i.T.es["t_" + l.type]} de ${l.beds} dormitorios y ${l.baths} baños con ${i.num(l.size)} m² en ${area}. Destaca por: ${feats.slice(0, 5).join(", ")}. ${l.op === "rent" ? "Disponible para alquiler de larga duración, lista para entrar a vivir." : "Una oportunidad excelente para vivir o invertir en la Costa del Sol."}`;
    return l.type === "plot" ? `${i.num(l.plot)} m² plot in ${area} with ${feats.join(", ")}. Ideal for building your dream villa in one of the most sought-after areas of the Costa del Sol.` : `${l.beds}-bedroom, ${l.baths}-bathroom ${B.i.T.en["t_" + l.type].toLowerCase()} of ${i.num(l.size)} m² in ${area}. Highlights: ${feats.slice(0, 5).join(", ")}. ${l.op === "rent" ? "Available for a long-term lease and ready to move in." : "An excellent opportunity to live or invest on the Costa del Sol."}`;
  }

  function editListing(id) {
    const isNew = !id;
    const src = isNew ? { id: nextId(), op: "rent", type: "apartment", area: "golden-mile", price: 2500, beds: 2, baths: 2, size: 100, plot: 0, f: ["pool", "ac"], img: [D.IMG.living, D.IMG.lounge], rating: 0, reviews: 0, year: 2026, energy: "B", featured: false, status: "draft", t: { en: "", es: "" }, d: { en: "", es: "" } } : B.byId(id);
    const l = JSON.parse(JSON.stringify(src));
    let tl = "en";
    const imgs = Object.values(D.IMG);
    const dr = drawer(isNew ? "Add property" : `Edit ${l.id}`, `
      <form id="lfm">
        <div class="fsec"><h4>Operation and type</h4>
          <div class="fld2"><label class="fld">Operation<select name="op"><option value="rent">Long-term rent</option><option value="sale">Sale</option></select></label>
          <label class="fld">Type<select name="type">${B.TYPES.map((t) => `<option value="${t}">${B.typeName(t)}</option>`).join("")}</select></label></div>
          <div class="fld2"><label class="fld">Area<select name="area">${Object.entries(D.AREAS).map(([k, a]) => `<option value="${k}">${esc(a.name)}</option>`).join("")}</select></label>
          <label class="fld">Status<select name="status"><option value="published">Published</option><option value="reserved">Reserved</option><option value="draft">Draft</option></select></label></div>
        </div>
        <div class="fsec"><h4>Title and description</h4>
          <div class="lang-tabs" role="group" aria-label="Language">${["en", "es"].map((x) => `<button type="button" data-tl="${x}" aria-pressed="${x === "en"}">${x.toUpperCase()}</button>`).join("")}<span style="margin-left:auto;display:flex;gap:6px"><button type="button" class="ai-btn" id="aiw">${I.ai}Write with AI</button><button type="button" class="ai-btn" id="ait">${I.ai}Translate all</button></span></div>
          <label class="fld">Title<input name="title" required /></label>
          <label class="fld">Description<textarea name="desc" rows="5" style="height:130px"></textarea></label>
        </div>
        <div class="fsec"><h4>Price and size</h4>
          <div class="fld2"><label class="fld"><span id="plab">Price (€)</span><input name="price" type="number" min="0" step="50" required /></label><label class="fld">Energy rating<select name="energy">${["A", "B", "C", "D", "E", "—"].map((e) => `<option>${e}</option>`).join("")}</select></label></div>
          <div class="fld2"><label class="fld">Bedrooms<input name="beds" type="number" min="0" max="20" /></label><label class="fld">Bathrooms<input name="baths" type="number" min="0" max="20" /></label></div>
          <div class="fld2"><label class="fld">Built size (m²)<input name="size" type="number" min="0" /></label><label class="fld">Plot (m²)<input name="plot" type="number" min="0" /></label></div>
        </div>
        <div class="fsec"><h4>Features</h4><div class="chips-sel">${B.FEATS.map((f) => `<label><input type="checkbox" name="f" value="${f}" ${l.f.includes(f) ? "checked" : ""} /><span>${B.i.T.en["ft_" + f]}</span></label>`).join("")}</div></div>
        <div class="fsec"><h4>Photos <small class="muted" style="font-weight:500">(click to select · first selected is the cover)</small></h4><div class="img-pick">${imgs.map((src, k) => `<label><input type="checkbox" name="img" value="${src}" ${l.img.includes(src) ? "checked" : ""} /><img src="${src}" alt="" loading="lazy" /><em>${l.img.indexOf(src) + 1 || ""}</em></label>`).join("")}</div>
          <p class="muted" style="font-size:13px">In the live platform photos are uploaded by drag and drop, compressed to WebP and served from a CDN.</p></div>
        <div class="fsec"><label class="chk" style="font-size:14.5px"><input type="checkbox" name="featured" ${l.featured ? "checked" : ""} /> Feature on the home page</label></div>
      </form>`,
      `<a class="btn btn--ghost btn--sm" href="../property/?id=${l.id}" target="_blank" rel="noopener" ${isNew ? 'style="display:none"' : ""}>${I.eye}Preview</a><button class="btn btn--ghost btn--sm" data-x>Cancel</button><button class="btn btn--gold btn--sm" id="lsave">${I.check}${isNew ? "Create property" : "Save changes"}</button>`);
    const f = $("#lfm", dr.el);
    ["op", "type", "area", "status", "energy", "price", "beds", "baths", "size", "plot"].forEach((k) => (f[k].value = l[k]));
    const syncLang = () => { f.title.value = l.t[tl] || ""; f.desc.value = l.d[tl] || ""; };
    const keepLang = () => { l.t[tl] = f.title.value; l.d[tl] = f.desc.value; };
    syncLang();
    const plab = () => ($("#plab", dr.el).textContent = f.op.value === "rent" ? "Monthly rent (€)" : "Sale price (€)");
    plab(); f.op.addEventListener("change", plab);
    $$("[data-tl]", dr.el).forEach((b) => b.addEventListener("click", () => { keepLang(); tl = b.dataset.tl; $$("[data-tl]", dr.el).forEach((x) => x.setAttribute("aria-pressed", x === b)); syncLang(); }));
    const collect = () => { keepLang(); ["op", "type", "area", "status", "energy"].forEach((k) => (l[k] = f[k].value)); ["price", "beds", "baths", "size", "plot"].forEach((k) => (l[k] = +f[k].value || 0)); l.f = $$("input[name=f]:checked", f).map((x) => x.value); };
    const order = [...l.img];
    $$("input[name=img]", f).forEach((cb) => cb.addEventListener("change", () => {
      if (cb.checked) order.push(cb.value); else order.splice(order.indexOf(cb.value), 1);
      $$("input[name=img]", f).forEach((x) => (x.parentNode.querySelector("em").textContent = order.indexOf(x.value) + 1 || ""));
    }));
    const typeIn = (el, text) => { el.value = ""; let k = 0; const step = () => { el.value = text.slice(0, k += 3); if (k < text.length) requestAnimationFrame(step); }; step(); };
    $("#aiw", dr.el).addEventListener("click", () => { collect(); typeIn(f.desc, aiText(l, tl)); if (!f.title.value) f.title.value = tl === "es" ? `${B.i.T.es["t_" + l.type]} en ${B.areaName(l.area)}` : `${B.i.T.en["t_" + l.type]} in ${B.areaName(l.area)}`; });
    $("#ait", dr.el).addEventListener("click", () => { collect(); ["en", "es"].forEach((x) => { if (x !== tl) { l.d[x] = aiText(l, x); if (!l.t[x]) l.t[x] = l.t[tl]; } }); B.toast("Translated to EN · ES (DE · FR in the live platform)"); });
    $("#lsave", dr.el).addEventListener("click", () => {
      collect();
      if (!l.t.en && !l.t.es) { f.title.classList.add("is-bad"); f.title.focus(); return; }
      if (!l.t.en) l.t.en = l.t.es; if (!l.t.es) l.t.es = l.t.en;
      if (!l.d.en) l.d.en = aiText(l, "en"); if (!l.d.es) l.d.es = aiText(l, "es");
      l.img = order.length ? order : [D.IMG.living];
      l.featured = f.featured.checked;
      if (isNew) D.ALL.unshift(l); else Object.assign(src, l);
      saveListings(); dr.close();
      B.toast(isNew ? `${l.id} created${l.status === "draft" ? " as draft" : " and published"}` : "Saved — the website is updated");
      if (location.hash === "#listings") vListings(); else location.hash = "listings";
    });
  }

  /* reservations */
  let bf = { q: "", st: "" };
  function vBookings() {
    const all = bookings();
    const L = all.filter((b) => (!bf.st || b.status === bf.st) && (!bf.q || (b.ref + b.name + b.id).toLowerCase().includes(bf.q.toLowerCase())));
    const cnt = (s) => all.filter((b) => b.status === s).length;
    view.innerHTML = head("Reservations", "Rentals reserved with first month + deposit, and sale reservations with a reservation deposit.",
      `<button class="btn btn--ghost btn--sm" id="bcsv">${I.dl}Export CSV</button><a class="btn btn--dark btn--sm" href="../" target="_blank" rel="noopener">${I.plus}Make a test reservation</a>`) + `
      <div class="a-grid g-kpi">${[["paid", "Paid"], ["confirmed", "Confirmed"], ["pending", "Pending payment"], ["refunded", "Refunded"]].map(([s, n]) => `<button class="a-card kpi" style="text-align:left;cursor:pointer;${bf.st === s ? "border-color:var(--gold)" : ""}" data-bst="${s}"><small>${n}</small><b>${cnt(s)}</b>${pill(s)}</button>`).join("")}</div>
      <div class="a-card" style="margin-top:16px">
        <div class="a-toolbar"><input class="a-in a-in--grow" id="bq" placeholder="Search by reference, guest or property" value="${esc(bf.q)}" aria-label="Search reservations" />${bf.st ? `<button class="btn btn--ghost btn--sm" id="bclr">${STATUS[bf.st][0]} ${I.close}</button>` : ""}</div>
        <div class="a-table-wrap"><table class="a-table"><thead><tr><th>Reference</th><th>Client</th><th>Property</th><th>Type</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead><tbody>
        ${L.map((b) => { const l = B.byId(b.id); return `<tr data-open="${b.ref}"><td><b>${b.ref}</b>${b.fresh ? ' <span class="pill pill--info">New</span>' : ""}</td><td>${esc(b.name)}<br><small class="muted">${esc(b.country)}</small></td><td>${l ? `<div class="a-prop" style="min-width:200px"><img src="${l.img[0]}" alt="" /><div><b style="font-size:13px">${esc(l.t.en)}</b><small>${l.id}</small></div></div>` : b.id}</td><td>${b.op === "rent" ? `Rental · ${b.months} mo` : "Sale reservation"}</td><td><b>${money(b.amount)}</b></td><td>${fmtD(b.date)}</td><td>${pill(b.status)}</td></tr>`; }).join("") || `<tr><td colspan="7"><div class="empty-s">No reservations match.</div></td></tr>`}
        </tbody></table></div>
      </div>`;
    $("#bq").addEventListener("input", (e) => { bf.q = e.target.value; const p = e.target.selectionStart; vBookings(); const n = $("#bq"); n.focus(); n.setSelectionRange(p, p); });
    $$("[data-bst]").forEach((b) => b.addEventListener("click", () => { bf.st = bf.st === b.dataset.bst ? "" : b.dataset.bst; vBookings(); }));
    const bc = $("#bclr"); if (bc) bc.addEventListener("click", () => { bf.st = ""; vBookings(); });
    $$("tr[data-open]").forEach((tr) => tr.addEventListener("click", () => openBooking(tr.dataset.open)));
    $("#bcsv").addEventListener("click", () => csv("beston-reservations.csv", [["Reference", "Client", "Email", "Country", "Property", "Type", "Amount EUR", "Date", "Status"], ...L.map((b) => [b.ref, b.name, b.email, b.country, b.id, b.op, b.amount, b.date.slice(0, 10), b.status])]));
  }

  function openBooking(ref) {
    const b = bookings().find((x) => x.ref === ref); if (!b) return;
    const l = B.byId(b.id);
    const pm = { card: "Card (Visa •••• 4242)", wallet: "Apple Pay", sepa: "SEPA debit", bank: "Bank transfer" }[b.pm] || b.pm;
    const dr = drawer(`Reservation ${b.ref}`, `
      ${l ? `<div class="a-prop" style="margin-bottom:18px"><img src="${l.img[0]}" alt="" style="width:110px;height:76px" /><div><b>${esc(l.t.en)}</b><small>${l.id} · ${esc(B.areaName(l.area))}</small></div></div>` : ""}
      <p>${pill(b.status)}</p>
      <dl class="kv">
        <dt>Client</dt><dd>${esc(b.name)}</dd><dt>Email</dt><dd>${esc(b.email)}</dd><dt>Phone</dt><dd>${esc(b.phone)}</dd><dt>Country</dt><dd>${esc(b.country)}</dd>
        <dt>Type</dt><dd>${b.op === "rent" ? "Long-term rental" : "Sale reservation"}</dd>
        ${b.op === "rent" ? `<dt>Move-in</dt><dd>${b.movein ? fmtD(b.movein) : "—"}</dd><dt>Contract</dt><dd>${b.months} months</dd>` : ""}
        <dt>Paid online</dt><dd>${money(b.amount)}</dd><dt>Method</dt><dd>${pm}</dd><dt>Stripe fee</dt><dd>${money(b.amount * 0.015 + 0.25)}</dd>
      </dl>
      <h4 style="margin:0 0 12px">Timeline</h4>
      <ul class="timeline">
        <li>Reservation created on beston.es<small>${fmtDT(b.date)}</small></li>
        ${b.status !== "pending" ? `<li>Payment received via Stripe · ${money(b.amount)}<small>${fmtDT(new Date(b.date).getTime() + 6e4)}</small></li><li>Confirmation and receipt emailed in ${b.country === "Spain" ? "Spanish" : "English"}<small>${fmtDT(new Date(b.date).getTime() + 9e4)}</small></li>` : "<li>Waiting for payment · reminder scheduled<small>in 24 h</small></li>"}
        ${b.status === "confirmed" ? `<li>Contract sent for e-signature<small>${fmtDT(new Date(b.date).getTime() + 864e5)}</small></li>` : ""}
        ${b.status === "refunded" ? `<li>Refund issued<small>${fmtDT(new Date(b.date).getTime() + 2 * 864e5)}</small></li>` : ""}
      </ul>`,
      `<a class="btn btn--ghost btn--sm" href="https://wa.me/?text=${encodeURIComponent("Hello " + b.name + ", about your BESTON reservation " + b.ref)}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>
       <button class="btn btn--ghost btn--sm" data-act="refunded">Refund</button>
       <button class="btn btn--gold btn--sm" data-act="confirmed">${I.check}Confirm & send contract</button>`);
    $$("[data-act]", dr.el).forEach((x) => x.addEventListener("click", () => { setBStatus(b.ref, x.dataset.act); dr.close(); B.toast(x.dataset.act === "confirmed" ? "Confirmed · contract sent for e-signature (demo)" : "Refund issued through Stripe (demo)"); vBookings(); badges(); }));
  }

  function csv(name, rows) {
    const txt = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv" }));
    a.download = name; a.click();
    B.toast("CSV downloaded");
  }

  /* payments */
  function vPayments() {
    const tx = bookings().filter((b) => b.status !== "pending" && b.status !== "cancelled");
    const gross = tx.filter((b) => b.status !== "refunded").reduce((s, b) => s + b.amount, 0);
    const fees = tx.reduce((s, b) => s + b.amount * 0.015 + 0.25, 0);
    const refunds = tx.filter((b) => b.status === "refunded").reduce((s, b) => s + b.amount, 0);
    const owners = gross * 0.82;
    view.innerHTML = head("Payments", "Processed by Stripe. Rental money is paid out to owners automatically (Stripe Connect); BESTON keeps its commission.",
      `<button class="btn btn--ghost btn--sm" id="pcsv">${I.dl}Export for accounting</button>`) + `
      <div class="a-grid g-kpi">
        <div class="a-card kpi"><small>${I.pay}Gross volume (90 days)</small><b>${money(gross)}</b>${delta(18.4)}</div>
        <div class="a-card kpi"><small>${I.home}Paid out to owners</small><b>${money(owners)}</b><p>Next payout: 7 Dec</p></div>
        <div class="a-card kpi"><small>${I.trend}BESTON net revenue</small><b>${money(gross - owners - fees)}</b><p>After Stripe fees of ${money(fees)}</p></div>
        <div class="a-card kpi"><small>${I.left}Refunds</small><b>${money(refunds)}</b><p>${tx.filter((b) => b.status === "refunded").length} refunded reservations</p></div>
      </div>
      <div class="a-grid g-2" style="margin-top:16px">
        <div class="a-card"><h2>Transactions</h2><div class="a-table-wrap"><table class="a-table"><thead><tr><th>Date</th><th>Reference</th><th>Client</th><th>Method</th><th>Amount</th><th>Fee</th><th>Net</th><th>Status</th></tr></thead><tbody>
          ${tx.slice(0, 18).map((b) => `<tr data-open="${b.ref}"><td>${fmtD(b.date)}</td><td>${b.ref}</td><td>${esc(b.name)}</td><td>${{ card: "Card", wallet: "Apple Pay", sepa: "SEPA", bank: "Transfer" }[b.pm] || b.pm}</td><td>${money(b.amount)}</td><td class="muted">${money(b.amount * 0.015 + 0.25)}</td><td><b>${money(b.amount * 0.985 - 0.25)}</b></td><td>${pill(b.status)}</td></tr>`).join("")}
        </tbody></table></div></div>
        <div class="a-card"><h2>Payment methods</h2>${bars([["Card", 58], ["Apple / Google Pay", 21], ["SEPA debit", 12], ["Bank transfer", 9]])}
          <h2 style="margin-top:24px">Stripe account</h2>
          <div class="int"><span class="int__ic">S</span><div><b>Stripe · BESTON Real Estate SL</b><small>Connected · EUR · payouts every 2 days</small></div><span class="pill pill--ok">Active</span></div>
          <div class="int"><span class="int__ic">3DS</span><div><b>Strong Customer Authentication</b><small>3-D Secure on all EU cards (PSD2)</small></div><span class="pill pill--ok">On</span></div>
        </div>
      </div>`;
    $$("tr[data-open]").forEach((tr) => tr.addEventListener("click", () => openBooking(tr.dataset.open)));
    $("#pcsv").addEventListener("click", () => csv("beston-payments.csv", [["Date", "Reference", "Client", "Method", "Amount", "Fee", "Net", "Status"], ...tx.map((b) => [b.date.slice(0, 10), b.ref, b.name, b.pm, b.amount, (b.amount * 0.015 + 0.25).toFixed(2), (b.amount * 0.985 - 0.25).toFixed(2), b.status])]));
  }

  /* leads kanban */
  function vLeads() {
    view.innerHTML = head("Leads & CRM", "Every enquiry from the AI chat, WhatsApp, forms and portals lands here. Drag cards between stages.",
      `<button class="btn btn--dark btn--sm" id="nl">${I.plus}Add lead</button>`) + `
      <div class="kanban">${STAGES.map(([k, n]) => { const c = LEADS.filter((l) => l.stage === k); return `<section class="kcol" data-col="${k}" aria-label="${n}"><h3>${n}<span>${c.length}</span></h3>${c.map((l) => { const p = B.byId(l.prop); return `<article class="kcard" draggable="true" data-lead="${l.id}" tabindex="0"><b>${esc(l.name)}</b><p>${p ? esc(p.t.en) : ""}<br>${esc(l.note)}</p><footer><span class="src">${esc(l.src)}</span><small class="muted">${l.lang} · ${money(l.budget, true)}</small></footer></article>`; }).join("")}</section>`; }).join("")}</div>`;
    let drag = null;
    $$(".kcard").forEach((c) => {
      c.addEventListener("dragstart", (e) => { drag = c.dataset.lead; c.classList.add("is-drag"); e.dataTransfer.effectAllowed = "move"; });
      c.addEventListener("dragend", () => c.classList.remove("is-drag"));
      c.addEventListener("click", () => openLead(c.dataset.lead));
      c.addEventListener("keydown", (e) => { if (e.key === "Enter") openLead(c.dataset.lead); });
    });
    $$(".kcol").forEach((col) => {
      col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("is-over"); });
      col.addEventListener("dragleave", () => col.classList.remove("is-over"));
      col.addEventListener("drop", (e) => { e.preventDefault(); col.classList.remove("is-over"); const l = LEADS.find((x) => x.id === drag); if (l && l.stage !== col.dataset.col) { l.stage = col.dataset.col; saveLeads(); B.toast(`${l.name} moved to ${STAGES.find((s) => s[0] === l.stage)[1]}`); vLeads(); badges(); } });
    });
    $("#nl").addEventListener("click", () => openLead(null));
  }
  function openLead(id) {
    const isNew = !id;
    const l = isNew ? { id: "L" + (400 + LEADS.length), name: "", src: "Web form", prop: D.ALL[0].id, budget: 0, stage: "new", lang: "EN", date: now.toISOString(), note: "" } : LEADS.find((x) => x.id === id);
    const dr = drawer(isNew ? "Add lead" : l.name, `
      <form id="ldf">
        <label class="fld">Name<input name="name" value="${esc(l.name)}" required /></label>
        <div class="fld2"><label class="fld">Source<select name="src">${SOURCES.map((s) => `<option ${s === l.src ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <label class="fld">Stage<select name="stage">${STAGES.map(([k, n]) => `<option value="${k}" ${k === l.stage ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <label class="fld">Interested in<select name="prop">${D.ALL.map((p) => `<option value="${p.id}" ${p.id === l.prop ? "selected" : ""}>${p.id} · ${esc(p.t.en)}</option>`).join("")}</select></label>
        <div class="fld2"><label class="fld">Budget (€)<input name="budget" type="number" value="${l.budget}" /></label><label class="fld">Language<select name="lang">${["EN", "ES", "DE", "FR", "NL", "SE"].map((x) => `<option ${x === l.lang ? "selected" : ""}>${x}</option>`).join("")}</select></label></div>
        <label class="fld">Notes<textarea name="note">${esc(l.note)}</textarea></label>
      </form>`,
      `${isNew ? "" : `<button class="btn btn--ghost btn--sm" id="ldel">${I.trash}Delete</button>`}<a class="btn btn--ghost btn--sm" href="https://wa.me/?text=${encodeURIComponent("Hello " + l.name + ", this is Andrea from BESTON")}" target="_blank" rel="noopener">${I.wa}WhatsApp</a><button class="btn btn--gold btn--sm" id="lsv">${I.check}Save</button>`);
    const f = $("#ldf", dr.el);
    $("#lsv", dr.el).addEventListener("click", () => {
      if (!f.name.value.trim()) { f.name.classList.add("is-bad"); f.name.focus(); return; }
      Object.assign(l, { name: f.name.value.trim(), src: f.src.value, stage: f.stage.value, prop: f.prop.value, budget: +f.budget.value || 0, lang: f.lang.value, note: f.note.value });
      if (isNew) LEADS.unshift(l);
      saveLeads(); dr.close(); B.toast("Lead saved"); vLeads(); badges();
    });
    const del = $("#ldel", dr.el); if (del) del.addEventListener("click", () => { LEADS = LEADS.filter((x) => x !== l); saveLeads(); dr.close(); B.toast("Lead deleted"); vLeads(); badges(); });
  }

  /* calendar */
  let calM = new Date(now.getFullYear(), now.getMonth(), 1);
  function events() {
    const ev = [];
    LEADS.filter((l) => l.stage === "viewing").forEach((l, k) => ev.push({ d: new Date(now.getFullYear(), now.getMonth(), 3 + ((k * 5) % 24), 10 + (k % 7)), t: "view", n: `Viewing · ${l.name.split(" ")[0]} · ${l.prop}` }));
    bookings().filter((b) => b.op === "rent" && b.movein).forEach((b) => ev.push({ d: new Date(b.movein), t: "move", n: `Move-in · ${b.name.split(" ")[0]} · ${b.id}` }));
    bookings().filter((b) => b.op === "sale" && b.status !== "cancelled").forEach((b, k) => ev.push({ d: new Date(new Date(b.date).getTime() + 14 * 864e5), t: "sign", n: `Private contract · ${b.id}` }));
    ev.push({ d: new Date(now.getFullYear(), now.getMonth(), 6, 11, 30), t: "view", n: "Viewing · Sofia L. · BST-1004" });
    return ev;
  }
  function vCalendar() {
    const ev = events();
    const y = calM.getFullYear(), m = calM.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let k = 0; k < 42; k++) { const d = new Date(y, m, k - first + 1); cells.push(d); if (k >= 34 && d.getMonth() !== m) break; }
    view.innerHTML = head("Calendar", "Viewings, move-ins and contract signings in one place. Synced with Google Calendar in the live platform.",
      `<div class="seg"><button type="button" id="cp" aria-label="Previous month">${I.left}</button><button type="button" aria-pressed="true" style="min-width:150px">${calM.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</button><button type="button" id="cn" aria-label="Next month">${I.right}</button></div>`) + `
      <div class="legend" style="margin-bottom:12px"><span><i style="background:var(--info-tx)"></i>Viewing</span><span><i style="background:var(--ok-tx)"></i>Move-in</span><span><i style="background:var(--warn-tx)"></i>Contract signing</span></div>
      <div class="cal">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<div class="dow">${d}</div>`).join("")}
      ${cells.map((d) => { const e = ev.filter((x) => x.d.toDateString() === d.toDateString()); const today = d.toDateString() === now.toDateString(); return `<div class="${d.getMonth() !== m ? "out" : ""} ${today ? "today" : ""}"><span class="num">${d.getDate()}</span>${e.map((x) => `<button type="button" class="ev ev--${x.t}" title="${esc(x.n)}" data-ev="${esc(x.n)}|${x.d.toISOString()}">${esc(x.n)}</button>`).join("")}</div>`; }).join("")}</div>`;
    $("#cp").addEventListener("click", () => { calM = new Date(y, m - 1, 1); vCalendar(); });
    $("#cn").addEventListener("click", () => { calM = new Date(y, m + 1, 1); vCalendar(); });
    $$("[data-ev]").forEach((b) => b.addEventListener("click", () => { const [n, d] = b.dataset.ev.split("|"); B.toast(`${n} · ${fmtDT(d)}`); }));
  }

  /* AI */
  let cv = 0;
  function vAI() {
    const set = store.get("bst_ai", { auto: true, handoff: true, langs: true, booking: true, tone: "Warm and professional" });
    view.innerHTML = head("AI assistant", "BESTON AI answers visitors 24/7 in their language, searches properties, books viewings and hands over to your team.",
      `<button class="btn btn--gold btn--sm" id="tryai">${I.ai}Test the assistant</button>`) + `
      <div class="a-grid g-kpi">
        <div class="a-card kpi"><small>${I.ai}Conversations (30 days)</small><b>1,284</b>${delta(32.5)}</div>
        <div class="a-card kpi"><small>${I.check}Solved without an agent</small><b>78%</b>${delta(6.1)}</div>
        <div class="a-card kpi"><small>${I.lead}Leads created by AI</small><b>212</b>${delta(21.8)}</div>
        <div class="a-card kpi"><small>${I.cal}Viewings booked by AI</small><b>64</b>${delta(12.0)}</div>
      </div>
      <div class="a-grid g-2" style="margin-top:16px">
        <div class="a-card"><h2>Recent conversations</h2>
          <div class="convo"><div class="convo__list">${CONVOS.map((c, k) => `<button type="button" aria-pressed="${k === cv}" data-cv="${k}"><b>${esc(c.who)}</b>${c.lead ? ' <span class="pill pill--ok" style="font-size:11px;padding:2px 7px">Lead</span>' : ""}<small>${esc(c.msgs[0][1])}</small><small>${fmtDT(c.when)}</small></button>`).join("")}</div>
          <div class="convo__log">${CONVOS[cv].msgs.map(([w, t]) => `<div class="msg msg--${w}">${esc(t)}</div>`).join("")}</div></div>
        </div>
        <div class="a-card"><h2>Assistant settings</h2>
          ${[["auto", "Answer visitors automatically", "24/7 on the website and WhatsApp"], ["langs", "Reply in the visitor's language", "EN, ES, DE, FR, NL, SV, NO, AR…"], ["booking", "Let the AI book viewings", "Uses your calendar availability"], ["handoff", "Hand over to an agent", "When the visitor asks or a deal is hot"]].map(([k, t, s]) => `<div class="int"><div><b>${t}</b><small>${s}</small></div><label class="switch"><input type="checkbox" data-ai="${k}" ${set[k] ? "checked" : ""} aria-label="${t}" /><span></span></label></div>`).join("")}
          <label class="fld" style="margin-top:14px">Tone of voice<select id="tone">${["Warm and professional", "Luxury and concise", "Friendly and casual"].map((x) => `<option ${x === set.tone ? "selected" : ""}>${x}</option>`).join("")}</select></label>
          <h2 style="margin-top:18px">Top questions</h2>${bars([["Deposit / fianza", 31], ["Taxes & NIE", 22], ["Pets allowed", 14], ["Schools nearby", 12], ["Mortgage", 11], ["Viewing times", 10]], (v) => v + "%")}
        </div>
      </div>`;
    $$("[data-cv]").forEach((b) => b.addEventListener("click", () => { cv = +b.dataset.cv; vAI(); }));
    $$("[data-ai]").forEach((x) => x.addEventListener("change", () => { set[x.dataset.ai] = x.checked; store.set("bst_ai", set); B.toast("Assistant setting saved"); }));
    $("#tone").addEventListener("change", (e) => { set.tone = e.target.value; store.set("bst_ai", set); B.toast("Tone updated"); });
    $("#tryai").addEventListener("click", () => window.BestonChat && window.BestonChat.open());
  }

  /* website content */
  let cl = "en";
  const CMS_KEYS = [["hero_title", "Home: headline", "Use <em>…</em> for the gold italic words"], ["hero_sub", "Home: subtitle"], ["feat_title", "Featured section title"], ["owner_title", "Owners banner: title"], ["owner_sub", "Owners banner: text"], ["footer_tag", "Footer tagline"]];
  function vContent() {
    const site = store.get("bst_site", {});
    site.text = site.text || {};
    const val = (k) => (site.text[cl] && site.text[cl][k]) || B.i.T[cl][k] || "";
    view.innerHTML = head("Website content", "Edit texts, contact details and languages. Save and the preview updates — the same as visitors will see.",
      `<a class="btn btn--ghost btn--sm" href="../?lang=${cl}" target="_blank" rel="noopener">${I.ext}Open website</a>`) + `
      <div class="cms">
        <div class="a-card">
          <h2>Texts</h2>
          <div class="lang-tabs">${["en", "es", "de", "fr"].map((x) => `<button type="button" data-cl="${x}" aria-pressed="${x === cl}">${x.toUpperCase()}</button>`).join("")}</div>
          <form id="cmsf">
            ${CMS_KEYS.map(([k, n, h]) => `<label class="fld">${n}${k === "hero_title" || k.endsWith("sub") ? `<textarea name="${k}" rows="2" style="height:70px">${esc(val(k))}</textarea>` : `<input name="${k}" value="${esc(val(k))}" />`}${h ? `<small style="font-weight:400">${h.replace(/</g, "&lt;")}</small>` : ""}</label>`).join("")}
            <h2 style="margin-top:18px">Contact</h2>
            <div class="fld2"><label class="fld">Phone<input name="phone" value="${esc(D.SITE.phone)}" /></label><label class="fld">WhatsApp number<input name="whatsapp" value="${esc(D.SITE.whatsapp)}" inputmode="numeric" /></label></div>
            <label class="fld">Email<input name="email" type="email" value="${esc(D.SITE.email)}" /></label>
            <label class="fld">Address<input name="address" value="${esc(D.SITE.address)}" /></label>
            <div style="display:flex;gap:8px;margin-top:6px"><button type="submit" class="btn btn--gold btn--sm">${I.check}Save and publish</button><button type="button" class="btn btn--ghost btn--sm" id="cmsr">Restore defaults</button></div>
          </form>
        </div>
        <div class="preview"><div class="preview__bar"><i></i><i></i><i></i><span>beston.es/${cl === "en" ? "" : "?lang=" + cl}</span></div><iframe id="pv" src="../?lang=${cl}" title="Website preview" loading="lazy"></iframe></div>
      </div>`;
    $$("[data-cl]").forEach((b) => b.addEventListener("click", () => { cl = b.dataset.cl; vContent(); }));
    $("#cmsf").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      site.text[cl] = site.text[cl] || {};
      CMS_KEYS.forEach(([k]) => { const v = f[k].value.trim(); if (v && v !== B.i.T[cl][k]) site.text[cl][k] = v; else delete site.text[cl][k]; });
      ["phone", "whatsapp", "email", "address"].forEach((k) => (site[k] = f[k].value.trim()));
      site.whatsapp = (site.whatsapp || "").replace(/\D/g, "");
      store.set("bst_site", site);
      Object.assign(D.SITE, site);
      $("#pv").src = "../?lang=" + cl + "&t=" + Date.now();
      B.toast("Published — the website is updated");
    });
    $("#cmsr").addEventListener("click", () => { localStorage.removeItem("bst_site"); location.reload(); });
  }

  /* settings */
  function vSettings() {
    const s = store.get("bst_settings", { rentDep: 1, saleDep: 1, saleMin: 6000, cur: "EUR", ints: { resales: true, idealista: true, kyero: false, ga: true, pixel: true, wa: true, mailchimp: false, gcal: true, docusign: true } });
    const INT = [["resales", "RO", "Resales-Online", "Import the Costa del Sol MLS feed (thousands of listings)"], ["idealista", "ID", "Idealista", "Publish your properties automatically"], ["kyero", "KY", "Kyero / Rightmove Overseas", "International buyers from UK and Nordics"], ["wa", "WA", "WhatsApp Business", "Chat, confirmations and AI hand-over"], ["gcal", "GC", "Google Calendar", "Viewings and move-ins on your phone"], ["docusign", "eS", "E-signature", "Rental contracts and reservation agreements"], ["ga", "GA", "Google Analytics 4", "Visitors, sources and conversions"], ["pixel", "MP", "Meta Pixel", "Retarget visitors on Instagram and Facebook"], ["mailchimp", "MC", "Mailchimp", "Newsletters and new-listing alerts"]];
    view.innerHTML = head("Settings", "Reservation rules, team, languages and integrations.") + `
      <div class="a-grid g-half">
        <div class="a-card"><h2>Reservation rules</h2>
          <form id="rules">
            <div class="fld2"><label class="fld">Rental deposit (months)<input name="rentDep" type="number" min="1" max="3" value="${s.rentDep}" /></label><label class="fld">Default currency<select name="cur">${["EUR", "GBP", "USD"].map((c) => `<option ${c === s.cur ? "selected" : ""}>${c}</option>`).join("")}</select></label></div>
            <div class="fld2"><label class="fld">Sale reservation (% of price)<input name="saleDep" type="number" min="0.5" max="10" step="0.5" value="${s.saleDep}" /></label><label class="fld">Minimum sale reservation (€)<input name="saleMin" type="number" min="1000" step="500" value="${s.saleMin}" /></label></div>
            <label class="fld">Free cancellation window<select><option>48 hours</option><option>24 hours</option><option>7 days</option></select></label>
            <button class="btn btn--dark btn--sm" type="submit">${I.check}Save rules</button>
          </form>
          <h2 style="margin-top:24px">Team <button class="btn btn--ghost btn--sm" id="inv">${I.plus}Invite</button></h2>
          ${[["Andrea Sanchez", "Owner · Admin", "AS"], ["Sales agent", "Agent · Properties, leads, calendar", "SA"], ["Accountant", "Finance · Payments only", "AC"]].map(([n, r, a]) => `<div class="int"><span class="int__ic">${a}</span><div><b>${n}</b><small>${r}</small></div><span class="pill pill--${a === "AS" ? "ok" : "mute"}">${a === "AS" ? "Active" : "Invited"}</span></div>`).join("")}
          <h2 style="margin-top:24px">Languages on the website</h2>
          <div class="chips-sel">${[["EN", 1], ["ES", 1], ["DE", 1], ["FR", 1], ["NL", 0], ["SV", 0], ["NO", 0], ["RU", 0], ["AR", 0]].map(([l, on]) => `<label><input type="checkbox" ${on ? "checked" : ""} /><span>${l}</span></label>`).join("")}</div>
        </div>
        <div class="a-card"><h2>Integrations</h2>
          ${INT.map(([k, ab, n, d]) => `<div class="int"><span class="int__ic">${ab}</span><div><b>${n}</b><small>${d}</small></div><label class="switch"><input type="checkbox" data-int="${k}" ${s.ints[k] ? "checked" : ""} aria-label="${n}" /><span></span></label></div>`).join("")}
          <h2 style="margin-top:24px">Demo data</h2>
          <p class="muted" style="font-size:14px">Your edits are stored in this browser. Restore the original sample data at any time.</p>
          <button class="btn btn--ghost btn--sm" id="reset">${I.trash}Reset demo data</button>
        </div>
      </div>`;
    $("#rules").addEventListener("submit", (e) => { e.preventDefault(); const f = e.target; Object.assign(s, { rentDep: +f.rentDep.value, saleDep: +f.saleDep.value, saleMin: +f.saleMin.value, cur: f.cur.value }); store.set("bst_settings", s); B.toast("Reservation rules saved"); });
    $$("[data-int]").forEach((x) => x.addEventListener("change", () => { s.ints[x.dataset.int] = x.checked; store.set("bst_settings", s); B.toast(`${INT.find((r) => r[0] === x.dataset.int)[2]} ${x.checked ? "connected" : "disconnected"}`); }));
    $("#inv").addEventListener("click", () => B.toast("Invitation email sent (demo)"));
    $("#reset").addEventListener("click", () => { ["bst_listings", "bst_site", "bst_bookings", "bst_bstatus", "bst_leads", "bst_ai", "bst_settings"].forEach((k) => localStorage.removeItem(k)); location.reload(); });
  }

  /* ---------- router ---------- */
  const VIEWS = { overview: vOverview, listings: vListings, bookings: vBookings, payments: vPayments, leads: vLeads, calendar: vCalendar, ai: vAI, content: vContent, settings: vSettings };
  function route() {
    const k = (location.hash || "#overview").slice(1);
    const fn = VIEWS[k] || vOverview;
    $$("[data-nav]").forEach((a) => (a.getAttribute("data-nav") === (VIEWS[k] ? k : "overview") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    view.style.opacity = 0;
    fn();
    badges();
    requestAnimationFrame(() => { view.style.transition = "opacity .25s"; view.style.opacity = 1; });
    $("#side").classList.remove("is-open");
    scrollTo(0, 0);
    document.title = (NAV.find((n) => n[0] === k) || NAV[0])[1] + " · BESTON Admin";
  }
  addEventListener("hashchange", route);

  // theme
  $("#theme").addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t; store.set("bst_theme", t);
    $("#theme").innerHTML = t === "dark" ? I.sun : I.moon;
    if (location.hash === "#overview" || !location.hash) vOverview();
  });
  $("#burger").addEventListener("click", () => $("#side").classList.toggle("is-open"));

  // notifications
  $("#bell").addEventListener("click", (e) => {
    const ex = $(".notif"); if (ex) { ex.remove(); e.currentTarget.setAttribute("aria-expanded", "false"); return; }
    const n = document.createElement("div");
    n.className = "notif";
    const fresh = bookings().filter((b) => b.fresh).slice(0, 2);
    n.innerHTML = `<ul class="feed">${[...fresh.map((b) => [I.pay, `New reservation ${b.ref} · ${money(b.amount)}`, "Just now"]), [I.ai, "AI booked a viewing · Sofia L.", "18 min ago"], [I.lead, "3 new leads from Idealista", "1 h ago"], [I.book, "Reservation BST-4814 awaiting payment", "3 h ago"]].map(([ic_, t, s]) => `<li><span class="dot">${ic_}</span><div>${t}<small>${s}</small></div></li>`).join("")}</ul>`;
    e.currentTarget.parentNode.appendChild(n);
    e.currentTarget.setAttribute("aria-expanded", "true");
    setTimeout(() => document.addEventListener("click", function c(ev) { if (!n.contains(ev.target)) { n.remove(); $("#bell").setAttribute("aria-expanded", "false"); document.removeEventListener("click", c); } }), 0);
  });

  // command palette
  function cmdk() {
    const m = B.modal(`<div class="cmdk"><input placeholder="Search properties, reservations, leads or pages…" aria-label="Search" /><ul></ul></div>`, "cmdk");
    m.el.classList.add("cmdk");
    const inp = $("input", m.el), ul = $("ul", m.el);
    let act = 0;
    const draw = () => {
      const q = inp.value.toLowerCase();
      const items = [
        ...NAV.map(([k, n, ico]) => ({ ico, n, s: "Page", h: "#" + k })),
        ...D.ALL.map((l) => ({ ico: I.home, n: `${l.id} · ${l.t.en}`, s: B.price(l, true).replace(/<[^>]+>/g, ""), h: "#listings", fn: () => editListing(l.id) })),
        ...bookings().map((b) => ({ ico: I.book, n: `${b.ref} · ${b.name}`, s: STATUS[b.status][0], h: "#bookings", fn: () => openBooking(b.ref) })),
        ...LEADS.map((l) => ({ ico: I.lead, n: l.name, s: "Lead · " + l.src, h: "#leads", fn: () => openLead(l.id) })),
      ].filter((x) => !q || x.n.toLowerCase().includes(q)).slice(0, 9);
      act = Math.min(act, items.length - 1);
      ul.innerHTML = items.map((x, k) => `<li><a href="${x.h}" class="${k === act ? "is-active" : ""}" data-k="${k}">${x.ico}${esc(x.n)}<small>${esc(x.s)}</small></a></li>`).join("") || `<li class="empty-s">No results</li>`;
      $$("a", ul).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); go(items[+a.dataset.k]); }));
      return items;
    };
    const go = (x) => { m.close(); if (location.hash !== x.h) location.hash = x.h; if (x.fn) setTimeout(x.fn, 60); };
    let items = draw();
    inp.addEventListener("input", () => { act = 0; items = draw(); });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { act = Math.min(items.length - 1, act + 1); draw(); e.preventDefault(); }
      if (e.key === "ArrowUp") { act = Math.max(0, act - 1); draw(); e.preventDefault(); }
      if (e.key === "Enter" && items[act]) go(items[act]);
    });
    setTimeout(() => inp.focus(), 30);
  }
  $("#cmdk-open").addEventListener("click", cmdk);
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); cmdk(); } });

  // login (demo)
  const login = $("#login");
  if (sessionStorage.getItem("bst_admin")) login.remove();
  else {
    login.hidden = false;
    $("form", login).addEventListener("submit", (e) => {
      e.preventDefault();
      sessionStorage.setItem("bst_admin", "1");
      login.classList.add("is-out");
      setTimeout(() => login.remove(), 520);
      countUp();
    });
  }
  route();
})();
