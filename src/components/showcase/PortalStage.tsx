import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Hotspot = {
  id: number;
  label: string;
  x: number; // percentage from left
  y: number; // percentage from top
};

const HOTSPOTS: Hotspot[] = [
  { id: 1, label: "360° virtual expo tours", x: 20, y: 28 },
  { id: 2, label: "AI assistants at every stall", x: 80, y: 32 },
  { id: 3, label: "Missed call → avatar → walk through", x: 18, y: 64 },
  { id: 4, label: "Displays, installations and brand merchandise", x: 82, y: 68 },
];

const FOV = 32;
const DISTANCE = 10;

function createPortalArchModel() {
  const group = new THREE.Group();

  // 1. Stage Base (Round Virtual Expo Stall Stage)
  const stageGroup = new THREE.Group();

  // Base Pedestal Cylinder - Dark Metal Finish
  const baseGeom = new THREE.CylinderGeometry(3.2, 3.4, 0.4, 64);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x121216,
    roughness: 0.35,
    metalness: 0.8,
  });
  const baseMesh = new THREE.Mesh(baseGeom, baseMat);
  baseMesh.position.y = -0.2;
  stageGroup.add(baseMesh);

  // Saffron Glow Accent Outer Ring (#F4A63A)
  const ringGeom = new THREE.TorusGeometry(3.22, 0.04, 16, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xf4a63a });
  const ringMesh = new THREE.Mesh(ringGeom, ringMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.01;
  stageGroup.add(ringMesh);

  // Inner Stage Floor Disc
  const floorGeom = new THREE.CylinderGeometry(3.18, 3.18, 0.02, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a24,
    roughness: 0.4,
    metalness: 0.6,
  });
  const floorMesh = new THREE.Mesh(floorGeom, floorMat);
  floorMesh.position.y = 0.01;
  stageGroup.add(floorMesh);

  // Canvas Monogram Plate: "AJ" monogram in warm cream on base
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 128);
    // Outer circle accent
    ctx.strokeStyle = "#F4A63A";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(128, 64, 46, 0, Math.PI * 2);
    ctx.stroke();

    // "AJ" Text
    ctx.fillStyle = "#F7EDE0";
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AJ", 128, 65);
  }
  const ajTexture = new THREE.CanvasTexture(canvas);
  ajTexture.needsUpdate = true;

  const plateGeom = new THREE.PlaneGeometry(0.9, 0.45);
  const plateMat = new THREE.MeshBasicMaterial({
    map: ajTexture,
    transparent: true,
    side: THREE.DoubleSide,
  });
  const plateMesh = new THREE.Mesh(plateGeom, plateMat);
  plateMesh.position.set(0, -0.18, 3.32);
  stageGroup.add(plateMesh);

  group.add(stageGroup);

  // 2. Arch Frame (Walk-in Doorway) - Maroon #7A1F2E Frame & Warm Cream #F7EDE0 Glass
  const archGroup = new THREE.Group();
  archGroup.position.y = 0.02;

  const maroonMat = new THREE.MeshStandardMaterial({
    color: 0x7a1f2e,
    roughness: 0.3,
    metalness: 0.5,
  });

  const glassEdgeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7ede0,
    roughness: 0.2,
    metalness: 0.1,
    transmission: 0.6,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1.0,
  });

  const saffronGlowMat = new THREE.MeshBasicMaterial({
    color: 0xf4a63a,
    transparent: true,
    opacity: 0.9,
  });

  const pillarWidth = 0.45;
  const pillarDepth = 0.5;
  const pillarHeight = 3.6;
  const archRadius = 1.6;

  // Left & Right Pillars
  [-1, 1].forEach((side) => {
    // Maroon Main Pillar
    const pillarGeom = new THREE.BoxGeometry(pillarWidth, pillarHeight, pillarDepth);
    const pillarMesh = new THREE.Mesh(pillarGeom, maroonMat);
    pillarMesh.position.set(side * (archRadius - pillarWidth / 2), pillarHeight / 2, 0);
    archGroup.add(pillarMesh);

    // Warm Cream Glass Inner Edge
    const edgeGeom = new THREE.BoxGeometry(0.08, pillarHeight, pillarDepth * 1.02);
    const edgeMesh = new THREE.Mesh(edgeGeom, glassEdgeMat);
    edgeMesh.position.set(side * (archRadius - pillarWidth - 0.04), pillarHeight / 2, 0);
    archGroup.add(edgeMesh);

    // Saffron Glow Strip (inner side)
    const glowGeom = new THREE.BoxGeometry(0.04, pillarHeight * 0.98, 0.08);
    const glowMesh = new THREE.Mesh(glowGeom, saffronGlowMat);
    glowMesh.position.set(side * (archRadius - pillarWidth - 0.02), pillarHeight / 2, pillarDepth / 2 - 0.05);
    archGroup.add(glowMesh);
  });

  // Top Curved Arch Header
  const archTopGeom = new THREE.TorusGeometry(archRadius - pillarWidth / 2, pillarWidth / 2, 24, 48, Math.PI);
  const archTopMesh = new THREE.Mesh(archTopGeom, maroonMat);
  archTopMesh.position.set(0, pillarHeight, 0);
  archGroup.add(archTopMesh);

  // Warm Cream Glass Arch Inner Edge
  const glassArchTopGeom = new THREE.TorusGeometry(archRadius - pillarWidth - 0.04, 0.04, 16, 48, Math.PI);
  const glassArchTopMesh = new THREE.Mesh(glassArchTopGeom, glassEdgeMat);
  glassArchTopMesh.position.set(0, pillarHeight, 0);
  archGroup.add(glassArchTopMesh);

  // 3. Depth Tunnel of Light (Saffron #F4A63A)
  const tunnelGroup = new THREE.Group();
  const depthLayers = 7;
  for (let i = 0; i < depthLayers; i++) {
    const scale = 1 - i * 0.11;
    const zPos = -i * 0.45;
    const opacity = (1 - i / depthLayers) * 0.85;

    const tunnelRingGeom = new THREE.TorusGeometry(1.2 * scale, 0.03 * scale, 16, 36, Math.PI + 0.2);
    const tunnelRingMat = new THREE.MeshBasicMaterial({
      color: 0xf4a63a,
      transparent: true,
      opacity: opacity,
    });
    const tunnelRingMesh = new THREE.Mesh(tunnelRingGeom, tunnelRingMat);
    tunnelRingMesh.position.set(0, pillarHeight * scale, zPos);
    tunnelGroup.add(tunnelRingMesh);

    [-1, 1].forEach((side) => {
      const lineGeom = new THREE.CylinderGeometry(0.02 * scale, 0.02 * scale, pillarHeight * scale, 12);
      const lineMesh = new THREE.Mesh(lineGeom, tunnelRingMat);
      lineMesh.position.set(side * 1.2 * scale, (pillarHeight / 2) * scale, zPos);
      tunnelGroup.add(lineMesh);
    });
  }
  archGroup.add(tunnelGroup);

  // Soft Volumetric Backdrop Plane
  const backdropGeom = new THREE.PlaneGeometry(2.4, 3.8);
  const backdropMat = new THREE.MeshBasicMaterial({
    color: 0xf4a63a,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
  });
  const backdropMesh = new THREE.Mesh(backdropGeom, backdropMat);
  backdropMesh.position.set(0, 1.9, -3.2);
  archGroup.add(backdropMesh);

  group.add(archGroup);

  return group;
}

