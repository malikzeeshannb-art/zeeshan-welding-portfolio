/* =====================================================================
   CERTIFICATES PAGE (certificates.html)  |  certificates.js
   Reads the list in js/certificates-data.js and builds the card grid + viewer.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- theme toggle (same as the other pages) ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
    try { localStorage.setItem("theme", theme); } catch (e) { /* ignore */ }
  }
  setTheme(root.getAttribute("data-theme") || "dark");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  /* ---------- helpers ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function t(key, vars) { return (window.I18N && I18N.t) ? I18N.t(key, vars) : key; }
  function tn(key, n) { return (window.I18N && I18N.tn) ? I18N.tn(key, n) : String(n); }

  var DIR = "assets/certificates/";
  var EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];   // GitHub Pages is case-sensitive

  var grid = document.getElementById("mediaGrid");
  var countLine = document.getElementById("countLine");
  var list = (typeof CERTIFICATES !== "undefined") ? CERTIFICATES : [];
  var lastFocus = null;

  function isPdf(item) { return /\.pdf$/i.test(item.src || ""); }

  // every path to try for one picture (explicit src/thumb first, else file name + each extension)
  function candidates(item, useThumb) {
    var out = [];
    if (useThumb && item.thumb) out.push(item.thumb);
    if (item.src) out.push(item.src);
    else if (item.file) EXTS.forEach(function (x) { out.push(DIR + item.file + "." + x); });
    return out;
  }
  // set img.src to the first path that exists; item._url remembers the winner
  function load(img, item, useThumb, onFail) {
    var paths = item._url ? [item._url] : candidates(item, useThumb), i = 0;
    img.onload = function () { if (!item._url) item._url = img.currentSrc || img.src; };
    img.onerror = function () {
      i++;
      if (i < paths.length) img.src = paths[i];
      else { img.onerror = null; if (onFail) onFail(); }
    };
    img.src = paths[0];
  }

  if (!list.length) {
    var box = el("div", "empty-state");
    box.appendChild(el("i", "fa-solid fa-certificate"));
    var msg = el("p"); msg.setAttribute("data-i18n", "certs.empty"); msg.textContent = t("certs.empty");
    box.appendChild(msg);
    grid.appendChild(box);
    return;
  }

  /* ---------- viewer (full-screen, pictures only) ---------- */
  var viewable = list.filter(function (it) { return !isPdf(it); });
  var vbox = el("div", "lightbox");
  vbox.setAttribute("role", "dialog");
  vbox.setAttribute("aria-modal", "true");
  var bigImg = el("img", "lightbox__img");
  var cap = el("p", "lightbox__caption");
  var full = el("a", "text-link certs-full");
  full.target = "_blank"; full.rel = "noopener";
  var btnClose = el("button", "lightbox__btn lightbox__close");
  btnClose.type = "button"; btnClose.appendChild(el("i", "fa-solid fa-xmark"));
  var btnPrev = el("button", "lightbox__btn lightbox__prev");
  btnPrev.type = "button"; btnPrev.appendChild(el("i", "fa-solid fa-chevron-left"));
  var btnNext = el("button", "lightbox__btn lightbox__next");
  btnNext.type = "button"; btnNext.appendChild(el("i", "fa-solid fa-chevron-right"));
  vbox.appendChild(bigImg); vbox.appendChild(cap); vbox.appendChild(full);
  vbox.appendChild(btnClose);
  if (viewable.length > 1) { vbox.appendChild(btnPrev); vbox.appendChild(btnNext); }
  document.body.appendChild(vbox);

  var index = 0;
  function show(i) {
    index = (i + viewable.length) % viewable.length;
    var it = viewable[index];
    bigImg.alt = it.title || "";
    load(bigImg, it, false);
    cap.textContent = (it.title || "") + (it.issuer ? " - " + it.issuer : "") + (it.date ? " (" + it.date + ")" : "");
    full.href = it._url || candidates(it, false)[0];
    bigImg.addEventListener("load", function () { full.href = it._url || bigImg.src; }, { once: true });
  }
  function open(it) {
    lastFocus = document.activeElement;
    show(viewable.indexOf(it));
    vbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }
  function close() {
    vbox.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () { show(index - 1); });
  btnNext.addEventListener("click", function () { show(index + 1); });
  vbox.addEventListener("click", function (e) { if (e.target === vbox) close(); });
  document.addEventListener("keydown", function (e) {
    if (!vbox.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (viewable.length > 1 && e.key === "ArrowLeft") show(index - 1);
    if (viewable.length > 1 && e.key === "ArrowRight") show(index + 1);
  });

  /* ---------- cards ---------- */
  var tiles = [];
  list.forEach(function (item) {
    var pdf = isPdf(item);
    var tile = pdf ? el("a", "ctile") : el("button", "ctile");
    if (pdf) { tile.href = item.src; tile.target = "_blank"; tile.rel = "noopener"; }
    else tile.type = "button";

    var media = el("span", "ctile__media");
    if (pdf) {
      media.appendChild(el("i", "fa-solid fa-file-pdf ctile__pdf"));
    } else {
      var img = el("img");
      img.alt = item.title || "";
      img.loading = "lazy";
      load(img, item, true, function () {            // file not found: show a plain icon
        img.remove();
        media.appendChild(el("i", "fa-solid fa-certificate ctile__pdf"));
      });
      media.appendChild(img);
    }
    tile.appendChild(media);

    var body = el("span", "ctile__body");
    body.appendChild(el("strong", "ctile__title", item.title || ""));
    var meta = [item.issuer, item.date].filter(Boolean).join(" · ");
    if (meta) body.appendChild(el("small", "ctile__meta", meta));
    tile.appendChild(body);

    if (!pdf) tile.addEventListener("click", function () { open(item); });
    grid.appendChild(tile);
    tiles.push({ node: tile, item: item });
  });

  /* ---------- texts that depend on the language ---------- */
  function labels() {
    countLine.textContent = tn("certs.count", list.length);
    vbox.setAttribute("aria-label", t("certs.viewerAria"));
    btnClose.setAttribute("aria-label", t("certs.close"));
    btnPrev.setAttribute("aria-label", t("certs.prev"));
    btnNext.setAttribute("aria-label", t("certs.next"));
    full.textContent = t("certs.openFull");
    tiles.forEach(function (o) {
      o.node.setAttribute("aria-label", t("certs.openItem", { title: o.item.title || "" }));
    });
  }
  labels();
  document.addEventListener("i18n:change", labels);
})();

