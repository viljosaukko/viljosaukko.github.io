/* ==========================================================
   Kielenvaihto: englanti / suomi
   Lataa tämä index.html:ssä script.js:n jälkeen.
   ========================================================== */

(function () {
    "use strict";

    const translations = {
        en: {
            "meta.title": "Viljo Saukko",
            "meta.description": "Portfolio of Viljo Saukko, a software development student focused on making practical and working solutions.",
            "switch.label": "Change language (currently English)",

            "nav.about": "About",
            "nav.skills": "Skills",
            "nav.projects": "Projects",
            "nav.education": "Education",
            "nav.contact": "Contact",
            "nav.toggle": "Toggle navigation",

            "hero.eyebrow": "Looking for internships and junior developer opportunities",
            "hero.description": "I build clean, practical and working software while continuously learning how to make it better.",
            "hero.viewWork": "View my work",
            "hero.getInTouch": "Get in touch",
            "hero.basedLabel": "Based in",
            "hero.basedValue": "Oulu, Finland",
            "hero.currentLabel": "Currently",
            "hero.currentValue": "Studying software development at OSAO vocational college",
            "hero.role": "\"Student\"",
            "hero.passion": "\"Building and tinkering\"",

            "about.heading": "About me",
            "about.p1": "Hi! My name is Viljo Saukko, and I'm a software development student who enjoys turning ideas into useful, well-structured applications.",
            "about.p2": "My interests span web and game development, software architecture, databases and creating interfaces that feel simple to use.",
            "about.p3": "I'm currently focused on strengthening my fundamentals, building real projects and learning from every problem I encounter.",
            "about.fact1.title": "Clean code",
            "about.fact1.text": "I care about readable and maintainable solutions.",
            "about.fact2.title": "Curiosity",
            "about.fact2.text": "Always exploring new technologies and ideas.",
            "about.fact3.title": "Problem solving",
            "about.fact3.text": "Breaking complex problems into simple steps.",

            "skills.heading": "Skills",
            "skills.languages": "Languages",
            "skills.anything": "Anything with a bit of practice",
            "skills.tools": "Tools",
            "skills.learning": "Currently learning",

            "projects.heading": "Selected projects",
            "projects.viewProject": "View project",
            "projects.swiftdrop.type": "Web / android application",
            "projects.swiftdrop.text": "A simple application for quickly sharing files with others on the same network.",
            "projects.bookapi.type": "Backend project",
            "projects.bookapi.text": "A REST API for managing books, authors and user collections with database persistence.",
            "projects.weatherly.type": "Personal project",
            "projects.weatherly.text": "A minimal weather dashboard that displays current conditions and forecasts through an API.",
            "projects.weatherly.condition": "Partly cloudy",

            "education.heading": "Work & Education",
            "education.date": "2024 — Present",
            "education.title": "Vocational Qualification in Information and Communications Technology",
            "education.institution": "OSAO | Oulu Vocational College",
            "education.text": "Software development studies focused on programming, web development, problem solving and team work.",

            "robiot.date": "2026 — Present",
            "robiot.title": "On-the-job learning (training agreement)",
            "robiot.institution": "Robiot, Oy Interfii Ltd.",
            "robiot.text": "We're developing a library robot, a project that combines web and Android development with 3D modeling and printing.",

            "contact.eyebrow": "05 / Contact",
            "contact.title1": "Let's build something",
            "contact.title2": "cool.",
            "contact.text": "I'm currently open to internships, junior developer opportunities and interesting projects.",
            "contact.resume": "Resume",

            "footer.rights": "All rights reserved.",
            "footer.built": "Designed & built with HTML, CSS & JavaScript.",
            "projects.construction.type": "Work in progress",
            "projects.construction.title": "Under construction",
            "projects.construction.text": "I'm still developing my portfolio. More projects are coming soon.",
            "projects.construction.tag": "Coming soon",
        },

        fi: {
            "meta.title": "Viljo Saukko",
            "meta.description": "Viljo Saukon portfolio. Ohjelmistokehitysopiskelij, joka keskittyy käytännöllisten ja toimivien ratkaisujen tekemiseen.",
            "switch.label": "Vaihda kieli (nyt suomi)",

            "nav.about": "Minusta",
            "nav.skills": "Taidot",
            "nav.projects": "Projektit",
            "nav.education": "Koulutus",
            "nav.contact": "Ota yhteyttä",
            "nav.toggle": "Avaa tai sulje valikko",

            "hero.eyebrow": "Etsin harjoittelu- ja työpaikkaa",
            "hero.description": "Rakennan siistiä, käytännöllistä ja toimivaa ohjelmistoa sekä opin jatkuvasti, miten sitä voisi parantaa.",
            "hero.viewWork": "Projektini",
            "hero.getInTouch": "Ota yhteyttä",
            "hero.basedLabel": "Sijainti",
            "hero.basedValue": "Oulu, Suomi",
            "hero.currentLabel": "Tällä hetkellä",
            "hero.currentValue": "Opiskelen ohjelmistokehitystä OSAOlla",
            "hero.role": "\"Opiskelija\"",
            "hero.passion": "\"Rakentaminen ja kokeilu\"",

            "about.heading": "Minusta",
            "about.p1": "Moi! Nimeni on Viljo Saukko ja opiskelen ohjelmistokehitystä. Tykkään muuttaa ideoita hyödyllisiksi ja hyvin rakennetuiksi kokonaisuuksiksi.",
            "about.p2": "Kiinnostuksen kohteitani ovat web- ja pelikehitys, ohjelmistoarkkitehtuuri, tietokannat sekä käyttöliittymät, jotka tuntuvat yksinkertaisilta käyttää.",
            "about.p3": "Keskityn tällä hetkellä vahvistamaan perustaitojani, rakentamaan oikeita projekteja ja oppimaan jokaisesta kohtaamastani ongelmasta.",
            "about.fact1.title": "Siisti koodi",
            "about.fact1.text": "Arvostan luettavia ja ylläpidettäviä ratkaisuja.",
            "about.fact2.title": "Uteliaisuus",
            "about.fact2.text": "Tutkin jatkuvasti uusia teknologioita ja ideoita.",
            "about.fact3.title": "Ongelmanratkaisu",
            "about.fact3.text": "Pilkon monimutkaiset ongelmat yksinkertaisiksi vaiheiksi.",

            "skills.heading": "Taidot",
            "skills.languages": "Kielet",
            "skills.anything": "Mitä vain pienellä harjoituksella",
            "skills.tools": "Työkalut",
            "skills.learning": "Opiskelen parhaillaan",

            "projects.heading": "Valitut projektit",
            "projects.viewProject": "Katso projekti",
            "projects.swiftdrop.type": "Web- / Android-sovellus",
            "projects.swiftdrop.text": "Yksinkertainen sovellus tiedostojen nopeaan jakamiseen muiden samassa verkossa olevien kanssa.",
            "projects.bookapi.type": "Backend-projekti",
            "projects.bookapi.text": "REST-rajapinta kirjojen, kirjailijoiden ja käyttäjien kokoelmien hallintaan tietokantatallennuksella.",
            "projects.weatherly.type": "Oma projekti",
            "projects.weatherly.text": "Minimalistinen säänäkymä, joka näyttää nykyisen sään ja ennusteet rajapinnan kautta.",
            "projects.weatherly.condition": "Puolipilvistä",

            "education.heading": "Työ ja Koulutus",
            "education.date": "2024 — Nykyhetki",
            "education.title": "Tieto- ja viestintätekniikan perustutkinto",
            "education.institution": "OSAO",
            "education.text": "Ohjelmistokehityksen opinnot, joissa keskitytään ohjelmointiin, verkkokehitykseen, ongelmanratkaisuun ja tiimityöhön.",

            "robiot.date": "2026 — Nykyhetki",
            "robiot.title": "Työssäoppiminen (koulutussopimus)",
            "robiot.institution": "Robiot, Oy Interfii Ltd.",
            "robiot.text": "Kehitämme kirjastorobottia, jossa yhdistyvät web- ja Android-kehitys sekä 3D-mallinnus ja -tulostus.",

            "contact.eyebrow": "05 / Yhteystiedot",
            "contact.title1": "Rakennetaan jotain",
            "contact.title2": "siistiä.",
            "contact.text": "Etsin parhaillaan harjoittelu- ja junioriohjelmistokehittäjän paikkoja, ja kiinnostavia projekteja.",
            "contact.resume": "Ansioluettelo",

            "footer.rights": "Kaikki oikeudet pidätetään.",
            "footer.built": "Suunniteltu ja toteutettu HTML:llä, CSS:llä ja JavaScriptillä.",
            "projects.construction.type": "Kesken",
            "projects.construction.title": "Työn alla",
            "projects.construction.text": "Kehitän portfoliotani vielä. Lisää projekteja tulossa pian.",
            "projects.construction.tag": "Tulossa pian",
        }
    };

    const STORAGE_KEY = "portfolio-lang";
    const switchBtn = document.getElementById("langSwitch");

    function getInitialLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "en" || saved === "fi") return saved;
        } catch (e) { /* localStorage ei käytössä */ }

        const browser = (navigator.language || "en").toLowerCase();
        return browser.startsWith("fi") ? "fi" : "en";
    }

    // Korvaa elementin ensimmäisen tekstisolmun (säilyttää sisällä olevat elementit, kuten nuolet)
    function setText(el, text) {
        if (el.children.length === 0) {
            el.textContent = text;
            return;
        }

        for (const node of el.childNodes) {
            if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== "") {
                const lead = node.nodeValue.match(/^\s*/)[0];
                const trail = node.nodeValue.match(/\s*$/)[0];
                node.nodeValue = lead + text + trail;
                return;
            }
        }
    }

    function applyLanguage(lang) {
        const dict = translations[lang];

        document.documentElement.lang = lang;
        document.title = dict["meta.title"];

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", dict["meta.description"]);

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            const key = el.dataset.i18n;
            if (dict[key] !== undefined) setText(el, dict[key]);
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
            const key = el.dataset.i18nAria;
            if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
        });

        if (switchBtn) {
            switchBtn.dataset.lang = lang;
            switchBtn.setAttribute("aria-label", dict["switch.label"]);
        }

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* ei haittaa */ }
    }

    if (switchBtn) {
        switchBtn.addEventListener("click", function () {
            applyLanguage(switchBtn.dataset.lang === "fi" ? "en" : "fi");
        });
    }

    applyLanguage(getInitialLang());
})();
