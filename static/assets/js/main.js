// YOTL site scripts: mobile navigation, sub-menus, coverage map.
(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
  }

  // Sub-menus (disclosure pattern)
  var subToggles = document.querySelectorAll(".sub-toggle");
  function closeAll(except) {
    subToggles.forEach(function (b) {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      b.parentElement.classList.remove("open");
    });
  }
  subToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      closeAll(btn);
      btn.setAttribute("aria-expanded", String(!open));
      btn.parentElement.classList.toggle("open", !open);
    });
    btn.parentElement.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeAll(); btn.focus(); }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-sub")) closeAll();
  });

  // 3D scenes. Each 3D picture first shows a still picture (the poster), so the
  // page appears at once. After the page has loaded and the picture is on screen,
  // three.js and the scene file are fetched in the background, the scene starts,
  // and the poster fades out. Visitors who prefer reduced motion keep the still
  // picture, and nothing more is downloaded for them.
  (function scenes() {
    var spots = document.querySelectorAll("[data-scene]");
    if (!spots.length) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var threeLoading = null;
    function load(src, done) {
      var s = document.createElement("script");
      s.src = src; s.async = true;
      s.onload = done;
      s.onerror = function () {};
      document.head.appendChild(s);
    }
    // three.js is loaded as a modern JavaScript module (import), once for the whole page.
    // The scene files use it through window.THREE.
    function three(src, done) {
      if (window.THREE) return done();
      if (!threeLoading) {
        threeLoading = [];
        import(new URL(src, document.baseURI).href).then(function (mod) {
          window.THREE = mod;
          threeLoading.forEach(function (f) { f(); });
        }, function () { /* three.js could not load: the still picture stays */ });
      }
      threeLoading.push(done);
    }
    window.yotlScene = function (init) { init(); };
    function start(spot) {
      three(spot.getAttribute("data-three"), function () {
        load(spot.getAttribute("data-scene"), function () {
          // fade the poster out once the scene has drawn its first frames
          var tries = 0;
          (function check() {
            var canvas = spot.querySelector("canvas");
            if (canvas) { requestAnimationFrame(function () { requestAnimationFrame(function () { spot.classList.add("scene-live"); }); }); }
            else if (tries++ < 40) setTimeout(check, 100);
          })();
        });
      });
    }
    function begin() {
      var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 200); };
      spots.forEach(function (spot) {
        var go = function () { setTimeout(function () { idle(function () { start(spot); }, { timeout: 2500 }); }, 1500); };
        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(function (en) {
            if (en[0].isIntersecting) { io.disconnect(); go(); }
          }, { rootMargin: "200px 0px" });
          io.observe(spot);
        } else go();
      });
    }
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin);
  })();

  // Header: frosted look once the page has scrolled a little.
  (function () {
    var h = document.querySelector(".site-header");
    if (!h) return;
    var set = function () { h.classList.toggle("is-scrolled", window.scrollY > 8); };
    set();
    window.addEventListener("scroll", set, { passive: true });
  })();

  // Gentle fade-up on scroll. Opt-in only: without JS, without
  // IntersectionObserver, or with reduced motion, everything stays visible.
  (function reveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var items = document.querySelectorAll(
      "main .section .container > h2, main .section .section-lead, .card, .svc-card, .why-card, .gate-strip li, .service, .team-card, .statement, .fact-card, .lifecycle li, .values li, .timeline .workflow li, .tl-phase-h, .checklist, .mob-plan li, .exec-card, .gate-card"
    );
    if (!items.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          t.classList.add("is-in");
          io.unobserve(t);
          setTimeout(function () { t.style.transitionDelay = ""; }, 900);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    var vh = window.innerHeight;
    // Measure everything first, then change classes, so the browser lays the page out once.
    var below = [];
    items.forEach(function (el, i) {
      // Leave anything already on screen alone so the first view never flickers.
      if (el.getBoundingClientRect().top >= vh) below.push([el, i]);
    });
    below.forEach(function (p) {
      p[0].classList.add("reveal");
      p[0].style.transitionDelay = (p[1] % 4) * 60 + "ms";
      io.observe(p[0]);
    });
    document.documentElement.classList.add("js-reveal");
  })();

  // Coverage map
  var dataEl = document.getElementById("map-data");
  if (!dataEl) return;
  var data = JSON.parse(dataEl.textContent);
  var panel = document.getElementById("map-panel");
  var body = panel.querySelector(".map-panel-body");
  var regions = document.querySelectorAll(".map-region");

  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function badge() {
    return data.showPlaceholders ? el("span", "Placeholder", "ph-badge") : null;
  }

  function select(regionEl, moveFocus) {
    var id = regionEl.getAttribute("data-region");
    var region = data.regions.filter(function (r) { return r.id === id; })[0];
    if (!region) return;
    regions.forEach(function (r) { r.setAttribute("aria-pressed", String(r === regionEl)); });
    if (net) {
      net.querySelectorAll(".is-sel").forEach(function (n) { n.classList.remove("is-sel"); });
      netMark(id, "is-sel", true);
      net.classList.toggle("hub-sel", !net.querySelector('[data-to="' + id + '"]'));
    }

    body.textContent = "";
    var h = el("h3", region.name + " ");
    if (region.dummy && badge()) h.appendChild(badge());
    body.appendChild(h);
    if (data.serviceText) body.appendChild(el("p", data.serviceText));
    var marker = data.markers.filter(function (m) { return m.province === id; })[0];
    if (marker) {
      var type = data.types.filter(function (t) { return t.id === marker.type; })[0];
      var p = el("p", (type ? type.label : marker.type) + " ");
      if (marker.dummy && badge()) p.appendChild(badge());
      body.appendChild(p);
    }
    body.appendChild(el("p", region.summary || data.noInfo, "muted"));
    if (moveFocus) panel.focus();
  }

  // Hub-and-connections illustration (decorative)
  var net = document.querySelector(".net");
  var svgMap = document.querySelector(".coverage-map");
  function netParts(id) {
    return net ? net.querySelectorAll('[data-to="' + id + '"]') : [];
  }
  function netMark(id, cls, on) {
    netParts(id).forEach(function (n) { n.classList.toggle(cls, on); });
  }
  if (net && svgMap && svgMap.pauseAnimations) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    var visible = true;
    var update = function () {
      var stop = !visible || (reduce && reduce.matches);
      if (stop) { svgMap.pauseAnimations(); } else { svgMap.unpauseAnimations(); }
      net.classList.toggle("is-paused", stop);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting; update();
      }).observe(svgMap);
    }
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", update);
    update();
  }

  regions.forEach(function (r) {
    var rid = r.getAttribute("data-region");
    ["mouseenter", "focus"].forEach(function (ev) { r.addEventListener(ev, function () { netMark(rid, "is-hot", true); }); });
    ["mouseleave", "blur"].forEach(function (ev) { r.addEventListener(ev, function () { netMark(rid, "is-hot", false); }); });
    r.addEventListener("click", function () { select(r, false); });
    r.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(r, false); }
    });
  });
})();

