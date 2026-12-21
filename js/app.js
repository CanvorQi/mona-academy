/* App shell: hash routing, global interactions, link previews, reading progress, theme and PWA. */
(function () {
    "use strict";

    const { icon } = U;
    const W = WIKI;
    const view = document.getElementById("view");
    const bar = document.querySelector("#readProgress span");
    const pop = document.getElementById("preview");

    const notFound = () => ({ nav: "", title: "Bulunamadı", html: `<div class="card empty"><h2>Sayfa bulunamadı</h2><div class="row-actions" style="justify-content:center"><a class="btn" href="#/">Ana sayfaya dön</a></div></div>` });

    function resolve(parts, query) {
        const [page, a] = parts;
        const id = a ? decodeURIComponent(a) : "";
        switch (page || "home") {
            case "home": return Pages.home();
            case "makale": return Pages.article(id);
            case "konular": return Pages.topics();
            case "konu": return Pages.topic(id);
            case "kronoloji": return Pages.chronology(id);
            case "dizin": return Pages.index(query);
            case "ara": return Pages.search(query);
            case "kitaplik": return Pages.library();
            case "rastgele": return Pages.random();
            default: return null;
        }
    }

    function route() {
        U.closeSheet();
        hidePreview();
        const raw = (location.hash || "#/").slice(1);
        const [path, qs] = raw.split("?");
        const parts = path.split("/").filter(Boolean);
        let res;
        try { res = resolve(parts, new URLSearchParams(qs || "")); } catch (e) { console.error(e); res = null; }
        res = res || notFound();
        if (res.redirect) { location.replace(res.redirect); return; }

        view.classList.add("fade");
        view.innerHTML = res.html;
        if (res.after) res.after();
        requestAnimationFrame(() => view.classList.remove("fade"));
        window.scrollTo(0, 0);
        document.querySelectorAll("[data-nav]").forEach((n) => n.classList.toggle("active", n.dataset.nav === res.nav));
        document.title = res.title ? `${res.title} · Mona Academy` : "Mona Academy";
        refreshSidebar();
        syncInstallButtons();
        onScroll();
    }

    function refreshSidebar() {
        const total = W.all().length;
        const read = Object.keys(W.state.read()).filter(W.get).length;
        const pct = total ? Math.round((read / total) * 100) : 0;
        document.getElementById("sidebarProgress").innerHTML = `<span>Okunan makale</span><b>${read} / ${total}</b><div class="bar"><span style="width:${pct}%"></span></div>`;
    }

    function setReadButton(btn, on) {
        btn.classList.toggle("on", on);
        btn.querySelector("span").textContent = on ? "Okundu" : "Okundu say";
    }

    /* ---------- Delegated interactions ---------- */
    document.addEventListener("click", (e) => {
        const jump = e.target.closest("[data-jump]");
        if (jump) {
            e.preventDefault();
            const target = document.getElementById(jump.dataset.jump);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }
        if (e.target.closest("[data-top]")) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        if (e.target.closest("[data-sheet-close]")) { U.closeSheet(); return; }
        const mark = e.target.closest("[data-mark]");
        if (mark) {
            const on = W.state.toggleMark(mark.dataset.mark);
            mark.classList.toggle("on", on);
            mark.querySelector("span").textContent = on ? "Kitaplıkta" : "Kitaplığa ekle";
            U.toast(on ? "Kitaplığa eklendi" : "Kitaplıktan çıkarıldı");
            return;
        }
        const read = e.target.closest("[data-read]");
        if (read) {
            const on = !W.state.isRead(read.dataset.read);
            W.state.markRead(read.dataset.read, on);
            setReadButton(read, on);
            refreshSidebar();
            return;
        }
        if (e.target.closest("[data-share]")) { share(); return; }
    });

    document.addEventListener("submit", (e) => {
        const form = e.target.closest("[data-search-form]");
        if (!form) return;
        e.preventDefault();
        const q = form.q.value.trim();
        location.hash = "#/ara" + (q ? "?q=" + encodeURIComponent(q) : "");
        form.q.blur();
    });

    async function share() {
        const a = W.get((document.querySelector("[data-article]") || {}).dataset?.article);
        const url = location.href;
        const title = a ? `${a.title} · Mona Academy` : document.title;
        if (navigator.share) { try { await navigator.share({ title, url }); } catch (e) { /* cancelled */ } return; }
        try { await navigator.clipboard.writeText(url); U.toast("Bağlantı kopyalandı"); } catch (e) { U.toast(url); }
    }

    /* ---------- Link previews (hover on desktop) ---------- */
    const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let popTimer = null;
    function hidePreview() { clearTimeout(popTimer); pop.hidden = true; }
    function showPreview(link) {
        const html = Pages.preview(link.dataset.id);
        if (!html) return;
        pop.innerHTML = html;
        pop.hidden = false;
        const r = link.getBoundingClientRect();
        const w = pop.offsetWidth;
        const h = pop.offsetHeight;
        let left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
        let top = r.bottom + 8;
        if (top + h > window.innerHeight - 8) top = r.top - h - 8;
        pop.style.left = left + "px";
        pop.style.top = Math.max(8, top) + "px";
    }
    if (finePointer) {
        document.addEventListener("mouseover", (e) => {
            const link = e.target.closest(".wl:not(.new)");
            if (!link) return;
            clearTimeout(popTimer);
            popTimer = setTimeout(() => showPreview(link), 380);
        });
        document.addEventListener("mouseout", (e) => {
            if (e.target.closest(".wl")) hidePreview();
        });
    }

    /* ---------- Reading progress ---------- */
    function onScroll() {
        const body = document.querySelector(".art-body");
        if (!body) { bar.style.width = "0"; return; }
        const r = body.getBoundingClientRect();
        const total = r.height - window.innerHeight * 0.6;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
        bar.style.width = (p * 100).toFixed(1) + "%";
        const id = document.querySelector("[data-article]").dataset.article;
        if (p >= 0.97 && !W.state.isRead(id)) {
            W.state.markRead(id, true);
            const btn = document.querySelector("[data-read]");
            if (btn) setReadButton(btn, true);
            refreshSidebar();
            U.toast("Makale okundu olarak işaretlendi");
        }
        const top = document.querySelector("[data-top]");
        if (top) top.classList.toggle("show", window.scrollY > 900);
    }
    window.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
    window.addEventListener("scroll", hidePreview, { passive: true });

    /* ---------- Theme ---------- */
    function applyTheme() {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        document.querySelectorAll("[data-theme-toggle]").forEach((b) => { b.innerHTML = icon(dark ? "sun" : "moon"); });
        document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#0d1530" : "#14307a");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("mona_theme", next); } catch (e) { /* ignore */ }
        applyTheme();
    }));

    /* ---------- PWA ---------- */
    let installEvt = null;
    function syncInstallButtons() {
        document.querySelectorAll("[data-install]").forEach((b) => {
            b.hidden = !installEvt;
            if (b._bound) return;
            b._bound = true;
            b.addEventListener("click", async () => {
                if (!installEvt) return;
                installEvt.prompt();
                try { await installEvt.userChoice; } catch (e) { /* ignore */ }
                installEvt = null;
                syncInstallButtons();
            });
        });
    }
    window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; syncInstallButtons(); });
    window.addEventListener("appinstalled", () => { installEvt = null; syncInstallButtons(); U.toast("Uygulama yüklendi"); });
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
        window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* app works without offline support */ }));
    }

    document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
    document.getElementById("sheet").addEventListener("click", (e) => { if (e.target.id === "sheet") U.closeSheet(); });
    window.addEventListener("hashchange", route);
    applyTheme();
    route();
})();
