import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Move3d } from 'lucide-react';

const FINISHES = [
  { id: 'walnut', label: 'Natural Walnut', wood: '#604735', fabric: '#E8E0D2', metal: '#C29F5A' },
  { id: 'smoked', label: 'Smoked Walnut', wood: '#3A2B20', fabric: '#D8C5A5', metal: '#BFA782' },
  { id: 'oak', label: 'Champagne Oak', wood: '#B89A74', fabric: '#F5F0E8', metal: '#9E8250' },
];

// Create subtle procedural wood grain canvas texture (zero external requests)
function createWoodTexture(baseHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 90; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
    ctx.lineWidth = Math.random() * 2 + 0.5;
    ctx.beginPath();
    const y = Math.random() * 256;
    ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 3);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function FurnitureScene3D() {
  const mountRef = useRef(null);
  const [finishId, setFinishId] = useState('walnut');
  const [fallback, setFallback] = useState(false);
  const materialsRef = useRef({ wood: null, fabric: null, metal: null });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(3.4, 2.25, 4.1);
    camera.lookAt(0, 0.55, 0);

    // Warm architectural studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xd8c5a5, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.55);
    keyLight.position.set(4.5, 6.5, 4.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3;
    keyLight.shadow.camera.right = 3;
    keyLight.shadow.camera.top = 3;
    keyLight.shadow.camera.bottom = -3;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe7dac2, 0.7);
    rimLight.position.set(-4, 3, -3.5);
    scene.add(rimLight);

    // Materials
    const initial = FINISHES[0];
    const woodMat = new THREE.MeshStandardMaterial({
      map: createWoodTexture(initial.wood),
      roughness: 0.48,
      metalness: 0.05,
    });
    const fabricMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initial.fabric),
      roughness: 0.92,
      metalness: 0.0,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initial.metal),
      roughness: 0.28,
      metalness: 0.85,
    });
    materialsRef.current = { wood: woodMat, fabric: fabricMat, metal: metalMat };

    // Architectural furniture composition group
    const group = new THREE.Group();

    // Sculpted Architectural Lounge Chair (centerpiece)
    const chairGroup = new THREE.Group();
    chairGroup.position.set(-0.35, 0, 0.05);

    // Base legs (tapered walnut cylinders)
    const legGeo = new THREE.CylinderGeometry(0.05, 0.032, 0.48, 16);
    const legCoords = [
      [-0.56, 0.24, -0.44, 0.09, -0.08],
      [0.56, 0.24, -0.44, 0.09, 0.08],
      [-0.56, 0.24, 0.44, -0.07, -0.08],
      [0.56, 0.24, 0.44, -0.07, 0.08],
    ];
    legCoords.forEach(([x, y, z, rx, rz]) => {
      const leg = new THREE.Mesh(legGeo, woodMat);
      leg.position.set(x, y, z);
      leg.rotation.set(rx, 0, rz);
      leg.castShadow = true;
      leg.receiveShadow = true;
      chairGroup.add(leg);
    });

    // Brass foot ferrules
    const ferruleGeo = new THREE.CylinderGeometry(0.036, 0.031, 0.08, 16);
    legCoords.forEach(([x, , z]) => {
      const f = new THREE.Mesh(ferruleGeo, metalMat);
      f.position.set(x * 1.03, 0.04, z * 1.02);
      f.castShadow = true;
      chairGroup.add(f);
    });

    // Wooden plinth frame
    const frameGeo = new THREE.BoxGeometry(1.32, 0.1, 1.05);
    const frame = new THREE.Mesh(frameGeo, woodMat);
    frame.position.set(0, 0.48, 0);
    frame.castShadow = true;
    frame.receiveShadow = true;
    chairGroup.add(frame);

    // Curved seat cushion
    const seatGeo = new THREE.BoxGeometry(1.18, 0.22, 0.94);
    const seat = new THREE.Mesh(seatGeo, fabricMat);
    seat.position.set(0, 0.63, 0.04);
    seat.castShadow = true;
    seat.receiveShadow = true;
    chairGroup.add(seat);

    // Backrest angled shell (walnut outer + bouclé inner)
    const backOuterGeo = new THREE.BoxGeometry(1.22, 0.72, 0.08);
    const backOuter = new THREE.Mesh(backOuterGeo, woodMat);
    backOuter.position.set(0, 0.96, -0.44);
    backOuter.rotation.x = -0.22;
    backOuter.castShadow = true;
    backOuter.receiveShadow = true;
    chairGroup.add(backOuter);

    const backCushionGeo = new THREE.BoxGeometry(1.14, 0.62, 0.18);
    const backCushion = new THREE.Mesh(backCushionGeo, fabricMat);
    backCushion.position.set(0, 0.95, -0.34);
    backCushion.rotation.x = -0.22;
    backCushion.castShadow = true;
    backCushion.receiveShadow = true;
    chairGroup.add(backCushion);

    // Sculpted armrests
    const armGeo = new THREE.BoxGeometry(0.11, 0.07, 0.98);
    [-0.62, 0.62].forEach((x) => {
      const arm = new THREE.Mesh(armGeo, woodMat);
      arm.position.set(x, 0.82, -0.02);
      arm.rotation.x = 0.04;
      arm.castShadow = true;
      chairGroup.add(arm);

      const postGeo = new THREE.CylinderGeometry(0.032, 0.028, 0.34, 14);
      const post = new THREE.Mesh(postGeo, woodMat);
      post.position.set(x, 0.65, 0.35);
      post.castShadow = true;
      chairGroup.add(post);
    });

    group.add(chairGroup);

    // Minimalist Companion Brass & Walnut Side Table
    const tableGroup = new THREE.Group();
    tableGroup.position.set(1.08, 0, -0.18);

    const tableBaseGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.04, 32);
    const tableBase = new THREE.Mesh(tableBaseGeo, metalMat);
    tableBase.position.y = 0.02;
    tableBase.castShadow = true;
    tableBase.receiveShadow = true;
    tableGroup.add(tableBase);

    const stemGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.66, 20);
    const stem = new THREE.Mesh(stemGeo, metalMat);
    stem.position.y = 0.36;
    stem.castShadow = true;
    tableGroup.add(stem);

    const topGeo = new THREE.CylinderGeometry(0.42, 0.4, 0.055, 40);
    const top = new THREE.Mesh(topGeo, woodMat);
    top.position.y = 0.7;
    top.castShadow = true;
    top.receiveShadow = true;
    tableGroup.add(top);

    // Minimalist ceramic sculptural vessel on table
    const vesselGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.09, 0.0),
        new THREE.Vector2(0.13, 0.1),
        new THREE.Vector2(0.09, 0.22),
        new THREE.Vector2(0.055, 0.28),
        new THREE.Vector2(0.06, 0.31),
      ],
      28
    );
    const vessel = new THREE.Mesh(vesselGeo, fabricMat);
    vessel.position.set(0, 0.728, 0);
    vessel.castShadow = true;
    tableGroup.add(vessel);

    group.add(tableGroup);

    // Subtle circular stage pedestal ring
    const shadowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 64),
      new THREE.ShadowMaterial({ opacity: 0.18 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const ringGeo = new THREE.RingGeometry(1.78, 1.805, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xc29f5a, opacity: 0.25, transparent: true, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.004;
    scene.add(ring);

    group.rotation.y = -0.35;
    scene.add(group);

    // Pointer drag orbit interaction
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.35;
    let currentRotY = -0.35;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      targetRotY += dx * 0.008;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isDragging && !reduceMotion) {
        targetRotY += 0.0022;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      group.rotation.y = currentRotY;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  // Update 3D materials live when finish swatch changes
  useEffect(() => {
    const chosen = FINISHES.find((f) => f.id === finishId);
    const { wood, fabric, metal } = materialsRef.current;
    if (!chosen || !wood || !fabric || !metal) return;
    if (wood.map) wood.map.dispose();
    wood.map = createWoodTexture(chosen.wood);
    wood.needsUpdate = true;
    fabric.color.set(chosen.fabric);
    metal.color.set(chosen.metal);
  }, [finishId]);

  if (fallback) {
    return (
      <div className="rounded-3xl overflow-hidden border border-champagne/50 shadow-luxury bg-ivory-light aspect-[4/3]">
        <img
          src="/images/executive-desk.jpg"
          alt="Sculptural walnut lounge furniture"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative rounded-[28px] overflow-hidden border border-champagne/60 bg-gradient-to-b from-softwhite/90 via-ivory-light to-ivory-warm/70 shadow-luxury">
      <div
        ref={mountRef}
        className="w-full h-[360px] sm:h-[430px] cursor-grab active:cursor-grabbing touch-none"
        aria-label="Interactive 3D architectural lounge chair and walnut side table"
      />

      {/* Minimal Glass Hint Pill */}
      <div className="absolute top-4 left-4 glass-card-light px-3.5 py-1.5 rounded-full flex items-center gap-2 text-[11px] font-medium text-charcoal/80 pointer-events-none">
        <Move3d className="w-3.5 h-3.5 text-walnut" />
        Drag to orbit in 3D
      </div>

      {/* Live Finish Switcher */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 glass-card-light px-4 py-2.5 rounded-2xl">
        <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-walnut">
          Interactive Finish
        </span>
        <div className="flex items-center gap-2">
          {FINISHES.map((f) => {
            const active = f.id === finishId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFinishId(f.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                  active
                    ? 'bg-walnut text-ivory shadow-sm'
                    : 'bg-white/60 text-charcoal/80 hover:bg-white'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/60"
                  style={{ backgroundColor: f.wood }}
                />
                <span className="hidden sm:inline">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
