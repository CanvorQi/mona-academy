/* Views: each returns { nav, title, html, after? }. */
(function () {
    "use strict";

    const { esc, icon } = U;
    const W = WIKI;
    const S = W.state;

    const FRENCH_FLAG = { colors: ["#14307a", "#fff", "#d0202e"] };
    const flag = ({ horizontal, colors }) => `<svg class="flag" viewBox="0 0 90 60" preserveAspectRatio="none" aria-hidden="true">
        ${colors.map((c, i) => horizontal ? `<rect y="${i * 20}" width="90" height="20" fill="${c}"/>` : `<rect x="${i * 30}" width="30" height="60" fill="${c}"/>`).join("")}</svg>`;

    const href = (id) => `#/makale/${encodeURIComponent(id)}`;
    const minutes = (a) => Math.max(1, Math.round(W.words(a) / 200));
    const initials = (t) => t.replace(/\(.*?\)/g, "").split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0]).join("") || t[0];

    /* ---------- Shared pieces ---------- */
    function card(a, opts) {
        opts = opts || {};
        const read = S.isRead(a.id);
        return `<a class="art-card${read ? " read" : ""}" href="${href(a.id)}">
            <span class="eyebrow">${icon(W.CATS[a.cat].icon)} ${esc(W.CATS[a.cat].one)}${read ? ` <span class="badge ok">${icon("check")} Okundu</span>` : ""}</span>
            <b>${esc(a.title)}</b>
            ${a.sub ? `<span class="sub">${esc(a.sub)}</span>` : ""}
            ${opts.noSummary ? "" : `<span class="sum">${esc(W.summary(a, opts.max || 160))}</span>`}
        </a>`;
    }
    const cardGrid = (list, opts) => list.length ? `<div class="card-grid">${list.map((a) => card(a, opts)).join("")}</div>` : `<div class="card empty">Henüz makale yok.</div>`;

    function linkRow(a) {
        return `<a class="link-row" href="${href(a.id)}"><span class="lr-ic">${icon(W.CATS[a.cat].icon)}</span>
            <span><b>${esc(a.title)}</b><small>${esc(a.sub || W.CATS[a.cat].one)}</small></span>
            ${S.isRead(a.id) ? `<span class="tick">${icon("check")}</span>` : ""}</a>`;
    }

    function topicProgress(t) {
        const list = W.inTopic(t.id);
        const read = list.filter((a) => S.isRead(a.id)).length;
        return { total: list.length, read, pct: list.length ? Math.round((read / list.length) * 100) : 0 };
    }

    /* ---------- Home ---------- */
    function home() {
        const topics = W.topics();
        const t = topics[U.dayIndex(topics.length)];
        const lead = t && W.get(t.lead);
        const pool = W.all().filter((a) => a.cat !== "genel");
        const daily = pool[U.dayIndex(pool.length)];
        const facts = topics.flatMap((x) => x.facts);
        const start = U.dayIndex(facts.length);
        const todayFacts = facts.length ? [0, 1, 2].map((i) => facts[(start + i * 7) % facts.length]).filter((v, i, arr) => arr.indexOf(v) === i) : [];
        const hist = S.history().map(W.get).filter(Boolean).slice(0, 4);
        const events = W.events();
        const now = new Date();
        const md = `-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        const onThisDay = events.filter((e) => String(e.d).endsWith(md));

        return {
            nav: "home", title: "",
            html: `<section class="hero">${flag(FRENCH_FLAG)}<div>
                <p class="eyebrow light">Mona Academy · Ansiklopedi</p>
                <h1>Bağlantılarla öğren, merakla ilerle</h1>
                <p>Her makale diğerlerine açılır: bir kişiden bir olaya, bir olaydan bir kavrama. ${t ? `Bugünün konusu <b>${esc(t.title)}</b>.` : ""}</p>
                <div class="row-actions">
                    ${lead ? `<a class="btn" href="${href(lead.id)}">${icon("book")} Okumaya başla</a>` : ""}
                    ${t ? `<a class="btn wh" href="#/konu/${t.id}">${icon("layers")} Konu portalı</a>` : ""}
                    <a class="btn wh" href="#/kronoloji">${icon("clock")} Kronoloji</a>
                </div></div></section>
            <form class="big-search" data-search-form role="search">${icon("search")}<input type="search" name="q" placeholder="Bir kişi, olay ya da kavram ara… (ör. Bastille, Robespierre, Lenin)" aria-label="Ara" autocomplete="off"><button class="btn navy sm">Ara</button></form>
            <div class="stat-row">
                <div class="stat"><b>${W.all().length}</b><span>makale</span></div>
                <div class="stat"><b>${events.length}</b><span>kronoloji kaydı</span></div>
                <div class="stat"><b>${Object.keys(S.read()).filter(W.get).length}</b><span>okuduğun makale</span></div>
            </div>
            ${hist.length ? `<h2 class="section-title">Kaldığın yerden <a href="#/kitaplik">Kitaplığım</a></h2><div class="card-grid">${hist.map((a) => card(a, { noSummary: true })).join("")}</div>` : ""}
            <div class="feature">
                ${lead ? `<div class="card featured"><p class="eyebrow">Öne çıkan makale</p><h3><a href="${href(lead.id)}">${esc(lead.title)}</a></h3>
                    <p class="muted">${esc(W.summary(lead, 330))}</p>
                    <div class="row-actions"><a class="btn sm" href="${href(lead.id)}">Makaleyi oku ${icon("arrow")}</a><span class="muted small">${minutes(lead)} dk okuma</span></div></div>` : ""}
                ${daily ? `<div class="card"><p class="eyebrow">Günün makalesi</p><h3><a href="${href(daily.id)}">${esc(daily.title)}</a></h3>
                    ${daily.sub ? `<p class="small muted">${esc(daily.sub)}</p>` : ""}<p style="margin-top:8px">${esc(W.summary(daily, 220))}</p></div>` : ""}
            </div>
            ${todayFacts.length ? `<h2 class="section-title">Biliyor muydunuz?</h2><ul class="facts">${todayFacts.map((f) => `<li>${W.inline(f)}</li>`).join("")}</ul>` : ""}
            ${onThisDay.length ? `<h2 class="section-title">Tarihte bugün</h2><div class="tl compact">${onThisDay.map(eventRow).join("")}</div>` : ""}
            <h2 class="section-title">Konular <a href="#/konular">Tümü</a></h2>
            <div class="plate-grid">${topics.map(plate).join("")}</div>
            <div class="card" style="margin-top:30px">
                <h2 style="font-size:19px">Telefona ekle</h2>
                <p class="muted small" style="margin-top:4px">Android: menü ⋮ → Uygulamayı yükle. iPhone: Paylaş → Ana Ekrana Ekle. Bir kez açıldıktan sonra internetsiz çalışır.</p>
                <div class="row-actions"><button class="btn sm navy" type="button" data-install hidden>Şimdi yükle</button></div>
            </div>`,
        };
    }

    function plate(t) {
        const p = topicProgress(t);
        return `<a class="plate" href="#/konu/${t.id}"><div class="plate-in">
            <div class="plate-top"><span class="plate-name">${esc(t.title)}</span><span class="plate-code">${esc(t.era || "")}</span></div>
            <div class="plate-sub">${p.total} makale · %${p.pct} okundu</div>
            <div class="bar"><span style="width:${p.pct}%"></span></div></div></a>`;
    }

    /* ---------- Article ---------- */
    function infobox(a) {
        if (!a.info.length) return "";
        const isPerson = a.cat === "kisi";
        return `<aside class="infobox" aria-label="Bilgi kutusu">
            <div class="ib-head${isPerson ? " person" : ""}">
                ${isPerson ? `<span class="monogram">${esc(initials(a.title))}</span>` : `<span class="ib-ic">${icon(W.CATS[a.cat].icon)}</span>`}
                <b>${esc(a.title)}</b>${a.sub ? `<small>${esc(a.sub)}</small>` : ""}
            </div>
            <dl>${a.info.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${W.inline(v)}</dd>`).join("")}</dl>
        </aside>`;
    }

    function article(id) {
        const a = W.get(id);
        if (!a) return missingArticle(id);
        S.visit(id);
        const t = W.topic(a.topic);
        const cat = W.CATS[a.cat];
        const marked = S.isMarked(id);
        const read = S.isRead(id);
        const back = W.backlinks(id).map(W.get).filter(Boolean).sort(W.byTitle);
        const out = W.links(id).map(W.get).filter(Boolean).filter((x) => !back.includes(x)).sort(W.byTitle);
        const path = t ? t.path : [];
        const pi = path.indexOf(id);
        const prev = pi > 0 ? W.get(path[pi - 1]) : null;
        const next = pi >= 0 && pi < path.length - 1 ? W.get(path[pi + 1]) : null;
        const toc = a.sections.length >= 3 ? `<nav class="toc" aria-label="İçindekiler"><details open><summary>İçindekiler</summary><ol>${a.sections.map((s, i) => `<li><a href="#s${i + 1}" data-jump="s${i + 1}">${esc(s[0])}</a></li>`).join("")}</ol></details></nav>` : "";

        return {
            nav: "", title: a.title,
            html: `<article class="article" data-article="${esc(id)}">
                <div class="crumbs"><a href="#/">Ana Sayfa</a> › ${t ? `<a href="#/konu/${t.id}">${esc(t.title)}</a> › ` : ""}<a href="#/dizin?k=${a.cat}">${esc(cat.label)}</a></div>
                <header class="art-head">
                    <p class="eyebrow">${icon(cat.icon)} ${esc(cat.one)}</p>
                    <h1>${esc(a.title)}</h1>
                    ${a.sub ? `<p class="art-sub">${esc(a.sub)}</p>` : ""}
                    <div class="art-tools">
                        <button class="s-btn${marked ? " on" : ""}" type="button" data-mark="${esc(id)}">${icon("bookmark")} <span>${marked ? "Kitaplıkta" : "Kitaplığa ekle"}</span></button>
                        <button class="s-btn${read ? " on" : ""}" type="button" data-read="${esc(id)}">${icon("check")} <span>${read ? "Okundu" : "Okundu say"}</span></button>
                        <button class="s-btn" type="button" data-share>${icon("share")} <span>Paylaş</span></button>
                        <span class="muted small">${icon("clock")} ${minutes(a)} dk okuma</span>
                    </div>
                </header>
                <div class="art-body">
                    ${infobox(a)}
                    <div class="art-lead">${W.blocks(a.lead)}</div>
                    ${a.quote ? `<figure class="pull"><blockquote>${W.inline(a.quote[0])}</blockquote><figcaption>— ${W.inline(a.quote[1])}</figcaption></figure>` : ""}
                    ${toc}
                    ${a.sections.map((s, i) => `<section class="art-sec"><h2 id="s${i + 1}">${esc(s[0])}</h2>${W.blocks(s[1], "s" + (i + 1))}</section>`).join("")}
                </div>
                ${a.see && a.see.length ? `<h2 class="section-title">Ayrıca bakınız</h2><div class="link-list">${a.see.map(W.get).filter(Boolean).map(linkRow).join("")}</div>` : ""}
                ${back.length ? `<h2 class="section-title">Bu makaleye bağlantı verenler <small class="muted">${back.length}</small></h2><div class="word-chips">${back.map((b) => `<a class="chip-link" href="${href(b.id)}">${esc(b.title)}</a>`).join("")}</div>` : ""}
                ${out.length ? `<h2 class="section-title">Bu makalede geçenler <small class="muted">${out.length}</small></h2><div class="word-chips">${out.map((b) => `<a class="chip-link" href="${href(b.id)}">${esc(b.title)}</a>`).join("")}</div>` : ""}
                ${(prev || next) ? `<div class="pager">
                    ${prev ? `<a class="btn ghost prev" href="${href(prev.id)}">${icon("arrow")}<span><small>Okuma rotası · önceki</small>${esc(prev.title)}</span></a>` : "<span></span>"}
                    ${next ? `<a class="btn navy next" href="${href(next.id)}"><span><small>Okuma rotası · sonraki</small>${esc(next.title)}</span>${icon("arrow")}</a>` : "<span></span>"}
                </div>` : ""}
                <button class="to-top icon-btn" type="button" data-top aria-label="Başa dön">${icon("top")}</button>
            </article>`,
        };
    }

    function missingArticle(id) {
        const back = W.backlinks(id).map(W.get).filter(Boolean).sort(W.byTitle);
        const name = id.replace(/-/g, " ");
        return {
            nav: "", title: "Henüz yazılmadı",
            html: `<div class="page-head"><div class="crumbs"><a href="#/">Ana Sayfa</a></div>
                <h1 class="cap">${esc(name)}</h1><p>Bu makale henüz yazılmadı. Kırmızı bağlantılar, ansiklopediye eklenecek konuları gösterir.</p></div>
                ${back.length ? `<h2 class="section-title">Bu konudan söz eden makaleler</h2><div class="link-list">${back.map(linkRow).join("")}</div>` : ""}
                <div class="row-actions"><a class="btn" href="#/ara?q=${encodeURIComponent(name)}">${icon("search")} “${esc(name)}” için ara</a></div>`,
        };
    }

    /* ---------- Topics ---------- */
    function topicsPage() {
        return {
            nav: "topics", title: "Konular",
            html: `<div class="page-head"><h1>Konular</h1><p>Her konu bir portal: genel bakış, okuma rotası, kişiler, olaylar, kavramlar ve kronoloji.</p></div>
                <div class="plate-grid">${W.topics().map(plate).join("")}</div>
                <p class="muted small" style="margin-top:18px">Yeni konular eklendikçe burada görünecek.</p>`,
        };
    }

    function topic(id) {
        const t = W.topic(id);
        if (!t) return null;
        const list = W.inTopic(id);
        const p = topicProgress(t);
        const lead = W.get(t.lead);
        const pathList = t.path.map(W.get).filter(Boolean);
        const cats = Object.keys(W.CATS).filter((c) => c !== "genel");
        return {
            nav: "topics", title: t.title,
            html: `<section class="hero small">${flag(t.flag || FRENCH_FLAG)}<div>
                    <p class="eyebrow light">Portal · ${esc(t.era || "")}</p><h1>${esc(t.title)}</h1><p>${W.inline(t.desc)}</p>
                    <div class="row-actions">${lead ? `<a class="btn" href="${href(lead.id)}">${icon("book")} Genel bakış</a>` : ""}<a class="btn wh" href="#/kronoloji/${t.id}">${icon("clock")} Kronoloji</a></div>
                </div></section>
                <div class="card progress-card"><div><b>${p.read} / ${p.total}</b> makale okundu</div><div class="bar"><span style="width:${p.pct}%"></span></div></div>
                ${pathList.length ? `<h2 class="section-title">Okuma rotası <small class="muted">Baştan sona, olayların sırasıyla</small></h2>
                    <ol class="route">${pathList.map((a, i) => `<li class="${S.isRead(a.id) ? "done" : ""}"><a href="${href(a.id)}"><span class="route-no">${S.isRead(a.id) ? icon("check") : i + 1}</span><span><b>${esc(a.title)}</b><small>${esc(a.sub || "")}</small></span></a></li>`).join("")}</ol>` : ""}
                ${cats.map((c) => {
                    const items = list.filter((a) => a.cat === c).sort(W.byTitle);
                    return items.length ? `<h2 class="section-title">${esc(W.CATS[c].label)} <small class="muted">${items.length}</small></h2>${cardGrid(items, { max: 120 })}` : "";
                }).join("")}`,
        };
    }

    /* ---------- Chronology ---------- */
    function eventRow(e) {
        const a = e.a && W.get(e.a);
        return `<div class="tl-row${e.major ? " major" : ""}"><time datetime="${esc(e.d)}">${esc(W.formatDate(e.d))}</time>
            <div class="tl-dot"></div><div class="tl-text"><p>${W.inline(e.t)}</p>${a ? `<a class="tl-more" href="${href(a.id)}">${esc(a.title)} ${icon("arrow")}</a>` : ""}</div></div>`;
    }

    function chronology(topicId) {
        const t = topicId ? W.topic(topicId) : null;
        const list = W.events(t ? t.id : null);
        const years = [];
        list.forEach((e) => {
            const y = String(e.d).slice(0, 4);
            if (!years.length || years[years.length - 1].y !== y) years.push({ y, items: [] });
            years[years.length - 1].items.push(e);
        });
        return {
            nav: "chron", title: "Kronoloji",
            html: `<div class="page-head"><div class="crumbs"><a href="#/">Ana Sayfa</a>${t ? ` › <a href="#/konu/${t.id}">${esc(t.title)}</a>` : ""}</div>
                <h1>Kronoloji${t ? `: ${esc(t.title)}` : ""}</h1><p>Olaylar tarih sırasıyla. Kalın noktalar dönüm noktalarıdır; bağlantılara tıklayarak ilgili makaleye geç.</p></div>
                <div class="chips" style="margin-bottom:14px"><a class="chip${t ? "" : " on"}" href="#/kronoloji">Tümü</a>${W.topics().map((x) => `<a class="chip${t === x ? " on" : ""}" href="#/kronoloji/${x.id}">${esc(x.title)}</a>`).join("")}</div>
                <div class="chips year-chips">${years.map((y) => `<button class="chip" type="button" data-jump="y${y.y}">${y.y}</button>`).join("")}</div>
                ${years.map((y) => `<h2 class="year" id="y${y.y}">${y.y}</h2><div class="tl">${y.items.map(eventRow).join("")}</div>`).join("") || `<div class="card empty">Kayıt yok.</div>`}`,
        };
    }

    /* ---------- Index A–Z ---------- */
    function indexPage(query) {
        const k = query.get("k") || "";
        const list = W.all().filter((a) => !k || a.cat === k).sort(W.byTitle);
        const groups = [];
        list.forEach((a) => {
            const L = a.title[0].toLocaleUpperCase("tr");
            if (!groups.length || groups[groups.length - 1].L !== L) groups.push({ L, items: [] });
            groups[groups.length - 1].items.push(a);
        });
        const missing = W.missing();
        return {
            nav: "index", title: "Dizin",
            html: `<div class="page-head"><h1>Dizin A–Z</h1><p>${W.all().length} makalenin tamamı, alfabetik sırayla.</p></div>
                <div class="chips" style="margin-bottom:14px"><a class="chip${k ? "" : " on"}" href="#/dizin">Tümü</a>${Object.keys(W.CATS).map((c) => `<a class="chip${k === c ? " on" : ""}" href="#/dizin?k=${c}">${esc(W.CATS[c].label)}</a>`).join("")}</div>
                <div class="letters">${groups.map((g) => `<button class="chip" type="button" data-jump="L${esc(g.L)}">${esc(g.L)}</button>`).join("")}</div>
                ${groups.map((g) => `<h2 class="letter" id="L${esc(g.L)}">${esc(g.L)}</h2><div class="link-list">${g.items.map(linkRow).join("")}</div>`).join("") || `<div class="card empty">Bu kategoride makale yok.</div>`}
                ${!k && missing.length ? `<h2 class="section-title">Yazılmayı bekleyenler <small class="muted">${missing.length}</small></h2>
                    <div class="word-chips">${missing.sort().map((id) => `<a class="chip-link new" href="${href(id)}">${esc(id.replace(/-/g, " "))}</a>`).join("")}</div>` : ""}`,
        };
    }

    /* ---------- Search ---------- */
    function searchPage(query) {
        const q = (query.get("q") || "").trim();
        const res = q ? W.search(q) : [];
        const mark = (text, terms) => {
            let html = esc(text);
            terms.forEach((t) => {
                const folded = U.fold(text);
                const i = folded.indexOf(t);
                if (i >= 0) {
                    const word = esc(text.slice(i, i + t.length));
                    html = html.replace(word, `<mark>${word}</mark>`);
                }
            });
            return html;
        };
        return {
            nav: "search", title: q ? `“${q}” araması` : "Ara",
            html: `<div class="page-head"><h1>Ara</h1></div>
                <form class="big-search" data-search-form role="search">${icon("search")}<input type="search" name="q" value="${esc(q)}" placeholder="Bir kişi, olay ya da kavram ara…" aria-label="Ara" autocomplete="off" autofocus><button class="btn navy sm">Ara</button></form>
                ${q ? `<p class="muted" style="margin:6px 0 14px">${res.length ? `${res.length} sonuç` : "Sonuç bulunamadı. Daha kısa bir kelime dene ya da Türkçe karakter kullanmadan yaz."}</p>` : `<p class="muted">Başlıklarda ve makale metinlerinde arar. Türkçe ve Fransızca aksanlar fark etmez.</p>`}
                <div class="results">${res.map((r) => `<a class="result" href="${href(r.a.id)}">
                    <span class="eyebrow">${icon(W.CATS[r.a.cat].icon)} ${esc(W.CATS[r.a.cat].one)}</span>
                    <b>${esc(r.a.title)}</b>${r.a.sub ? `<small>${esc(r.a.sub)}</small>` : ""}
                    <span class="sum">${mark(r.snip, r.terms)}</span></a>`).join("")}</div>`,
        };
    }

    /* ---------- Library ---------- */
    function library() {
        const marks = S.marks().map(W.get).filter(Boolean);
        const hist = S.history().map(W.get).filter(Boolean);
        const readIds = Object.entries(S.read()).filter(([id]) => W.get(id)).sort((a, b) => b[1] - a[1]).map(([id]) => W.get(id));
        return {
            nav: "library", title: "Kitaplığım",
            html: `<div class="page-head"><h1>Kitaplığım</h1><p>Kaydettiğin makaleler ve okuma geçmişin. Bu bilgiler yalnızca bu cihazda saklanır.</p></div>
                <div class="stat-row">
                    <div class="stat"><b>${marks.length}</b><span>kaydedilen</span></div>
                    <div class="stat"><b>${readIds.length}</b><span>okunan</span></div>
                    <div class="stat"><b>${W.all().length - readIds.length}</b><span>okunmayı bekleyen</span></div>
                </div>
                <h2 class="section-title">Kaydedilenler</h2>
                ${marks.length ? `<div class="link-list">${marks.map(linkRow).join("")}</div>` : `<div class="card empty">Makalelerdeki “Kitaplığa ekle” düğmesiyle buraya makale kaydedebilirsin.</div>`}
                <h2 class="section-title">Son bakılanlar</h2>
                ${hist.length ? `<div class="link-list">${hist.slice(0, 12).map(linkRow).join("")}</div>` : `<div class="card empty">Henüz makale açmadın.</div>`}
                ${readIds.length ? `<h2 class="section-title">Okuduklarım</h2><div class="word-chips">${readIds.map((a) => `<a class="chip-link" href="${href(a.id)}">${esc(a.title)}</a>`).join("")}</div>` : ""}`,
        };
    }

    function random() {
        const list = W.all();
        const unread = list.filter((a) => !S.isRead(a.id));
        const pool = unread.length ? unread : list;
        const a = pool[Math.floor(Math.random() * pool.length)];
        return { redirect: a ? href(a.id) : "#/" };
    }

    /* Hover / long-press preview content for a linked article. */
    function preview(id) {
        const a = W.get(id);
        if (!a) return "";
        return `<span class="eyebrow">${icon(W.CATS[a.cat].icon)} ${esc(W.CATS[a.cat].one)}</span>
            <b>${esc(a.title)}</b>${a.sub ? `<small>${esc(a.sub)}</small>` : ""}
            <p>${esc(W.summary(a, 280))}</p>`;
    }

    window.Pages = { home, article, topics: topicsPage, topic, chronology, index: indexPage, search: searchPage, library, random, preview };
})();
