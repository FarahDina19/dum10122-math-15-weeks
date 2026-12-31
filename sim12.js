// Simulasi 1.2 · Kembangan: (a ± b)(c ± d) = ac ± ad ± bc + bd (model luas)
import * as THREE from "./vendor/three.module.js";

(function () {
  function mount(rootEl) {
    var root = rootEl;

  var V = { a: 4, b: 2, c: 3, d: 2, s1: 1, s2: 1 }; // s = +1 atau -1
  var K = 0.6;                                      // skala: 1 unit panjang = 0.42 unit 3D
  var explodeTarget = 0, explode = 0, show2D = false;
  var renderer, scene, camera;
  var pieces = [];

  // ---------- helpers ----------
  function termStr(c, v, first) {
    if (c === 0) return "";
    var abs = Math.abs(c);
    var body = (abs === 1 && v ? "" : String(abs)) + v;
    if (first) return (c < 0 ? "−" : "") + body;
    return " " + (c < 0 ? "− " : "+ ") + body;
  }
  function build(parts) {
    var live = parts.filter(function (t) { return t[0] !== 0; });
    if (live.length === 0) return "0";
    return live.map(function (t, i) { return termStr(t[0], t[1], i === 0); }).join("");
  }
  function brk(s) { return s < 0 ? " − " : " + "; }
  function lhsText() {
    return "(" + V.a + brk(V.s1) + V.b + ")(" + V.c + brk(V.s2) + V.d + ")";
  }
  function expandText() { return build([[1, "ac"], [V.s2, "ad"], [V.s1, "bc"], [V.s1 * V.s2, "bd"]]); }
  function numericLhs() { return (V.a + V.s1 * V.b) * (V.c + V.s2 * V.d); }
  function numericRhs() { return V.a * V.c + V.s2 * V.a * V.d + V.s1 * V.b * V.c + V.s1 * V.s2 * V.b * V.d; }

  // ---------- markup ----------
  root.innerHTML =
    '<div class="sim-head"><h3>Simulasi 1.2 · Kembangan</h3>' +
    '<span class="badge">Minggu 2 · 1.2</span></div>' +
    '<p class="sim-expr" id="s12-expr"></p>' +
    '<div class="sim-body">' +
    '  <div class="sim-stage">' +
    '    <div id="s12-3d" class="sim-canvas"></div>' +
    '    <div id="s12-2d" class="sim-2d" hidden></div>' +
    '    <button type="button" id="s12-toggle" class="btn btn-sm btn-secondary sim-toggle">Lihat 2D</button>' +
    '    <div class="sim-legend"><span><i style="background:#dc2626"></i>ac</span>' +
    '      <span><i style="background:#2563eb"></i>ad</span>' +
    '      <span><i style="background:#f59e0b"></i>bc</span>' +
    '      <span><i style="background:#16a34a"></i>bd</span>' +
    '      <span><i style="background:#475569"></i>Tolak</span></div>' +
    '  </div>' +
    '  <div class="sim-controls">' +
    '    <label>a <input type="range" min="1" max="6" step="1" id="s12-a"><b id="s12-av"></b></label>' +
    '    <label>b <input type="range" min="1" max="6" step="1" id="s12-b"><b id="s12-bv"></b></label>' +
    '    <label>c <input type="range" min="1" max="6" step="1" id="s12-c"><b id="s12-cv"></b></label>' +
    '    <label>d <input type="range" min="1" max="6" step="1" id="s12-d"><b id="s12-dv"></b></label>' +
    '    <div class="sign-row">' +
    '      <button type="button" class="btn btn-sm" id="s12-s1">Kurungan 1: +b</button>' +
    '      <button type="button" class="btn btn-sm" id="s12-s2">Kurungan 2: +d</button>' +
    '    </div>' +
    '    <button type="button" id="s12-explode" class="btn">🧩 Pisah 4 bahagian</button>' +
    '  </div>' +
    '</div>' +
    '<div class="sim-readout">Kembang: <strong id="s12-simpl"></strong></div>' +
    '<div class="sim-readout muted" id="s12-proof"></div>' +
    '<div class="sim-actions">' +
    '  <button type="button" id="s12-concept-btn" class="btn">💡 Cara Faham Konsep</button>' +
    '  <button type="button" id="s12-challenge" class="btn btn-secondary">🎲 Cuba Sekarang</button>' +
    '</div>' +
    '<div id="s12-concept" class="sim-concept" hidden>' +
    '  <div class="formula-box"><strong>Guna bila:</strong> kurungan didarab dengan kurungan.<br>' +
    '  <span class="formula">(a + b)(c + d) = ac + ad + bc + bd</span></div>' +
    '  <div class="steps" id="s12-steps"></div>' +
    '  <div class="wrong-right"><div class="wrong">✖ Salah: (a + b)(c + d) = ac + bd</div>' +
    '  <div class="right">✔ Betul: 4 hasil darab, semua ada</div></div>' +
    '  <div class="memory">🧠 <strong>Ingat Ini:</strong> Setiap sebutan kali setiap sebutan. + × − = −, − × − = +.</div>' +
    '</div>' +
    '<div id="s12-challenge-box" class="sim-challenge" hidden></div>' +
    '<div class="mini-check" id="s12-check">' +
    '  <h4>Uji 1 Soalan</h4>' +
    '  <p>Kembangkan: <strong>(x + 2)(y + 3)</strong></p>' +
    '  <div class="answer-box" id="s12-ans">&nbsp;</div>' +
    '  <div class="keypad" id="s12-keys"></div>' +
    '  <p class="check-msg" id="s12-msg" aria-live="polite"></p>' +
    '</div>';

  var STEPS = [
    ["1️⃣ Ambil sebutan pertama kurungan 1", "Darab dengan kurungan 2"],
    ["2️⃣ Darab dengan setiap sebutan", "Dapat 4 hasil darab"],
    ["3️⃣ Ikut tanda", "+ × + = +, + × − = −"],
    ["4️⃣ Cantum sebutan serupa", "Hasil ringkas"]
  ];
  var stepsEl = document.getElementById("s12-steps");
  stepsEl.innerHTML = STEPS.map(function (st, i) {
    return '<button type="button" class="step" data-i="' + i + '"><span>' + st[0] +
      '</span><em>→ ' + st[1] + '</em></button>';
  }).join("");
  stepsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".step");
    if (!b) return;
    stepsEl.querySelectorAll(".step").forEach(function (x) {
      x.classList.toggle("done", Number(x.dataset.i) <= Number(b.dataset.i));
    });
  });

  var keys = ["1", "2", "3", "4", "5", "6", "x", "y", "+", "−", "⌫", "Hantar"];
  var answer = "";
  var keypad = document.getElementById("s12-keys");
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
    document.getElementById("s12-ans").textContent = answer || "\u00a0";
  });
  function checkAnswer() {
    var norm = function (t) { return t.replace(/\s+/g, "").replace(/−/g, "-").split("+").sort().join("+"); };
    var msg = document.getElementById("s12-msg");
    if (norm(answer) === norm("xy + 3x + 2y + 6")) {
      msg.textContent = "✔ Betul! xy + 3x + 2y + 6";
      msg.className = "check-msg ok";
    } else {
      msg.textContent = "✖ Belum betul. Darab setiap sebutan kurungan 1 dengan setiap sebutan kurungan 2.";
      msg.className = "check-msg bad";
    }
  }

  // ---------- controls ----------
  var sliders = { a: "s12-a", b: "s12-b", c: "s12-c", d: "s12-d" };
  Object.keys(sliders).forEach(function (k) {
    var el = document.getElementById(sliders[k]);
    el.value = V[k];
    el.addEventListener("input", function () { V[k] = Number(el.value); refresh(); });
  });
  function signBtn(id, key) {
    var b = document.getElementById(id);
    var label = key === "s1" ? "Kurungan 1: " : "Kurungan 2: ";
    var sym = key === "s1" ? "b" : "d";
    b.addEventListener("click", function () {
      V[key] = -V[key];
      b.textContent = label + (V[key] < 0 ? "−" : "+") + sym;
      refresh();
    });
  }
  signBtn("s12-s1", "s1");
  signBtn("s12-s2", "s2");
  document.getElementById("s12-explode").addEventListener("click", function () {
    explodeTarget = explodeTarget ? 0 : 1;
    this.textContent = explodeTarget ? "🔁 Cantum semula" : "🧩 Pisah 4 bahagian";
  });
  document.getElementById("s12-toggle").addEventListener("click", function () {
    show2D = !show2D;
    this.textContent = show2D ? "Lihat 3D" : "Lihat 2D";
    document.getElementById("s12-3d").hidden = show2D;
    document.getElementById("s12-2d").hidden = !show2D;
    refresh();
  });
  document.getElementById("s12-concept-btn").addEventListener("click", function () {
    var box = document.getElementById("s12-concept");
    box.hidden = !box.hidden;
  });
  document.getElementById("s12-challenge").addEventListener("click", function () {
    var rnd = function () { return 1 + Math.floor(Math.random() * 6); };
    V.a = rnd(); V.b = Math.min(rnd(), V.a + 1); V.c = rnd(); V.d = rnd();
    V.s1 = Math.random() < 0.5 ? 1 : -1; V.s2 = Math.random() < 0.5 ? 1 : -1;
    ["a", "b", "c", "d"].forEach(function (k) { document.getElementById(sliders[k]).value = V[k]; });
    var box = document.getElementById("s12-challenge-box");
    box.hidden = false;
    box.innerHTML = "🎲 <strong>Cuba:</strong> Kembangkan <em>" + lhsText() +
      "</em>. Bandingkan hasil ringkas dengan nilai: " + numericLhs() + " = " + numericRhs() + ".";
    refresh();
  });

  function refresh() {
    document.getElementById("s12-expr").textContent = lhsText();
    document.getElementById("s12-simpl").textContent = expandText();
    document.getElementById("s12-proof").textContent =
      "Semak nilai: " + numericLhs() + " = " + numericRhs();
    ["a", "b", "c", "d"].forEach(function (k) {
      document.getElementById(sliders[k] + "v").textContent = V[k];
    });
    if (show2D) render2D();
  }

  function render2D() {
    var parts = [
      ["ac", V.a * V.c, 1, 0xdc2626],
      ["ad", V.a * V.d, V.s2],
      ["bc", V.b * V.c, V.s1],
      ["bd", V.b * V.d, V.s1 * V.s2]
    ];
    document.getElementById("s12-2d").innerHTML = parts.map(function (p) {
      var sign = p[2] < 0 ? "−" : "+";
      var cls = p[2] < 0 ? "part neg" : "part";
      return '<div class="' + cls + '"><strong>' + p[0] + '</strong><span>' + sign + " " + p[1] +
        ' unit²</span></div>';
    }).join("");
  }

  // ---------- 3D ----------
  function init3D() {
    var host = document.getElementById("s12-3d");
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 10, 12);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    var sun = new THREE.DirectionalLight(0xffffff, 0.8);
    sun.position.set(3, 9, 5);
    scene.add(sun);

    var unit = new THREE.BoxGeometry(1, 0.12, 1);
    var defs = [0xdc2626, 0x2563eb, 0xf59e0b, 0x16a34a];
    for (var i = 0; i < 4; i++) {
      var m = new THREE.Mesh(unit, new THREE.MeshStandardMaterial({ color: defs[i], roughness: 0.45, transparent: true, opacity: 1 }));
      scene.add(m);
      pieces.push({ mesh: m, base: defs[i] });
    }
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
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

  // Empat bahagian: ac, ad, bc, bd. Bahagian negatif jadi kelabu lutsinar.
  function layout() {
    var a = V.a, b = V.b, c = V.c, d = V.d, s1 = V.s1, s2 = V.s2;
    var X = [[0, a], [a, a + s1 * b]];
    var Z = [[0, c], [c, c + s2 * d]];
    var defs = [
      { x: X[0], z: Z[0], sign: 1 },
      { x: X[0], z: Z[1], sign: s2 },
      { x: X[1], z: Z[0], sign: s1 },
      { x: X[1], z: Z[1], sign: s1 * s2 }
    ];
    var xs = [0, a, a + s1 * b], zs = [0, c, c + s2 * d];
    var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
    var cz = (Math.min.apply(null, zs) + Math.max.apply(null, zs)) / 2;
    return defs.map(function (p) {
      var x0 = Math.min(p.x[0], p.x[1]), x1 = Math.max(p.x[0], p.x[1]);
      var z0 = Math.min(p.z[0], p.z[1]), z1 = Math.max(p.z[0], p.z[1]);
      return {
        sign: p.sign,
        w: Math.max(0.05, (x1 - x0) * K - 0.06),
        h: Math.max(0.05, (z1 - z0) * K - 0.06),
        px: ((x0 + x1) / 2 - cx) * K,
        pz: ((z0 + z1) / 2 - cz) * K
      };
    });
  }

  function animate() {
    if (!root.isConnected) {
      // Kontena ditukar (minggu lain): lepaskan konteks WebGL
      if (renderer) { renderer.forceContextLoss(); renderer.dispose(); renderer = null; }
      return;
    }
    requestAnimationFrame(animate);
    if (show2D) return;
    explode += (explodeTarget - explode) * 0.1;
    var L = layout();
    pieces.forEach(function (p, i) {
      var l = L[i];
      var push = explode * 0.9;
      var ox = (l.px >= 0 ? 1 : -1) * push;
      var oz = (l.pz >= 0 ? 1 : -1) * push;
      p.mesh.scale.set(l.w, 1, l.h);
      p.mesh.position.set(l.px + ox, 0, l.pz + oz);
      var neg = l.sign < 0;
      p.mesh.material.color.set(neg ? 0x475569 : p.base);
      p.mesh.material.opacity = neg ? 0.45 : 1;
      p.mesh.position.y = neg ? 0.08 : 0;
    });
    renderer.render(scene, camera);
  }


  init3D();
    refresh();
    animate();
  }

  // Pasang simulasi bila Pengajaran minggu 2 dipaparkan
  window.addEventListener("dum:week-rendered", function (e) {
    if (e.detail.week !== 2) return;
    var slot = e.detail.container.querySelector("#week-sim-slot");
    if (slot) mount(slot);
  });
})();
