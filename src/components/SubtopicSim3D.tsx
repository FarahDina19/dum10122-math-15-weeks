import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RotateCcw, Sparkles } from 'lucide-react';
import { SimType } from '../types/course';
import { useApp } from '../context/AppContext';
import {
  applyStudioLighting,
  createStudioRenderer,
  disposeObjectTree,
  makeTextSprite,
  scheduleSoftwareFrame,
} from '../lib/threeHelpers';

interface SimParams {
  a: number;
  b: number;
  toggle: boolean;
}

function getSimMeta(simType: SimType) {
  switch (simType) {
    case 'algebra_blocks':
      return {
        labelA: 'Bilangan x pertama',
        minA: -4, maxA: 5, stepA: 1, initA: 3,
        labelB: 'Bilangan y',
        minB: -4, maxB: 5, stepB: 1, initB: 2,
        toggleLabel: 'Cantum Sebutan Serupa',
        toggleOffLabel: 'Pisah Semula',
      };
    case 'area_expansion':
      return {
        labelA: 'Panjang a',
        minA: 1, maxA: 5, stepA: 1, initA: 3,
        labelB: 'Lebar b',
        minB: 1, maxB: 4, stepB: 1, initB: 2,
        toggleLabel: 'Pisah 4 Bahagian',
        toggleOffLabel: 'Cantum Model Luas',
      };
    case 'balance_scale':
      return {
        labelA: 'Jisim kiri (3y − 7)',
        minA: 1, maxA: 10, stepA: 1, initA: 7,
        labelB: 'Pemalar kanan',
        minB: 1, maxB: 10, stepB: 1, initB: 7,
        toggleLabel: 'Semak Keseimbangan',
        toggleOffLabel: 'Mod Bebas',
      };
    case 'parabola_3d':
      return {
        labelA: 'Pekali a (lengkungan)',
        minA: -2, maxA: 3, stepA: 0.5, initA: 1,
        labelB: 'Pemalar c (pintas-y)',
        minB: -4, maxB: 4, stepB: 1, initB: -2,
        toggleLabel: 'Papar Punca',
        toggleOffLabel: 'Sembunyi Punca',
      };
    case 'simultaneous_planes':
      return {
        labelA: 'Kecerunan garis 1',
        minA: -2, maxA: 3, stepA: 0.5, initA: 1,
        labelB: 'Pintas garis 2',
        minB: -3, maxB: 4, stepB: 1, initB: 2,
        toggleLabel: 'Tanda Titik Silang',
        toggleOffLabel: 'Papar Garis Sahaja',
      };
    case 'poly_blocks':
      return {
        labelA: 'Kuasa m',
        minA: 1, maxA: 4, stepA: 1, initA: 2,
        labelB: 'Kuasa n',
        minB: 1, maxB: 4, stepB: 1, initB: 3,
        toggleLabel: 'Gabung Eksponen',
        toggleOffLabel: 'Pisahkan',
      };
    case 'pythagoras_squares':
      return {
        labelA: 'Sisi a',
        minA: 2, maxA: 6, stepA: 1, initA: 3,
        labelB: 'Sisi b',
        minB: 2, maxB: 6, stepB: 1, initB: 4,
        toggleLabel: 'Papar Petak a²/b²/c²',
        toggleOffLabel: 'Segitiga Sahaja',
      };
    case 'plane_shapes':
      return {
        labelA: 'Panjang / Tapak',
        minA: 2, maxA: 8, stepA: 1, initA: 5,
        labelB: 'Lebar / Tinggi',
        minB: 2, maxB: 6, stepB: 1, initB: 3,
        toggleLabel: 'Tukar ke Segitiga',
        toggleOffLabel: 'Tukar ke Segi Empat',
      };
    case 'solids_3d':
      return {
        labelA: 'Jejari r',
        minA: 0.8, maxA: 2.2, stepA: 0.2, initA: 1.4,
        labelB: 'Tinggi h',
        minB: 1, maxB: 4, stepB: 0.5, initB: 2.5,
        toggleLabel: 'Tukar ke Kon',
        toggleOffLabel: 'Tukar ke Silinder',
      };
    case 'sector_3d':
      return {
        labelA: 'Jejari r (cm)',
        minA: 1, maxA: 4, stepA: 0.5, initA: 2.5,
        labelB: 'Sudut θ (darjah)',
        minB: 30, maxB: 300, stepB: 15, initB: 120,
        toggleLabel: 'Mod Wayframe',
        toggleOffLabel: 'Mod Pepejal',
      };
    case 'trig_triangle':
      return {
        labelA: 'Sudut θ (°)',
        minA: 15, maxA: 75, stepA: 5, initA: 37,
        labelB: 'Hipotenus H',
        minB: 2, maxB: 8, stepB: 1, initB: 5,
        toggleLabel: 'Tunjuk SOH-CAH-TOA',
        toggleOffLabel: 'Ringkas',
      };
    case 'unit_circle_3d':
    case 'astc_quadrants':
      return {
        labelA: 'Sudut θ (°)',
        minA: 0, maxA: 360, stepA: 15, initA: 60,
        labelB: 'Skala paksi',
        minB: 1, maxB: 2, stepB: 0.5, initB: 1,
        toggleLabel: 'Papar Sudut Kembar',
        toggleOffLabel: 'Sudut Utama Sahaja',
      };
    case 'trig_wave_3d':
      return {
        labelA: 'Amplitud A',
        minA: 0.5, maxA: 3, stepA: 0.5, initA: 1.5,
        labelB: 'Frekuensi B',
        minB: 1, maxB: 4, stepB: 1, initB: 2,
        toggleLabel: 'Tukar ke cos(x)',
        toggleOffLabel: 'Tukar ke sin(x)',
      };
    case 'triangle_solver':
      return {
        labelA: 'Sisi a',
        minA: 3, maxA: 8, stepA: 1, initA: 5,
        labelB: 'Sudut C (°)',
        minB: 30, maxB: 130, stepB: 10, initB: 90,
        toggleLabel: 'Kira c² Automatik',
        toggleOffLabel: 'Asas Segitiga',
      };
    case 'index_towers':
      return {
        labelA: 'Indeks m',
        minA: 1, maxA: 4, stepA: 1, initA: 3,
        labelB: 'Indeks n',
        minB: 1, maxB: 4, stepB: 1, initB: 2,
        toggleLabel: 'Gabung aᵐ⁺ⁿ',
        toggleOffLabel: 'Asingkan Menara',
      };
    case 'log_curve_3d':
    case 'exp_intersection':
    case 'log_scale_3d':
      return {
        labelA: 'Asas a',
        minA: 2, maxA: 4, stepA: 1, initA: 2,
        labelB: 'Sasaran y',
        minB: 1, maxB: 5, stepB: 0.5, initB: 3,
        toggleLabel: 'Papar Garis Cermin',
        toggleOffLabel: 'Sembunyi Garis',
      };
    case 'index_log_bridge':
      return {
        labelA: 'Asas a',
        minA: 2, maxA: 5, stepA: 1, initA: 3,
        labelB: 'Kuasa x',
        minB: 1, maxB: 4, stepB: 1, initB: 2,
        toggleLabel: 'Papar Bentuk Log',
        toggleOffLabel: 'Papar Bentuk Indeks',
      };
    case 'i_cycle_wheel':
      return {
        labelA: 'Kuasa n (iⁿ)',
        minA: 0, maxA: 24, stepA: 1, initA: 7,
        labelB: 'Kelajuan putar',
        minB: 0, maxB: 2, stepB: 1, initB: 1,
        toggleLabel: 'Sorot Baki ÷ 4',
        toggleOffLabel: 'Pandangan Penuh',
      };
    case 'complex_ops_3d':
    case 'argand_polar':
      return {
        labelA: 'Nyata a (Re)',
        minA: -5, maxA: 5, stepA: 1, initA: 3,
        labelB: 'Khayalan b (Im)',
        minB: -5, maxB: 5, stepB: 1, initB: 4,
        toggleLabel: 'Papar Konjugat z̄',
        toggleOffLabel: 'Sembunyi Konjugat',
      };
    case 'demoivre_spiral':
      return {
        labelA: 'Kuasa n',
        minA: 1, maxA: 5, stepA: 1, initA: 3,
        labelB: 'Sudut θ (°)',
        minB: 15, maxB: 60, stepB: 15, initB: 30,
        toggleLabel: 'Papar Lingkaran',
        toggleOffLabel: 'Vektor Akhir',
      };
  }
}

