// Interactive 3D illustration for the top of the "Operations and maintenance"
// page (three.js, no external assets). A finished tower site on a fenced
// compound with an equipment shelter, battery cabinet, generator and solar
// panels. In a slow loop a service pickup drives up the access road and parks,
// a technician walks to the tower and climbs partway up, check marks appear on
// the serviced equipment, and a floating monitoring screen shows a heartbeat
// line and three status lights (prevent, respond, improve) turning from amber
// to green. A thin data line links the tower to the screen. Drag to rotate.
// A generic illustration only: no real sites, data or claims.
// Starts when it scrolls into view and pauses when off screen or in a hidden
// tab. Visitors who prefer reduced motion see one still frame. If WebGL is not
// available, the flat drawing that was there before stays in place.

// ===================== SPEED: make the motion faster or slower ===========
// Smaller numbers = slower, calmer motion. 0 stops that movement.
var OPS_SPEED = {
  CYCLE_SECONDS: 48, // one full visit: drive in, service, drive out (bigger = slower)
  ROTATE: 0.03,      // auto-rotation of the whole scene
  DATA: 0.1,         // light travelling along the data line (trips per second)
  RINGS: 0.12,       // signal rings spreading from the antennas
  BEACON: 1.0,       // blink of the orange light on top of the tower
  BOB: 0.12          // gentle up-and-down drift of the camera
};
// =========================================================================