// Floating "Send an inquiry" button.
(function () {
  "use strict";

  // Floating button: appears after the visitor scrolls down a little,
  // and stays hidden on the Contact page itself.
  var quote = document.querySelector(".quote-float");
  if (quote) {
    var nearFooter = false;
    var onScroll = function () { quote.classList.toggle("is-shown", window.scrollY > 500 && !nearFooter); };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Hide it while the footer is on screen, so it never covers footer text.
    var footer = document.querySelector(".site-footer");
    if (footer && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { nearFooter = entries[0].isIntersecting; onScroll(); }).observe(footer);
    }
    onScroll();
  }
})();

// Home page site drawing: builds itself step by step when it scrolls into view
// (once per page load), then starts the slow lights on the microwave links.
// The timing lives in assets/css/main.css (MOTION SPEED, --scene-build-seconds).
// With reduced motion or no JavaScript the finished drawing shows straight away.
(function () {
  "use strict";
  var scene = document.querySelector(".site-scene");
  if (!scene || !("IntersectionObserver" in window)) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var secs = parseFloat(getComputedStyle(scene).getPropertyValue("--scene-build-seconds")) || 20;
  scene.classList.add("sb-run");
  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    scene.classList.add("sb-go");
    // The crane hook and its cable follow the pieces they lower (timed as fractions of the build).
    scene.querySelectorAll("[data-smil-at]").forEach(function (a) {
      try {
        a.setAttribute("dur", (parseFloat(a.getAttribute("data-smil-span")) * secs).toFixed(3) + "s");
        a.beginElementAt(parseFloat(a.getAttribute("data-smil-at")) * secs);
      } catch (e) { /* SMIL not supported: the hook simply stays still */ }
    });
    setTimeout(function () {
      scene.querySelectorAll(".scene-dot animateMotion, .scene-dot animate").forEach(function (a) {
        try { a.beginElement(); } catch (e) { /* SMIL not supported: the lights simply stay hidden */ }
      });
    }, (parseFloat(scene.getAttribute("data-dots-at")) || 1) * secs * 1000);
  }, { threshold: 0.35 });
  io.observe(scene);
})();