function computeReadout(simType: SimType, p: SimParams): string {
  switch (simType) {
    case 'algebra_blocks':
      return p.toggle
        ? `Cantum: (${p.a} + 1)x + ${p.b}y + 2 = ${p.a + 1}x + ${p.b}y + 2`
        : `Asal: ${p.a}x + x + ${p.b}y + 2`;
    case 'area_expansion':
      return `(a + b)² = ${p.a}² + 2(${p.a})(${p.b}) + ${p.b}² = ${(p.a + p.b) ** 2}`;
    case 'balance_scale':
      return p.a === p.b
        ? `Seimbang! Kiri (${p.a}) = Kanan (${p.b})`
        : `Senget: Kiri (${p.a}) ≠ Kanan (${p.b})`;
    case 'parabola_3d': {
      const a = p.a === 0 ? 0.5 : p.a;
      return `y = ${a}x² ${p.b >= 0 ? '+' : '−'} ${Math.abs(p.b)}`;
    }
    case 'simultaneous_planes':
      return `y₁ = ${p.a}x + 1  |  y₂ = −x + ${p.b}`;
    case 'poly_blocks':
      return `x^${p.a} × x^${p.b} = x^${p.a + p.b}`;
    case 'pythagoras_squares': {
      const c = Math.sqrt(p.a ** 2 + p.b ** 2).toFixed(2);
      return `a² + b² = ${p.a ** 2} + ${p.b ** 2} = ${p.a ** 2 + p.b ** 2}  ⇒  c ≈ ${c}`;
    }
    case 'plane_shapes':
      return p.toggle
        ? `Segitiga: Luas = ½(${p.a})(${p.b}) = ${(0.5 * p.a * p.b).toFixed(1)}`
        : `Segi Empat: Luas = ${p.a * p.b}  |  Perimeter = ${2 * (p.a + p.b)}`;
    case 'solids_3d': {
      const vCyl = Math.PI * p.a ** 2 * p.b;
      const v = p.toggle ? vCyl / 3 : vCyl;
      return `${p.toggle ? 'Kon' : 'Silinder'}: V ≈ ${v.toFixed(2)} unit³`;
    }
    case 'sector_3d': {
      const rad = (p.b * Math.PI) / 180;
      return `θ = ${rad.toFixed(2)} rad  |  s = ${(p.a * rad).toFixed(2)}  |  A = ${(0.5 * p.a * p.a * rad).toFixed(2)}`;
    }
    case 'trig_triangle': {
      const rad = (p.a * Math.PI) / 180;
      return `sin ${p.a}° = ${Math.sin(rad).toFixed(2)}  |  cos ${p.a}° = ${Math.cos(rad).toFixed(2)}  |  O ≈ ${(p.b * Math.sin(rad)).toFixed(2)}`;
    }
    case 'unit_circle_3d':
    case 'astc_quadrants': {
      const rad = (p.a * Math.PI) / 180;
      const q = p.a <= 90 ? 'K1 (ALL)' : p.a <= 180 ? 'K2 (SIN)' : p.a <= 270 ? 'K3 (TAN)' : 'K4 (COS)';
      return `${q} · sin=${Math.sin(rad).toFixed(2)} · cos=${Math.cos(rad).toFixed(2)}`;
    }
    case 'trig_wave_3d':
      return `y = ${p.a} ${p.toggle ? 'cos' : 'sin'}(${p.b}x)  |  Tempoh = ${(360 / p.b).toFixed(0)}°`;
    case 'triangle_solver': {
      const b = 6;
      const rad = (p.b * Math.PI) / 180;
      const c2 = p.a ** 2 + b ** 2 - 2 * p.a * b * Math.cos(rad);
      return `a=${p.a}, b=${b}, C=${p.b}°  ⇒  c² ≈ ${c2.toFixed(1)}  (c ≈ ${Math.sqrt(Math.max(0, c2)).toFixed(2)})`;
    }
    case 'index_towers':
      return `2^${p.a} × 2^${p.b} = 2^${p.a + p.b} = ${2 ** (p.a + p.b)}`;
    case 'log_curve_3d':
    case 'exp_intersection':
    case 'log_scale_3d':
      return `log_${p.a}(${(p.a ** p.b).toFixed(1)}) = ${p.b}`;
    case 'index_log_bridge':
      return p.toggle
        ? `Bentuk Log: log_${p.a}(${p.a ** p.b}) = ${p.b}`
        : `Bentuk Indeks: ${p.a}^${p.b} = ${p.a ** p.b}`;
    case 'i_cycle_wheel': {
      const rem = ((Math.round(p.a) % 4) + 4) % 4;
      const map = ['1', 'i', '−1', '−i'];
      return `i^${p.a} → ${p.a} ÷ 4 baki ${rem} → ${map[rem]}`;
    }
    case 'complex_ops_3d':
    case 'argand_polar': {
      const r = Math.hypot(p.a, p.b).toFixed(2);
      const deg = ((Math.atan2(p.b, p.a) * 180) / Math.PI).toFixed(1);
      return `z = ${p.a} ${p.b >= 0 ? '+' : '−'} ${Math.abs(p.b)}i  |  r ≈ ${r}  |  θ ≈ ${deg}°`;
    }
    case 'demoivre_spiral': {
      const r = 1.4;
      return `[${r} ∠ ${p.b}°]^${p.a} = ${(r ** p.a).toFixed(2)} ∠ ${p.a * p.b}°`;
    }
  }
}

