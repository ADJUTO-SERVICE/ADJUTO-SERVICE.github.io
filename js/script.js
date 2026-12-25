document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector("header nav");
    function showMenu(open) {
        menuBtn.classList.toggle("active", open);
        nav.classList.toggle("active", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    }
    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => showMenu(!nav.classList.contains("active")));
        nav.addEventListener("click", event => {
            if (event.target.closest("a")) showMenu(false);
        });
        function closeOutside(event) {
            if (nav.classList.contains("active") && !menuBtn.contains(event.target) && !nav.contains(event.target)) {
                showMenu(false);
            }
        }
        document.addEventListener("click", closeOutside);
        document.addEventListener("focusin", closeOutside);
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && nav.classList.contains("active")) {
                showMenu(false);
                menuBtn.focus();
            }
        });
        window.matchMedia("(min-width: 1160px)").addEventListener("change", () => showMenu(false));
        window.addEventListener("pageshow", () => showMenu(false));
    }

    // 既存のカードは表示域に入ったところで表示する。
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.15 });
        document.querySelectorAll(".service-card,.price-card").forEach(card => {
            card.classList.add("fade");
            observer.observe(card);
        });
    }

    // 「トップへ戻る」は、下にあるボタンや入力欄を隠さない。
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "top-btn";
    topBtn.setAttribute("aria-label", "ページの先頭へ戻る");
    topBtn.textContent = "↑";
    document.body.appendChild(topBtn);
    topBtn.addEventListener("click", () => {
        window.scrollTo({top: 0, behavior: reduced.matches ? "instant" : "smooth"});
    });

    const targets = Array.from(document.querySelectorAll(
        ".estimate-layout, .answers, .guide-link, .ihin-link, .work-tabs, .work-photo, " +
        ".end-grid, .end-legal, .guide-actions, .form-field, .form-submit, .direct-contact, " +
        ".info-actions, .estate .sim-box, .estate .jump, .mast-actions, .hero-contact, .guide-breadcrumb"
    ));
    let frame = 0;
    function positionButton() {
        frame = 0;
        const box = topBtn.getBoundingClientRect();
        const overlaps = window.scrollY > 500 && targets.some(target => {
            const area = target.getBoundingClientRect();
            return box.right > area.left && box.left < area.right &&
                box.bottom > area.top && box.top < area.bottom;
        });
        topBtn.classList.toggle("show", window.scrollY > 500);
        topBtn.style.visibility = overlaps || window.scrollY <= 500 ? "hidden" : "";
    }
    function schedulePosition() {
        if (!frame) frame = requestAnimationFrame(positionButton);
    }
    window.addEventListener("scroll", schedulePosition, { passive: true });
    window.addEventListener("resize", schedulePosition);
    document.addEventListener("toggle", schedulePosition, true);
    window.addEventListener("pageshow", schedulePosition);
    schedulePosition();
});
