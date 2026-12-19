/* ==========================================================
   Copy2Bot — script.js
   Edit CONFIG below to switch on app-store links, WhatsApp, login URL
   and verified client stories. Anything left empty stays hidden.
   (Instagram, Facebook, YouTube and Telegram links are in index.html.)
   ========================================================== */
(function () {
  "use strict";

  var CONFIG = {
    supportEmail: "support@copy2bot.com",
    loginUrl: "",            // e.g. "https://app.copy2bot.com/login" — leave "" to scroll to the sign-up form
    whatsapp: "",            // full number with country code, digits only, e.g. "919XXXXXXXXX"
    apps: { googlePlay: "", appStore: "" },
    // Only add real, consenting clients. { name, country, text, photo, rating }  (rating only when verified)
    stories: []
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header: scrolled state ---- */
  var header = $(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var btn = $("#menuBtn"), menu = $("#mobileMenu");
  function setMenu(open) {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 980) setMenu(false); });

  /* ---- Active nav link ---- */
  var navLinks = $$(".nav-links a");
  var map = {};
  navLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  // Sections without their own nav item highlight the nearest relevant one
  var alias = { backtest: "ai-robot", "how-it-works": "brokers", stories: "affiliate", join: "support" };
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var key = alias[en.target.id] || en.target.id;
        navLinks.forEach(function (a) { a.classList.remove("active"); });
        if (map[key]) map[key].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---- Scroll reveal ---- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Gold chart (TradingView), loaded when scrolled near ---- */
  var chart = $("#goldChart");
  function loadChart() {
    if (!chart || chart.dataset.loaded) return;
    chart.dataset.loaded = "1";
    var wrap = document.createElement("div");
    wrap.className = "tradingview-widget-container";
    var inner = document.createElement("div");
    inner.className = "tradingview-widget-container__widget";
    wrap.appendChild(inner);
    var s = document.createElement("script");
    s.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    s.async = true;
    s.text = JSON.stringify({
      symbols: [["Gold", "OANDA:XAUUSD|1M"]],
      chartOnly: false, width: "100%", height: "100%", locale: "en", colorTheme: "dark",
      autosize: true, showVolume: false, hideDateRanges: false, scalePosition: "right",
      scaleMode: "Normal", fontFamily: "DM Sans, sans-serif", fontSize: "10", noTimeScale: false,
      valuesTracking: "1", changeMode: "price-and-percent", chartType: "area", backgroundColor: "rgba(0,0,0,0)",
      lineWidth: 2, lineType: 0, dateRanges: ["1d|1", "1m|30", "3m|60", "12m|1D", "all|1M"]
    });
    wrap.appendChild(s);
    chart.appendChild(wrap);
  }
  if (chart) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, o) {
        if (en[0].isIntersecting) { loadChart(); o.disconnect(); }
      }, { rootMargin: "300px" }).observe(chart);
    } else { loadChart(); }
  }

  /* ---- Config-driven elements ---- */
  $$("[data-login]").forEach(function (a) {
    if (CONFIG.loginUrl) { a.href = CONFIG.loginUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });

  if (CONFIG.whatsapp) {
    var wa = "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "");
    ["#waLink", "#waFloat"].forEach(function (id) { var el = $(id); if (el) el.href = wa; });
    $("#waItem").hidden = false;
    $("#waFloat").hidden = false;
  }

  var stores = $("#storeLinks");
  if (CONFIG.apps.googlePlay || CONFIG.apps.appStore) { stores.innerHTML = ""; }
  [["googlePlay", "Get it on Google Play"], ["appStore", "Download on the App Store"]].forEach(function (p) {
    if (!CONFIG.apps[p[0]]) return;
    var a = document.createElement("a");
    a.className = "store-link"; a.href = CONFIG.apps[p[0]]; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = p[1]; stores.appendChild(a);
  });

  /* ---- Verified stories (rendered safely with textContent) ---- */
  if (CONFIG.stories.length) {
    var grid = $("#storyGrid");
    CONFIG.stories.forEach(function (s) {
      var card = document.createElement("article");
      card.className = "card story-card";
      if (s.rating) { var st = document.createElement("div"); st.className = "stars"; st.textContent = "★".repeat(Math.min(5, s.rating)); card.appendChild(st); }
      var p = document.createElement("p"); p.textContent = "“" + s.text + "”"; card.appendChild(p);
      var who = document.createElement("div"); who.className = "who";
      if (s.photo) { var im = document.createElement("img"); im.src = s.photo; im.alt = s.name; im.width = 46; im.height = 46; who.appendChild(im); }
      var d = document.createElement("div");
      var n = document.createElement("strong"); n.textContent = s.name;
      var c = document.createElement("small"); c.textContent = s.country;
      d.appendChild(n); d.appendChild(c); who.appendChild(d); card.appendChild(who);
      grid.appendChild(card);
    });
    grid.hidden = false;
    $("#storyNote").hidden = true;
  }

  /* ---- Contact form: validate, then open the visitor's email app ---- */
  var form = $("#contactForm"), msg = $("#formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return $("#" + id).value.trim(); };
    msg.className = "form-msg";
    if (!v("fname") || !v("lname")) { msg.textContent = "Please enter your first and last name."; msg.classList.add("err"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) { msg.textContent = "Please enter a valid email address."; msg.classList.add("err"); return; }
    var body = "Name: " + v("fname") + " " + v("lname") +
      "\nEmail: " + v("email") + "\nPhone: " + (v("phone") || "-") +
      "\nInterested in: " + v("interest") + "\n\n" + v("message");
    var subject = "Copy2Bot enquiry: " + v("interest");
    window.location.href = "mailto:" + CONFIG.supportEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    msg.textContent = "Opening your email app. If nothing opens, email " + CONFIG.supportEmail + " directly.";
    msg.classList.add("ok");
  });

  /* ---- 3D: tilt showpieces + hero depth (fine pointers, motion allowed) ---- */
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduceMotion) {
    $$(".tilt").forEach(function (el) {
      var glare = document.createElement("span");
      glare.className = "glare"; glare.setAttribute("aria-hidden", "true");
      el.appendChild(glare);
      var raf = 0;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.style.transform = "rotateY(" + ((x - .5) * 9).toFixed(2) + "deg) rotateX(" + ((.5 - y) * 7).toFixed(2) + "deg) scale3d(1.015,1.015,1.015)";
          el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
          el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
        });
      });
      el.addEventListener("pointerleave", function () { cancelAnimationFrame(raf); el.style.transform = ""; });
    });
  }

  var hero = $("#home"), stage = $("#heroStage");
  if (hero && stage && !reduceMotion) {
    var robot = $(".hero-art", stage), hraf = 0;
    if (finePointer) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        cancelAnimationFrame(hraf);
        hraf = requestAnimationFrame(function () {
          stage.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
          stage.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
        });
      });
      hero.addEventListener("pointerleave", function () {
        stage.style.setProperty("--ry", "0deg"); stage.style.setProperty("--rx", "0deg");
      });
    }
    // gentle scroll depth for every device
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 700);
        if (robot) robot.style.translate = "0 " + (y * -0.06).toFixed(1) + "px";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---- Footer year ---- */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
