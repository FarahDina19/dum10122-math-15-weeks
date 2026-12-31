import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ArrowRight, ChevronDown, ChevronUp, Expand, RotateCcw } from 'lucide-react';
import { UNITS } from '../data/courseMeta';
import { getSubtopicsByUnit } from '../data/subtopics';
import { useApp } from '../context/AppContext';
import { UnitId } from '../types/course';
import {
  applyStudioLighting,
  createStudioRenderer,
  disposeObjectTree,
  makeTextSprite,
  scheduleSoftwareFrame,
} from '../lib/threeHelpers';

function buildUnitSculpture(unitId: UnitId, colorHex: number): THREE.Group {
  const g = new THREE.Group();
  const accentMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.35,
    metalness: 0.28,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.5,
    metalness: 0.12,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.25,
    metalness: 0.72,
  });

  if (unitId === 'U1') {
    // Stacked algebra blocks (echoing Simulasi 1.1!)
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), accentMat);
    b1.position.set(-0.45, 0.45, 0.1);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.7), trimMat);
    b2.position.set(0.5, 0.675, -0.2);
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 20), goldMat);
    coin.position.set(-0.45, 1.02, 0.1);
    g.add(b1, b2, coin);
  } else if (unitId === 'U2') {
    // Composite geometric solids: cylinder + cone + sphere
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 24), accentMat);
    cyl.position.set(-0.48, 0.6, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.25, 24), trimMat);
    cone.position.set(0.52, 0.625, 0.18);
    const sph = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 20), goldMat);
    sph.position.set(0.05, 0.36, -0.55);
    g.add(cyl, cone, sph);
  } else if (unitId === 'U3') {
    // Unit circle torus + rotating pointer + right triangle prism
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 14, 40), accentMat);
    ring.position.set(0, 0.95, 0);
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), goldMat);
    hub.position.set(0, 0.95, 0);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.1), trimMat);
    hand.position.set(0.28, 1.15, 0.05);
    hand.rotation.z = Math.PI / 5;
    g.add(ring, hub, hand);
  } else if (unitId === 'U4') {
    // Exponential staircase towers
    const heights = [0.35, 0.65, 1.1, 1.75];
    heights.forEach((h, i) => {
      const m = i === heights.length - 1 ? goldMat : i % 2 === 0 ? accentMat : trimMat;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.34, h, 0.34), m);
      bar.position.set((i - 1.5) * 0.44, h / 2, 0);
      g.add(bar);
    });
  } else {
    // Argand compass spire & complex ring
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.92, 0.12, 32), trimMat);
    base.position.set(0, 0.06, 0);
    const axis1 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.06, 0.06), accentMat);
    axis1.position.set(0, 0.15, 0);
    const axis2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.65), accentMat);
    axis2.position.set(0, 0.15, 0);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 14), goldMat);
    arrow.position.set(0.45, 1.25, -0.35);
    arrow.rotation.z = -Math.PI / 4;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 12), accentMat);
    stem.position.set(0.22, 0.72, -0.18);
    stem.rotation.z = -Math.PI / 5;
    g.add(base, axis1, axis2, stem, arrow);
  }

  g.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return g;
}