/* ---------- 11. UI SOUND EFFECTS ----------
   One click listener for the whole page (it also catches buttons that are
   created later, like the photo lightbox). Sound files live in assets/sounds/.
   NOTE: this same block is at the end of js/script.js (index.html) and at the
   end of js/gallery.js (photos.html + videos.html). Keep both copies identical.

   - Only ONE sound plays at a time: a new click stops the previous sound, and
     clicking the same thing quickly just restarts its sound (no stacking).
   - If a sound file is missing or the browser blocks audio, nothing happens
     (no errors, the page works as normal).
   - A link that opens another page in the SAME tab (.gcard, the Back button,
     "View my certificate") waits a moment so you can hear the sound before the
     next page loads. Set NAV_WAIT_MS to 0 to turn that wait off. */
(function () {
  "use strict";

  var BASE = "assets/sounds/";
  var VOLUME = 1;          // 0 = silent ... 1 = full volume
  var NAV_WAIT_MS = 350;   // longest wait before a same-tab link opens (0 = never wait)

  // the first path that exists is used; the others are only a fallback
  var FILES = {
    click:   [BASE + "click-specfic/click-sound.mp3", BASE + "click-sound.mp3"],
    launch:  [BASE + "page-launcher.mp3"],
    back:    [BASE + "back.mp3"],
    open:    [BASE + "open.mp3"],
    opening: [BASE + "opning.mp3"],
    copied:  [BASE + "coppied.mp3"]
  };

  // Which click plays which sound. The FIRST matching line wins, so one click = one sound.
  var RULES = [
    { sound: "back",  sel: ".lightbox__btn, .btn" },
    { sound: "click", sel: "#langList, .ctile, .certs-full" },
    { sound: "open",  sel: ".lang-menu, .theme-toggle" }
  ];

  var sounds = {}, current = null, navigating = false;

  function create(name) {
    var s = { srcs: FILES[name], i: 0, dead: false, el: new Audio() };
    function load() {
      if (s.i >= s.srcs.length) { s.dead = true; return; }
      s.el.src = s.srcs[s.i];
    }
    s.el.preload = "auto";
    s.el.volume = VOLUME;
    s.el.addEventListener("error", function () { s.i++; load(); });   // missing file -> try the next path
    load();
    return s;
  }
  function get(name) { return sounds[name] || (sounds[name] = create(name)); }

  // start downloading the sounds on the first touch / key press (also unlocks audio on phones)
  var warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    RULES.forEach(function (r) { get(r.sound); });
  }
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, warm, { passive: true });
  });

  // resolves true if the sound started, false if it could not play
  function play(s) {
    if (current && current !== s) {                 // stop the previous sound: no overlapping
      try { current.el.pause(); current.el.currentTime = 0; } catch (e) { /* not loaded yet */ }
    }
    current = s;
    try { s.el.currentTime = 0; } catch (e) { /* not loaded yet */ }
    var p;
    try { p = s.el.play(); } catch (e) { return Promise.resolve(false); }
    return (p && p.then) ? p.then(function () { return true; }, function () { return false; }) : Promise.resolve(true);
  }

  // true when this click would load another page in the same tab
  function leavesPage(a, e) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return false;
    if (a.hasAttribute("download")) return false;
    if (a.target && a.target !== "_self") return false;
    if ((a.getAttribute("href") || "").charAt(0) === "#") return false;     // scroll inside the page
    return /^(https?|file):$/.test(a.protocol);                              // mailto: / tel: stay on the page
  }

  function react(name, target, e) {
    var s = get(name);
    if (s.dead) return;
    var link = NAV_WAIT_MS > 0 ? target.closest("a[href]") : null;
    if (link && leavesPage(link, e)) {
      e.preventDefault();                           // let the sound start, then open the page
      navigating = true;
      var href = link.href, done = false;
      var go = function () { if (done) return; done = true; window.location.href = href; };
      play(s).then(function (ok) { if (!ok) go(); });
      s.el.addEventListener("ended", go, { once: true });
      setTimeout(go, NAV_WAIT_MS);
      return;
    }
    play(s);
  }

  // capture phase: still works for buttons that stop the click from bubbling (language menu, CV menu)
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (navigating || !t || !t.closest) return;
    for (var i = 0; i < RULES.length; i++) {
      if (t.closest(RULES[i].sel)) { react(RULES[i].sound, t, e); return; }
    }
  }, true);

  // coming back with the browser Back button: allow clicks again
  window.addEventListener("pageshow", function () { navigating = false; });
})();