const disposeObject = (obj: THREE.Object3D) => {
  obj.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry?.dispose();
    [mesh.material].flat().forEach((mat) => {
      if (!mat) return;
      Object.values(mat).forEach((val) => {
        if (val instanceof THREE.Texture) val.dispose();
      });
      mat.dispose();
    });
  });
};

export type PortalStageProps = {
  tag?: string;
  title?: string;
  subtitle?: string;
  proofLine?: string;
  ariaLabel?: string;
  className?: string;
};

export default function PortalStage({
  tag = "AKSHAY JAIN · BRAND & EXPERIENTIAL MARKETER · INDORE",
  title = "IMMERSIVE STAGE",
  subtitle = "Spatial experiences and virtual expo builds turned into reality",
  proofLine = "₹50 lakh+ annual recurring billing · 10+ clients · 3-year Kirloskar national contract",
  ariaLabel = "Interactive 3D Walk-in Portal Arch Stage",
  className,
}: PortalStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    host.appendChild(canvas);

    const scene = new THREE.Scene();

    // Studio Environment & Lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 0.7);
    const keyLight = new THREE.DirectionalLight(0xf7ede0, 1.6);
    keyLight.position.set(5, 8, 8);
    const fillLight = new THREE.DirectionalLight(0x7a1f2e, 0.8);
    fillLight.position.set(-5, 4, 5);
    const portalPointLight = new THREE.PointLight(0xf4a63a, 3.5, 12);
    portalPointLight.position.set(0, 2, -1);

    scene.add(ambLight, keyLight, fillLight, portalPointLight);

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 1.6, DISTANCE);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const portalModel = createPortalArchModel();
    pivot.add(portalModel);

    // Pointer & Scroll state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollFraction = 0;
    let time = 0;
    let lastTime = performance.now();
    let animFrame = 0;
    let visible = true;

    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const updateScrollFraction = () => {
      const rect = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      if (rect.top <= windowH && rect.bottom >= 0) {
        const totalDist = windowH + rect.height;
        const currentDist = windowH - rect.top;
        scrollFraction = Math.min(1, Math.max(0, currentDist / totalDist));
      }
    };

    const render = () => {
      // Gentle float & idle rotation if not reduced motion
      if (!calm) {
        pivot.rotation.y = Math.sin(time * 0.4) * 0.12 + pointer.x * 0.15;
        pivot.rotation.x = Math.sin(time * 0.6) * 0.04 + pointer.y * 0.08;
        pivot.position.y = Math.sin(time * 1.2) * 0.12 - 0.4;
      } else {
        pivot.rotation.y = 0;
        pivot.rotation.x = 0;
        pivot.position.y = -0.4;
      }

      // Camera pushes forward into the portal doorway on scroll
      const targetCamZ = DISTANCE - scrollFraction * 7.4;
      const targetCamY = 1.6 + scrollFraction * 0.4;
      camera.position.z += (targetCamZ - camera.position.z) * 0.1;
      camera.position.y += (targetCamY - camera.position.y) * 0.1;
      camera.lookAt(0, 1.8, 0);

      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      animFrame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      time += dt;

      // Pointer dampening
      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));

      if (visible) render();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calm) return;
      const rect = host.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handleScroll = () => {
      updateScrollFraction();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(section);

    resize();
    updateScrollFraction();
    animFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      disposeObject(scene);
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn(
        "relative min-h-[92svh] w-full overflow-hidden bg-black text-[#F7EDE0] flex flex-col items-center justify-between py-12 md:py-16",
        className
      )}
    >
      {/* Top Header Block (Positioned up with ample space to avoid overlapping 3D object) */}
      <div className="relative z-20 w-[var(--container)] mx-auto flex flex-col items-center text-center px-4">
        {tag && (
          <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-[#F4A63A] mb-3">
            {tag}
          </span>
        )}

        {title && (
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-[#F7EDE0] max-w-4xl">
            {title}
          </h2>
        )}

        {subtitle && (
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-muted-foreground font-sans">
            {subtitle}
          </p>
        )}

        {proofLine && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7A1F2E]/30 border border-[#F4A63A]/40 text-xs sm:text-sm font-mono text-[#F7EDE0] max-w-3xl">
            <span className="inline-block size-2 rounded-full bg-[#F4A63A] animate-pulse" />
            <span>{proofLine}</span>
          </div>
        )}
      </div>

      {/* 3D Stage & Hotspots Container (Centred lower than headline, with at least 40px space) */}
      <div className="relative w-full max-w-5xl h-[520px] md:h-[620px] my-10 flex items-center justify-center">
        {/* 3D Canvas Host */}
        <div ref={hostRef} role="img" aria-label={ariaLabel} className="absolute inset-0 w-full h-full" />

        {/* WebGL Fallback Graphic */}
        {!webglSupported && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#120508] to-black text-center">
            <svg viewBox="0 0 200 240" className="w-48 h-56 text-[#F4A63A] mb-4">
              {/* Base */}
              <ellipse cx="100" cy="210" rx="80" ry="20" fill="#121216" stroke="#F4A63A" strokeWidth="2" />
              {/* Arch */}
              <path
                d="M 40 210 V 90 A 60 60 0 0 1 160 90 V 210"
                fill="none"
                stroke="#7A1F2E"
                strokeWidth="18"
              />
              <path
                d="M 48 210 V 90 A 52 52 0 0 1 152 90 V 210"
                fill="none"
                stroke="#F7EDE0"
                strokeWidth="4"
                opacity="0.8"
              />
              {/* Depth Tunnel */}
              <path
                d="M 65 210 V 105 A 35 35 0 0 1 135 105 V 210"
                fill="none"
                stroke="#F4A63A"
                strokeWidth="2"
                opacity="0.7"
              />
              {/* Monogram */}
              <text x="100" y="215" fill="#F7EDE0" fontSize="12" fontWeight="bold" textAnchor="middle">
                AJ
              </text>
            </svg>
            <p className="text-xs font-mono text-[#F4A63A]">3D Walk-in Doorway (Portal Arch)</p>
          </div>
        )}

        {/* Hotspot Pins Overlay */}
        <div className="absolute inset-0 pointer-events-none z-30 max-w-4xl mx-auto">
          {HOTSPOTS.map((pin) => {
            const isActive = activeHotspot?.id === pin.id;
            return (
              <div
                key={pin.id}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <div className="relative group">
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(isActive ? null : pin)}
                    onMouseEnter={() => setActiveHotspot(pin)}
                    onFocus={() => setActiveHotspot(pin)}
                    aria-expanded={isActive}
                    aria-label={`Hotspot ${pin.id}: ${pin.label}`}
                    className="relative flex items-center justify-center size-8 rounded-full bg-[#7A1F2E]/80 border border-[#F4A63A] text-[#F7EDE0] shadow-lg shadow-[#F4A63A]/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#F4A63A] transition-all cursor-pointer"
                  >
                    <span className="absolute inset-0 rounded-full bg-[#F4A63A] opacity-40 animate-ping" />
                    <span className="relative size-2.5 rounded-full bg-[#F4A63A]" />
                  </button>

                  {/* Tooltip Card */}
                  {isActive && (
                    <div
                      className={cn(
                        "absolute z-40 w-56 sm:w-64 p-3 rounded-xl bg-[#1A0B10]/95 border border-[#F4A63A] text-[#F7EDE0] text-xs font-sans shadow-xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-200 pointer-events-auto",
                        pin.x > 50 ? "right-0 top-10" : "left-0 top-10"
                      )}
                    >
                      <div className="flex items-center gap-1.5 mb-1 font-mono text-[10px] uppercase text-[#F4A63A]">
                        <span className="size-1.5 rounded-full bg-[#F4A63A]" />
                        <span>Feature 0{pin.id}</span>
                      </div>
                      <p className="font-medium leading-snug">{pin.label}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Button Area */}
      <div className="relative z-20 w-[var(--container)] mx-auto flex justify-center items-center gap-4 pt-4">
        {/* Maroon Button with Saffron Outline */}
        <a
          href="#gallery"
          className="inline-flex items-center justify-center rounded-full bg-[#7A1F2E] border border-[#F4A63A] px-7 py-3 text-xs sm:text-sm font-mono uppercase tracking-wider text-white shadow-lg shadow-[#7A1F2E]/40 hover:bg-[#601924] hover:border-[#F4A63A] transition-colors"
        >
          Explore Stalls
        </a>
        <a href="#contact" className="btn-secondary">
          <span className="btn-label">Get in touch</span>
        </a>
      </div>
    </section>
  );
}