export const World3DView: React.FC = () => {
  const { record, openSubtopic, darkMode } = useApp();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<UnitId>('U1');
  const [exploded, setExploded] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;
  const darkModeRef = useRef(darkMode);
  darkModeRef.current = darkMode;
  const selectRef = useRef<(id: UnitId) => void>(() => {});
  selectRef.current = (id: UnitId) => {
    setSelectedUnitId(id);
    setDockCollapsed(false);
  };
  const resetSignalRef = useRef(0);

  const unitStats = useMemo(() => {
    return UNITS.map((u) => {
      const subs = getSubtopicsByUnit(u.id);
      const done = subs.filter((s) => record.stageProgress[s.id]?.ujian).length;
      const pct = subs.length > 0 ? Math.round((done / subs.length) * 100) : 0;
      const hoursDone = subs
        .filter((s) => record.stageProgress[s.id]?.ujian)
        .reduce((acc, s) => acc + s.hours, 0);
      return { unit: u, subs, done, total: subs.length, pct, hoursDone };
    });
  }, [record.stageProgress]);

  const selectedData = unitStats.find((x) => x.unit.id === selectedUnitId) || unitStats[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;
    const { renderer, isSoftwareGl } = createStudioRenderer(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = darkModeRef.current ? 0x0b1220 : 0xeef2f7;
    const envTex = applyStudioLighting(scene, renderer, bgHex);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 8.8, 15.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 7;
    controls.maxDistance = 26;
    controls.target.set(0, 0.6, 0);

    // Subtle horizon ring platform
    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.2, 0.06, 12, 96),
      new THREE.MeshStandardMaterial({
        color: darkModeRef.current ? 0x334155 : 0xcbd5e1,
        roughness: 0.7,
        metalness: 0.2,
      })
    );
    coreRing.rotation.x = Math.PI / 2;
    coreRing.position.y = -0.3;
    scene.add(coreRing);

    const centerBeacon = new THREE.Group();
    const coreBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.45, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
    );
    const coreOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 1),
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        roughness: 0.2,
        metalness: 0.6,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.25,
      })
    );
    coreOrb.position.y = 1.15;
    const hubLabel = makeTextSprite('DUM10122 · 5 Unit', {
      bg: 'rgba(29,78,216,0.92)',
      fg: '#ffffff',
      fontSize: 32,
      scale: 0.6,
    });
    hubLabel.position.y = 2.2;
    centerBeacon.add(coreBase, coreOrb, hubLabel);
    scene.add(centerBeacon);

    const pickables: THREE.Object3D[] = [];
    const islands: {
      group: THREE.Group;
      unitId: UnitId;
      baseAngle: number;
      currentRadius: number;
      currentY: number;
      sculpture: THREE.Group;
    }[] = [];

    UNITS.forEach((u, idx) => {
      const stats = unitStats[idx];
      const baseAngle = (idx / UNITS.length) * Math.PI * 2 - Math.PI / 2;
      const colorHex = Number.parseInt(u.color.replace('#', ''), 16);

      const group = new THREE.Group();
      const slab = new THREE.Mesh(
        new THREE.CylinderGeometry(1.85, 2.08, 0.52, 28),
        new THREE.MeshStandardMaterial({
          color: darkModeRef.current ? 0x1e293b : 0xffffff,
          roughness: 0.62,
          metalness: 0.08,
        })
      );
      slab.receiveShadow = true;
      slab.castShadow = true;

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.88, 0.09, 10, 40),
        new THREE.MeshStandardMaterial({
          color: colorHex,
          roughness: 0.35,
          metalness: 0.35,
        })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.25;

      const sculpture = buildUnitSculpture(u.id, colorHex);
      sculpture.position.y = 0.26;

      const label = makeTextSprite(`${u.code} · ${u.titleMs} (${stats.pct}%)`, {
        bg: 'rgba(15,23,42,0.86)',
        fg: '#f8fafc',
        fontSize: 30,
        scale: 0.54,
      });
      label.position.y = 2.6;

      // Invisible hit proxy for reliable touch picking
      const hitMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(2.15, 2.15, 3.2, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.y = 1.2;
      hitMesh.userData = { unitId: u.id };
      pickables.push(hitMesh);

      group.add(slab, rim, sculpture, label, hitMesh);
      group.position.set(Math.cos(baseAngle) * 6.2, 0, Math.sin(baseAngle) * 6.2);
      scene.add(group);
      islands.push({
        group,
        unitId: u.id,
        baseAngle,
        currentRadius: 6.2,
        currentY: 0,
        sculpture,
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits.length > 0) {
        const uid = hits[0].object.userData.unitId as UnitId | undefined;
        if (uid) selectRef.current(uid);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let lastReset = resetSignalRef.current;

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (resetSignalRef.current !== lastReset) {
        lastReset = resetSignalRef.current;
        camera.position.set(0, 8.8, 15.5);
        controls.target.set(0, 0.6, 0);
        controls.update();
      }

      const targetRadius = explodedRef.current ? 8.8 : 6.2;
      coreOrb.rotation.y += dt * 0.55;
      coreOrb.position.y = 1.15 + Math.sin(elapsed * 1.4) * 0.1;

      islands.forEach((isl, idx) => {
        isl.currentRadius = THREE.MathUtils.damp(isl.currentRadius, targetRadius, 4.5, dt);
        const angle = isl.baseAngle + elapsed * (isSoftwareGl ? 0.02 : 0.08);
        const targetY = Math.sin(elapsed * 1.2 + idx * 1.2) * 0.18 + (explodedRef.current ? 0.45 : 0);
        isl.currentY = THREE.MathUtils.damp(isl.currentY, targetY, 4.0, dt);
        isl.group.position.set(
          Math.cos(angle) * isl.currentRadius,
          isl.currentY,
          Math.sin(angle) * isl.currentRadius
        );
        isl.sculpture.rotation.y = elapsed * 0.25 + idx;
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        frameId = scheduleSoftwareFrame(renderer, tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      disposeObjectTree(scene);
      envTex.dispose();
      renderer.dispose();
    };
    // Re-init cleanly only on darkMode toggle so island surfaces stay readable
  }, [darkMode]);

  return (
    <div className="relative w-full h-[calc(100vh-128px)] min-h-[520px] max-h-[820px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
      {/* Isolated WebGL mount */}
      <div ref={mountRef} className="w-full h-full touch-none" aria-label="Peta 3D lima unit kursus DUM10122" />

      {/* Minimal top-left title badge (solid surface, zero backdrop-blur over WebGL) */}
      <div className="absolute top-3 left-3 max-w-[72%] rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 px-3.5 py-2 shadow-sm pointer-events-none">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">DUM10122 · Dunia 3D</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">Seret untuk putar · Ketik pulau unit untuk buka subtopik</p>
      </div>

      {/* Compact top-right utility controls */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExploded((e) => !e)}
          className="min-h-[44px] px-3 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
        >
          <Expand className="w-4 h-4" />
          <span className="hidden sm:inline">{exploded ? 'Rapat' : 'Pecah'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            resetSignalRef.current += 1;
            setExploded(false);
          }}
          aria-label="Reset kamera 3D"
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center justify-center shadow-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Unified collapsible bottom control dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[920px]">
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            className="min-h-[34px] px-3 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1 shadow-sm cursor-pointer"
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {dockCollapsed ? 'Papar Unit' : 'Sembunyi Panel'}
          </button>
        </div>

        {!dockCollapsed && (
          <div className="rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 p-3 shadow-lg">
            {/* Unit Selector Tabs */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
              {unitStats.map(({ unit, pct }) => {
                const active = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap px-3 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {unit.code}: {unit.titleMs} · {pct}%
                  </button>
                );
              })}
            </div>

            {/* Selected unit subtopics quick jump */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {selectedData.unit.code}: {selectedData.unit.titleMs}{' '}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    ({selectedData.unit.titleEn})
                  </span>
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  {selectedData.done}/{selectedData.total} subtopik siap · {selectedData.hoursDone}/{selectedData.unit.hours} jam · {selectedData.unit.weeksLabel} · m.s. {selectedData.unit.pageStart}–{selectedData.unit.pageEnd}
                </p>
              </div>
              <div className="w-full sm:w-36 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${selectedData.pct}%`, backgroundColor: selectedData.unit.color }}
                />
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {selectedData.subs.map((sub) => {
                const st = record.stageProgress[sub.id];
                const isDone = Boolean(st?.ujian);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => openSubtopic(sub.id)}
                    className={`min-h-[44px] shrink-0 px-3 py-1.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                      isDone
                        ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 hover:border-blue-400'
                    }`}
                  >
                    <span className="text-xs font-bold tabular-nums">{sub.id}</span>
                    <span className="text-xs whitespace-nowrap">{sub.titleMs}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
