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

  // Gentle fade-up on scroll. Opt-in only: without JS, without
  // IntersectionObserver, or with reduced motion, everything stays visible.
  (function reveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var items = document.querySelectorAll(
      "main .section .container > h2, main .section .section-lead, .card, .service, .team-card, .statement, .fact-card, .lifecycle li, .values li, .timeline .workflow li, .tl-phase-h, .checklist"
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
    items.forEach(function (el, i) {
      // Leave anything already on screen alone so the first view never flickers.
      if (el.getBoundingClientRect().top < vh) return;
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 60 + "ms";
      io.observe(el);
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

// Request-a-quote form and floating "Request a quote" button.
(function () {
  "use strict";

  // The form is a placeholder until a form service is connected
  // (see content/contact/_index.md). Until then, pressing the button only
  // shows a note: nothing is sent and nothing goes into the address bar.
  var form = document.querySelector(".quote-form");
  if (form && form.getAttribute("data-connected") !== "yes") {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent = status.getAttribute("data-not-connected");
        status.hidden = false;
      }
    });
  }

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
