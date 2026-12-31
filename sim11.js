// Simulasi 1.1 · Operasi Algebra (Minggu 1). Ungkapan: p·x + s·x + q·y + r
import * as THREE from "./vendor/three.module.js";

(function () {
  function mount(rootEl) {
    var root = rootEl;

  var COL = { pos: 0xdc2626, neg: 0x475569, y: 0x2563eb, c: 0xf59e0b };
  var S = { p: 3, s: -1, q: 2, r: 4 }; // ungkapan asal: 3x − x + 2y + 4
  var MERGE_TARGET = 0, mergeT = 0, show2D = false;
  var renderer, scene, camera, raycaster;
  var xItems = [], yItems = [], cItems = [];

  // ---------- helpers ----------
  function termStr(c, v, first) {
    if (c === 0) return "";
    var abs = Math.abs(c);
    var body = (abs === 1 && v ? "" : String(abs)) + v;
    if (first) return (c < 0 ? "−" : "") + body;
    return " " + (c < 0 ? "− " : "+ ") + body;
  }
  function build(parts) {
    // Buang sebutan sifar dahulu, supaya sebutan pertama tiada ruang/tanda di depan
    var live = parts.filter(function (t) { return t[0] !== 0; });
    if (live.length === 0) return "0";
    return live.map(function (t, i) { return termStr(t[0], t[1], i === 0); }).join("");
  }
  function expression() { return build([[S.p, "x"], [S.s, "x"], [S.q, "y"], [S.r, ""]]); }
  function simplified() { return build([[S.p + S.s, "x"], [S.q, "y"], [S.r, ""]]); }
  function slot(i, cx) {
    var col = i % 2, row = Math.floor(i / 2);
    return new THREE.Vector3(cx + (col - 0.5) * 0.7, 0.35 + row * 0.66, 0);
  }

  // ---------- markup ----------
  root.innerHTML =
    '<div class="sim-head"><h3>Simulasi 1.1 · Operasi Algebra</h3>' +
    '<span class="badge">Minggu 1 · 2 jam</span></div>' +
    '<p class="sim-expr" id="s11-expr"></p>' +
    '<div class="sim-body">' +
    '  <div class="sim-stage">' +
    '    <div id="s11-3d" class="sim-canvas"></div>' +
    '    <div id="s11-2d" class="sim-2d" hidden></div>' +
    '    <button type="button" id="s11-toggle" class="btn btn-sm btn-secondary sim-toggle">Lihat 2D</button>' +
    '    <div class="sim-legend"><span><i style="background:#dc2626"></i>x</span>' +
    '      <span><i style="background:#2563eb"></i>y</span>' +
    '      <span><i style="background:#f59e0b"></i>Pemalar</span>' +
    '      <span><i style="background:#475569"></i>Negatif</span></div>' +
    '  </div>' +
    '  <div class="sim-controls">' +
    '    <label>x pertama <input type="range" min="-5" max="5" step="1" id="s11-p"><b id="s11-pv"></b></label>' +
    '    <label>x kedua <input type="range" min="-5" max="5" step="1" id="s11-s"><b id="s11-sv"></b></label>' +
    '    <label>y <input type="range" min="-5" max="5" step="1" id="s11-q"><b id="s11-qv"></b></label>' +
    '    <label>Pemalar <input type="range" min="-5" max="5" step="1" id="s11-r"><b id="s11-rv"></b></label>' +
    '    <button type="button" id="s11-merge" class="btn">🧲 Cantum sebutan serupa</button>' +
    '  </div>' +
    '</div>' +
    '<div class="sim-readout">Ringkas: <strong id="s11-simpl"></strong></div>' +
    '<div class="sim-actions">' +
    '  <button type="button" id="s11-concept-btn" class="btn">💡 Cara Faham Konsep</button>' +
    '  <button type="button" id="s11-challenge" class="btn btn-secondary">🎲 Cuba Sekarang</button>' +
    '</div>' +
    '<div id="s11-concept" class="sim-concept" hidden>' +
    '  <div class="formula-box"><strong>Guna bila:</strong> sebutan dengan huruf sama.<br>' +
    '  <span class="formula">3x + 2x = 5x</span> &nbsp; (cantum pekali sahaja)</div>' +
    '  <div class="steps" id="s11-steps"></div>' +
    '  <div class="wrong-right"><div class="wrong">✖ Salah: 2x + 3y = 5xy</div>' +
    '  <div class="right">✔ Betul: 2x + 3y kekal</div></div>' +
    '  <div class="memory">🧠 <strong>Ingat Ini:</strong> Syiling emas (pemalar) tak boleh cantum dengan kotak x atau y.</div>' +
    '</div>' +
    '<div id="s11-challenge-box" class="sim-challenge" hidden></div>' +
    '<div class="mini-check" id="s11-check">' +
    '  <h4>Uji 1 Soalan</h4>' +
    '  <p>Permudahkan: <strong>3x + 2y + x − y + 4</strong></p>' +
    '  <div class="answer-box" id="s11-ans">&nbsp;</div>' +
    '  <div class="keypad" id="s11-keys"></div>' +
    '  <p class="check-msg" id="s11-msg" aria-live="polite"></p>' +
    '</div>';

  var STEPS = [
    ["🔴 Cari kotak x yang sama jenis", "Cari sebutan x"],
    ["🧲 Gerak ke satu timbunan", "Kumpulkan yang serupa"],
    ["🔢 Kira: tambah atau tolak", "Tambah / tolak pekali"],
    ["📝 Tulis semula ungkapan", "Hasil ringkas"]
  ];
  var stepsEl = document.getElementById("s11-steps");
  stepsEl.innerHTML = STEPS.map(function (st, i) {
    return '<button type="button" class="step" data-i="' + i + '"><span>' + st[0] +
      '</span><em>→ ' + st[1] + '</em></button>';
  }).join("");
  stepsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".step");
    if (!b) return;
    stepsEl.querySelectorAll(".step").forEach(function (x) { x.classList.toggle("done", Number(x.dataset.i) <= Number(b.dataset.i)); });
  });

  var keys = ["1", "2", "3", "4", "5", "x", "y", "+", "−", "⌫", "Hantar"];
  var answer = "";
  var keypad = document.getElementById("s11-keys");
  keypad.innerHTML = keys.map(function (k) {
    return '<button type="button" class="key" data-k="' + k + '">' + k + '</button>';
  }).join("");
  keypad.addEventListener("click", function (e) {
    var b = e.target.closest(".key");
    if (!b) return;
    var k = b.dataset.k;
    if (k === "⌫") answer = answer.slice(0, -1);
    else if (k === "Hantar") checkAnswer();
    else answer += k;
    document.getElementById("s11-ans").textContent = answer || "\u00a0";
  });

  function checkAnswer() {
    var norm = function (t) { return t.replace(/\s+/g, "").replace(/−/g, "-").split("+").sort().join("+"); };
    var msg = document.getElementById("s11-msg");
    if (norm(answer) === norm("4x + y + 4")) {
      msg.textContent = "✔ Betul! Ungkapan jadi 4x + y + 4.";
      msg.className = "check-msg ok";
    } else {
      msg.textContent = "✖ Belum betul. Cantum x dengan x dulu, kemudian y dengan y.";
      msg.className = "check-msg bad";
    }
  }

  // ---------- sliders & text ----------
  var sliders = { p: "s11-p", s: "s11-s", q: "s11-q", r: "s11-r" };
  Object.keys(sliders).forEach(function (k) {
    var el = document.getElementById(sliders[k]);
    el.value = S[k];
    el.addEventListener("input", function () {
      S[k] = Number(el.value);
      refresh();
    });
  });
  document.getElementById("s11-merge").addEventListener("click", function () {
    MERGE_TARGET = MERGE_TARGET ? 0 : 1;
    this.textContent = MERGE_TARGET ? "↩ Asingkan" : "🧲 Cantum sebutan serupa";
  });
  document.getElementById("s11-toggle").addEventListener("click", function () {
    show2D = !show2D;
    this.textContent = show2D ? "Lihat 3D" : "Lihat 2D";
    document.getElementById("s11-3d").hidden = show2D;
    document.getElementById("s11-2d").hidden = !show2D;
    refresh();
  });
  document.getElementById("s11-concept-btn").addEventListener("click", function () {
    var box = document.getElementById("s11-concept");
    box.hidden = !box.hidden;
  });
  document.getElementById("s11-challenge").addEventListener("click", function () {
    var rnd = function () { return Math.floor(Math.random() * 9) - 4; };
    S.p = rnd(); S.s = rnd(); S.q = rnd(); S.r = rnd();
    ["p", "s", "q", "r"].forEach(function (k) { document.getElementById(sliders[k]).value = S[k]; });
    var box = document.getElementById("s11-challenge-box");
    box.hidden = false;
    box.innerHTML = "🎲 <strong>Cuba:</strong> Tulis <em>" + expression() +
      "</em> dalam bentuk ringkas. Lihat kotak bercantum, kemudian semak.";
    refresh();
  });

  function refresh() {
    document.getElementById("s11-expr").textContent = expression();
    document.getElementById("s11-simpl").textContent = simplified();
    ["p", "s", "q", "r"].forEach(function (k) {
      document.getElementById(sliders[k] + "v").textContent = S[k];
    });
    if (show2D) render2D();
  }

  function blocks(n, cls) {
    var out = "";
    for (var i = 0; i < Math.abs(n); i++) out += '<span class="blk ' + cls + (n < 0 ? " neg" : "") + '"></span>';
    return out || '<span class="muted">kosong</span>';
  }
  function render2D() {
    var el = document.getElementById("s11-2d");
    var merged = S.p + S.s;
    el.innerHTML =
      '<div class="row"><span class="row-label">x pertama</span>' + blocks(S.p, "bx") + '</div>' +
      '<div class="row"><span class="row-label">x kedua</span>' + blocks(S.s, "bx") + '</div>' +
      '<div class="row"><span class="row-label">y</span>' + blocks(S.q, "by") + '</div>' +
      '<div class="row"><span class="row-label">Pemalar</span>' + blocks(S.r, "bc") + '</div>' +
      '<div class="row sum"><span class="row-label">Jumlah x</span>' + blocks(merged, "bx") + '</div>';
  }

  // ---------- 3D ----------
  function init3D() {
    var host = document.getElementById("s11-3d");
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 4.6, 16);
    camera.lookAt(0, 1.5, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    var sun = new THREE.DirectionalLight(0xffffff, 0.8);
    sun.position.set(3, 8, 6);
    scene.add(sun);
    var table = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 4), new THREE.MeshStandardMaterial({ color: 0x334155 }));
    table.position.set(0, -0.1, 0);
    scene.add(table);

    var box = new THREE.BoxGeometry(0.55, 0.55, 0.55);
    for (var i = 0; i < 10; i++) {
      var m = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: COL.pos, roughness: 0.4 }));
      scene.add(m);
      xItems.push(m);
    }
    for (var j = 0; j < 5; j++) {
      var my = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: COL.y, roughness: 0.4 }));
      scene.add(my);
      yItems.push(my);
      var coin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 18), new THREE.MeshStandardMaterial({ color: COL.c, metalness: 0.5, roughness: 0.3 }));
      coin.rotation.x = Math.PI / 2;
      scene.add(coin);
      cItems.push(coin);
    }

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
    raycaster = null;
    new ResizeObserver(function () { resize3D(host); }).observe(host);
    resize3D(host);
  }

  function resize3D(host) {
    var w = host.clientWidth, h = host.clientHeight;
    if (!renderer || w < 10 || h < 10) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + "px";
    renderer.domElement.style.height = h + "px";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function sgnColor(v) { return v < 0 ? COL.neg : COL.pos; }

  function animate() {
    if (!root.isConnected) {
      // Kontena ditukar (minggu lain): lepaskan konteks WebGL
      if (renderer) { renderer.forceContextLoss(); renderer.dispose(); renderer = null; }
      return;
    }
    requestAnimationFrame(animate);
    if (show2D) return;
    mergeT += ((MERGE_TARGET) - mergeT) * 0.08;
    var eased = mergeT * mergeT * (3 - 2 * mergeT);
    var pCount = Math.abs(S.p), sCount = Math.abs(S.s);
    var mCount = Math.abs(S.p + S.s);
    var mColor = new THREE.Color(sgnColor(S.p + S.s));
    var pColor = new THREE.Color(sgnColor(S.p));
    var sColor = new THREE.Color(sgnColor(S.s));

    xItems.forEach(function (m, i) {
      var visible = i < pCount + sCount;
      var sep = i < pCount ? slot(i, -4.4) : slot(i - pCount, -1.6);
      var mer = slot(i, -3.0);
      var target = i < mCount ? mer : sep;
      m.position.lerpVectors(sep, target, eased);
      // Kotak lebihan hilang bila dicantum; kotak tak wujud tak ditunjuk
      var keep = visible && (!MERGE_TARGET || i < mCount);
      var scaleTo = keep ? 1 : 0.0001;
      m.scale.setScalar(m.scale.x + (scaleTo - m.scale.x) * 0.15);
      var c = eased > 0.5 ? mColor : (i < pCount ? pColor : sColor);
      m.material.color.copy(c);
    });

    yItems.forEach(function (m, i) {
      m.position.copy(slot(i, 1.6));
      var t = i < Math.abs(S.q) ? 1 : 0.0001;
      m.scale.setScalar(m.scale.x + (t - m.scale.x) * 0.15);
      m.material.color.set(S.q < 0 ? COL.neg : COL.y);
    });
    cItems.forEach(function (m, i) {
      var p = slot(i, 4.4);
      m.position.copy(p);
      var t = i < Math.abs(S.r) ? 1 : 0.0001;
      m.scale.setScalar(m.scale.x + (t - m.scale.x) * 0.15);
      m.material.color.set(S.r < 0 ? COL.neg : COL.c);
    });

    renderer.render(scene, camera);
  }


  init3D();
    refresh();
    animate();
  }

  // Pasang simulasi bila Pengajaran minggu 1 dipaparkan
  window.addEventListener("dum:week-rendered", function (e) {
    if (e.detail.week !== 1) return;
    var slot = e.detail.container.querySelector("#week-sim-slot");
    if (slot) mount(slot);
  });
})();
