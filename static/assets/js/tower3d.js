// Interactive 3D telecom site for the homepage hero (three.js, no external assets).
// When the page opens, the tower is built step by step: the ground appears, a
// foundation is poured, a crane hook lowers each tower section into place level
// by level, then the platforms, antennas, microwave dish and base equipment are
// fitted. The beacon switches on and the signal starts reaching the nearby
// receivers (homes, an office, a phone and a relay mast), which glow softly.
// Drag to rotate (also during the build). A "replay" button appears afterwards.
// A generic illustration only: not a real site or network.
// Falls back to the static SVG tower when WebGL is not available or the
// visitor prefers reduced motion. Pauses when off screen or in a hidden tab.

// ===================== SPEED: make the motion faster or slower ===========
// Smaller numbers = slower, calmer motion. 0 stops that movement.
var SPEED = {
  BUILD_SECONDS: 13, // how long the "building the tower" opening takes (0 = skip it)
  ROTATE: 0.04,      // auto-rotation of the whole scene
  SIGNAL: 0.08,      // travelling lights (trips per second: 0.08 = about 12 s)
  BEACON: 1.0,       // blink of the orange light on top of the tower
  RINGS: 0.06,       // signal rings spreading from the antennas
  GLOW_IN: 1.2,      // how quickly a receiver lights up when a light arrives
  GLOW_OUT: 0.25,    // how slowly the glow fades away again
  BOB: 0.15,         // gentle up-and-down drift of the camera
  PARALLAX: 0.012    // how quickly the view follows the mouse (0 = off)
};
// =========================================================================