function buildSimContent(
  group: THREE.Group,
  simType: SimType,
  p: SimParams,
  unitColor: number
) {
  const matPrimary = new THREE.MeshStandardMaterial({ color: unitColor, roughness: 0.35, metalness: 0.25 });
  const matBlue = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.2 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.2 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.65 });
  const matGreen = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.35, metalness: 0.2 });
  const matSlate = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.15 });

  if (simType === 'algebra_blocks') {
    const gap = p.toggle ? 0.58 : 1.05;
    const drawStack = (count: number, cx: number, mat: THREE.Material, negMat: THREE.Material, label: string) => {
      const n = Math.abs(count);
      const useMat = count < 0 ? negMat : mat;
      for (let i = 0; i < n; i++) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), useMat);
        box.position.set(cx + (i % 2) * 0.62 - 0.31, 0.3 + Math.floor(i / 2) * 0.6, 0);
        box.castShadow = true;
        group.add(box);
      }
      const sp = makeTextSprite(label, { scale: 0.38, fontSize: 28 });
      sp.position.set(cx, 2.2, 0);
      group.add(sp);
    };
    drawStack(p.a, -gap * 1.5, matRed, matSlate, `${p.a}x`);
    drawStack(1, p.toggle ? -gap * 1.5 : -0.1, matRed, matSlate, p.toggle ? '' : '+1x');
    drawStack(p.b, gap * 0.8, matBlue, matSlate, `${p.b}y`);
    drawStack(2, gap * 2.1, matGold, matSlate, '+2');
  } else if (simType === 'area_expansion') {
    const s = 0.48;
    const sep = p.toggle ? 0.45 : 0.04;
    const pieces = [
      { w: p.a * s, h: p.a * s, x: -(p.a * s) / 2 - sep, z: -(p.a * s) / 2 - sep, mat: matRed, label: `a²=${p.a * p.a}` },
      { w: p.b * s, h: p.a * s, x: (p.b * s) / 2 + sep, z: -(p.a * s) / 2 - sep, mat: matBlue, label: `ab=${p.a * p.b}` },
      { w: p.a * s, h: p.b * s, x: -(p.a * s) / 2 - sep, z: (p.b * s) / 2 + sep, mat: matGold, label: `ab=${p.a * p.b}` },
      { w: p.b * s, h: p.b * s, x: (p.b * s) / 2 + sep, z: (p.b * s) / 2 + sep, mat: matGreen, label: `b²=${p.b * p.b}` },
    ];
    pieces.forEach((pc) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(pc.w, 0.36, pc.h), pc.mat);
      m.position.set(pc.x, 0.2, pc.z);
      m.castShadow = true;
      group.add(m);
      const sp = makeTextSprite(pc.label, { scale: 0.34, fontSize: 26 });
      sp.position.set(pc.x, 0.72, pc.z);
      group.add(sp);
    });
  } else if (simType === 'balance_scale') {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, 1.5, 16), matSlate);
    pillar.position.y = 0.75;
    const beamGroup = new THREE.Group();
    beamGroup.position.y = 1.5;
    const tilt = THREE.MathUtils.clamp((p.b - p.a) * 0.045, -0.35, 0.35);
    beamGroup.rotation.z = tilt;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 0.24), matGold);
    const leftWeight = new THREE.Mesh(
      new THREE.BoxGeometry(0.55 + p.a * 0.06, 0.55 + p.a * 0.06, 0.55),
      matBlue
    );
    leftWeight.position.set(-1.8, 0.45, 0);
    const rightWeight = new THREE.Mesh(
      new THREE.BoxGeometry(0.55 + p.b * 0.06, 0.55 + p.b * 0.06, 0.55),
      matRed
    );
    rightWeight.position.set(1.8, 0.45, 0);
    beamGroup.add(beam, leftWeight, rightWeight);
    group.add(pillar, beamGroup);
  } else if (simType === 'parabola_3d') {
    const a = p.a === 0 ? 0.5 : p.a;
    const pts: THREE.Vector3[] = [];
    for (let x = -2.4; x <= 2.4; x += 0.15) {
      const y = THREE.MathUtils.clamp(a * x * x * 0.4 + p.b * 0.4 + 1.2, -1, 3.8);
      pts.push(new THREE.Vector3(x, y, 0));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.09, 10, false), matPrimary);
    const axisX = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.05, 0.05), matSlate);
    axisX.position.y = 1.2;
    const axisY = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.2, 0.05), matSlate);
    axisY.position.y = 1.5;
    group.add(tube, axisX, axisY);
    if (p.toggle && -p.b / a >= 0) {
      const rootX = Math.sqrt((-p.b / a) / 1.0);
      if (rootX <= 2.4) {
        [-rootX, rootX].forEach((rx) => {
          const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), matGold);
          dot.position.set(rx, 1.2, 0);
          group.add(dot);
        });
      }
    }
  } else if (simType === 'simultaneous_planes') {
    const line1Pts = [new THREE.Vector3(-2.5, -2.5 * p.a * 0.45 + 1.3, 0), new THREE.Vector3(2.5, 2.5 * p.a * 0.45 + 1.3, 0)];
    const line2Pts = [new THREE.Vector3(-2.5, 2.5 * 0.45 + p.b * 0.35 + 0.7, 0.08), new THREE.Vector3(2.5, -2.5 * 0.45 + p.b * 0.35 + 0.7, 0.08)];
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(line1Pts[0], line1Pts[1]), 10, 0.07, 8, false), matBlue));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(line2Pts[0], line2Pts[1]), 10, 0.07, 8, false), matRed));
    if (p.toggle) {
      const ix = THREE.MathUtils.clamp((p.b * 0.35 - 0.6) / (p.a * 0.45 + 0.45), -2, 2);
      const iy = ix * p.a * 0.45 + 1.3;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), matGold);
      dot.position.set(ix, iy, 0.04);
      group.add(dot);
    }
  } else if (simType === 'pythagoras_squares') {
    const s = 0.38;
    const w = p.a * s;
    const h = p.b * s;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(w, 0);
    shape.lineTo(0, h);
    shape.closePath();
    const tri = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.25, bevelEnabled: false }), matPrimary);
    tri.position.set(-w / 2, 0.35, -0.12);
    group.add(tri);
    if (p.toggle) {
      const sqA = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, w), matBlue);
      sqA.position.set(0, 0.28, w / 2 + 0.14);
      const sqB = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, h), matRed);
      sqB.position.set(-w / 2 - 0.15, 0.35 + h / 2, 0);
      group.add(sqA, sqB);
    }
    const sp = makeTextSprite(`c ≈ ${Math.hypot(p.a, p.b).toFixed(2)}`, { scale: 0.42, fontSize: 28 });
    sp.position.set(0.4, h + 0.9, 0);
    group.add(sp);
  } else if (simType === 'plane_shapes') {
    const w = p.a * 0.42;
    const h = p.b * 0.42;
    if (p.toggle) {
      const shape = new THREE.Shape();
      shape.moveTo(-w / 2, 0);
      shape.lineTo(w / 2, 0);
      shape.lineTo(0, h);
      shape.closePath();
      const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 }), matGreen);
      mesh.position.set(0, 0.2, -0.18);
      group.add(mesh);
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, h), matPrimary);
      box.position.y = 0.2;
      group.add(box);
    }
  } else if (simType === 'solids_3d') {
    const geo = p.toggle
      ? new THREE.ConeGeometry(p.a, p.b, 32)
      : new THREE.CylinderGeometry(p.a, p.a, p.b, 32);
    const solid = new THREE.Mesh(geo, matPrimary);
    solid.position.y = p.b / 2 + 0.05;
    solid.castShadow = true;
    group.add(solid);
  } else if (simType === 'sector_3d') {
    const rad = (p.b * Math.PI) / 180;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.absarc(0, 0, p.a * 0.62, 0, rad, false);
    shape.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.32, bevelEnabled: false });
    const mat = new THREE.MeshStandardMaterial({
      color: unitColor,
      roughness: 0.35,
      metalness: 0.25,
      wireframe: p.toggle,
    });
    const sector = new THREE.Mesh(geo, mat);
    sector.rotation.x = -Math.PI / 2;
    sector.position.y = 0.2;
    group.add(sector);
  } else if (simType === 'trig_triangle') {
    const rad = (p.a * Math.PI) / 180;
    const H = p.b * 0.45;
    const A = Math.max(0.4, H * Math.cos(rad));
    const O = Math.max(0.4, H * Math.sin(rad));
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(A, 0);
    shape.lineTo(A, O);
    shape.closePath();
    const tri = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: false }), matPrimary);
    tri.position.set(-A / 2, 0.2, -0.14);
    group.add(tri);
    const sp = makeTextSprite(`θ=${p.a}°`, { scale: 0.38, fontSize: 28 });
    sp.position.set(-A / 2 + 0.45, 0.45, 0.35);
    group.add(sp);
  } else if (simType === 'unit_circle_3d' || simType === 'astc_quadrants') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.08, 12, 48), matSlate);
    ring.position.y = 1.9;
    const axH = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.05, 0.05), matSlate);
    axH.position.y = 1.9;
    const axV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.0, 0.05), matSlate);
    axV.position.y = 1.9;
    const rad = (p.a * Math.PI) / 180;
    const px = Math.cos(rad) * 1.7;
    const py = 1.9 + Math.sin(rad) * 1.7;
    const vec = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 1.9, 0), new THREE.Vector3(px, py, 0)), 4, 0.07, 8, false), matRed);
    const pt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), matGold);
    pt.position.set(px, py, 0);
    group.add(ring, axH, axV, vec, pt);
    if (p.toggle) {
      const mirrorX = -px;
      const pt2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), matBlue);
      pt2.position.set(mirrorX, py, 0);
      group.add(pt2);
    }
  } else if (simType === 'trig_wave_3d') {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * Math.PI * 2;
      const x = (i / 60 - 0.5) * 5.2;
      const val = p.toggle ? Math.cos(t * p.b) : Math.sin(t * p.b);
      pts.push(new THREE.Vector3(x, 1.6 + val * p.a * 0.55, 0));
    }
    const wave = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.09, 10, false), matPrimary);
    const axis = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.04, 0.04), matSlate);
    axis.position.y = 1.6;
    group.add(wave, axis);
  } else if (simType === 'triangle_solver') {
    const s = 0.36;
    const rad = (p.b * Math.PI) / 180;
    const a = p.a * s;
    const b = 6 * s;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(b, 0);
    shape.lineTo(a * Math.cos(rad), a * Math.sin(rad));
    shape.closePath();
    const tri = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.25, bevelEnabled: false }), matPrimary);
    tri.position.set(-b / 2, 0.25, -0.12);
    group.add(tri);
  } else if (simType === 'index_towers' || simType === 'poly_blocks') {
    const merged = p.toggle;
    if (merged) {
      const total = p.a + p.b;
      for (let i = 0; i < total; i++) {
        const blk = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.38, 0.9), i < p.a ? matGold : matBlue);
        blk.position.set(0, 0.22 + i * 0.42, 0);
        group.add(blk);
      }
    } else {
      for (let i = 0; i < p.a; i++) {
        const blk = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.38, 0.85), matGold);
        blk.position.set(-1.1, 0.22 + i * 0.42, 0);
        group.add(blk);
      }
      for (let i = 0; i < p.b; i++) {
        const blk = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.38, 0.85), matBlue);
        blk.position.set(1.1, 0.22 + i * 0.42, 0);
        group.add(blk);
      }
    }
  } else if (simType === 'log_curve_3d' || simType === 'exp_intersection' || simType === 'log_scale_3d' || simType === 'index_log_bridge') {
    const pts: THREE.Vector3[] = [];
    for (let i = -20; i <= 20; i++) {
      const x = i * 0.12;
      const y = THREE.MathUtils.clamp(Math.pow(Math.max(2, p.a), x * 0.65) * 0.45, 0.1, 3.6);
      pts.push(new THREE.Vector3(x, y, 0));
    }
    const curve = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.08, 10, false), matGold);
    const slice = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 0.9), matBlue);
    slice.position.y = THREE.MathUtils.clamp(p.b * 0.55, 0.3, 3.4);
    group.add(curve, slice);
    if (p.toggle) {
      const logPts = pts.map((pt) => new THREE.Vector3(pt.y - 1.2, pt.x + 1.5, 0.15));
      const logCurve = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(logPts), 40, 0.07, 10, false), matRed);
      group.add(logCurve);
    }
  } else if (simType === 'i_cycle_wheel') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.08, 12, 48), matSlate);
    ring.position.y = 1.9;
    const labels = ['1', 'i', '−1', '−i'];
    const rem = ((Math.round(p.a) % 4) + 4) % 4;
    labels.forEach((lbl, idx) => {
      const ang = idx * (Math.PI / 2);
      const px = Math.cos(ang) * 1.65;
      const py = 1.9 + Math.sin(ang) * 1.65;
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(idx === rem ? 0.28 : 0.16, 18, 18),
        idx === rem ? matGold : matBlue
      );
      node.position.set(px, py, 0);
      const sp = makeTextSprite(lbl, { scale: 0.4, fontSize: 30 });
      sp.position.set(Math.cos(ang) * 2.25, 1.9 + Math.sin(ang) * 2.25, 0);
      group.add(node, sp);
    });
    const angActive = rem * (Math.PI / 2);
    const arrow = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.LineCurve3(
          new THREE.Vector3(0, 1.9, 0),
          new THREE.Vector3(Math.cos(angActive) * 1.5, 1.9 + Math.sin(angActive) * 1.5, 0)
        ),
        4, 0.08, 8, false
      ),
      matRed
    );
    group.add(ring, arrow);
  } else if (simType === 'complex_ops_3d' || simType === 'argand_polar') {
    const plane = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 4.6), matSlate);
    const axR = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.1, 0.06), matBlue);
    axR.position.y = 0.05;
    const axI = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 4.8), matRed);
    axI.position.y = 0.05;
    const px = p.a * 0.42;
    const pz = -p.b * 0.42;
    const vec = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.12, 0), new THREE.Vector3(px, 0.12, pz)), 4, 0.08, 8, false),
      matGold
    );
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), matGold);
    dot.position.set(px, 0.18, pz);
    group.add(plane, axR, axI, vec, dot);
    if (p.toggle) {
      const vecConj = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.12, 0), new THREE.Vector3(px, 0.12, -pz)), 4, 0.06, 8, false),
        matGreen
      );
      const dotConj = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), matGreen);
      dotConj.position.set(px, 0.16, -pz);
      group.add(vecConj, dotConj);
    }
  } else {
    // demoivre_spiral
    const count = Math.max(1, Math.round(p.a));
    const pts: THREE.Vector3[] = [new THREE.Vector3(0, 0.25, 0)];
    for (let k = 1; k <= count; k++) {
      const r = Math.min(2.6, 0.5 * Math.pow(1.38, k));
      const ang = (k * p.b * Math.PI) / 180;
      const vx = r * Math.cos(ang);
      const vz = -r * Math.sin(ang);
      pts.push(new THREE.Vector3(vx, 0.25 + k * 0.25, vz));
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), k === count ? matGold : matPrimary);
      bead.position.set(vx, 0.25 + k * 0.25, vz);
      group.add(bead);
    }
    const spiral = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.06, 8, false),
      matBlue
    );
    group.add(spiral);
  }
}

