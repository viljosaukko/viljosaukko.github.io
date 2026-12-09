/* ==========================================================
   Navigation: highlight the link of the section being viewed
   Load after script.js.
   ========================================================== */

(function () {
    "use strict";

    const links = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-contact)');
    if (!links.length || !("IntersectionObserver" in window)) return;

    const byId = new Map();
    links.forEach(function (link) {
        byId.set(link.getAttribute("href").slice(1), link);
    });

    function setActive(id) {
        links.forEach(function (link) {
            link.classList.toggle("active", byId.get(id) === link);
        });
    }

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        },
        // a section counts as "current" while it crosses the middle of the screen
        { rootMargin: "-45% 0px -50% 0px" }
    );

    byId.forEach(function (_, id) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });

    // Hero / contact area: no highlighted link
    ["home", "contact"].forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActive(null);
            });
        }, { rootMargin: "-45% 0px -50% 0px" }).observe(el);
    });
})();
