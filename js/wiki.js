/*
 * Article registry and wiki markup.
 * Markup inside article text:
 *   [[id]] or [[id|label]]  link to another article (missing ids render as red "not yet written" links)
 *   **bold**  *italic*
 * Block markup (blocks are separated by a blank line):
 *   ### Heading   - list item   > quote
 */
(function () {
    "use strict";

    const { esc, fold } = U;

    const CATS = {
        genel: { label: "Genel bakış", one: "Genel bakış", icon: "book" },
        olay: { label: "Olaylar", one: "Olay", icon: "flag" },
        kisi: { label: "Kişiler", one: "Kişi", icon: "person" },
        kavram: { label: "Kavramlar ve kurumlar", one: "Kavram", icon: "idea" },
        belge: { label: "Belgeler ve metinler", one: "Belge", icon: "scroll" },
        yer: { label: "Yerler", one: "Yer", icon: "pin" },
    };
    const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

    const articles = new Map();
    const topics = new Map();
    const events = [];
    const LINK = /\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g;

    function add(a) {
        a.info = a.info || [];
        a.sections = a.sections || [];
        a.aka = a.aka || [];
        a.cat = CATS[a.cat] ? a.cat : "kavram";
        articles.set(a.id, a);
    }
    const addTopic = (t) => { t.path = t.path || []; t.facts = t.facts || []; topics.set(t.id, t); };
    const addEvents = (topicId, list) => list.forEach((e) => events.push(Object.assign({ topic: topicId }, e)));

    const get = (id) => articles.get(id);
    const all = () => [...articles.values()];
    const byTitle = (a, b) => a.title.localeCompare(b.title, "tr");

    /* ---------- Text ---------- */
    const linkLabel = (id, label) => label || (articles.has(id) ? articles.get(id).title : id.replace(/-/g, " "));

    function inline(text) {
        return esc(text)
            .replace(LINK, (m, id, label) => {
                id = id.trim();
                const a = articles.get(id);
                const cls = a ? "wl" : "wl new";
                const title = a ? "" : ` title="Bu makale henüz yazılmadı"`;
                return `<a class="${cls}" href="#/makale/${encodeURIComponent(id)}" data-id="${esc(id)}"${title}>${label || esc(linkLabel(id))}</a>`;
            })
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    }

    function blocks(text, headingId) {
        let h = 0;
        return String(text).trim().split(/\n\s*\n/).map((block) => {
            const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
            if (!lines.length) return "";
            if (lines[0].startsWith("### ")) {
                const rest = lines.slice(1).join(" ");
                const id = headingId ? ` id="${headingId}-${++h}"` : "";
                return `<h3${id}>${inline(lines[0].slice(4))}</h3>${rest ? `<p>${inline(rest)}</p>` : ""}`;
            }
            if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
            if (lines.every((l) => l.startsWith("> "))) return `<blockquote>${inline(lines.map((l) => l.slice(2)).join(" "))}</blockquote>`;
            return `<p>${inline(lines.join(" "))}</p>`;
        }).join("");
    }

    const plain = (text) => String(text || "")
        .replace(LINK, (m, id, label) => linkLabel(id.trim(), label))
        .replace(/\*/g, "")
        .replace(/^(### |- |> )/gm, "")
        .replace(/\s+/g, " ").trim();

    /* Short plain summary for previews and cards: first sentences of the lead, cut near `max` characters. */
    function summary(a, max) {
        max = max || 240;
        const t = plain(a.lead);
        if (t.length <= max) return t;
        const cut = t.slice(0, max);
        const dot = cut.lastIndexOf(". ");
        return dot > max * 0.5 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, "") + "…";
    }

    const fullText = (a) => [a.lead, a.sub, ...a.info.map((r) => r[1]), ...a.sections.map((s) => s[0] + " " + s[1])].join(" ");
    const words = (a) => plain(fullText(a)).split(" ").length;

    /* ---------- Link graph ---------- */
    let graph = null;
    function buildGraph() {
        const out = new Map();
        const back = new Map();
        articles.forEach((a) => {
            const set = new Set();
            const text = fullText(a);
            let m;
            LINK.lastIndex = 0;
            while ((m = LINK.exec(text))) { const id = m[1].trim(); if (id !== a.id) set.add(id); }
            (a.see || []).forEach((id) => set.add(id));
            out.set(a.id, set);
            set.forEach((id) => { if (!back.has(id)) back.set(id, new Set()); back.get(id).add(a.id); });
        });
        graph = { out, back };
        return graph;
    }
    const links = (id) => [...((graph || buildGraph()).out.get(id) || [])];
    const backlinks = (id) => [...((graph || buildGraph()).back.get(id) || [])];
    const missing = () => {
        const g = graph || buildGraph();
        return [...g.back.keys()].filter((id) => !articles.has(id));
    };

    /* ---------- Search ---------- */
    let index = null;
    function search(q) {
        const terms = fold(q).split(/\s+/).filter((t) => t.length > 1);
        if (!terms.length) return [];
        if (!index) index = all().map((a) => ({ a, title: fold(a.title + " " + a.aka.join(" ")), lead: fold(plain(a.lead)), body: plain(fullText(a)) }));
        const res = [];
        index.forEach((e) => {
            const bodyF = fold(e.body);
            let score = 0;
            for (const t of terms) {
                const s = (e.title.includes(t) ? 10 : 0) + (e.lead.includes(t) ? 3 : 0) + (bodyF.includes(t) ? 1 : 0);
                if (!s) return;
                score += s;
            }
            if (e.title.startsWith(terms[0])) score += 5;
            const at = bodyF.indexOf(terms[0]);
            const from = Math.max(0, at - 70);
            const snip = (from ? "…" : "") + e.body.slice(from, at + 150).replace(/\s+\S*$/, "") + "…";
            res.push({ a: e.a, score, snip, terms });
        });
        return res.sort((x, y) => y.score - x.score || byTitle(x.a, y.a));
    }

    /* ---------- Dates ---------- */
    function formatDate(d) {
        const [y, m, day] = String(d).split("-").map(Number);
        if (!m) return String(y);
        if (!day) return `${MONTHS[m - 1]} ${y}`;
        return `${day} ${MONTHS[m - 1]} ${y}`;
    }

    /* ---------- Reading state (localStorage) ---------- */
    const state = {
        read: () => U.store.get("mona_read", {}),
        isRead: (id) => !!U.store.get("mona_read", {})[id],
        markRead(id, on) {
            const r = state.read();
            if (on === false) delete r[id]; else r[id] = Date.now();
            U.store.set("mona_read", r);
        },
        marks: () => U.store.get("mona_marks", []),
        isMarked: (id) => U.store.get("mona_marks", []).includes(id),
        toggleMark(id) {
            const m = state.marks();
            const i = m.indexOf(id);
            if (i >= 0) m.splice(i, 1); else m.unshift(id);
            U.store.set("mona_marks", m);
            return i < 0;
        },
        history: () => U.store.get("mona_hist", []),
        visit(id) {
            const h = state.history().filter((x) => x !== id);
            h.unshift(id);
            U.store.set("mona_hist", h.slice(0, 30));
        },
    };

    window.WIKI = {
        CATS, add, addTopic, addEvents, get, all, byTitle,
        topics: () => [...topics.values()], topic: (id) => topics.get(id),
        inTopic: (id) => all().filter((a) => a.topic === id),
        events: (topicId) => events.filter((e) => !topicId || e.topic === topicId).sort((a, b) => String(a.d).localeCompare(String(b.d))),
        inline, blocks, plain, summary, words, links, backlinks, missing, search, formatDate, state,
    };
})();