// Started by the scene loader in main.js once the page has loaded and this
// picture is on screen (see "3D scenes" there).
(window.yotlScene || function (f) { window.addEventListener("load", f); })(function () {
  "use strict";
  var box = document.getElementById("ops3d");
  if (!box || !window.THREE) return;
  try { if (!document.createElement("canvas").getContext("webgl")) return; } catch (e) { return; }
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = window.THREE, V = T.Vector3, S = OPS_SPEED;
  var C = {
    white: 0xffffff, light: 0xe3ebf8, pale: 0xc9d8f0, brace: 0x9fb7dc, blue: 0x1b56b5, navy: 0x0f2f6b,
    orange: 0xf47b20, amber: 0xf2b134, green: 0x2fae6a, concrete: 0x8d9bb5, road: 0x2a3d63, tyre: 0x14213d,
    solar: 0x16397a, skin: 0xd9a67e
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

  // ---------- helpers ----------
  var M = {};
  function mat(color) {
    if (!M[color]) M[color] = new T.MeshLambertMaterial({ color: color });
    return M[color];
  }
  function basic(color, opacity, additive) {
    return new T.MeshBasicMaterial({ color: color, transparent: opacity < 1, opacity: opacity, depthWrite: opacity >= 1,
      blending: additive ? T.AdditiveBlending : T.NormalBlending });
  }
  var lineMat = new T.LineBasicMaterial({ color: C.brace });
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
    (parent || group).add(o);
    return o;
  }
  function lines(points, m, parent) {
    var l = new T.LineSegments(new T.BufferGeometry().setFromPoints(points), m);
    (parent || group).add(l);
    return l;
  }
  function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function phase(t, a, b) { return smooth((t - a) / (b - a)); }

  // ---------- ground ----------
  var floor = new T.Mesh(new T.CircleGeometry(9, 48), basic(0x1d4387, 0.35));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  group.add(floor);
  for (var gr = 1; gr <= 4; gr++) {
    var rm = new T.Mesh(new T.RingGeometry(gr * 2.1 - 0.02, gr * 2.1 + 0.02, 64),
      new T.MeshBasicMaterial({ color: 0x3d63a8, transparent: true, opacity: 0.5, side: T.DoubleSide, depthWrite: false }));
    rm.rotation.x = -Math.PI / 2;
    group.add(rm);
  }

  // ---------- compound: pad, fence, gate ----------
  var CX = 0.4, CZ = 0, HW = 2.6, HD = 2.2; // compound centre and half sizes
  mesh(box1, mat(C.concrete), HW * 2, 0.12, HD * 2, CX, 0.06, CZ);
  var fence = [], posts = mat(C.light);
  var corners = [[-HW, -HD], [HW, -HD], [HW, HD], [-HW, HD]];
  for (var s = 0; s < 4; s++) {
    var a = corners[s], b = corners[(s + 1) % 4];
    var steps = 6;
    for (var k = 0; k < steps; k++) {
      var x = a[0] + (b[0] - a[0]) * k / steps, z = a[1] + (b[1] - a[1]) * k / steps;
      // leave a gate gap on the front side, facing the road
      if (s === 3 && (k === 2 || k === 3)) continue;
      mesh(cyl, posts, 0.035, 0.7, 0.035, CX + x, 0.47, CZ + z);
      var nx = a[0] + (b[0] - a[0]) * (k + 1) / steps, nz = a[1] + (b[1] - a[1]) * (k + 1) / steps;
      if (s === 3 && (k === 1 || k === 2 || k === 3)) continue;
      fence.push(new V(CX + x, 0.78, CZ + z), new V(CX + nx, 0.78, CZ + nz), new V(CX + x, 0.4, CZ + z), new V(CX + nx, 0.4, CZ + nz));
    }
  }
  lines(fence, new T.LineBasicMaterial({ color: C.pale }));

  // ---------- tower ----------
  var TX = CX - 0.8, TZ = CZ - 0.5, TH = 4.5, tower = new T.Group();
  tower.position.set(TX, 0.12, TZ);
  group.add(tower);
  (function () {
    var base = 0.6, top = 0.22, levels = 8, pts = [];
    var cornersAt = function (y) {
      var w = base + (top - base) * (y / TH);
      return [new V(-w, y, -w), new V(w, y, -w), new V(w, y, w), new V(-w, y, w)];
    };
    var b0 = cornersAt(0), t0 = cornersAt(TH);
    for (var i = 0; i < 4; i++) rod(b0[i], t0[i], 0.07, mat(C.white), tower);
    for (var l = 0; l < levels; l++) {
      var c0 = cornersAt(TH * l / levels), c1 = cornersAt(TH * (l + 1) / levels);
      for (var q = 0; q < 4; q++) {
        var n = (q + 1) % 4;
        pts.push(c1[q], c1[n], c0[q], c1[n], c0[n], c1[q]);
      }
    }
    lines(pts, lineMat, tower);
    // ladder on the front face, where the technician climbs
    var lad = [];
    for (var r = 0; r < 24; r++) { var y = 0.2 + r * 0.17; lad.push(new V(-0.12, y, 0.66 - y * 0.08), new V(0.12, y, 0.66 - y * 0.08)); }
    lad.push(new V(-0.12, 0.1, 0.67), new V(-0.12, 4.2, 0.32), new V(0.12, 0.1, 0.67), new V(0.12, 4.2, 0.32));
    lines(lad, new T.LineBasicMaterial({ color: C.orange }), tower);
    // platform, antennas, dish, mast
    mesh(new T.CylinderGeometry(0.55, 0.55, 0.05, 4), mat(C.pale), 1, 1, 1, 0, TH - 0.35, 0, tower).rotation.y = Math.PI / 4;
    for (var k = 0; k < 3; k++) {
      var an = k * Math.PI * 2 / 3;
      var pnl = mesh(box1, mat(C.light), 0.14, 0.62, 0.22, Math.cos(an) * 0.45, TH - 0.05, Math.sin(an) * 0.45, tower);
      pnl.rotation.y = -an;
    }
    var dish = mesh(new T.CylinderGeometry(0.28, 0.08, 0.12, 18), mat(C.white), 1, 1, 1, 0.36, TH - 0.9, 0.1, tower);
    dish.rotation.z = Math.PI / 2;
    mesh(cyl, mat(C.white), 0.035, 0.6, 0.035, 0, TH + 0.3, 0, tower);
  })();
  var beacon = new T.Mesh(new T.SphereGeometry(0.1, 12, 10), basic(C.orange, 1));
  beacon.position.set(0, TH + 0.62, 0);
  tower.add(beacon);
  var rings = [];
  for (var ri = 0; ri < 3; ri++) {
    var ring = new T.Mesh(new T.TorusGeometry(1, 0.025, 6, 40), basic(C.orange, 0.5));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = TH - 0.05;
    tower.add(ring);
    rings.push({ m: ring, phase: ri / 3 });
  }

  // ---------- equipment ----------
  var shelter = new T.Group(); shelter.position.set(CX + 1.35, 0.12, CZ - 0.9); group.add(shelter);
  mesh(box1, mat(C.light), 1.5, 0.95, 1.0, 0, 0.48, 0, shelter);
  mesh(box1, mat(C.blue), 1.62, 0.1, 1.12, 0, 1.0, 0, shelter);
  mesh(box1, mat(C.navy), 0.36, 0.62, 0.04, -0.35, 0.33, 0.51, shelter);
  mesh(box1, mat(C.pale), 0.3, 0.2, 0.04, 0.35, 0.65, 0.51, shelter);

  var battery = new T.Group(); battery.position.set(CX + 1.7, 0.12, CZ + 0.55); group.add(battery);
  mesh(box1, mat(C.white), 0.55, 0.85, 0.5, 0, 0.43, 0, battery);
  mesh(box1, mat(C.orange), 0.1, 0.22, 0.02, 0, 0.55, 0.26, battery);

  var gen = new T.Group(); gen.position.set(CX + 0.4, 0.12, CZ + 1.25); group.add(gen);
  mesh(box1, mat(C.pale), 1.0, 0.6, 0.6, 0, 0.3, 0, gen);
  mesh(cyl, mat(C.navy), 0.05, 0.45, 0.05, 0.38, 0.8, -0.18, gen);
  var fan = mesh(new T.CylinderGeometry(0.2, 0.2, 0.03, 20), mat(C.navy), 1, 1, 1, -0.2, 0.32, 0.31, gen);
  fan.rotation.x = Math.PI / 2;

  // solar panels outside the fence, behind the compound
  var solarMat = new T.MeshLambertMaterial({ color: C.solar, emissive: 0x0a2a6a, emissiveIntensity: 0.4 });
  for (var sp = 0; sp < 3; sp++) {
    var sg = new T.Group(); sg.position.set(CX - 2.0 + sp * 1.35, 0, CZ - HD - 1.1); group.add(sg);
    rod(new V(-0.45, 0, 0.2), new V(-0.45, 0.5, 0.2), 0.03, mat(C.light), sg);
    rod(new V(0.45, 0, 0.2), new V(0.45, 0.5, 0.2), 0.03, mat(C.light), sg);
    var panel = mesh(box1, solarMat, 1.15, 0.04, 0.75, 0, 0.62, 0, sg);
    panel.rotation.x = -0.55;
    var gl = [];
    for (var gx = -1; gx <= 1; gx++) gl.push(new V(gx * 0.19, 0.03, -0.37), new V(gx * 0.19, 0.03, 0.37));
    gl.push(new V(-0.57, 0.03, 0), new V(0.57, 0.03, 0));
    lines(gl, new T.LineBasicMaterial({ color: 0x6f95d6 }), panel);
  }

  // ---------- access road ----------
  var GATE = new V(CX - HW + 0.0, 0.0, CZ + HD);
  var roadCurve = new T.CatmullRomCurve3([
    new V(-7.8, 0, 5.2), new V(-5.6, 0, 4.4), new V(-4.2, 0, 5.6), new V(-2.6, 0, 4.6),
    new V(GATE.x - 0.1, 0, GATE.z + 1.3), new V(GATE.x + 0.4, 0, GATE.z + 0.35)
  ]);
  (function () {
    var N = 90, l = [], r = [], dash = [];
    for (var i = 0; i <= N; i++) {
      var t = i / N, p = roadCurve.getPointAt(t), tan = roadCurve.getTangentAt(t);
      var side = new V(-tan.z, 0, tan.x).normalize().multiplyScalar(0.42);
      l.push(p.clone().add(side)); r.push(p.clone().sub(side));
      if (i % 6 < 3 && i < N) dash.push(new V(p.x, 0.03, p.z), roadCurve.getPointAt((i + 1) / N).setY(0.03));
    }
    var pos = [], idx = [];
    for (var j = 0; j <= N; j++) { pos.push(l[j].x, 0.015, l[j].z, r[j].x, 0.015, r[j].z); }
    for (var k = 0; k < N; k++) { var o = k * 2; idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    var g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    group.add(new T.Mesh(g, new T.MeshLambertMaterial({ color: C.road, side: T.DoubleSide })));
    lines(dash, new T.LineBasicMaterial({ color: 0x8aa3cf }));
  })();

  // ---------- service pickup ----------
  var truck = new T.Group(); group.add(truck);
  (function () {
    mesh(box1, mat(C.white), 0.55, 0.42, 0.62, 0.32, 0.38, 0, truck);       // cab
    mesh(box1, mat(C.blue), 0.04, 0.2, 0.52, 0.6, 0.45, 0, truck);         // windscreen
    mesh(box1, mat(C.white), 0.7, 0.24, 0.62, -0.32, 0.29, 0, truck);       // bed
    mesh(box1, mat(C.orange), 1.26, 0.06, 0.64, 0, 0.2, 0, truck);          // stripe
    mesh(box1, mat(C.orange), 0.14, 0.06, 0.3, 0.32, 0.62, 0, truck);       // roof light bar
    var wheel = new T.CylinderGeometry(0.13, 0.13, 0.1, 14);
    [[0.35, 0.3], [-0.38, 0.3], [0.35, -0.3], [-0.38, -0.3]].forEach(function (p) {
      var w = mesh(wheel, mat(C.tyre), 1, 1, 1, p[0], 0.13, p[1], truck);
      w.rotation.x = Math.PI / 2;
    });
  })();
  truck.scale.setScalar(0.95);

  // ---------- technician ----------
  var tech = new T.Group(); group.add(tech);
  mesh(new T.CylinderGeometry(0.09, 0.1, 0.36, 10), mat(C.navy), 1, 1, 1, 0, 0.18, 0, tech);       // legs
  mesh(new T.CylinderGeometry(0.11, 0.1, 0.3, 10), mat(C.orange), 1, 1, 1, 0, 0.5, 0, tech);       // vest
  mesh(new T.SphereGeometry(0.085, 12, 10), mat(C.skin), 1, 1, 1, 0, 0.73, 0, tech);               // head
  mesh(new T.SphereGeometry(0.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(C.white), 1, 1, 1, 0, 0.77, 0, tech); // hard hat
  tech.visible = false;

  // ---------- check badges on serviced equipment ----------
  function badge(parent, y) {
    var g = new T.Group(); g.position.set(0, y, 0); parent.add(g);
    mesh(new T.CylinderGeometry(0.2, 0.2, 0.05, 22), mat(C.green), 1, 1, 1, 0, 0, 0, g).rotation.x = Math.PI / 2;
    rod(new V(-0.09, 0.0, 0.03), new V(-0.03, -0.07, 0.03), 0.022, mat(C.white), g);
    rod(new V(-0.03, -0.07, 0.03), new V(0.1, 0.08, 0.03), 0.022, mat(C.white), g);
    g.scale.setScalar(0.001);
    return g;
  }
  var badges = [badge(shelter, 1.45), badge(battery, 1.15), badge(gen, 1.15), badge(tower, 2.9)];

  // ---------- monitoring screen (NOC) ----------
  var noc = new T.Group(); noc.position.set(-3.3, 3.0, -1.2); noc.rotation.y = 0.6; noc.scale.setScalar(1.25); group.add(noc);
  mesh(box1, basic(0x0b2557, 0.72), 2.4, 1.45, 0.05, 0, 0, 0, noc);
  lines([new V(-1.2, -0.72, 0.03), new V(1.2, -0.72, 0.03), new V(1.2, -0.72, 0.03), new V(1.2, 0.72, 0.03),
    new V(1.2, 0.72, 0.03), new V(-1.2, 0.72, 0.03), new V(-1.2, 0.72, 0.03), new V(-1.2, -0.72, 0.03)],
    new T.LineBasicMaterial({ color: 0x6f95d6 }), noc);
  // small header bar and grid lines inside the screen
  mesh(box1, basic(C.blue, 0.85), 2.3, 0.14, 0.02, 0, 0.6, 0.04, noc);
  var gridPts = [];
  for (var gy = 0; gy < 4; gy++) gridPts.push(new V(-1.1, -0.45 + gy * 0.2, 0.035), new V(0.5, -0.45 + gy * 0.2, 0.035));
  lines(gridPts, new T.LineBasicMaterial({ color: 0x24498c }), noc);
  var HB = 64, hbPos = new Float32Array(HB * 3);
  var hbGeo = new T.BufferGeometry();
  hbGeo.setAttribute("position", new T.BufferAttribute(hbPos, 3));
  var heart = new T.Line(hbGeo, new T.LineBasicMaterial({ color: C.green }));
  noc.add(heart);
  function beat(x) { // a calm ECG-like shape, repeating every 1 unit
    var f = x - Math.floor(x);
    if (f < 0.42) return 0;
    if (f < 0.47) return (f - 0.42) * 2.4;
    if (f < 0.52) return 0.12 - (f - 0.47) * 9;
    if (f < 0.57) return -0.33 + (f - 0.52) * 8.4;
    if (f < 0.62) return 0.09 - (f - 0.57) * 1.8;
    return 0;
  }
  function drawHeart(sec) {
    for (var i = 0; i < HB; i++) {
      var u = i / (HB - 1);
      hbPos[i * 3] = -1.1 + u * 1.6;
      hbPos[i * 3 + 1] = -0.15 + beat(u * 2.4 - sec * 0.35) * 0.9;
      hbPos[i * 3 + 2] = 0.04;
    }
    hbGeo.attributes.position.needsUpdate = true;
  }
  var lights = [];
  for (var li = 0; li < 3; li++) {
    var lm = basic(C.amber, 1);
    mesh(new T.SphereGeometry(0.09, 14, 10), lm, 1, 1, 1, 0.85, 0.3 - li * 0.32, 0.05, noc);
    mesh(box1, basic(0x3d63a8, 1), 0.3, 0.05, 0.02, 1.08, 0.3 - li * 0.32, 0.04, noc);
    lights.push(lm);
  }
  var amber = new T.Color(C.amber), green = new T.Color(C.green);

  // data line from the tower top to the screen, with a travelling light
  var dataCurve = new T.QuadraticBezierCurve3(new V(TX, TH + 0.3, TZ), new V(-2.4, TH + 1.4, -1.0), new V(-2.55, 3.85, -0.75));
  group.add(new T.Mesh(new T.TubeGeometry(dataCurve, 60, 0.025, 6, false), basic(0x7fb0ff, 0.6)));
  group.add(new T.Mesh(new T.TubeGeometry(dataCurve, 60, 0.08, 6, false), basic(0x7fb0ff, 0.12, true)));
  var pulse = new T.Mesh(new T.SphereGeometry(0.08, 12, 10), basic(0xdbe9ff, 1));
  pulse.add(new T.Mesh(new T.SphereGeometry(0.22, 12, 10), basic(0x7fb0ff, 0.3, true)));
  group.add(pulse);

  group.position.y = -1.9;

  // ---------- the service visit, as a function of loop time 0..1 ----------
  var PARK = 0.985, techBase = new V(TX + 0.05, 0.12, TZ + 0.9), carDoor = new V();
  function visit(t, sec) {
    // drive in 0.00-0.22, technician out 0.24-0.32, climb 0.34-0.5, service 0.5-0.62,
    // climb down 0.62-0.74, back to the truck 0.76-0.82, drive out 0.84-1.0
    var u;
    if (t < 0.22) u = PARK * phase(t, 0, 0.22);
    else if (t < 0.84) u = PARK;
    else u = PARK * (1 - phase(t, 0.84, 1));
    var p = roadCurve.getPointAt(Math.max(0.0001, u)), tan = roadCurve.getTangentAt(Math.max(0.0001, u));
    truck.position.set(p.x, 0.02, p.z);
    truck.rotation.y = Math.atan2(-tan.z, tan.x) + (t >= 0.84 ? Math.PI : 0);
    var fade = Math.min(phase(t, 0, 0.05), 1 - phase(t, 0.95, 1));
    truck.visible = fade > 0.02;
    truck.scale.setScalar(0.95 * (0.6 + 0.4 * fade));

    carDoor.set(p.x + 0.25, 0.12, p.z - 0.45);
    tech.visible = t > 0.24 && t < 0.82;
    if (tech.visible) {
      var walkOut = phase(t, 0.24, 0.32), climb = phase(t, 0.34, 0.5) - phase(t, 0.62, 0.74), walkBack = phase(t, 0.76, 0.82);
      var ground = new V().lerpVectors(carDoor, techBase, walkOut).lerp(carDoor, walkBack);
      var y = climb * 2.4;
      tech.position.set(ground.x, ground.y + y, ground.z - climb * 0.22);
      tech.rotation.y = climb > 0.02 ? Math.PI : Math.atan2(techBase.x - carDoor.x, techBase.z - carDoor.z) + (walkBack > 0 ? Math.PI : 0);
      tech.position.y += (climb < 0.02 && climb > -0.02) ? Math.abs(Math.sin(sec * 6)) * 0.03 * (walkOut < 1 || walkBack > 0 ? 1 : 0) : 0;
    }
    // check marks pop in as each part is serviced, and fade before the next visit
    var times = [0.3, 0.33, 0.36, 0.56];
    badges.forEach(function (b, i) {
      var k = phase(t, times[i], times[i] + 0.03) * (1 - phase(t, 0.92, 0.98));
      b.scale.setScalar(0.001 + k);
      b.rotation.y = Math.sin(sec * 0.8 + i) * 0.4;
    });
    // status lights: prevent, respond, improve turn green in turn
    var lt = [0.36, 0.58, 0.8];
    lights.forEach(function (m, i) {
      var k = phase(t, lt[i], lt[i] + 0.04) * (1 - phase(t, 0.94, 0.99));
      m.color.copy(amber).lerp(green, k);
    });
  }

  // ---------- sizing, interaction, animation ----------
  var camDist = 12.5, camY = 5.6, rotY = -0.35, dragging = false, lastX = 0, visible = false, running = false;
  function size() {
    var w = box.clientWidth || 400, h = box.clientHeight || 300;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camDist = w / h < 1.1 ? 15.5 : 12.5;
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener("resize", size);
  canvas.addEventListener("pointerdown", function (e) { dragging = true; lastX = e.clientX; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} });
  canvas.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.008;
    lastX = e.clientX;
    if (still) draw(performance.now(), 0.56);
  });
  var end = function () { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  var t0 = performance.now(), last = t0, loop = 0.02, data = 0;
  function draw(time, fixedLoop) {
    var sec = (time - t0) / 1000;
    group.rotation.y = rotY;
    camera.position.set(0, camY + (still ? 0 : Math.sin(sec * S.BOB) * 0.3), camDist);
    camera.lookAt(0, 0.7, 0);
    visit(fixedLoop != null ? fixedLoop : loop, sec);
    pulse.position.copy(dataCurve.getPointAt(data));
    drawHeart(still ? 0 : sec);
    rings.forEach(function (r) {
      var k = still ? r.phase : (sec * S.RINGS + r.phase) % 1;
      r.m.scale.setScalar(0.3 + k * 1.9);
      r.m.material.opacity = 0.5 * (1 - k);
    });
    beacon.material.color.setHex(still || Math.sin(sec * S.BEACON * 1.1) > -0.2 ? C.orange : 0x7a3a0c);
    fan.rotation.y = still ? 0 : sec * 2;
    renderer.render(scene, camera);
  }
  function frame(time) {
    if (!running) return;
    var dt = Math.min(0.1, (time - last) / 1000);
    last = time;
    if (!dragging) rotY += dt * S.ROTATE;
    if (S.CYCLE_SECONDS > 0) loop = (loop + dt / S.CYCLE_SECONDS) % 1;
    data = (data + dt * S.DATA) % 1;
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
    // one calm still frame: the technician on the tower, everything checked
    data = 0.6;
    draw(t0, 0.7);
    return;
  }
  draw(t0);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }).observe(box);
  } else { visible = true; start(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
});
