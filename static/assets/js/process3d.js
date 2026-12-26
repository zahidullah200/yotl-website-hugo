// Interactive 3D illustration for the top of the "How we work" page (three.js,
// no external assets). Six platforms rise in a gentle spiral, one for each
// delivery gate: (1) survey instrument and map pin, (2) a staked site plot,
// (3) a drawing board, (4) a truck with materials, (5) a tower under
// construction with a crane, (6) the finished tower with signal rings and a
// check mark. A glowing path joins them and a light travels slowly along it,
// lighting each platform as it passes. Drag to rotate.
// A generic illustration only: no real sites, projects or claims.
// Starts when it scrolls into view and pauses when off screen or in a hidden
// tab. Visitors who prefer reduced motion see one still frame. If WebGL is not
// available, the flat drawing that was there before stays in place.

// ===================== SPEED: make the motion faster or slower ===========
// Smaller numbers = slower, calmer motion. 0 stops that movement.
var PROCESS_SPEED = {
  ROTATE: 0.035,  // auto-rotation of the whole scene
  TRAVEL: 0.022,  // the light moving along the path (trips per second: 0.022 = about 45 s)
  RINGS: 0.12,    // signal rings spreading from the finished tower
  GLOW_OUT: 0.35, // how slowly a platform's glow fades after the light has passed
  BOB: 0.12       // gentle up-and-down drift of the camera
};
// =========================================================================

