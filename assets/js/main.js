(function () {
  "use strict";
  var data = window.PORTFOLIO;
  var content = document.getElementById("content");
  var chips = document.getElementById("chips");
  var nav = document.getElementById("topnav");
  var search = document.getElementById("search");
  var empty = document.getElementById("empty");
  var active = "all";

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  // Stats
  var s = data.stats;
  document.getElementById("stats").append(
    stat(s.projects, "projects"), stat(s.live, "live demos"), stat(s.categories, "categories")
  );
  function stat(n, label) { return el("div", { class: "stat" }, [el("b", { text: String(n) }), el("span", { text: label })]); }

  // Chips + nav
  chips.appendChild(chip("all", "All", s.projects));
  data.categories.forEach(function (c) {
    var count = c.groups.reduce(function (a, g) { return a + g.projects.length; }, 0);
    chips.appendChild(chip(c.id, c.icon + " " + c.title, count));
    nav.appendChild(el("a", { href: "#" + c.id, text: c.title }));
  });
  function chip(id, label, count) {
    var b = el("button", { class: "chip", type: "button", role: "tab", "data-id": id, "aria-selected": id === "all" ? "true" : "false" });
    b.textContent = label;
    b.appendChild(el("small", { text: count }));
    b.addEventListener("click", function () { active = id; render(); });
    return b;
  }

  // Lazy-load live previews when a card scrolls near the viewport.
  // While a nav jump is scrolling, nothing loads: a preview that calls focus() on load
  // (e.g. Random Choice Picker) would otherwise pull the page to itself mid-jump.
  var jumping = false, jumpTimer = null;
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || jumping) return;
      var box = e.target;
      io.unobserve(box);
      // sandbox without allow-modals: previews can run scripts but cannot open alert/prompt dialogs.
      // inert: a preview that calls focus() on load (e.g. Random Choice Picker) can't pull the page's scroll to itself.
      var f = el("iframe", { src: box.dataset.src, title: box.dataset.title + " preview", loading: "lazy", tabindex: "-1", "aria-hidden": "true", scrolling: "no", sandbox: "allow-scripts allow-same-origin", inert: "" });
      box.appendChild(f);
      fit(box);
    });
  }, { rootMargin: "300px" }) : null;

  function fit(box) {
    var f = box.querySelector("iframe");
    if (f) f.style.transform = "scale(" + box.clientWidth / 1280 + ")";
  }
  window.addEventListener("resize", function () { document.querySelectorAll(".preview").forEach(fit); });

  function card(p, groupTitle, big) {
    var preview;
    if (p.live) {
      preview = el("a", { class: "preview", href: p.url, target: "_blank", rel: "noopener", "aria-label": "Open " + p.title, "data-src": p.url, "data-title": p.title });
      if (io) io.observe(preview); else preview.appendChild(el("iframe", { src: p.url, tabindex: "-1", "aria-hidden": "true", sandbox: "allow-scripts allow-same-origin", inert: "" }));
    } else {
      preview = el("a", { class: "preview", href: p.code, target: "_blank", rel: "noopener", "aria-label": "View code for " + p.title }, [
        el("div", { class: "ph", html: "" }, [document.createTextNode(p.title), el("small", { text: "Source code · needs a build step" })])
      ]);
    }
    preview.appendChild(el("span", { class: "badge", text: p.live ? "Live" : "Code" }));
    if (p.featured && !big) preview.appendChild(el("span", { class: "badge star", text: "★ Featured" }));
    else if (p.client) preview.appendChild(el("span", { class: "badge client", text: "Client work" }));

    var tags = el("div", { class: "tags" }, p.tags.map(function (t) { return el("span", { class: "tag", text: t }); }));
    var actions = el("div", { class: "actions" }, [
      p.live ? el("a", { class: "live", href: p.url, target: "_blank", rel: "noopener", text: "Live demo" }) : null,
      el("a", { href: p.code, target: "_blank", rel: "noopener", text: "Code" })
    ]);
    var c = el("article", { class: "card" }, [preview, el("div", { class: "body" }, [big ? el("small", { class: "from", text: p.group }) : null, el("h4", { text: p.title }), el("p", { text: big ? p.pitch : p.desc }), tags]), actions]);
    if (big) c.classList.add("card-big");
    c.dataset.search = (p.title + " " + p.desc + " " + p.tags.join(" ") + " " + groupTitle).toLowerCase();
    return c;
  }

  // Featured row: shown first, only under "All"; search still filters it.
  if (data.featured && data.featured.length) {
    nav.insertBefore(el("a", { href: "#featured", text: "Featured" }), nav.firstChild);
    content.appendChild(el("section", { class: "category featured", id: "featured", "data-cat": "featured" }, [
      el("header", null, [el("h2", { text: "⭐ Featured" }), el("span", { class: "count", text: data.featured.length + " projects" })]),
      el("p", { text: "The projects I'd show first." }),
      el("div", { class: "group" }, [el("div", { class: "grid grid-big" }, data.featured.map(function (p) { return card(p, p.group, true); }))])
    ]));
  }

  // Build all sections once
  data.categories.forEach(function (c) {
    var count = c.groups.reduce(function (a, g) { return a + g.projects.length; }, 0);
    var sec = el("section", { class: "category", id: c.id, "data-cat": c.id }, [
      el("header", null, [el("h2", { text: c.icon + " " + c.title }), el("span", { class: "count", text: count + " projects" })]),
      el("p", { text: c.blurb })
    ]);
    c.groups.forEach(function (g) {
      var head = el("div", { class: "group-head" }, [el("h3", { text: g.title }), el("p", { text: g.blurb })]);
      if (g.galleryUrl) head.appendChild(el("a", { href: g.galleryUrl, target: "_blank", rel: "noopener", text: "Open gallery →" }));
      var grid = el("div", { class: "grid" }, g.projects.map(function (p) { return card(p, g.title); }));
      var grp = el("div", { class: "group", id: g.id }, [head, grid]);
      if (c.groups.length === 1 && g.title === c.title) head.remove();
      sec.appendChild(grp);
    });
    content.appendChild(sec);
  });

  function render() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    chips.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.id === active ? "true" : "false"); });
    document.querySelectorAll(".category").forEach(function (sec) {
      var catOn = active === "all" || sec.dataset.cat === active;
      if (sec.dataset.cat === "featured") catOn = active === "all";
      var secShown = 0;
      sec.querySelectorAll(".group").forEach(function (grp) {
        var n = 0;
        grp.querySelectorAll(".card").forEach(function (cd) {
          var on = catOn && (!q || cd.dataset.search.indexOf(q) !== -1);
          cd.hidden = !on;
          if (on) n++;
        });
        grp.hidden = n === 0;
        secShown += n;
      });
      sec.hidden = secShown === 0;
      shown += secShown;
    });
    empty.hidden = shown !== 0;
    document.querySelectorAll(".preview").forEach(fit);
  }
  search.addEventListener("input", render);

  // Top nav: a section hidden by the current filter or search can't be scrolled to,
  // so show everything again first, then jump to the section.
  function goTo(id, smooth) {
    var sec = document.getElementById(id);
    if (!sec) return;
    if (sec.hidden) {
      active = "all";
      search.value = "";
      render();
    }
    jumping = true;
    sec.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    if ("onscrollend" in window) window.addEventListener("scrollend", jumpDone);
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(jumpDone, smooth ? 1500 : 150);
  }
  function jumpDone() {
    window.removeEventListener("scrollend", jumpDone);
    clearTimeout(jumpTimer);
    if (!jumping) return;
    jumping = false;
    // Re-observe previews that haven't loaded, so the ones now on screen load.
    if (io) document.querySelectorAll(".preview[data-src]").forEach(function (p) {
      if (!p.querySelector("iframe")) { io.unobserve(p); io.observe(p); }
    });
  }
  nav.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']");
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute("href").slice(1);
    goTo(id, true);
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  });
  // Sections are built by this script, so a #section link opened from outside needs a nudge.
  if (location.hash.length > 1) {
    var start = decodeURIComponent(location.hash.slice(1));
    requestAnimationFrame(function () { goTo(start, false); });
  }

  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", function () {
    var root = document.documentElement;
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("fp-theme", next);
  });
})();