// Started by the scene loader in main.js once the page has loaded and this
// picture is on screen (see "3D scenes" there).
(window.yotlScene || function (f) { window.addEventListener("load", f); })(function () {
  "use strict";
  var box = document.getElementById("tower3d");
  if (!box || !window.THREE) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try { if (!document.createElement("canvas").getContext("webgl")) return; } catch (e) { return; }

  var T = window.THREE, V = T.Vector3;
  var C = {
    white: 0xffffff, brace: 0x9fb7dc, navy: 0x0f2f6b, blue: 0x1b56b5, light: 0xe3ebf8,
    orange: 0xf47b20, grid1: 0x3d63a8, grid2: 0x1d4387, ground: 0x0b2557, wall: 0xdbe6f7, roof: 0x8fa9d6,
    concrete: 0x8d9bb5
  };
  var small = window.innerWidth < 700;

  var renderer;
  try {
    box.hidden = false;
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    box.hidden = true;
    return;
  }

  var scene = new T.Scene();
  scene.fog = new T.Fog(0x0d2a62, 26, 52);
  var camera = new T.PerspectiveCamera(38, 1, 0.1, 120);
  var group = new T.Group();
  var canvas = renderer.domElement;
  var visible = true, dragging = false, lastX = 0, pointerX = 0, camDist = 26;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5));
  box.appendChild(canvas);
  scene.add(group);

  scene.add(new T.AmbientLight(0xc8d6ff, 1.6));
  var sun = new T.DirectionalLight(0xffffff, 2.2);
  sun.position.set(6, 12, 8);
  scene.add(sun);

  // ---------- helpers ----------
  function lineMat(color, opacity) { return new T.LineBasicMaterial({ color: color, transparent: opacity < 1, opacity: opacity }); }
  function lines(points, color, opacity) { return new T.LineSegments(new T.BufferGeometry().setFromPoints(points), lineMat(color, opacity)); }
  function solid(geo, color) { return new T.Mesh(geo, new T.MeshLambertMaterial({ color: color })); }
  function flat(geo, color) { return new T.Mesh(geo, new T.MeshBasicMaterial({ color: color })); }
  function glowMat(opacity) {
    return new T.MeshBasicMaterial({ color: C.orange, transparent: true, opacity: opacity, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
  }
  function onGround(angle, radius) { return new V(Math.sin(angle) * radius, 0, Math.cos(angle) * radius); }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(p) { return p * p * (3 - 2 * p); }
  function easeOut(p) { return 1 - Math.pow(1 - p, 3); }
  function settle(p) { var c1 = 1.2, c3 = c1 + 1, q = p - 1; return 1 + c3 * q * q * q + c1 * q * q; } // gentle overshoot

  // Fading: remember each material's own opacity, then scale it during the build.
  var fadeMats = [];
  function prepFade(obj) {
    obj.traverse(function (o) {
      var m = o.material;
      if (!m || m.userData.prepped) return;
      m.userData.prepped = true;
      m.userData.op = m.opacity;
      m.userData.tr = m.transparent;
      fadeMats.push(m);
    });
    return obj;
  }
  function fade(obj, p) {
    obj.visible = p > 0.001;
    obj.traverse(function (o) {
      var m = o.material;
      if (!m) return;
      m.transparent = true;
      m.opacity = m.userData.op * p;
    });
  }

  // ---------- ground ----------
  var disc = new T.Mesh(new T.CircleGeometry(11, 64), new T.MeshBasicMaterial({ color: C.ground, transparent: true, opacity: 0.35, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2;
  group.add(prepFade(disc));
  var polar = new T.PolarGridHelper(11, 16, 5, 64, C.grid1, C.grid2);
  polar.material.transparent = true;
  polar.material.opacity = 0.55;
  group.add(prepFade(polar));

  // foundation pad
  var pad = prepFade(solid(new T.BoxGeometry(3.8, 0.24, 3.8), C.concrete));
  group.add(pad);

  // ---------- lattice builder (used for the relay mast) ----------
  function lattice(H, base, top, levels, legColor, braceColor) {
    var g = new T.Group(), legs = [], braces = [], i, k;
    function half(y) { return base + (top - base) * y / H; }
    function corner(y, n) { var s = half(y); return new V((n === 1 || n === 2 ? 1 : -1) * s, y, (n > 1 ? 1 : -1) * s); }
    for (i = 0; i < 4; i++) legs.push(corner(0, i), corner(H, i));
    for (k = 0; k <= levels; k++) {
      var y = H * k / levels, y2 = H * (k + 1) / levels;
      for (i = 0; i < 4; i++) {
        var j = (i + 1) % 4;
        braces.push(corner(y, i), corner(y, j));
        if (k < levels) braces.push((k + i) % 2 ? corner(y, j) : corner(y, i), (k + i) % 2 ? corner(y2, i) : corner(y2, j));
      }
    }
    g.add(lines(legs, legColor, 1), lines(braces, braceColor, 0.85));
    return g;
  }

  // ---------- main tower, built as separate sections (one per level) ----------
  var H = 10, LEVELS = 10, BASE = 1.5, TOP = 0.3;
  function half(y) { return BASE + (TOP - BASE) * y / H; }
  function corner(y, n, y0) { var s = half(y); return new V((n === 1 || n === 2 ? 1 : -1) * s, y - y0, (n > 1 ? 1 : -1) * s); }
  var sections = [];
  for (var k = 0; k < LEVELS; k++) {
    var y0 = H * k / LEVELS, y1 = H * (k + 1) / LEVELS, legPts = [], bracePts = [];
    for (var i = 0; i < 4; i++) {
      var j = (i + 1) % 4;
      legPts.push(corner(y0, i, y0), corner(y1, i, y0));
      if (k === 0) bracePts.push(corner(y0, i, y0), corner(y0, j, y0));
      bracePts.push(corner(y1, i, y0), corner(y1, j, y0));
      bracePts.push((k + i) % 2 ? corner(y0, j, y0) : corner(y0, i, y0), (k + i) % 2 ? corner(y1, i, y0) : corner(y1, j, y0));
    }
    var sec = new T.Group(), legObj = prepFade(lines(legPts, C.white, 1)), braceObj = prepFade(lines(bracePts, C.brace, 0.85));
    sec.add(legObj, braceObj);
    sec.position.y = y0;
    group.add(sec);
    sections.push({ g: sec, leg: legObj, brace: braceObj, y0: y0, h: y1 - y0 });
  }

  // crane hook and lifting line used while the sections go up
  var hook = new T.Group();
  var hookBlock = flat(new T.BoxGeometry(0.28, 0.22, 0.28), C.orange);
  var hookLine = lines([new V(0, 0, 0), new V(0, 1, 0)], C.white, 0.6);
  hook.add(hookBlock, hookLine);
  group.add(prepFade(hook));
  var CRANE_TOP = H + 7;

  var mast = prepFade(lines([new V(0, 0, 0), new V(0, 1.6, 0)], C.white, 1));
  mast.position.y = H;
  group.add(mast);

  var platforms = [H - 1.1, 6.2].map(function (py) {
    var s = half(py) + 0.35, p = [];
    var c = [new V(-s, 0, -s), new V(s, 0, -s), new V(s, 0, s), new V(-s, 0, s)];
    for (var i = 0; i < 4; i++) p.push(c[i], c[(i + 1) % 4]);
    var obj = prepFade(lines(p, C.orange, 0.9));
    obj.position.y = py;
    group.add(obj);
    return obj;
  });

  // three sectors of antenna panels, mounted one by one
  var sectorAngles = [0, 2.094, 4.189], antennaPos = [], panels = [];
  var panelGeo = new T.BoxGeometry(0.34, 1.25, 0.12);
  sectorAngles.forEach(function (a) {
    for (var n = -1; n <= 1; n++) {
      var ang = a + n * 0.32;
      var panel = prepFade(solid(panelGeo, C.light));
      panel.position.set(Math.sin(ang) * 0.72, H - 0.45, Math.cos(ang) * 0.72);
      panel.rotation.y = ang;
      group.add(panel);
      panels.push(panel);
    }
    antennaPos.push(new V(Math.sin(a) * 0.85, H - 0.45, Math.cos(a) * 0.85));
  });

  // beacon
  var beacon = flat(new T.SphereGeometry(0.15, 16, 12), C.orange);
  beacon.position.set(0, H + 1.7, 0);
  group.add(prepFade(beacon));
  var beaconGlow = new T.Mesh(new T.SphereGeometry(0.42, 16, 12), glowMat(0.35));
  beaconGlow.position.copy(beacon.position);
  group.add(beaconGlow);

  // expanding wave rings at antenna height
  var rings = [];
  for (var r = 0; r < 3; r++) {
    var ring = new T.Mesh(new T.RingGeometry(0.97, 1, 72), glowMat(0));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = H - 0.45;
    group.add(ring);
    rings.push(ring);
  }

  // ---------- base: shelter, battery cabinet, solar panels, fence ----------
  var shelterG = new T.Group();
  var shelter = solid(new T.BoxGeometry(2.0, 1.2, 1.4), C.wall);
  shelter.position.set(2.6, 0.6, -1.3);
  var sRoof = solid(new T.BoxGeometry(2.2, 0.1, 1.6), C.roof);
  sRoof.position.set(2.6, 1.25, -1.3);
  var door = flat(new T.BoxGeometry(0.45, 0.8, 0.02), C.navy);
  door.position.set(2.2, 0.42, -0.59);
  shelterG.add(shelter, sRoof, door);
  group.add(prepFade(shelterG));
  var cabinet = prepFade(solid(new T.BoxGeometry(0.5, 0.9, 0.5), C.blue));
  cabinet.position.set(3.95, 0.45, -1.1);
  var cabinetG = new T.Group();
  cabinetG.add(cabinet);
  group.add(cabinetG);

  var solarGroups = [[-3.0, -1.0], [-3.0, 0.3]].map(function (p) {
    var g = new T.Group();
    var solar = solid(new T.BoxGeometry(1.5, 0.05, 1.0), C.blue);
    solar.position.set(p[0], 0.65, p[1]);
    solar.rotation.z = 0.45;
    var edge = new T.LineSegments(new T.EdgesGeometry(solar.geometry), lineMat(0x8fb3ec, 0.9));
    edge.position.copy(solar.position);
    edge.rotation.copy(solar.rotation);
    g.add(solar, edge, lines([new V(p[0] - 0.5, 0, p[1]), new V(p[0] - 0.5, 0.42, p[1]), new V(p[0] + 0.5, 0, p[1]), new V(p[0] + 0.5, 0.88, p[1])], C.brace, 0.8));
    group.add(prepFade(g));
    return g;
  });

  var fence = new T.Group();
  (function () {
    var s = 4.3, pts = [], posts = [], c = [new V(-s, 0.5, -s), new V(s, 0.5, -s), new V(s, 0.5, s), new V(-s, 0.5, s)];
    for (var i = 0; i < 4; i++) {
      pts.push(c[i], c[(i + 1) % 4]);
      for (var t = 0; t < 6; t++) {
        var q = c[i].clone().lerp(c[(i + 1) % 4], t / 6);
        posts.push(new V(q.x, 0, q.z), q);
      }
    }
    fence.add(lines(pts, C.brace, 0.55), lines(posts, C.brace, 0.4));
  })();
  group.add(prepFade(fence));

  // ---------- receivers ----------
  var receivers = [];
  function addReceiver(obj, pos, target, accents, ringSize, baseColor) {
    obj.position.copy(pos);
    group.add(obj);
    var halo = new T.Mesh(new T.RingGeometry(ringSize * 0.55, ringSize, 40), glowMat(0));
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(pos.x, 0.03, pos.z);
    group.add(halo);
    receivers.push({ obj: obj, target: target, accents: accents, halo: halo, glow: 0, rise: false, base: new T.Color(baseColor) });
  }
  function accentMat() { return new T.MeshBasicMaterial({ color: C.navy }); }

  function house(withDish) {
    var g = new T.Group(), acc = [];
    var body = solid(new T.BoxGeometry(1.2, 0.8, 1.0), C.wall);
    body.position.y = 0.4;
    var roof = solid(new T.ConeGeometry(0.95, 0.6, 4), C.roof);
    roof.position.y = 1.1;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1, 1, 0.85);
    var win = new T.Mesh(new T.BoxGeometry(0.3, 0.26, 0.02), accentMat());
    win.position.set(0.25, 0.45, 0.51);
    var dr = new T.Mesh(new T.BoxGeometry(0.22, 0.45, 0.02), accentMat());
    dr.position.set(-0.25, 0.23, 0.51);
    g.add(body, roof, win, dr);
    acc.push(win.material, dr.material);
    if (withDish) {
      var dish = solid(new T.CylinderGeometry(0.2, 0.06, 0.08, 20), C.white);
      dish.position.set(0.3, 1.25, 0.1);
      dish.rotation.x = 0.7;
      g.add(dish);
    }
    return { g: g, acc: acc, top: 1.3, base: C.navy };
  }
  function office() {
    var g = new T.Group(), acc = [];
    var body = solid(new T.BoxGeometry(1.2, 2.6, 1.1), C.wall);
    body.position.y = 1.3;
    g.add(body);
    for (var row = 0; row < 4; row++) {
      var w = new T.Mesh(new T.BoxGeometry(0.9, 0.22, 0.02), accentMat());
      w.position.set(0, 0.5 + row * 0.55, 0.56);
      g.add(w);
      acc.push(w.material);
    }
    var cap = solid(new T.BoxGeometry(1.3, 0.12, 1.2), C.roof);
    cap.position.y = 2.66;
    g.add(cap);
    return { g: g, acc: acc, top: 2.8, base: C.navy };
  }
  function phone() {
    var g = new T.Group(), acc = [];
    var stand = lines([new V(0, 0, 0), new V(0, 0.7, 0)], C.brace, 0.9);
    var body = solid(new T.BoxGeometry(0.42, 0.78, 0.07), C.navy);
    body.position.y = 1.1;
    var screen = new T.Mesh(new T.BoxGeometry(0.34, 0.62, 0.02), new T.MeshBasicMaterial({ color: C.blue }));
    screen.position.set(0, 1.12, 0.045);
    g.add(stand, body, screen);
    acc.push(screen.material);
    return { g: g, acc: acc, top: 1.5, base: C.blue };
  }

  var layout = [
    { make: function () { return house(false); }, angle: 0.55, radius: 7.2 },
    { make: function () { return house(true); }, angle: 2.35, radius: 6.6 },
    { make: office, angle: 3.6, radius: 7.6 },
    { make: phone, angle: 5.25, radius: 5.8 },
    { make: function () { return house(false); }, angle: 4.45, radius: 8.3 }
  ];
  layout.forEach(function (it) {
    var m = it.make(), pos = onGround(it.angle, it.radius);
    m.g.rotation.y = it.angle + Math.PI; // front faces the tower
    addReceiver(m.g, pos, new V(pos.x, m.top, pos.z), m.acc, 1.0, m.base);
  });

  // relay mast, fed by the microwave dish on the main tower
  var relayAngle = 1.45, relayR = 9.3, relayPos = onGround(relayAngle, relayR);
  var relay = lattice(4.6, 0.45, 0.12, 5, C.white, C.brace);
  var relayDish = solid(new T.CylinderGeometry(0.3, 0.1, 0.1, 20), C.white);
  relayDish.position.set(0, 4.1, 0);
  relayDish.rotation.x = Math.PI / 2;
  var relayLamp = new T.Mesh(new T.SphereGeometry(0.11, 12, 8), new T.MeshBasicMaterial({ color: C.navy }));
  relayLamp.position.set(0, 4.8, 0);
  relay.add(relayDish, relayLamp, lines([new V(0, 4.6, 0), new V(0, 4.75, 0)], C.white, 1));
  relay.rotation.y = relayAngle + Math.PI; // dish faces the tower
  addReceiver(relay, relayPos, new V(relayPos.x, 4.1, relayPos.z), [relayLamp.material], 1.2, C.navy);

  var mwPos = new V(Math.sin(relayAngle) * 0.95, 7.4, Math.cos(relayAngle) * 0.95);
  var mwHolder = new T.Group();
  var mw = solid(new T.CylinderGeometry(0.45, 0.14, 0.16, 24), C.white);
  mw.rotation.x = Math.PI / 2;
  mwHolder.add(mw);
  mwHolder.position.copy(mwPos);
  mwHolder.rotation.y = relayAngle; // aimed at the relay
  group.add(prepFade(mwHolder));

  // ---------- signal paths and travelling pulses ----------
  var pulseGeo = new T.SphereGeometry(0.11, 10, 8);
  var haloGeo = new T.SphereGeometry(0.28, 10, 8);
  var paths = [];
  function nearestAntenna(target) {
    var best = antennaPos[0], d = Infinity;
    antennaPos.forEach(function (p) { var dd = p.distanceTo(target); if (dd < d) { d = dd; best = p; } });
    return best;
  }
  receivers.forEach(function (rc, idx) {
    var isRelay = rc.obj === relay;
    var from = isRelay ? mwPos.clone() : nearestAntenna(rc.target);
    var mid = from.clone().lerp(rc.target, 0.5);
    mid.y += isRelay ? 0.4 : 2.2;
    var curve = new T.QuadraticBezierCurve3(from, mid, rc.target);
    var line = new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(40)),
      new T.LineDashedMaterial({ color: isRelay ? C.white : C.orange, transparent: true, opacity: isRelay ? 0.55 : 0.35, dashSize: 0.25, gapSize: 0.18 }));
    line.computeLineDistances();
    group.add(prepFade(line));
    var count = small ? 1 : 2, pulses = [];
    for (var n = 0; n < count; n++) {
      var core = new T.Mesh(pulseGeo, new T.MeshBasicMaterial({ color: isRelay ? C.white : 0xffd2ad, transparent: true }));
      core.add(new T.Mesh(haloGeo, glowMat(0.55)));
      group.add(core);
      pulses.push({ mesh: core, offset: n / count, last: 0 });
    }
    paths.push({ curve: curve, line: line, pulses: pulses, rc: rc, rate: isRelay ? 1.3 : 1 + (idx % 3) * 0.13, delay: idx * 0.17 });
  });

  // ---------- the build sequence ----------
  // Each step runs between two moments, given as fractions of BUILD_SECONDS.
  var steps = [];
  function step(a, b, fn) { steps.push({ a: a, b: b, fn: fn }); }

  // 1. ground fades in, foundation pad rises out of the ground
  step(0.00, 0.08, function (p) { fade(disc, ease(p)); fade(polar, ease(p)); });
  step(0.04, 0.12, function (p) { fade(pad, Math.min(1, p * 2)); pad.position.y = -0.3 + 0.3 * easeOut(p); });

  // 2. tower sections lowered in level by level; bracing draws in just after
  var T_A = 0.11, T_B = 0.58, secStep = (T_B - T_A) / (LEVELS + 0.5);
  sections.forEach(function (sc, n) {
    var a = T_A + n * secStep;
    step(a, a + secStep * 1.5, function (p) {
      sc.g.position.y = sc.y0 + (1 - easeOut(p)) * 1.4;
      fade(sc.leg, clamp01(p * 2.5));
      fade(sc.brace, clamp01((p - 0.45) / 0.55));
    });
  });
  // crane hook follows the section being lifted, then leaves
  step(T_A, T_B + 0.04, function (p) {
    var t = T_A + p * (T_B + 0.04 - T_A);
    var n = Math.min(LEVELS - 1, Math.max(0, Math.floor((t - T_A) / secStep)));
    var sc = sections[n];
    var y = sc.g.position.y + sc.h + 0.15;
    if (p >= 1) y = CRANE_TOP;
    hook.position.y = y;
    hookLine.scale.y = Math.max(0.01, CRANE_TOP - y);
    fade(hook, p <= 0 || p >= 1 ? 0 : Math.min(1, p * 10, (1 - p) * 12));
  });

  // 3. top mast, platforms slide in, antennas mounted one by one, then the dish
  step(0.57, 0.62, function (p) { fade(mast, Math.min(1, p * 3)); mast.scale.y = Math.max(0.001, easeOut(p)); });
  platforms.forEach(function (pl, n) {
    var a = 0.60 + n * 0.035;
    step(a, a + 0.06, function (p) { fade(pl, p); var s = 0.3 + 0.7 * easeOut(p); pl.scale.set(s, 1, s); });
  });
  panels.forEach(function (pn, n) {
    var a = 0.66 + n * 0.014, y = H - 0.45;
    step(a, a + 0.04, function (p) { fade(pn, Math.min(1, p * 2.5)); pn.position.y = y + (1 - settle(p)) * 0.9; });
  });
  step(0.79, 0.84, function (p) { fade(mwHolder, Math.min(1, p * 2)); mwHolder.scale.setScalar(Math.max(0.001, settle(p))); });

  // 4. base equipment rises from the ground
  function rise(obj, a, b) { step(a, b, function (p) { fade(obj, Math.min(1, p * 2)); obj.scale.y = Math.max(0.001, easeOut(p)); }); }
  rise(shelterG, 0.80, 0.87);
  rise(cabinetG, 0.84, 0.89);
  solarGroups.forEach(function (g, n) { rise(g, 0.85 + n * 0.025, 0.9 + n * 0.025); });
  rise(fence, 0.88, 0.95);

  // 5. beacon switches on, then the signal lines appear
  step(0.93, 0.96, function (p) { fade(beacon, p); beacon.scale.setScalar(Math.max(0.001, settle(p))); beaconGlow.visible = p > 0; });
  paths.forEach(function (pa) { step(0.95, 1.0, function (p) { fade(pa.line, ease(p)); }); });

  var building = SPEED.BUILD_SECONDS > 0, buildTime = 0, liveClock = 0;
  function runSteps(f) { steps.forEach(function (st) { st.fn(clamp01((f - st.a) / (st.b - st.a))); }); }
  function finishBuild() {
    runSteps(1);
    fadeMats.forEach(function (m) { m.opacity = m.userData.op; m.transparent = m.userData.tr; m.needsUpdate = true; });
    beaconGlow.visible = true;
    building = false;
    liveClock = 0;
    receivers.forEach(function (rc) { rc.rise = true; }); // everything lights up softly once
    if (replay) replay.hidden = false;
  }
  function startBuild() {
    building = true;
    buildTime = 0;
    runSteps(0);
    paths.forEach(function (pa) { pa.pulses.forEach(function (pu) { pu.mesh.visible = false; }); });
    rings.forEach(function (m) { m.material.opacity = 0; });
    if (replay) replay.hidden = true;
  }

  // "Replay" button (appears after the build)
  var replay = null;
  if (building) {
    replay = document.createElement("button");
    replay.type = "button";
    replay.className = "tower-replay";
    replay.setAttribute("aria-label", box.getAttribute("data-replay-label") || "Replay tower build animation");
    replay.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 12a8 8 0 1 0 2.4-5.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    replay.hidden = true;
    replay.addEventListener("click", startBuild);
    box.parentElement.appendChild(replay);
  }

  // ---------- sizing, input, visibility ----------
  function resize() {
    var w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the scene's width: wide boxes can come closer.
    var hHalf = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect);
    camDist = Math.min(34, Math.max(22, 10.5 / Math.tan(hHalf)));
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  canvas.addEventListener("pointerdown", function (e) { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", function (e) { if (dragging) { group.rotation.y += (e.clientX - lastX) * 0.008; lastX = e.clientX; } });
  canvas.addEventListener("pointerup", function () { dragging = false; });
  canvas.addEventListener("pointercancel", function () { dragging = false; });
  var hero = box.closest(".hero") || document.body;
  hero.addEventListener("pointermove", function (e) {
    var rect = hero.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(box);
  }

  box.parentElement.classList.add("has-3d");

  var orange = new T.Color(C.orange);
  var camX = 0, prev = 0;
  if (building) startBuild(); else finishBuild();

  (function loop(t) {
    requestAnimationFrame(loop);
    // Off screen (or a hidden tab, where the browser stops this loop): pause.
    if (!visible) { prev = t; return; }
    var s = t / 1000, dt = Math.min(0.05, (t - prev) / 1000 || 0.016);
    var prevBuild = prev;
    prev = t;
    if (!dragging) group.rotation.y += dt * SPEED.ROTATE;

    // gentle camera bob and pointer parallax
    camX += (pointerX * 2.2 - camX) * SPEED.PARALLAX;
    camera.position.set(camX, 8.4 + Math.sin(s * SPEED.BOB) * 0.25, camDist);
    camera.lookAt(0, 4.3, 0);

    if (building) {
      // The build follows real time even on slow devices (up to 1/4 s per frame).
      buildTime += Math.min(0.25, (t - prevBuild) / 1000 || 0.016);
      var f = buildTime / SPEED.BUILD_SECONDS;
      if (f >= 1) finishBuild(); else runSteps(f);
    } else {
      liveClock += dt;
      var live = liveClock, liveFade = ease(clamp01(live / 2.5));

      rings.forEach(function (m, n) {
        var p = (live * SPEED.RINGS + n / 3) % 1;
        m.scale.setScalar(0.8 + p * 6);
        m.material.opacity = (1 - p) * Math.min(1, p * 6) * 0.4;
      });
      var b = 0.5 + 0.5 * Math.sin(s * SPEED.BEACON * 2);
      beacon.scale.setScalar(1 + 0.25 * b);
      beaconGlow.material.opacity = (0.12 + 0.25 * b) * liveFade;

      paths.forEach(function (pa) {
        pa.pulses.forEach(function (pu) {
          var p = (live * SPEED.SIGNAL * pa.rate + pa.delay + pu.offset) % 1;
          pu.mesh.visible = true;
          pa.curve.getPoint(ease(p), pu.mesh.position);
          var fd = Math.min(1, p * 6, (1 - p) * 8) * liveFade;
          pu.mesh.scale.setScalar(0.3 + 0.7 * fd);
          pu.mesh.material.opacity = fd;
          if (p < pu.last) pa.rc.rise = true; // came round again: the light has arrived
          pu.last = p;
        });
      });
    }
    if (building) beaconGlow.material.opacity = 0.3 * beacon.scale.x;

    receivers.forEach(function (rc) {
      if (rc.rise) { rc.glow += (1 - rc.glow) * Math.min(1, dt * SPEED.GLOW_IN); if (rc.glow > 0.95) rc.rise = false; }
      else rc.glow = Math.max(0, rc.glow - dt * SPEED.GLOW_OUT);
      var g = ease(rc.glow);
      rc.halo.material.opacity = g * 0.85;
      rc.halo.scale.setScalar(1 + (1 - g) * 0.6);
      rc.accents.forEach(function (mat) { mat.color.copy(rc.base).lerp(orange, g); });
    });

    renderer.render(scene, camera);
  })(0);
});
