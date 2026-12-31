// Dunia 3D: pulau unit 3D (Three.js). Klik kotak minggu untuk buka Pengajaran.
import * as THREE from "./vendor/three.module.js";

(function () {
  var DATA = window.APP_DATA;
  var STATE_KEY = "dum10122_app_state_v1";
  var COLORS = { U1: 0x2563eb, U2: 0x16a34a, U3: 0xd97706, U4: 0x9333ea, U5: 0xdc2626 };

  var panel = document.getElementById("panel-world");
  var stage = document.getElementById("world-stage");
  var tip = document.getElementById("world-tip");
  var legend = document.getElementById("world-legend");
  if (!panel || !stage || !DATA) return;

  var renderer, scene, camera, world, raycaster, inited = false;
  var units = [], tiles = [];
  var pointer = new THREE.Vector2(-9, -9);
  var hovered = null, dragging = false, moved = 0, lastX = 0, rotVel = 0;
  var spin = true, explode = 0, explodeTarget = 0;

  function selectedWeek() {
    try { return JSON.parse(localStorage.getItem(STATE_KEY)).selectedWeek || 0; }
    catch (e) { return 0; }
  }

  function groupByUnit() {
    var byUnit = {};
    DATA.weeks.forEach(function (w) { (byUnit[w.unit] = byUnit[w.unit] || []).push(w); });
    return Object.keys(byUnit).sort().map(function (uid) {
      return { uid: uid, weeks: byUnit[uid].sort(function (a, b) { return a.week - b.week; }) };
    });
  }

  function buildLegend(list) {
    legend.innerHTML = list.map(function (u) {
      var nums = u.weeks.map(function (w) { return w.week; }).join(", ");
      var hex = "#" + COLORS[u.uid].toString(16).padStart(6, "0");
      return '<li><span class="legend-chip" style="background:' + hex + '"></span>' +
        '<span><strong>' + u.uid.replace("U", "Unit ") + '</strong> · Minggu ' + nums + '</span></li>';
    }).join("");
  }

  function build() {
    var list = groupByUnit();
    var n = list.length;
    var sel = selectedWeek();
    buildLegend(list);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 12, 19);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    var sun = new THREE.DirectionalLight(0xffffff, 0.9);
    sun.position.set(5, 10, 7);
    scene.add(sun);

    var grid = new THREE.GridHelper(16, 16, 0x334155, 0x1e293b);
    grid.position.y = -0.6;
    scene.add(grid);

    world = new THREE.Group();
    scene.add(world);

    list.forEach(function (u, i) {
      var g = new THREE.Group();
      var a = (i / n) * Math.PI * 2 - Math.PI / 2;
      var dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      g.userData = { dir: dir, base: dir.clone().multiplyScalar(4.4) };
      g.position.copy(g.userData.base);

      var plate = new THREE.Mesh(
        new THREE.CylinderGeometry(1.9, 2.2, 0.35, 8),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(COLORS[u.uid]).multiplyScalar(0.55), roughness: 0.7 })
      );
      plate.position.y = -0.2;
      g.add(plate);

      var rows = Math.ceil(u.weeks.length / 3);
      u.weeks.forEach(function (w, k) {
        var col = k % 3, row = Math.floor(k / 3);
        var isSel = w.week === sel;
        var mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(COLORS[u.uid]).lerp(new THREE.Color(0xffffff), 0.45), roughness: 0.35,
          emissive: isSel ? 0xfacc15 : 0x000000,
          emissiveIntensity: isSel ? 0.6 : 0
        });
        var m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), mat);
        var baseY = 0.45;
        m.position.set((col - 1) * 0.62, baseY, (row - (rows - 1) / 2) * 0.62);
        m.userData = { week: w.week, title: w.title, unit: u.uid, baseY: baseY, scale: 1 };
        g.add(m);
        tiles.push(m);
      });

      world.add(g);
      units.push(g);
    });
    world.rotation.y = 0;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.insertBefore(renderer.domElement, tip);
    raycaster = new THREE.Raycaster();
    bindEvents();
    new ResizeObserver(resize).observe(stage);
    resize();
  }

  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!renderer || w < 10 || h < 10) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + "px";
    renderer.domElement.style.height = h + "px";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function pickTile(e) {
    var r = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    var hit = raycaster.intersectObjects(tiles, false)[0];
    return hit ? hit.object : null;
  }

  function bindEvents() {
    var el = renderer.domElement;
    el.addEventListener("pointerdown", function (e) {
      dragging = true; moved = 0; lastX = e.clientX; rotVel = 0; spin = false;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", function (e) {
      if (dragging) {
        var dx = e.clientX - lastX;
        moved += Math.abs(dx);
        lastX = e.clientX;
        rotVel = dx * 0.005;
        world.rotation.y += rotVel;
        tip.hidden = true;
        return;
      }
      var t = pickTile(e);
      hovered = t;
      el.style.cursor = t ? "pointer" : "grab";
      if (t) {
        tip.hidden = false;
        tip.textContent = "Minggu " + t.userData.week + " · " + t.userData.title;
        var rect = stage.getBoundingClientRect();
        tip.style.left = Math.min(e.clientX - rect.left + 12, rect.width - 200) + "px";
        tip.style.top = (e.clientY - rect.top + 12) + "px";
      } else {
        tip.hidden = true;
      }
    });
    el.addEventListener("pointerup", function (e) {
      dragging = false;
      if (moved < 6) {
        var t = pickTile(e);
        if (t) {
          window.dispatchEvent(new CustomEvent("dum:open-week", { detail: { week: t.userData.week } }));
        }
      }
    });
    el.addEventListener("pointerleave", function () { tip.hidden = true; });

    document.getElementById("btn-world-explode").addEventListener("click", function () {
      explodeTarget = explodeTarget ? 0 : 1;
      this.textContent = explodeTarget ? "🔁 Cantum" : "💥 Pecah";
    });
    document.getElementById("btn-world-reset").addEventListener("click", function () {
      explodeTarget = 0;
      document.getElementById("btn-world-explode").textContent = "💥 Pecah";
      rotVel = 0; spin = true;
      world.rotation.y = 0;
    });
  }

  function loop() {
    requestAnimationFrame(loop);
    if (!inited || panel.hidden) return;

    explode += (explodeTarget - explode) * 0.08;
    units.forEach(function (g) {
      g.position.copy(g.userData.base).addScaledVector(g.userData.dir, explode * 1.6);
    });
    tiles.forEach(function (t) {
      var lift = t.userData.baseY + explode * 0.9;
      t.position.y = lift;
      var target = t === hovered ? 1.2 : 1;
      t.userData.scale += (target - t.userData.scale) * 0.2;
      t.scale.setScalar(t.userData.scale);
    });

    if (!dragging) {
      if (spin) world.rotation.y += 0.003;
      else { rotVel *= 0.95; world.rotation.y += rotVel; }
    }
    renderer.render(scene, camera);
  }

  function init() {
    if (inited) return;
    inited = true;
    build();
  }

  document.querySelectorAll('.nav-tab[data-tab="world"]').forEach(function (b) {
    b.addEventListener("click", init);
  });
  document.addEventListener("DOMContentLoaded", function () {
    if (!panel.hidden) init();
  });
  loop();
})();
