/* BESTON demo — shared UI: header, footer, cards, favourites, compare, AI search & assistant */
(function () {
  const { BASE, AREAS, LISTINGS, SITE } = window.BESTON_DATA;
  const i = window.I18N;
  const t = (k) => i.t(k);
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => BASE + p;

  const TYPES = ["apartment", "penthouse", "house", "villa", "plot", "mansion"];
  const FEATS = ["pool", "seaview", "garden", "parking", "furnished", "pets", "terrace", "ac", "gym", "golf", "security", "beach"];
  const AREA_GROUPS = {
    marbella: ["golden-mile", "puerto-banus", "nueva-andalucia", "sierra-blanca", "marbella-centro", "elviria"],
  };

  const ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21Z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M3 18v2M21 18v2M6 9V6h5v3"/></svg>',
    bath: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM6 12V5a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/></svg>',
    size: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5L4 12Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8L12 3.5Z"/></svg>',
    card: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    bank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3Z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
  };

  /* ---------- storage ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
  };
  const favs = () => store.get("bst_fav");
  const cmp = () => store.get("bst_cmp");

  /* ---------- helpers ---------- */
  const byId = (id) => (window.BESTON_DATA.ALL || LISTINGS).find((l) => l.id === id);
  const areaName = (key) => (AREAS[key] ? AREAS[key].name : key);
  const typeName = (ty) => t("t_" + ty);
  const price = (l, compact) => i.money(l.price, { compact }) + (l.op === "rent" ? `<small>${t("per_month")}</small>` : "");
  const ratingWord = (r) => (r >= 9.5 ? t("excellent") : t("very_good"));

  function specs(l) {
    if (l.type === "plot") return `<span>${ICON.size}${i.num(l.plot)} ${t("sqm")} ${t("plot")}</span>`;
    return `<span>${ICON.bed}${l.beds} ${t("beds")}</span><span>${ICON.bath}${l.baths} ${t("bath")}</span><span>${ICON.size}${i.num(l.size)} ${t("sqm")}</span>`;
  }

  function card(l) {
    const fav = favs().includes(l.id);
    const inCmp = cmp().includes(l.id);
    return `
    <article class="card" data-id="${l.id}">
      <a class="card__media" href="${url("property/?id=" + l.id)}">
        <img src="${l.img[0]}" alt="${esc(i.pick(l.t))}" loading="lazy" width="600" height="400" />
        <span class="badge badge--${l.op}">${t("op_" + l.op)}</span>
      </a>
      <button class="card__fav${fav ? " is-on" : ""}" type="button" data-fav="${l.id}" aria-pressed="${fav}" aria-label="${t("save")}">${ICON.heart}</button>
      <div class="card__body">
        <div class="card__top">
          <p class="card__area">${ICON.pin}${esc(areaName(l.area))}</p>
          ${l.rating ? `<p class="score"><b>${l.rating.toFixed(1)}</b><span>${ratingWord(l.rating)}</span></p>` : `<p class="score score--new">${t("new_l")}</p>`}
        </div>
        <h3 class="card__title"><a href="${url("property/?id=" + l.id)}">${esc(i.pick(l.t))}</a></h3>
        <p class="card__type">${typeName(l.type)}</p>
        <p class="specs">${specs(l)}</p>
        <div class="card__foot">
          <p class="price">${price(l, true)}</p>
          <label class="cmp-check"><input type="checkbox" data-cmp="${l.id}" ${inCmp ? "checked" : ""} /> <span>${t("compare")}</span></label>
        </div>
      </div>
    </article>`;
  }

  /* ---------- filtering (used by search page + AI) ---------- */
  function resolveAreas(list) {
    const out = new Set();
    (list || []).forEach((a) => (AREA_GROUPS[a] || [a]).forEach((x) => out.add(x)));
    return [...out];
  }

  function filter(c) {
    const areas = resolveAreas(c.area);
    let r = LISTINGS.filter((l) =>
      (!c.op || l.op === c.op) &&
      (!c.type || !c.type.length || c.type.includes(l.type)) &&
      (!areas.length || areas.includes(l.area)) &&
      (!c.max || l.price <= c.max) &&
      (!c.min || l.price >= c.min) &&
      (!c.beds || l.beds >= c.beds) &&
      (!c.baths || l.baths >= c.baths) &&
      (!c.size || l.size >= c.size) &&
      (!c.f || c.f.every((f) => l.f.includes(f)))
    );
    const s = c.sort || "rec";
    const sorters = {
      rec: (a, b) => (b.featured - a.featured) || (b.rating - a.rating),
      lo: (a, b) => a.price - b.price,
      hi: (a, b) => b.price - a.price,
      new: (a, b) => b.year - a.year,
      rate: (a, b) => b.rating - a.rating,
    };
    return r.sort(sorters[s] || sorters.rec);
  }

  /* ---------- “AI” natural-language parser (demo, runs in the browser) ---------- */
  const KW = {
    rent: /\b(rent|rental|renting|let|lease|monthly|month|alquil\w*|arrend\w*|mensual|mes|miet\w*|monat\w*|lou(er|e|ez)|location|mois)\b/i,
    sale: /\b(buy|buying|sale|purchase|invest\w*|compr\w*|venta|vender|kauf\w*|achet\w*|achat|vendre|vente)\b/i,
    type: {
      apartment: /\b(apartment|apartamento|flat|piso|wohnung|appartement|loft|studio|estudio)s?\b/i,
      penthouse: /\b(penthouse|[áa]tico|dachgeschoss)s?\b/i,
      villa: /\bvillas?\b/i,
      house: /\b(house|home|casa|haus|maison|townhouse|adosado|chalet)s?\b/i,
      plot: /\b(plot|land|parcela|terreno|solar|grundst\w*|terrain)s?\b/i,
      mansion: /\b(mansion|mansi[óo]n|estate|anwesen|demeure|manoir)s?\b/i,
    },
    f: {
      pool: /(pool|piscin\w*|schwimmbad)/i,
      seaview: /(sea ?views?|ocean ?views?|vistas? al mar|vista al mar|meerblick|vue (sur la )?mer|sea)/i,
      garden: /(garden|jard[ií]n|garten)/i,
      pets: /(pets?|dogs?|cats?|mascotas?|perros?|gatos?|haustier\w*|hund\w*|animaux|chien)/i,
      furnished: /(furnished|amueblad\w*|m[öo]bliert|meubl[ée]\w*)/i,
      golf: /golf/i,
      beach: /(beach|playa|strand|plage|frontline|primera l[ií]nea)/i,
      parking: /(parking|garage|garaje|aparcamiento|stellplatz)/i,
      gym: /(gym|gimnasio|fitness)/i,
      terrace: /(terrace|terraza|terrasse|balcon\w*|balkon)/i,
      security: /(security|seguridad|gated|cerrad\w*|s[ée]curit[ée])/i,
    },
    area: [
      ["la-zagaleta", /zagaleta/i], ["puerto-banus", /ban[uú]s/i], ["nueva-andalucia", /nueva andaluc[ií]a|golf valley|valle del golf/i],
      ["golden-mile", /golden mile|milla de oro/i], ["sierra-blanca", /sierra blanca/i], ["marbella-centro", /old town|casco antiguo|centro de marbella/i],
      ["elviria", /elviria/i], ["benahavis", /benahav[ií]s/i], ["estepona", /estepona/i], ["mijas", /mijas|la cala/i],
      ["fuengirola", /fuengirola/i], ["malaga", /m[áa]laga/i], ["sotogrande", /sotogrande/i], ["benalmadena", /benalm[áa]dena/i],
      ["marbella", /marbella/i],
    ],
  };

  function parseMoney(text) {
    const re = /(?:[€£$]\s*)?(\d{1,3}(?:[.,\s]\d{3})+|\d+(?:[.,]\d+)?)\s*(k|m|mm|mill?|million|millones|millón|mio\.?|mln)?\b\s*(?:€|eur|euros?|£|\$)?/gi;
    let best = 0, m;
    while ((m = re.exec(text))) {
      const raw = m[1], suf = (m[2] || "").toLowerCase();
      const after = text.slice(m.index + m[0].length, m.index + m[0].length + 14);
      if (/^\s*(bed|bedroom|br|hab|dorm|schlaf|zimmer|chambre|ch\b|bath|ba[ñn]o|m2|m²|sq|meses|months?|mois|monat)/i.test(after)) continue;
      let v;
      if (suf) {
        v = parseFloat(raw.replace(/\s/g, "").replace(",", "."));
        v *= suf.startsWith("k") ? 1e3 : 1e6;
      } else {
        const hasCur = /[€£$]|eur/i.test(m[0]);
        v = parseFloat(raw.replace(/[.,\s](?=\d{3}\b)/g, "").replace(",", "."));
        if (!hasCur && v < 300) continue;
      }
      if (v > best) best = v;
    }
    return best || 0;
  }

  function parse(text) {
    const c = { type: [], area: [], f: [] };
    const s = " " + text + " ";
    const isRent = KW.rent.test(s), isSale = KW.sale.test(s);
    if (isRent && !isSale) c.op = "rent";
    if (isSale && !isRent) c.op = "sale";
    for (const [ty, re] of Object.entries(KW.type)) if (re.test(s)) c.type.push(ty);
    for (const [f, re] of Object.entries(KW.f)) if (re.test(s)) c.f.push(f);
    if (c.f.includes("seaview") && /\bsea\b/i.test(s) && !/view|vista/i.test(s)) c.f = c.f.filter((x) => x !== "seaview").concat(c.f.includes("beach") ? [] : ["beach"]);
    for (const [key, re] of KW.area) if (re.test(s) && !(key === "marbella" && c.area.length)) c.area.push(key);
    const beds = s.match(/(\d+)\s*-?\s*(?:bed|bedroom|br\b|hab|habitaci|dorm|schlafzimmer|zimmer|chambres?|ch\b|pi[eè]ces?)/i);
    if (beds) c.beds = +beds[1];
    const money = parseMoney(s);
    if (money) {
      if (!c.op) c.op = money < 40000 ? "rent" : "sale";
      c.max = money;
    }
    return c;
  }

  function critToQuery(c) {
    const p = new URLSearchParams();
    if (c.op) p.set("op", c.op);
    if (c.type && c.type.length) p.set("type", c.type.join(","));
    if (c.area && c.area.length) p.set("area", c.area.join(","));
    if (c.max) p.set("max", Math.round(c.max));
    if (c.min) p.set("min", Math.round(c.min));
    if (c.beds) p.set("beds", c.beds);
    if (c.baths) p.set("baths", c.baths);
    if (c.f && c.f.length) p.set("f", c.f.join(","));
    if (c.sort && c.sort !== "rec") p.set("sort", c.sort);
    return p.toString();
  }

  function queryToCrit(qs) {
    const p = new URLSearchParams(qs);
    const list = (k) => (p.get(k) ? p.get(k).split(",").filter(Boolean) : []);
    return {
      op: p.get("op") || "", type: list("type"), area: list("area"), f: list("f"),
      max: +p.get("max") || 0, min: +p.get("min") || 0, beds: +p.get("beds") || 0, baths: +p.get("baths") || 0,
      size: +p.get("size") || 0, sort: p.get("sort") || "rec",
    };
  }

  // looser search when the strict one returns nothing
  function relaxed(c) {
    let r = filter(c);
    if (r.length) return { list: r, exact: true };
    const steps = [{ f: c.f.slice(0, 1) }, { f: [] }, { beds: 0 }, { type: [] }, { area: [] }];
    let cc = { ...c };
    for (const st of steps) { cc = { ...cc, ...st }; r = filter(cc); if (r.length) return { list: r, exact: false }; }
    return { list: filter({ op: c.op }), exact: false };
  }

  /* ---------- header / footer ---------- */
  function header(active) {
    const el = $("#hdr");
    if (!el) return;
    const langOpts = Object.entries(i.LANGS).map(([k, v]) => `<option value="${k}" ${k === i.lang ? "selected" : ""}>${v}</option>`).join("");
    const curOpts = Object.keys(i.CUR).map((k) => `<option value="${k}" ${k === i.cur ? "selected" : ""}>${i.CUR[k].s} ${k}</option>`).join("");
    el.innerHTML = `
      <div class="demo-bar"><span>${ICON.spark}<span data-i="demo_bar"></span></span><a href="${url("proposal/")}" data-i="demo_proposal"></a></div>
      <div class="hdr__in container">
        <a class="logo" href="${url("")}" aria-label="BESTON — home">
          <img src="${url("assets/brand/emblem.png")}" alt="" width="46" height="32" />
          <span>BESTON</span>
        </a>
        <nav class="hdr__nav" aria-label="Main">
          <a href="${url("search/?op=rent")}" class="${active === "rent" ? "is-on" : ""}" data-i="nav_rent"></a>
          <a href="${url("search/?op=sale")}" class="${active === "sale" ? "is-on" : ""}" data-i="nav_buy"></a>
          <a href="${url("admin/")}" data-i="nav_list"></a>
        </nav>
        <div class="hdr__tools">
          <label class="sel" title="Language">${ICON.globe}<select data-lang aria-label="Language">${langOpts}</select></label>
          <label class="sel"><select data-cur aria-label="Currency">${curOpts}</select></label>
          <a class="hdr__saved" href="${url("search/?saved=1")}" aria-label="${t("nav_saved")}">${ICON.heart}<b data-favcount>${favs().length || ""}</b></a>
          <a class="btn btn--sm btn--dark hdr__signin" href="${url("admin/")}" data-i="nav_dash"></a>
        </div>
      </div>`;
    $("[data-lang]", el).addEventListener("change", (e) => { i.setLang(e.target.value); rerender(); });
    $("[data-cur]", el).addEventListener("change", (e) => { i.setCur(e.target.value); rerender(); });
    const onScroll = () => el.classList.toggle("is-scrolled", scrollY > 10);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function footer() {
    const el = $("#ftr");
    if (!el) return;
    const dest = ["golden-mile", "puerto-banus", "nueva-andalucia", "benahavis", "estepona", "malaga"];
    el.innerHTML = `
      <div class="container ftr__grid">
        <div>
          <a class="logo logo--light" href="${url("")}"><img src="${url("assets/brand/emblem.png")}" alt="" width="46" height="32" /><span>BESTON</span></a>
          <p class="ftr__tag" data-i="footer_tag"></p>
          <p class="ftr__small">${esc(SITE.address)}<br />${esc(SITE.email)} · ${esc(SITE.phone)}</p>
        </div>
        <div><h4 data-i="nav_rent"></h4>${dest.map((d) => `<a href="${url("search/?op=rent&area=" + d)}">${esc(areaName(d))}</a>`).join("")}</div>
        <div><h4 data-i="nav_buy"></h4>${["villa", "apartment", "penthouse", "house", "plot", "mansion"].map((ty) => `<a href="${url("search/?op=sale&type=" + ty)}">${typeName(ty)}</a>`).join("")}</div>
        <div><h4>BESTON</h4><a href="${url("admin/")}" data-i="nav_list"></a><a href="${url("admin/")}" data-i="nav_dash"></a><a href="${url("proposal/")}" data-i="demo_proposal"></a></div>
      </div>
      <div class="container ftr__bottom"><p>© 2026 BESTON Real Estate · beston.es</p><p><span data-i="footer_demo"></span> Diseñado por <a href="https://dgpglobalgroup.com" target="_blank" rel="noopener" style="display:inline;padding:0;text-decoration:underline">DGP Global Group</a></p></div>`;
  }

  /* ---------- favourites + compare (delegated) ---------- */
  function bindCards() {
    document.addEventListener("click", (e) => {
      const fb = e.target.closest("[data-fav]");
      if (fb) {
        e.preventDefault();
        const id = fb.dataset.fav;
        let f = favs();
        f = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
        store.set("bst_fav", f);
        $$(`[data-fav="${id}"]`).forEach((b) => { b.classList.toggle("is-on", f.includes(id)); b.setAttribute("aria-pressed", f.includes(id)); });
        $$("[data-favcount]").forEach((b) => (b.textContent = f.length || ""));
        document.dispatchEvent(new CustomEvent("bst:fav"));
      }
    });
    document.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-cmp]");
      if (!cb) return;
      let c = cmp();
      const id = cb.dataset.cmp;
      if (cb.checked) { if (c.length >= 3) { cb.checked = false; toast("Max. 3"); return; } c = [...c, id]; }
      else c = c.filter((x) => x !== id);
      store.set("bst_cmp", c);
      $$(`[data-cmp="${id}"]`).forEach((x) => (x.checked = cb.checked));
      cmpBar();
    });
  }

  function cmpBar() {
    let bar = $("#cmpbar");
    if (!bar) { bar = document.createElement("div"); bar.id = "cmpbar"; bar.className = "cmpbar"; document.body.appendChild(bar); }
    const c = cmp().map(byId).filter(Boolean);
    bar.classList.toggle("is-on", c.length > 0);
    bar.innerHTML = `
      <div class="cmpbar__items">${c.map((l) => `<span class="cmpbar__item"><img src="${l.img[0]}" alt="" /><button type="button" data-uncmp="${l.id}" aria-label="Remove">${ICON.close}</button></span>`).join("")}
      ${Array.from({ length: 3 - c.length }, () => '<span class="cmpbar__item cmpbar__item--empty"></span>').join("")}</div>
      <button type="button" class="btn btn--gold btn--sm" data-open-cmp ${c.length < 2 ? "disabled" : ""}>${t("compare_n")} (${c.length})</button>`;
    $$("[data-uncmp]", bar).forEach((b) => b.addEventListener("click", () => {
      store.set("bst_cmp", cmp().filter((x) => x !== b.dataset.uncmp));
      $$(`[data-cmp="${b.dataset.uncmp}"]`).forEach((x) => (x.checked = false));
      cmpBar();
    }));
    $("[data-open-cmp]", bar).addEventListener("click", openCompare);
  }

  function openCompare() {
    const c = cmp().map(byId).filter(Boolean);
    const row = (label, fn) => `<tr><th>${label}</th>${c.map((l) => `<td>${fn(l)}</td>`).join("")}</tr>`;
    const yes = (l, f) => (l.f.includes(f) ? `<span class="yes">${ICON.check}</span>` : '<span class="no">—</span>');
    const html = `
      <div class="modal__head"><h3>${t("compare")}</h3><button type="button" class="icon-btn" data-close aria-label="Close">${ICON.close}</button></div>
      <div class="cmp-table-wrap"><table class="cmp-table">
        <thead><tr><th></th>${c.map((l) => `<td><a href="${url("property/?id=" + l.id)}"><img src="${l.img[0]}" alt="" /><b>${esc(i.pick(l.t))}</b></a></td>`).join("")}</tr></thead>
        <tbody>
          ${row(t("price"), (l) => `<b class="price">${price(l)}</b>`)}
          ${row(t("op"), (l) => t("op_" + l.op))}
          ${row(t("p_type"), (l) => typeName(l.type))}
          ${row(t("area"), (l) => esc(areaName(l.area)))}
          ${row(t("f_beds"), (l) => l.beds || "—")}
          ${row(t("baths"), (l) => l.baths || "—")}
          ${row(t("size"), (l) => (l.size ? i.num(l.size) : "—"))}
          ${row(t("plot"), (l) => (l.plot ? i.num(l.plot) + " m²" : "—"))}
          ${row("€/m²", (l) => (l.op === "sale" && l.size ? i.money(l.price / l.size) : "—"))}
          ${FEATS.map((f) => row(t("ft_" + f), (l) => yes(l, f))).join("")}
          ${row(t("p_energy"), (l) => l.energy)}
          ${row("★", (l) => (l.rating ? l.rating.toFixed(1) : "—"))}
        </tbody></table></div>`;
    modal(html, "modal--wide");
  }

  /* ---------- modal + toast ---------- */
  function modal(html, cls = "") {
    const m = document.createElement("div");
    m.className = "modal " + cls;
    m.innerHTML = `<div class="modal__bg" data-close></div><div class="modal__box" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
    const close = () => { m.remove(); document.body.style.overflow = ""; };
    m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
    addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); removeEventListener("keydown", k); } });
    return { el: m, close };
  }
  function toast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-on"));
    setTimeout(() => { el.classList.remove("is-on"); setTimeout(() => el.remove(), 400); }, 2600);
  }

  /* ---------- AI assistant (chat) ---------- */
  const FAQ = [
    { re: /(deposit|fianza|dep[oó]sito|kaution|d[ée]p[ôo]t|garant)/i,
      en: "For long-term rentals in Spain the legal security deposit (fianza) is 1 month's rent for homes, and landlords may ask up to 2 extra months as additional guarantee. On BESTON you pay the first month + deposit online to secure the home; the deposit is registered with the Junta de Andalucía.",
      es: "En alquileres de larga duración en España la fianza legal es de 1 mensualidad para vivienda, y el propietario puede pedir hasta 2 meses más como garantía adicional. En BESTON pagas online el primer mes + la fianza para asegurar la vivienda; la fianza se deposita en la Junta de Andalucía." },
    { re: /\bnie\b|tax|impuesto|itp|iva|steuer|imp[ôo]t|taxe|costs?|gastos|kosten|frais/i,
      en: "Buying in Andalusia: resale homes pay 7% transfer tax (ITP); new builds pay 10% VAT + 1.2% stamp duty (AJD). Add ~1–2% for notary, land registry and lawyer. You'll need an NIE (foreigner ID number) — our partner lawyers can get it for you.",
      es: "Comprar en Andalucía: la segunda mano paga 7% de ITP; la obra nueva paga 10% de IVA + 1,2% de AJD. Suma ~1–2% de notaría, registro y abogado. Necesitarás un NIE — nuestros abogados colaboradores pueden tramitarlo por ti." },
    { re: /(pay|payment|pago|pagar|stripe|card|tarjeta|zahl\w*|paiement|payer|bizum|transfer)/i,
      en: "Payments on BESTON are processed by Stripe: cards, Apple Pay, Google Pay, SEPA and bank transfer, with 3-D Secure. Funds for reservations are held and released according to the booking conditions.",
      es: "Los pagos en BESTON los procesa Stripe: tarjeta, Apple Pay, Google Pay, SEPA y transferencia, con 3-D Secure. Los fondos de las reservas se retienen y liberan según las condiciones de la reserva." },
    { re: /(mortgage|hipoteca|hypoth\w*|financ\w*)/i,
      en: "Non-residents can usually finance 60–70% of the purchase price in Spain. We can connect you with mortgage brokers who work with international buyers.",
      es: "Los no residentes suelen poder financiar el 60–70% del precio en España. Podemos ponerte en contacto con brókers hipotecarios que trabajan con compradores internacionales." },
    { re: /(viewing|visit|visita|besichtigung|visite|tour)/i,
      en: "You can book a viewing from any property page — in person or by video call. The agent confirms by WhatsApp and email.",
      es: "Puedes agendar una visita desde la ficha de cualquier propiedad — presencial o por videollamada. El agente la confirma por WhatsApp y correo." },
    { re: /(agent|human|whatsapp|call|llamar|contact|contacto|hablar)/i,
      en: "Of course — a BESTON agent can take over this chat or call you on WhatsApp. In the live platform this hands the conversation to the team inbox.",
      es: "Claro — un agente de BESTON puede continuar este chat o llamarte por WhatsApp. En la plataforma real, esto pasa la conversación a la bandeja del equipo." },
  ];

  function aiReply(text) {
    const L = i.lang === "es" ? "es" : "en";
    const c = parse(text);
    const hasCrit = c.op || c.type.length || c.area.length || c.beds || c.max || c.f.length;
    if (!hasCrit) {
      const faq = FAQ.find((q) => q.re.test(text));
      if (faq) return { text: faq[L] };
      return { text: L === "es" ? "Puedo ayudarte a encontrar una propiedad o resolver dudas sobre fianzas, impuestos, NIE, hipotecas y pagos. ¿Qué buscas? Por ejemplo: “ático con vistas al mar en Marbella hasta 2 M€”." : "I can help you find a property or answer questions about deposits, taxes, NIE, mortgages and payments. What are you looking for? For example: “penthouse with sea views in Marbella under €2M”." };
    }
    const { list, exact } = relaxed(c);
    const summary = [c.op ? t("op_" + c.op) : "", c.type.map(typeName).join("/"), c.beds ? c.beds + "+ " + t("beds") : "", c.area.map((a) => (a === "marbella" ? "Marbella" : areaName(a))).join(", "), c.max ? "≤ " + i.money(c.max, { compact: true }) : "", c.f.map((f) => t("ft_" + f)).join(", ")].filter(Boolean).join(" · ");
    return { text: (exact ? t("chat_found") : t("chat_none")), summary, list: list.slice(0, 3), query: critToQuery(c) };
  }

  function chat() {
    if ($("#ai-chat")) return;
    const w = document.createElement("div");
    w.id = "ai-chat";
    w.className = "chat";
    w.innerHTML = `
      <button type="button" class="chat__fab" aria-expanded="false" aria-controls="chat-panel">${ICON.spark}<span>BESTON AI</span></button>
      <section class="chat__panel" id="chat-panel" aria-label="BESTON AI assistant" hidden>
        <header class="chat__head"><span class="chat__avatar">${ICON.spark}</span><div><b>BESTON AI</b><small>Online · EN · ES · DE · FR</small></div><button type="button" class="icon-btn" data-chat-close aria-label="Close">${ICON.close}</button></header>
        <div class="chat__log" aria-live="polite"></div>
        <div class="chat__chips"></div>
        <form class="chat__form"><input type="text" name="m" autocomplete="off" data-i-ph="chat_ph" /><button type="submit" aria-label="Send">${ICON.send}</button></form>
      </section>`;
    document.body.appendChild(w);
    const fab = $(".chat__fab", w), panel = $(".chat__panel", w), log = $(".chat__log", w), form = $("form", w), chips = $(".chat__chips", w);
    const chipTexts = () => i.lang === "es"
      ? ["Villa con piscina en Benahavís", "Alquiler 2 dorm. Puerto Banús máx 3.500 €", "¿Cuánto es la fianza?", "Impuestos al comprar"]
      : ["Villa with pool in Benahavís", "2-bed rental in Puerto Banús max €3,500", "How much is the deposit?", "Buying taxes & NIE"];
    const add = (who, html) => { const d = document.createElement("div"); d.className = "msg msg--" + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
    const open = () => {
      panel.hidden = false; fab.setAttribute("aria-expanded", "true"); w.classList.add("is-open");
      if (!log.children.length) add("ai", esc(t("chat_hi")));
      chips.innerHTML = chipTexts().map((c) => `<button type="button">${esc(c)}</button>`).join("");
      i.apply(w);
      setTimeout(() => $("input", form).focus(), 50);
    };
    const close = () => { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); w.classList.remove("is-open"); };
    fab.addEventListener("click", () => (panel.hidden ? open() : close()));
    $("[data-chat-close]", w).addEventListener("click", close);
    const ask = (q) => {
      if (!q.trim()) return;
      add("me", esc(q));
      chips.innerHTML = "";
      const typing = add("ai", '<span class="typing"><i></i><i></i><i></i></span>');
      setTimeout(() => {
        const r = aiReply(q);
        let html = esc(r.text);
        if (r.summary) html = `<small class="msg__crit">${ICON.spark} ${esc(r.summary)}</small>` + html;
        if (r.list) {
          html += `<div class="msg__cards">${r.list.map((l) => `<a href="${url("property/?id=" + l.id)}" class="mini"><img src="${l.img[0]}" alt="" /><span><b>${esc(i.pick(l.t))}</b><small>${esc(areaName(l.area))}</small><em>${price(l, true)}</em></span></a>`).join("")}</div>
          <a class="msg__link" href="${url("search/?" + r.query)}">${t("chat_open")}</a>`;
        }
        typing.innerHTML = html;
        log.scrollTop = log.scrollHeight;
      }, 650);
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); const inp = $("input", form); ask(inp.value); inp.value = ""; });
    chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
    window.BestonChat = { open, ask };
  }

  /* ---------- leaflet loader ---------- */
  let leafletP;
  function leaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletP) return leafletP;
    leafletP = new Promise((res, rej) => {
      const css = document.createElement("link");
      css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);
      const s = document.createElement("script");
      s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      s.onload = () => res(window.L); s.onerror = rej;
      document.head.appendChild(s);
    });
    return leafletP;
  }
  function pos(l) {
    // spread markers of the same area a little so they don't overlap (deterministic)
    const a = AREAS[l.area];
    const n = parseInt(l.id.slice(-2), 10);
    return [a.lat + Math.sin(n * 2.1) * 0.006, a.lng + Math.cos(n * 1.7) * 0.008];
  }

  /* ---------- reveal on scroll (cards float in) ---------- */
  const RV_SEL = ".section__head, .grid > .card, .dest > *, .how article, .owner, .trust li, .ftr__grid > *";
  const rvIO = "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); rvIO.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" })
    : null;
  function reveal() {
    if (!rvIO) return;
    $$(RV_SEL).forEach((el) => {
      if (el.dataset.rv || el.closest(".results")) return;
      el.dataset.rv = "1";
      const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(RV_SEL)) : [];
      el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6) * 0.07 + "s");
      el.classList.add("rv");
      rvIO.observe(el);
    });
  }
  let rvT;
  if (rvIO) new MutationObserver(() => { clearTimeout(rvT); rvT = setTimeout(reveal, 30); }).observe(document.documentElement, { childList: true, subtree: true });

  /* ---------- init ---------- */
  const renderers = [];
  function rerender() {
    header(Beston.active);
    footer();
    i.apply();
    cmpBar();
    renderers.forEach((fn) => fn());
    const panel = $("#chat-panel");
    if (panel) i.apply($("#ai-chat"));
  }

  const Beston = {
    BASE, AREAS, LISTINGS, SITE, TYPES, FEATS, ICON, $, $$, esc, url, t, i,
    byId, areaName, typeName, price, specs, card, filter, parse, relaxed, critToQuery, queryToCrit, modal, toast, leaflet, pos, favs, cmp, ratingWord,
    active: "",
    onRender(fn) { renderers.push(fn); fn(); },
    init(opts = {}) {
      Beston.active = opts.active || "";
      header(Beston.active);
      footer();
      bindCards();
      chat();
      i.apply();
      cmpBar();
      reveal();
    },
    rerender,
  };
  window.Beston = Beston;
})();
