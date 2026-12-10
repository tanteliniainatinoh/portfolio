/* ==========================================================================
   PORTFOLIO MARTINOH — Scripts
   Rendu des données (data.js) + animations et interactions.
   Aucune modification nécessaire ici pour mettre à jour le contenu.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO;
  var P = D.profile;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------ OUTILS */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function deviconUrl(slug) {
    return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" + slug + "/" + slug + "-original.svg";
  }

  // Table nom de techno -> icône (construite depuis les compétences + alias)
  var techMap = {};
  D.skills.forEach(function (cat) {
    cat.items.forEach(function (it) { techMap[it.name.toLowerCase()] = it; });
  });
  var aliases = { react: "react.js", vue: "vue.js", node: "node.js", nodejs: "node.js", postgres: "postgresql" };
  // Technos utilisées dans les projets mais absentes des compétences
  techMap["openai api"] = techMap["openai api"] || { name: "OpenAI API", fa: "fa-solid fa-brain", color: "#10a37f" };
  // Logos trop sombres sur fond noir (éclaircis en thème sombre)
  var DARK_ICONS = ["mysql", "nextjs", "django"];

  function findTech(name) {
    var k = String(name).toLowerCase();
    return techMap[k] || techMap[aliases[k]] || null;
  }

  function techIcon(item, size) {
    if (!item) return "";
    if (item.devicon) return '<img src="' + esc(item.iconSrc || deviconUrl(item.devicon)) + '"' + (DARK_ICONS.indexOf(item.devicon) > -1 ? ' class="ico-dark"' : "") + ' alt="" loading="lazy" width="' + (size || 18) + '" height="' + (size || 18) + '">';
    if (item.fa) return '<i class="' + esc(item.fa) + '" style="color:' + esc(item.color || "currentColor") + '"></i>';
    return "";
  }

  var MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function fmtDate(s) {
    if (!s) return "";
    var p = String(s).split("-");
    return p[1] ? MONTHS[parseInt(p[1], 10) - 1] + " " + p[0] : p[0];
  }

  function formatPeriod(entry) {
    var start = fmtDate(entry.dateDebut);
    var end = entry.enCours ? "Présent" : fmtDate(entry.dateFin);
    return [start, end].filter(Boolean).join(" — ");
  }

  function organization(entry) {
    var name = esc(entry.etablissement || entry.entreprise);
    if (!entry.url) return name;
    return '<a class="org-link" href="' + esc(entry.url) + '" target="_blank" rel="noopener noreferrer">' + name + "</a>";
  }

  function duration(start, end, ongoing) {
    if (!start) return "";
    var s = String(start).split("-");
    var now = new Date();
    var e = ongoing || !end
      ? [String(now.getFullYear()), String(now.getMonth() + 1)]
      : String(end).split("-");
    var months;
    if (s[1] && e[1]) {
      months = (e[0] - s[0]) * 12 + (e[1] - s[1]) + 1;
    } else {
      months = (e[0] - s[0]) * 12;
    }
    if (months <= 0) return "";
    var y = Math.floor(months / 12), m = months % 12;
    var out = [];
    if (y) out.push(y + (y > 1 ? " ans" : " an"));
    if (m) out.push(m + " mois");
    return out.join(" ");
  }

  function toast(msg, icon) {
    var t = $("#toast");
    t.innerHTML = '<i class="' + (icon || "fa-solid fa-circle-check") + '"></i>' + esc(msg);
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* --------------------------------------------------- LIAISON SIMPLE */
  $$("[data-bind]").forEach(function (el) {
    var path = el.getAttribute("data-bind").split(".");
    var v = D;
    path.forEach(function (k) { v = v ? v[k] : ""; });
    el.textContent = v || "";
  });
  $("#hero-photo").src = P.photo;
  $("#year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------- RENDUS */
  var allTech = [];
  D.skills.forEach(function (c) { allTech = allTech.concat(c.items); });

  // Statistiques
  $("#hero-stats").innerHTML = [
    { n: D.projects.length, s: "+", l: "Projets réalisés" },
    { n: D.experiences.length, s: "", l: "Expériences pro" },
    { n: allTech.length, s: "+", l: "Technologies" }
  ].map(function (x) {
    return '<div><div class="stat-num"><span class="count-up" data-to="' + x.n + '">0</span>' +
      (x.s ? "<sup>" + x.s + "</sup>" : "") + '</div><div class="stat-label">' + x.l + "</div></div>";
  }).join("");

  // Marquee
  function mqItems(list) {
    return list.map(function (it) {
      return '<span class="mq-item">' + techIcon(it, 24) + esc(it.name) + "</span>";
    }).join("");
  }
  var m1 = mqItems(allTech), m2 = mqItems(allTech.slice().reverse());
  $("#marquee-1").innerHTML = m1 + m1;
  $("#marquee-2").innerHTML = m2 + m2;

  // À propos
  $("#bio-text").innerHTML = P.bio.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");

  var current = D.formation.filter(function (f) { return f.enCours; })[0] ||
    D.experiences.filter(function (e) { return e.enCours; })[0];
  if (current) {
    $("#now-title").textContent = current.diplome || current.poste;
    $("#now-sub").innerHTML = organization(current);
  } else {
    $(".bento-now").style.display = "none";
  }

  $("#services").innerHTML = P.services.map(function (s) {
    return '<div class="service"><div class="service-icon"><i class="' + esc(s.icon) + '"></i></div>' +
      "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></div>";
  }).join("");

  // Compétences
  $("#skills-grid").innerHTML = D.skills.map(function (c, i) {
    return '<article class="card skill-card reveal spot" style="--d:' + (i % 3) + '">' +
      '<div class="skill-head"><h3><i class="' + esc(c.icon) + '"></i>' + esc(c.category) + "</h3>" +
      '<span class="skill-count">' + String(c.items.length).padStart(2, "0") + "</span></div>" +
      '<div class="skill-items">' + c.items.map(function (it) {
        return '<span class="skill-chip"><span class="ico">' + techIcon(it, 18) + "</span>" + esc(it.name) + "</span>";
      }).join("") + "</div></article>";
  }).join("");

  // Timeline
  function tags(list) {
    if (!list || !list.length) return "";
    return '<div class="tags">' + list.map(function (n) {
      return '<span class="tag">' + techIcon(findTech(n), 14) + esc(n) + "</span>";
    }).join("") + "</div>";
  }

  function byDateDesc(a, b) { return String(b.dateDebut).localeCompare(String(a.dateDebut)); }

  var exps = D.experiences.slice().sort(function (a, b) {
    return Number(b.enCours) - Number(a.enCours) || byDateDesc(a, b);
  });
  $("#timeline-experiences").innerHTML = exps.map(function (e) {
    var period = formatPeriod(e);
    return '<div class="tl-item">' +
      '<div class="tl-meta"><div class="tl-date">' + esc(period) + '</div><div class="tl-duration">' + esc(duration(e.dateDebut, e.dateFin, e.enCours)) + "</div></div>" +
      '<span class="tl-dot"></span>' +
      '<article class="card tl-card reveal spot"><div class="tl-top"><div>' +
      '<h3 class="tl-title">' + esc(e.poste) + "</h3>" +
      '<div class="tl-org"><span><i class="fa-solid fa-building"></i><strong>' + organization(e) + "</strong></span>" +
      (e.lieu ? '<span><i class="fa-solid fa-location-dot"></i>' + esc(e.lieu) + "</span>" : "") + "</div></div>" +
      (e.enCours ? '<span class="badge badge-live"><span class="pulse"></span>En poste</span>' : '<span class="badge"><i class="fa-solid fa-check"></i>Terminé</span>') +
      "</div>" +
      (e.description ? '<p class="tl-desc">' + esc(e.description) + "</p>" : "") +
      tags(e.competences) + "</article></div>";
  }).join("");

  var forms = D.formation.slice().sort(byDateDesc);
  $("#timeline-formation").innerHTML = forms.map(function (f) {
    var period = formatPeriod(f);
    return '<div class="tl-item">' +
      '<div class="tl-meta"><div class="tl-date">' + esc(period) + '</div><div class="tl-duration">' + (f.enCours ? "En cours" : (f.dateFin ? esc(duration(f.dateDebut, f.dateFin)) : "")) + "</div></div>" +
      '<span class="tl-dot"></span>' +
      '<article class="card tl-card reveal spot"><div class="tl-top"><div>' +
      '<h3 class="tl-title">' + esc(f.diplome) + "</h3>" +
      '<div class="tl-org"><span><i class="fa-solid fa-graduation-cap"></i><strong>' + esc(f.etablissement) + "</strong></span>" +
      '<span><i class="fa-solid fa-location-dot"></i>' + esc(f.lieu) + "</span></div></div>" +
      (f.enCours ? '<span class="badge badge-live"><span class="pulse"></span>En cours</span>' : '<span class="badge"><i class="fa-solid fa-check"></i>Validé</span>') +
      "</div>" +
      (f.description ? '<p class="tl-desc">' + esc(f.description) + "</p>" : "") +
      (f.mention ? '<div class="tl-mention"><i class="fa-solid fa-award"></i>' + esc(f.mention) + "</div>" : "") +
      "</article></div>";
  }).join("");

  $("#count-exp").textContent = exps.length;
  $("#count-form").textContent = forms.length;

  // Projets (vedettes d'abord, puis les plus récents)
  var projects = D.projects.map(function (p, i) {
    p._featured = p.featured === true || p.featured === "true";
    p._i = i;
    return p;
  }).sort(function (a, b) {
    if (a._featured !== b._featured) return a._featured ? -1 : 1;
    if (a.year && b.year && a.year !== b.year) return String(b.year).localeCompare(String(a.year));
    if (Boolean(a.year) !== Boolean(b.year)) return Number(Boolean(a.year)) - Number(Boolean(b.year));
    return a._i - b._i;
  });

  function projectHue(i) { return (i * 47 + 85) % 360; }

  function mediaHTML(p, idx, withLogos) {
    var hasImg = p.images && p.images.length;
    var logos = (p.stack || []).slice(0, 4).map(function (s) {
      var t = findTech(s);
      return "<span title=\"" + esc(s) + "\">" + (t ? techIcon(t, 18) : esc(s.charAt(0))) + "</span>";
    }).join("");
    return '<div class="project-media" style="--h:' + projectHue(idx) + '">' +
      (hasImg ? '<img class="cover" src="' + esc(p.images[0]) + '" alt="' + esc(p.title) + '" loading="lazy">'
              : '<div class="project-emoji"><span>' + esc(p.emoji || "🚀") + "</span></div>") +
      (withLogos ? '<span class="project-num">' + String(idx + 1).padStart(2, "0") + "</span>" +
        (p._featured ? '<span class="project-star"><i class="fa-solid fa-star"></i> À la une</span>' : "") +
        '<div class="project-logos">' + logos + "</div>" : "") +
      "</div>";
  }

  $("#projects-grid").innerHTML = projects.map(function (p, idx) {
    return '<article class="project spot reveal' + (p._featured ? " featured" : "") + '" tabindex="0" role="button" ' +
      'aria-label="Voir le projet ' + esc(p.title) + '" data-index="' + idx + '" data-stack="' + esc((p.stack || []).join("|").toLowerCase()) + '" style="--d:' + (idx % 3) + '">' +
      mediaHTML(p, idx, true) +
      '<div class="project-body">' +
      '<div class="project-meta"><span class="client">' + esc(p.client) + "</span><span>" + esc(p.year) + "</span></div>" +
      '<h3 class="project-title">' + esc(p.title) + "</h3>" +
      '<p class="project-desc">' + esc(p.description) + "</p>" +
      '<div class="project-more"><span>Voir le projet</span><span class="arrow"><i class="fa-solid fa-arrow-right"></i></span></div>' +
      "</div></article>";
  }).join("") || '<p class="empty">Aucun projet pour le moment.</p>';

  // Filtres
  var counts = {};
  projects.forEach(function (p) { (p.stack || []).forEach(function (s) { counts[s] = (counts[s] || 0) + 1; }); });
  var techs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });
  $("#filters").innerHTML =
    '<button class="filter active" data-filter="*">Tous <span class="n">' + projects.length + "</span></button>" +
    techs.map(function (t) {
      return '<button class="filter" data-filter="' + esc(t.toLowerCase()) + '">' + techIcon(findTech(t), 16) + esc(t) +
        ' <span class="n">' + counts[t] + "</span></button>";
    }).join("");

  // Contact
  var contactItems = [
    { icon: "fa-solid fa-envelope", label: "Email", value: P.email, href: "mailto:" + P.email, copy: P.email },
    { icon: "fa-solid fa-phone", label: "Téléphone", value: P.phone, href: "tel:" + P.phoneLink, copy: P.phone },
    { icon: "fa-brands fa-whatsapp", label: "WhatsApp", value: "Discutons directement", href: "https://wa.me/" + P.phoneLink.replace(/\D/g, ""), ext: true },
    { icon: "fa-solid fa-location-dot", label: "Localisation", value: P.address }
  ];
  $("#contact-cards").innerHTML = contactItems.map(function (c, i) {
    var tag = c.href ? "a" : "div";
    var attrs = c.href ? ' href="' + esc(c.href) + '"' + (c.ext ? ' target="_blank" rel="noopener"' : "") : "";
    var action = c.copy
      ? '<button class="contact-action" data-copy="' + esc(c.copy) + '" aria-label="Copier ' + esc(c.label) + '"><i class="fa-regular fa-copy"></i></button>'
      : (c.href ? '<span class="contact-action"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>' : "");
    return '<div class="card contact-item reveal spot" style="--d:' + i + '">' +
      "<" + tag + attrs + ' class="contact-icon"><i class="' + c.icon + '"></i></' + tag + ">" +
      "<" + tag + attrs + ' class="contact-info"><div class="contact-label">' + esc(c.label) + '</div><div class="contact-value">' + esc(c.value) + "</div></" + tag + ">" +
      action + "</div>";
  }).join("") +
    '<div class="socials-row reveal" style="--d:4">' + P.socials.map(function (s) {
      return '<a class="social magnetic" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '"><i class="' + esc(s.icon) + '"></i></a>';
    }).join("") + "</div>";

  $("#footer-socials").innerHTML = P.socials.map(function (s) {
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '"><i class="' + esc(s.icon) + '"></i></a>';
  }).join("");

  /* ---------------------------------------------- TITRES MOT PAR MOT */
  $$(".split").forEach(function (el) {
    var i = 0, out = "";
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      var isEm = node.nodeType === 1;
      var words = node.textContent.split(/\s+/).filter(Boolean);
      words.forEach(function (w) {
        var inner = isEm ? "<em>" + esc(w) + "</em>" : esc(w);
        out += '<span class="w"><span style="--i:' + i++ + '">' + inner + "</span></span> ";
      });
    });
    el.innerHTML = out.trim();
  });

  /* --------------------------------------------------- APPARITIONS */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add("in");
      revealObs.unobserve(el);
      // Une fois apparu, les effets de survol redeviennent rapides
      setTimeout(function () { el.classList.add("done"); }, 1400);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, .split").forEach(function (el) { revealObs.observe(el); });

  // Compteurs
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      countObs.unobserve(e.target);
      var el = e.target, to = +el.dataset.to, t0 = null, dur = 1600;
      if (reduceMotion) { el.textContent = to; return; }
      (function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min((ts - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  }, { threshold: 0.6 });

  /* ------------------------------------------------- PRÉCHARGEMENT */
  var pre = $("#preloader");
  function start() {
    document.body.classList.remove("is-loading");
    document.body.classList.add("loaded");
    setTimeout(function () { $$(".count-up").forEach(function (el) { countObs.observe(el); }); }, 600);
  }
  if (sessionStorage.getItem("mrt-visited") || reduceMotion) {
    pre.classList.add("hidden");
    requestAnimationFrame(start);
  } else {
    sessionStorage.setItem("mrt-visited", "1");
    document.body.classList.add("is-loading");
    var bar = $("#preloader-bar"), cnt = $("#preloader-count"), t0 = performance.now(), total = 1300;
    (function tick(now) {
      var k = Math.min((now - t0) / total, 1), v = Math.round(100 * (1 - Math.pow(1 - k, 3)));
      bar.style.width = v + "%";
      cnt.textContent = v;
      if (k < 1) return requestAnimationFrame(tick);
      setTimeout(function () {
        pre.classList.add("done");
        start();
        setTimeout(function () { pre.classList.add("hidden"); }, 1000);
      }, 150);
    })(t0);
  }

  /* ---------------------------------------------------- MOTS ROTATIFS */
  (function () {
    var el = $("#rotator .rotator-word"), i = 0;
    el.textContent = P.roles[0];
    if (reduceMotion || P.roles.length < 2) return;
    setInterval(function () {
      el.classList.remove("in");
      el.classList.add("out");
      setTimeout(function () {
        i = (i + 1) % P.roles.length;
        el.textContent = P.roles[i];
        el.classList.remove("out");
        el.classList.add("in");
      }, 420);
    }, 2800);
  })();

  /* ------------------------------------------------------ HEURE LOCALE */
  (function () {
    var el = $("#local-time");
    function upd() {
      try {
        el.textContent = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: P.timezone }).format(new Date());
      } catch (e) { el.textContent = ""; }
    }
    upd();
    setInterval(upd, 15000);
  })();

  /* -------------------------------------------------------------- THÈME */
  $("#theme-toggle").addEventListener("click", function () {
    var root = document.documentElement;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    function apply() {
      root.setAttribute("data-theme", next);
      localStorage.setItem("mrt-theme", next);
      $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#09090b" : "#f6f4ee");
    }
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
    else apply();
  });

  /* --------------------------------------------- DÉFILEMENT & NAVIGATION */
  var header = $("#header"), progress = $("#scroll-progress");
  var sections = ["accueil", "apropos", "competences", "parcours", "projets", "contact"].map(function (id) { return document.getElementById(id); });
  var dockMap = { competences: "apropos" };
  var lastY = window.scrollY, activeId = "";

  function moveIndicator() {
    var ind = $("#nav-indicator"), a = $('.nav a[data-nav="' + activeId + '"]');
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1;
    ind.style.width = a.offsetWidth + "px";
    ind.style.transform = "translateX(" + a.offsetLeft + "px)";
  }

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    $$(".nav a").forEach(function (a) { a.classList.toggle("active", a.dataset.nav === id); });
    var dockId = dockMap[id] || id;
    $$(".dock a").forEach(function (a) { a.classList.toggle("active", a.dataset.nav === dockId); });
    moveIndicator();
  }

  function updateTimeline() {
    var tl = $(".timeline.active");
    if (!tl) return;
    var r = tl.getBoundingClientRect(), line = window.innerHeight * 0.6;
    var k = Math.max(0, Math.min(1, (line - r.top) / r.height));
    tl.style.setProperty("--progress", k.toFixed(4));
    $$(".tl-item", tl).forEach(function (it) {
      it.classList.toggle("in", it.getBoundingClientRect().top + 30 < line);
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
      header.classList.toggle("scrolled", y > 20);
      header.classList.toggle("hide", y > 500 && y > lastY + 4 && !document.body.classList.contains("modal-open"));
      if (y < lastY - 4) header.classList.remove("hide");
      lastY = y;

      var pos = y + window.innerHeight * 0.35, cur = "accueil";
      sections.forEach(function (s) { if (s && s.offsetTop <= pos) cur = s.id; });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
      updateTimeline();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { moveIndicator(); moveSegment(); onScroll(); });
  onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveIndicator(); moveSegment(); });

  /* ---------------------------------------------- ONGLETS DU PARCOURS */
  function moveSegment() {
    var btn = $("#parcours-tabs button.active"), bg = $("#parcours-tabs .segmented-bg");
    if (!btn) return;
    bg.style.width = btn.offsetWidth + "px";
    bg.style.transform = "translateX(" + (btn.offsetLeft) + "px)";
  }
  $$("#parcours-tabs button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$("#parcours-tabs button").forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      $$(".timeline").forEach(function (t) { t.classList.toggle("active", t.id === "timeline-" + btn.dataset.tab); });
      $$(".timeline.active .reveal").forEach(function (el) { el.classList.add("in"); });
      moveSegment();
      updateTimeline();
    });
  });
  moveSegment();

  /* ------------------------------------------------- FILTRE PROJETS */
  $("#filters").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    $$(".filter").forEach(function (b) { b.classList.toggle("active", b === btn); });
    var f = btn.dataset.filter, n = 0;
    $$(".project").forEach(function (card) {
      var show = f === "*" || card.dataset.stack.split("|").indexOf(f) > -1;
      card.classList.toggle("is-hidden", !show);
      card.classList.remove("pop");
      if (show) {
        card.classList.add("in");
        card.style.setProperty("--i", n++);
        void card.offsetWidth;
        card.classList.add("pop");
      }
    });
  });

  /* ------------------------------------------------- MODALE PROJET */
  var modal = $("#project-modal"), lastFocus = null, gal = { i: 0, n: 0 };

  function openProject(idx) {
    var p = projects[idx];
    if (!p) return;
    var imgs = p.images || [];
    gal = { i: 0, n: imgs.length };

    $("#modal-media").innerHTML = imgs.length
      ? '<div class="gallery" id="gallery">' + imgs.map(function (src) { return '<img src="' + esc(src) + '" alt="' + esc(p.title) + '">'; }).join("") + "</div>" +
        (imgs.length > 1
          ? '<button class="gallery-btn prev" data-g="-1" aria-label="Image précédente"><i class="fa-solid fa-chevron-left"></i></button>' +
            '<button class="gallery-btn next" data-g="1" aria-label="Image suivante"><i class="fa-solid fa-chevron-right"></i></button>' +
            '<div class="gallery-dots">' + imgs.map(function (_, i) { return '<button data-gi="' + i + '" class="' + (i ? "" : "active") + '" aria-label="Image ' + (i + 1) + '"></button>'; }).join("") + "</div>"
          : "")
      : mediaHTML(p, idx, false);

    var links = "";
    if (p.live) links += '<a class="btn btn-primary" href="' + esc(p.live) + '" target="_blank" rel="noopener"><span>Voir en ligne</span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>';
    if (p.github) links += '<a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i><span>Code source</span></a>';

    $("#modal-body").innerHTML =
      '<div class="project-meta"><span class="client">' + esc(p.client) + "</span><span>" + esc(p.year) + "</span></div>" +
      '<h3 id="modal-title">' + esc(p.title) + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="modal-section"><h4>Technologies</h4>' + tags(p.stack).replace('class="tags"', 'class="tags" style="margin:0"') + "</div>" +
      (links ? '<div class="modal-links">' + links + "</div>"
             : '<p class="modal-note"><i class="fa-solid fa-lock"></i><span>' +
               (/^projet/i.test(p.client || "") ? esc(p.client) : "Projet réalisé pour " + esc(p.client)) +
               " — code source privé. Démonstration sur demande.</span></p>") +
      '<div class="modal-links"><a class="btn btn-ghost btn-sm" href="#contact" data-close><span>Un projet similaire ? Contactez-moi</span><i class="fa-solid fa-arrow-right"></i></a></div>';

    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    $(".modal-panel").scrollTop = 0;
    setTimeout(function () { $(".modal-close").focus(); }, 50);
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function goGallery(i) {
    if (gal.n < 2) return;
    gal.i = (i + gal.n) % gal.n;
    $("#gallery").style.transform = "translateX(-" + gal.i * 100 + "%)";
    $$(".gallery-dots button").forEach(function (b, k) { b.classList.toggle("active", k === gal.i); });
  }

  $("#projects-grid").addEventListener("click", function (e) {
    var card = e.target.closest(".project");
    if (card) openProject(+card.dataset.index);
  });
  $("#projects-grid").addEventListener("keydown", function (e) {
    var card = e.target.closest(".project");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(+card.dataset.index); }
  });
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
    var g = e.target.closest("[data-g]");
    if (g) goGallery(gal.i + +g.dataset.g);
    var gi = e.target.closest("[data-gi]");
    if (gi) goGallery(+gi.dataset.gi);
  });
  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") goGallery(gal.i + 1);
    if (e.key === "ArrowLeft") goGallery(gal.i - 1);
  });

  // Balayage tactile : galerie (gauche/droite) et fermeture (vers le bas)
  (function () {
    var sx = 0, sy = 0, panel = $(".modal-panel");
    panel.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && e.target.closest(".modal-media")) goGallery(gal.i + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx) && panel.scrollTop <= 0) closeModal();
    }, { passive: true });
  })();

  /* ------------------------------------------------- COPIER CONTACT */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    e.preventDefault();
    var txt = b.dataset.copy;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
      .then(function () { toast("Copié : " + txt); })
      .catch(function () { toast(txt, "fa-solid fa-circle-info"); });
  });

  /* --------------------------------------------- FORMULAIRE CONTACT */
  (function () {
    var form = $("#contact-form"), status = $("#form-status");
    var queue = [], sending = false;
    var fields = { nom: $("#f-name"), email: $("#f-email"), sujet: $("#f-subject"), message: $("#f-message") };

    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener("input", function () { fields[k].parentNode.classList.remove("error"); });
    });

    function fail(el, msg) {
      el.parentNode.classList.remove("error");
      void el.offsetWidth;
      el.parentNode.classList.add("error");
      status.textContent = msg;
      status.className = "form-status err";
      el.focus();
    }

    async function sendQueuedMessages() {
      if (sending) return;
      sending = true;
      var failed = [];

      try {
        while (queue.length) {
          var v = queue.shift();
          try {
            var response = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(P.email), {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({
                nom: v.nom,
                email: v.email,
                sujet: v.sujet || "Message depuis le portfolio",
                message: v.message,
                _subject: "Portfolio — " + (v.sujet || "Nouveau message")
              })
            });
            var result = await response.json();
            if (!response.ok || (result.success !== true && result.success !== "true")) {
              throw new Error("Échec de l’envoi.");
            }
          } catch (error) {
            failed.push(v);
          }
        }

        if (failed.length) {
          var keys = Object.keys(fields);
          if (keys.every(function (key) { return !fields[key].value; })) {
            keys.forEach(function (key) { fields[key].value = failed[0][key]; });
          }
          status.textContent = failed.length + " message(s) sans confirmation d’envoi. Vous pouvez me joindre à " + P.email + ".";
          status.className = "form-status err";
        } else {
          status.textContent = "Envoi confirmé. Merci pour votre message.";
          status.className = "form-status ok";
        }
      } finally {
        sending = false;
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = {};
      Object.keys(fields).forEach(function (k) { v[k] = fields[k].value.trim(); });
      if (!v.nom) return fail(fields.nom, "Veuillez indiquer votre nom.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return fail(fields.email, "Veuillez entrer une adresse email valide.");
      if (!v.message) return fail(fields.message, "Veuillez écrire votre message.");

      queue.push(v);
      form.reset();
      status.textContent = "Message mis en file d’attente. Laissez cet onglet ouvert jusqu’à la confirmation.";
      status.className = "form-status";
      sendQueuedMessages();
    });
  })();

  /* ------------------------------------------- EFFETS SOURIS (desktop) */
  if (finePointer && !reduceMotion) {
    // Curseur
    var dot = $("#cursor-dot"), ring = $("#cursor-ring"), mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", function (e) {
      ring.classList.toggle("hover", !!e.target.closest("a, button, .project, input, textarea, [data-copy]"));
    });

    // Projecteur sur les cartes
    document.addEventListener("pointermove", function (e) {
      var c = e.target.closest(".spot");
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    });

    // Boutons magnétiques
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = "translate(" + x + "px," + y + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });

    // Inclinaison 3D des cartes projet
    $$(".project").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateX(" + (-py * 5) + "deg) rotateY(" + (px * 5) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });

    // Parallaxe de l'accueil
    var hero = $(".hero"), layers = $$("[data-depth]", hero);
    hero.addEventListener("mousemove", function (e) {
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      layers.forEach(function (l) {
        var d = +l.dataset.depth * 14;
        l.style.transform = "translate(" + (-x * d) + "px," + (-y * d) + "px)";
      });
    });
    hero.addEventListener("mouseleave", function () { layers.forEach(function (l) { l.style.transform = ""; }); });
  }
})();
