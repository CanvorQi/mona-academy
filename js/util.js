/* Shared helpers: escaping, storage, toast, sheet, icons, text folding. */
(function () {
    "use strict";

    const ICONS = {
        home: "M3 11l9-8 9 8M5 10v10h14V10",
        book: "M5 4h14v16H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12",
        layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
        list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
        bookmark: "M6 3h12v18l-6-4-6 4z",
        shuffle: "M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3",
        search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5",
        moon: "M20 14a8 8 0 01-10-10 8 8 0 1010 10z",
        sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
        clock: "M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2",
        close: "M6 6l12 12M18 6L6 18",
        arrow: "M9 6l6 6-6 6",
        check: "M5 12l5 5 9-10",
        link: "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1",
        person: "M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-4 4-6 8-6s7 2 8 6",
        flag: "M5 21V4M5 4h11l-2 4 2 4H5",
        idea: "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c1 1 1 2 1 3h6c0-1 0-2 1-3A6 6 0 0012 3z",
        scroll: "M7 4h11v13a3 3 0 01-3 3H6a3 3 0 01-3-3v-1h11v1a3 3 0 003 3M7 4a2 2 0 00-2 2v10M10 8h5M10 12h5",
        pin: "M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 8a2 2 0 100 4 2 2 0 000-4z",
        share: "M12 3v12M7 8l5-5 5 5M5 14v6h14v-6",
        top: "M6 15l6-6 6 6",
    };

    const esc = (s) => String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const icon = (name) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[name] || ""}"/></svg>`;

    const store = {
        get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
        set(k, v) {
            try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("Kayıt yapılamadı: tarayıcı depolaması dolu veya kapalı"); return false; }
        },
    };

    function toast(msg) {
        const t = document.getElementById("toast");
        if (!t) return;
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(toast._t);
        toast._t = setTimeout(() => t.classList.remove("show"), 2400);
    }

    /* Lowercase without accents or Turkish special letters, so "ihtilal" finds "İhtilal" and "sieyes" finds "Sieyès". */
    const fold = (s) => String(s)
        .replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase()
        .replace(/œ/g, "oe").replace(/æ/g, "ae")
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ç/g, "c").replace(/ö/g, "o").replace(/ü/g, "u")
        .normalize("NFD").replace(/\p{M}/gu, "");

    function dayIndex(n) {
        const d = new Date();
        return n ? (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % n : 0;
    }

    function openSheet(html) {
        const s = document.getElementById("sheet");
        s.innerHTML = `<div class="sheet-body" tabindex="-1" autofocus><button class="icon-btn sheet-close" type="button" data-sheet-close aria-label="Kapat">${icon("close")}</button>${html}</div>`;
        if (!s.open) s.showModal();
    }
    const closeSheet = () => { const s = document.getElementById("sheet"); if (s.open) s.close(); };

    window.U = { esc, icon, store, toast, fold, dayIndex, openSheet, closeSheet };
})();