// Started by the scene loader in main.js once the page has loaded and this
// picture is on screen (see "3D scenes" there).
(window.yotlScene || function (f) { window.addEventListener("load", f); })(function () {
  "use strict";
  var box = document.getElementById("process3d");
  if (!box || !window.THREE) return;
  try { if (!document.createElement("canvas").getContext("webgl")) return; } catch (e) { return; }
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = window.THREE, V = T.Vector3, S = PROCESS_SPEED;
  var C = {
    white: 0xffffff, light: 0xe3ebf8, pale: 0xc9d8f0, brace: 0x9fb7dc, blue: 0x1b56b5, navy: 0x0f2f6b,
    orange: 0xf47b20, green: 0x2fae6a, deck: 0x163f86, deckTop: 0x1f4f9e, soil: 0x6d7f9f, tyre: 0x14213d
  };
  var small = window.innerWidth < 700;

  var renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) { return; }
  box.hidden = false;
  box.parentNode.classList.add("has-3d");

  var scene = new T.Scene();
  scene.fog = new T.Fog(0x0d2a62, 30, 60);
  var camera = new T.PerspectiveCamera(36, 1, 0.1, 120);
  var group = new T.Group();
  scene.add(group);
  var canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5));
  box.appendChild(canvas);

  scene.add(new T.HemisphereLight(0xdfe9ff, 0x0b2557, 0.95));
  var sun = new T.DirectionalLight(0xffffff, 0.75);
  sun.position.set(8, 14, 10);
  scene.add(sun);

  // ---------- shared materials and geometries ----------
  var M = {};
  function mat(name, color, extra) {
    if (!M[name]) {
      var o = { color: color };
      if (extra) for (var k in extra) o[k] = extra[k];
      M[name] = new T.MeshLambertMaterial(o);
    }
    return M[name];
  }
  var basic = function (color, opacity) {
    return new T.MeshBasicMaterial({ color: color, transparent: opacity < 1, opacity: opacity, depthWrite: opacity >= 1 });
  };
  var lineMat = new T.LineBasicMaterial({ color: C.brace });
  var lineLight = new T.LineBasicMaterial({ color: C.white });
  var lineOrange = new T.LineBasicMaterial({ color: C.orange });
  var box1 = new T.BoxGeometry(1, 1, 1);
  var cyl = new T.CylinderGeometry(1, 1, 1, 10);

  function mesh(geo, m, sx, sy, sz, x, y, z, parent) {
    var o = new T.Mesh(geo, m);
    o.scale.set(sx, sy, sz);
    o.position.set(x, y, z);
    (parent || group).add(o);
    return o;
  }
  function rod(a, b, r, m, parent) {
    var d = new V().subVectors(b, a), len = d.length();
    var o = new T.Mesh(cyl, m);
    o.scale.set(r, len, r);
    o.position.copy(a).addScaledVector(d, 0.5);
    o.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize());
    parent.add(o);
    return o;
  }
  function lines(points, m, parent) {
    var g = new T.BufferGeometry().setFromPoints(points);
    var l = new T.LineSegments(g, m);
    parent.add(l);
    return l;
  }
  // A small square lattice tower: legs as rods, bracing as lines.
  function lattice(parent, h, base, top, levels, legMat) {
    var g = new T.Group(), pts = [];
    parent.add(g);
    var corners = function (y) {
      var w = base + (top - base) * (y / h);
      return [new V(-w, y, -w), new V(w, y, -w), new V(w, y, w), new V(-w, y, w)];
    };
    var b = corners(0), t = corners(h);
    for (var i = 0; i < 4; i++) rod(b[i], t[i], 0.06, legMat, g);
    for (var l = 0; l < levels; l++) {
      var y0 = h * l / levels, y1 = h * (l + 1) / levels;
      var c0 = corners(y0), c1 = corners(y1);
      for (var k = 0; k < 4; k++) {
        var n = (k + 1) % 4;
        pts.push(c1[k], c1[n], c0[k], c1[n], c0[n], c1[k]);
      }
    }
    lines(pts, lineMat, g);
    return g;
  }

  // ---------- the six platforms on a rising spiral ----------
  var R = 5.2, N = 6, stations = [];
  var deckGeo = new T.CylinderGeometry(1.55, 1.7, 0.42, 6);
  var rimGeo = new T.TorusGeometry(1.62, 0.05, 6, 6);
  for (var i = 0; i < N; i++) {
    var ang = -Math.PI * 0.9 + i * (Math.PI * 1.55 / (N - 1));
    var st = new T.Group();
    st.position.set(Math.cos(ang) * R, 0.2 + i * 0.62, Math.sin(ang) * R);
    st.rotation.y = -ang + Math.PI / 2;
    group.add(st);
    var deck = new T.Mesh(deckGeo, mat("deck", C.deck));
    deck.rotation.y = Math.PI / 6;
    st.add(deck);
    var topMat = new T.MeshLambertMaterial({ color: C.deckTop, emissive: C.orange, emissiveIntensity: 0 });
    var topDisc = mesh(new T.CylinderGeometry(1.5, 1.5, 0.04, 6), topMat, 1, 1, 1, 0, 0.23, 0, st);
    topDisc.rotation.y = Math.PI / 6;
    var rimMat = basic(C.orange, 0.35);
    var rim = new T.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.rotation.z = Math.PI / 6;
    rim.position.y = 0.25;
    st.add(rim);
    // a thin support column down to the ground so the spiral reads as built
    mesh(cyl, mat("col", C.navy), 0.12, st.position.y + 0.2, 0.12, 0, -(st.position.y + 0.2) / 2 - 0.2, 0, st);
    stations.push({ g: st, top: topMat, rim: rimMat, glow: 0, t: i / (N - 1) });
  }
  function on(i) { var g = new T.Group(); g.position.y = 0.25; stations[i].g.add(g); return g; }

  // 1. Survey: tripod with an instrument, and a map pin
  (function () {
    var g = on(0), leg = mat("navyL", C.navy), head = new V(-0.35, 1.25, 0);
    [[-0.85, 0, 0.35], [0.05, 0, 0.45], [-0.35, 0, -0.5]].forEach(function (p) { rod(new V(p[0], p[1], p[2]), head, 0.035, leg, g); });
    mesh(box1, mat("white", C.white), 0.34, 0.3, 0.26, -0.35, 1.42, 0, g);
    mesh(cyl, mat("blue", C.blue), 0.09, 0.32, 0.09, -0.15, 1.45, 0, g).rotation.z = Math.PI / 2;
    var pin = new T.Group(); pin.position.set(0.75, 0, -0.1); g.add(pin);
    var cone = mesh(new T.ConeGeometry(0.22, 0.6, 12), mat("orange", C.orange), 1, 1, 1, 0, 0.32, 0, pin);
    cone.rotation.x = Math.PI;
    mesh(new T.SphereGeometry(0.3, 16, 12), mat("orange", C.orange), 1, 1, 1, 0, 0.78, 0, pin);
    mesh(new T.SphereGeometry(0.11, 10, 8), mat("white", C.white), 1, 1, 1, 0, 0.8, 0.22, pin);
  })();

  // 2. Site plot: a soil pad with boundary stakes and a marked line
  (function () {
    var g = on(1);
    mesh(box1, mat("soil", C.soil), 1.9, 0.06, 1.5, 0, 0.03, 0, g);
    var c = [[-0.95, -0.75], [0.95, -0.75], [0.95, 0.75], [-0.95, 0.75]], pts = [];
    c.forEach(function (p, k) {
      mesh(cyl, mat("white", C.white), 0.04, 0.5, 0.04, p[0], 0.28, p[1], g);
      mesh(box1, mat("orange", C.orange), 0.1, 0.08, 0.1, p[0], 0.55, p[1], g);
      var q = c[(k + 1) % 4];
      pts.push(new V(p[0], 0.42, p[1]), new V(q[0], 0.42, q[1]));
    });
    lines(pts, lineOrange, g);
    mesh(box1, mat("pale", C.pale), 0.5, 0.04, 0.5, 0, 0.08, 0, g);
  })();

  // 3. Engineering: a drawing board with a tower drawing on a grid
  (function () {
    var g = on(2), easel = mat("navyL", C.navy);
    rod(new V(-0.6, 0, 0.35), new V(-0.45, 1.55, -0.1), 0.04, easel, g);
    rod(new V(0.6, 0, 0.35), new V(0.45, 1.55, -0.1), 0.04, easel, g);
    rod(new V(0, 0, -0.55), new V(0, 1.4, -0.15), 0.04, easel, g);
    var board = new T.Group(); board.position.set(0, 1.05, 0.12); board.rotation.x = -0.28; g.add(board);
    mesh(box1, mat("light", C.light), 1.5, 1.05, 0.05, 0, 0, 0, board);
    var grid = [];
    for (var k = -6; k <= 6; k++) { grid.push(new V(k * 0.11, -0.5, 0.03), new V(k * 0.11, 0.5, 0.03)); }
    for (var j = -4; j <= 4; j++) { grid.push(new V(-0.72, j * 0.11, 0.03), new V(0.72, j * 0.11, 0.03)); }
    lines(grid, new T.LineBasicMaterial({ color: C.pale }), board);
    var tw = [new V(-0.2, -0.4, 0.04), new V(0, 0.4, 0.04), new V(0.2, -0.4, 0.04), new V(0, 0.4, 0.04),
      new V(-0.13, -0.1, 0.04), new V(0.13, -0.1, 0.04), new V(-0.13, -0.1, 0.04), new V(0.2, -0.4, 0.04),
      new V(0.13, -0.1, 0.04), new V(-0.2, -0.4, 0.04)];
    lines(tw, new T.LineBasicMaterial({ color: C.blue }), board);
    var dim = [new V(0.45, -0.4, 0.04), new V(0.45, 0.4, 0.04), new V(0.4, -0.4, 0.04), new V(0.5, -0.4, 0.04), new V(0.4, 0.4, 0.04), new V(0.5, 0.4, 0.04)];
    lines(dim, lineOrange, board);
  })();

  // 4. Procure and mobilize: a truck carrying steel sections
  (function () {
    var g = on(3); g.rotation.y = 0.5;
    mesh(box1, mat("white", C.white), 0.7, 0.62, 0.8, 0.95, 0.5, 0, g);
    mesh(box1, mat("blue", C.blue), 0.06, 0.28, 0.66, 1.31, 0.62, 0, g);
    mesh(box1, mat("navyL", C.navy), 1.7, 0.14, 0.82, -0.25, 0.26, 0, g);
    var wheel = new T.CylinderGeometry(0.17, 0.17, 0.12, 14);
    [[0.95, 0.42], [-0.1, 0.42], [-0.75, 0.42], [0.95, -0.42], [-0.1, -0.42], [-0.75, -0.42]].forEach(function (p) {
      var w = mesh(wheel, mat("tyre", C.tyre), 1, 1, 1, p[0], 0.17, p[1], g);
      w.rotation.x = Math.PI / 2;
    });
    for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++) {
      mesh(box1, mat(r === 1 ? "orange" : "brace", r === 1 ? C.orange : C.brace), 1.45, 0.1, 0.12, -0.25, 0.4 + r * 0.11, -0.12 + c * 0.24, g);
    }
  })();

  // 5. Construct: half-built tower with a small crane lifting the next section
  (function () {
    var g = on(4);
    mesh(box1, mat("concrete", 0x8d9bb5), 1.0, 0.12, 1.0, 0, 0.06, 0, g);
    var tw = lattice(g, 1.5, 0.38, 0.27, 3, mat("white", C.white)); tw.position.y = 0.12;
    var cm = mat("orange", C.orange);
    rod(new V(0.95, 0, 0.7), new V(0.95, 2.6, 0.7), 0.05, cm, g);
    rod(new V(0.95, 2.6, 0.7), new V(-0.35, 2.35, 0.1), 0.04, cm, g);
    rod(new V(0.95, 2.6, 0.7), new V(1.45, 2.45, 0.95), 0.04, cm, g);
    mesh(box1, mat("navyL", C.navy), 0.22, 0.22, 0.22, 1.5, 2.35, 0.98, g);
    lines([new V(-0.3, 2.35, 0.12), new V(-0.3, 1.95, 0.12)], lineLight, g);
    var hook = mesh(box1, cm, 0.1, 0.1, 0.1, -0.3, 1.9, 0.12, g);
    var seg = lattice(g, 0.45, 0.27, 0.22, 1, mat("white", C.white)); seg.position.set(-0.3, 1.38, 0.12); seg.scale.setScalar(0.8);
    stations[4].hook = { hook: hook, seg: seg };
  })();

  // 6. Hand over: the finished tower with antennas, beacon, signal rings and a check mark
  var beacon, ringSet = [];
  (function () {
    var g = on(5);
    mesh(box1, mat("concrete", 0x8d9bb5), 1.0, 0.12, 1.0, 0, 0.06, 0, g);
    var tw = lattice(g, 2.7, 0.4, 0.16, 5, mat("white", C.white)); tw.position.y = 0.12;
    var am = mat("light", C.light);
    for (var k = 0; k < 3; k++) {
      var a = k * Math.PI * 2 / 3;
      var p = mesh(box1, am, 0.1, 0.42, 0.16, Math.cos(a) * 0.3, 2.55, Math.sin(a) * 0.3, g);
      p.rotation.y = -a;
    }
    var dish = mesh(new T.CylinderGeometry(0.2, 0.06, 0.1, 16), mat("white", C.white), 1, 1, 1, 0.24, 2.1, 0.0, g);
    dish.rotation.z = Math.PI / 2;
    mesh(cyl, mat("white", C.white), 0.03, 0.4, 0.03, 0, 3.0, 0, g);
    beacon = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), basic(C.orange, 1));
    beacon.position.set(0, 3.22, 0);
    g.add(beacon);
    var ringGeo = new T.TorusGeometry(1, 0.025, 6, 40);
    for (var r = 0; r < 3; r++) {
      var ring = new T.Mesh(ringGeo, basic(C.orange, 0.5));
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 2.55;
      g.add(ring);
      ringSet.push({ m: ring, phase: r / 3 });
    }
    // check mark badge floating beside the tower
    var badge = new T.Group(); badge.position.set(1.0, 1.15, 0.45); g.add(badge);
    mesh(new T.CylinderGeometry(0.36, 0.36, 0.07, 24), mat("green", C.green), 1, 1, 1, 0, 0, 0, badge).rotation.x = Math.PI / 2;
    var ck = mat("white", C.white);
    rod(new V(-0.17, 0.0, 0.05), new V(-0.05, -0.12, 0.05), 0.035, ck, badge);
    rod(new V(-0.05, -0.12, 0.05), new V(0.18, 0.14, 0.05), 0.035, ck, badge);
    stations[5].badge = badge;
  })();

  // ---------- glowing path joining the platforms ----------
  var pathPts = stations.map(function (s) { return new V(s.g.position.x * 0.82, s.g.position.y + 0.3, s.g.position.z * 0.82); });
  var curve = new T.CatmullRomCurve3(pathPts, false, "centripetal");
  var tube = new T.Mesh(new T.TubeGeometry(curve, 120, 0.05, 6, false), basic(C.orange, 0.85));
  group.add(tube);
  var halo = new T.Mesh(new T.TubeGeometry(curve, 120, 0.14, 8, false), new T.MeshBasicMaterial({ color: C.orange, transparent: true, opacity: 0.16, blending: T.AdditiveBlending, depthWrite: false }));
  group.add(halo);
  var dot = new T.Mesh(new T.SphereGeometry(0.15, 14, 12), basic(0xffe2c8, 1));
  group.add(dot);
  var dotGlow = new T.Mesh(new T.SphereGeometry(0.42, 14, 12), new T.MeshBasicMaterial({ color: C.orange, transparent: true, opacity: 0.3, blending: T.AdditiveBlending, depthWrite: false }));
  dot.add(dotGlow);

  // soft ground disc with rings, for depth
  var floor = new T.Mesh(new T.CircleGeometry(8.5, 48), new T.MeshBasicMaterial({ color: 0x1d4387, transparent: true, opacity: 0.35, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  group.add(floor);
  var gridRings = [];
  for (var gr = 1; gr <= 4; gr++) {
    var cg = new T.RingGeometry(gr * 2 - 0.02, gr * 2 + 0.02, 64);
    var rm = new T.Mesh(cg, new T.MeshBasicMaterial({ color: 0x3d63a8, transparent: true, opacity: 0.5, side: T.DoubleSide, depthWrite: false }));
    rm.rotation.x = -Math.PI / 2;
    group.add(rm);
    gridRings.push(rm);
  }
  group.position.y = -1.6;

  // ---------- sizing, interaction, animation ----------
  var camDist = 14, camY = 6.4, rotY = 0.35, dragging = false, lastX = 0, visible = false, running = false;
  function size() {
    var w = box.clientWidth || 400, h = box.clientHeight || 300;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camDist = w / h < 1.1 ? 17 : 13.5;
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener("resize", size);

  canvas.addEventListener("pointerdown", function (e) { dragging = true; lastX = e.clientX; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} });
  canvas.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.008;
    lastX = e.clientX;
    if (still) draw(0);
  });
  var end = function () { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  var t0 = performance.now(), last = t0, travel = 0.08, prev = 0;
  function draw(time) {
    var sec = (time - t0) / 1000;
    group.rotation.y = rotY;
    camera.position.set(0, camY + Math.sin(sec * S.BOB) * 0.35, camDist);
    camera.lookAt(0, 0.6, 0);

    var p = curve.getPointAt(travel);
    dot.position.copy(p);
    dotGlow.scale.setScalar(1 + Math.sin(sec * 1.4) * 0.12);

    stations.forEach(function (s) {
      var near = Math.abs(travel - s.t) < 0.03;
      if (near) s.glow = 1;
      var e = s.glow;
      s.top.emissiveIntensity = 0.55 * e;
      s.rim.opacity = 0.35 + 0.55 * e;
    });
    var h = stations[4].hook;
    if (h) {
      var lift = still ? 0.2 : (Math.sin(sec * 0.35) + 1) * 0.12;
      h.hook.position.y = 1.9 + lift;
      h.seg.position.y = 1.38 + lift;
    }
    ringSet.forEach(function (r) {
      var k = still ? r.phase : (sec * S.RINGS + r.phase) % 1;
      r.m.scale.setScalar(0.3 + k * 1.7);
      r.m.material.opacity = 0.55 * (1 - k);
    });
    beacon.material.color.setHex(still || Math.sin(sec * 1.1) > -0.2 ? C.orange : 0x7a3a0c);
    if (stations[5].badge) stations[5].badge.rotation.y = still ? 0.4 : Math.sin(sec * 0.5) * 0.5;
    renderer.render(scene, camera);
  }
  function frame(time) {
    if (!running) return;
    var dt = Math.min(0.1, (time - last) / 1000);
    last = time;
    if (!dragging) rotY += dt * S.ROTATE;
    prev = travel;
    travel = (travel + dt * S.TRAVEL) % 1;
    stations.forEach(function (s) { s.glow = Math.max(0, s.glow - dt * S.GLOW_OUT); });
    draw(time);
    requestAnimationFrame(frame);
  }
  function start() {
    if (running || still || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  if (still) {
    // one calm still frame: the light rests on the last platform
    travel = 0.999;
    stations[5].glow = 1;
    draw(t0);
    return;
  }
  draw(t0);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }).observe(box);
  } else { visible = true; start(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
});