export const SubtopicSim3D: React.FC<{
  simType: SimType;
  simLabelMs: string;
  unitColor: string;
}> = ({ simType, simLabelMs, unitColor }) => {
  const { darkMode } = useApp();
  const meta = useMemo(() => getSimMeta(simType), [simType]);
  const [a, setA] = useState(meta.initA);
  const [b, setB] = useState(meta.initB);
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    setA(meta.initA);
    setB(meta.initB);
    setToggle(false);
  }, [simType, meta.initA, meta.initB]);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const contentGroupRef = useRef<THREE.Group | null>(null);
  const renderOnceRef = useRef<() => void>(() => {});
  const readout = useMemo(() => computeReadout(simType, { a, b, toggle }), [simType, a, b, toggle]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 280;
    const { renderer, isSoftwareGl } = createStudioRenderer(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = darkMode ? 0x0f172a : 0xf1f5f9;
    const envTex = applyStudioLighting(scene, renderer, bgHex);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(4.2, 3.8, 5.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.8;
    controls.maxDistance = 12;
    controls.target.set(0, 0.9, 0);

    const grid = new THREE.GridHelper(6.5, 10, darkMode ? 0x334155 : 0xcbd5e1, darkMode ? 0x1e293b : 0xe2e8f0);
    scene.add(grid);

    const contentGroup = new THREE.Group();
    scene.add(contentGroup);
    contentGroupRef.current = contentGroup;

    let frameId = 0;
    let disposed = false;

    const draw = () => {
      if (disposed) return;
      controls.update();
      renderer.render(scene, camera);
    };

    const requestDraw = () => {
      if (disposed) return;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      if (isSoftwareGl) {
        frameId = scheduleSoftwareFrame(renderer, draw);
      } else {
        frameId = requestAnimationFrame(draw);
      }
    };
    renderOnceRef.current = requestDraw;

    controls.addEventListener('change', requestDraw);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestDraw();
    };
    window.addEventListener('resize', onResize);

    const colorHex = Number.parseInt(unitColor.replace('#', ''), 16);
    buildSimContent(contentGroup, simType, { a, b, toggle }, colorHex);
    requestDraw();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      controls.removeEventListener('change', requestDraw);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      disposeObjectTree(scene);
      envTex.dispose();
      renderer.dispose();
      contentGroupRef.current = null;
    };
    // Build scene cleanly per subtopic or theme
  }, [simType, darkMode, unitColor]);

  // Update only the geometry inside the existing scene when sliders change
  useEffect(() => {
    const group = contentGroupRef.current;
    if (!group) return;
    disposeObjectTree(group);
    group.clear();
    const colorHex = Number.parseInt(unitColor.replace('#', ''), 16);
    buildSimContent(group, simType, { a, b, toggle }, colorHex);
    renderOnceRef.current();
  }, [a, b, toggle, simType, unitColor]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Simulasi 3D Interaktif</p>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{simLabelMs}</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setA(meta.initA);
            setB(meta.initB);
            setToggle(false);
          }}
          className="min-h-[38px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative h-[260px] sm:h-[290px] bg-slate-100 dark:bg-slate-950">
          <div ref={mountRef} className="w-full h-full touch-none" />
          <div className="absolute bottom-2 left-2 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:text-slate-200 pointer-events-none">
            Seret untuk putar 3D
          </div>
        </div>

        <div className="lg:col-span-5 p-4 flex flex-col justify-between gap-3 bg-slate-50/70 dark:bg-slate-900/70">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                <span>{meta.labelA}</span>
                <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">{a}</span>
              </div>
              <input
                type="range"
                min={meta.minA}
                max={meta.maxA}
                step={meta.stepA}
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                <span>{meta.labelB}</span>
                <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">{b}</span>
              </div>
              <input
                type="range"
                min={meta.minB}
                max={meta.maxB}
                step={meta.stepB}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setToggle((t) => !t)}
              className="min-h-[44px] w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {toggle ? meta.toggleOffLabel : meta.toggleLabel}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">Paparan Langsung</p>
            <p className="text-sm font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums break-words">
              {readout}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
