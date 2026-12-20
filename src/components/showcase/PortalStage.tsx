import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { studioLight } from "@/components/kit/headphoneModel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PortalStageProps = {
  tag?: string;
  title?: string;
  subtitle?: string;
  proofLine?: string;
  glow?: string;
  ariaLabel?: string;
  className?: string;
};

type Hotspot = {
  id: number;
  text: string;
  pos: [number, number, number];
};

const HOTSPOTS: Hotspot[] = [
  { id: 1, text: "360° virtual expo tours", pos: [-1.45, 1.8, 0.3] },
  { id: 2, text: "AI assistants at every stall", pos: [1.45, 1.8, 0.3] },
  { id: 3, text: "Missed call → avatar → walk through", pos: [-1.75, 0.1, 0.3] },
  { id: 4, text: "Displays, installations and brand merchandise", pos: [1.75, -1.2, 0.3] },
];

const FOV = 22;
const DISTANCE = 14;

function createPortalArch(glowColor = "#F4A63A") {
  const group = new THREE.Group();

  // Materials
  const maroonFrameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#7A1F2E"),
    roughness: 0.35,
    metalness: 0.6,
  });

  const warmCreamGlassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#F7EDE0"),
    emissive: new THREE.Color(glowColor),
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92,
  });

  const saffronGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(glowColor),
    transparent: true,
    opacity: 0.85,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2D0C12"),
    roughness: 0.4,
    metalness: 0.75,
  });

  // 1. ROUND STAGE BASE
  const stageRadius = 2.4;
  const stageHeight = 0.45;
  const baseGeo = new THREE.CylinderGeometry(stageRadius, stageRadius + 0.25, stageHeight, 48);
  const baseMesh = new THREE.Mesh(baseGeo, darkMetalMat);
  baseMesh.position.y = -2.25;
  group.add(baseMesh);

  // Stage Bevel Ring
  const stageRingGeo = new THREE.TorusGeometry(stageRadius + 0.08, 0.05, 16, 64);
  stageRingGeo.rotateX(Math.PI / 2);
  const stageRing = new THREE.Mesh(stageRingGeo, warmCreamGlassMat);
  stageRing.position.y = -2.02;
  group.add(stageRing);

  // MONOGRAM PLAQUE ON BASE ("AJ")
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#2D0C12";
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#F4A63A";
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, 480, 224);

    // Monogram text
    ctx.fillStyle = "#F7EDE0";
    ctx.font = "bold 120px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AJ", 256, 115);

    // Subtitle on plaque
    ctx.fillStyle = "#F4A63A";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("EXPO PORTAL", 256, 195);
  }
  const ajTexture = new THREE.CanvasTexture(canvas);
  ajTexture.needsUpdate = true;

  const plaqueGeo = new THREE.BoxGeometry(0.9, 0.42, 0.06);
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: ajTexture,
    roughness: 0.3,
    metalness: 0.5,
  });
  const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
  plaqueMesh.position.set(0, -2.2, stageRadius + 0.16);
  group.add(plaqueMesh);

  // 2. PILLARS (Left and Right)
  const pillarWidth = 0.52;
  const pillarDepth = 0.6;
  const pillarHeight = 3.2;
  const pDist = 1.45;

  [-1, 1].forEach((side) => {
    // Main column
    const colGeo = new THREE.BoxGeometry(pillarWidth, pillarHeight, pillarDepth);
    const colMesh = new THREE.Mesh(colGeo, maroonFrameMat);
    colMesh.position.set(side * pDist, -0.4, 0);
    group.add(colMesh);

    // Outer Beveled Trim / Warm Cream Glass Strip
    const trimGeo = new THREE.BoxGeometry(0.08, pillarHeight, pillarDepth + 0.04);
    const trimMesh = new THREE.Mesh(trimGeo, warmCreamGlassMat);
    trimMesh.position.set(side * (pDist + pillarWidth / 2 + 0.02), -0.4, 0);
    group.add(trimMesh);

    // Inner Glowing Edge Strip
    const innerStripGeo = new THREE.BoxGeometry(0.06, pillarHeight, 0.1);
    const innerStripMesh = new THREE.Mesh(innerStripGeo, warmCreamGlassMat);
    innerStripMesh.position.set(side * (pDist - pillarWidth / 2 + 0.02), -0.4, 0.2);
    group.add(innerStripMesh);

    // Pillar Collar / Joint accent
    const collarGeo = new THREE.BoxGeometry(pillarWidth + 0.16, 0.25, pillarDepth + 0.16);
    const collarMesh = new THREE.Mesh(collarGeo, maroonFrameMat);
    collarMesh.position.set(side * pDist, 0.6, 0);
    group.add(collarMesh);

    // Pillar Foot
    const footGeo = new THREE.BoxGeometry(pillarWidth + 0.12, 0.2, pillarDepth + 0.12);
    const footMesh = new THREE.Mesh(footGeo, maroonFrameMat);
    footMesh.position.set(side * pDist, -1.9, 0);
    group.add(footMesh);
  });

  // 3. ARCH TOP (Horseshoe / Semicircular Arch)
  const archRadius = pDist;
  const archTube = 0.28;

  // Outer Maroon Frame Arch
  const archGeo = new THREE.TorusGeometry(archRadius, archTube, 24, 48, Math.PI);
  const archMesh = new THREE.Mesh(archGeo, maroonFrameMat);
  archMesh.position.set(0, 1.2, 0);
  group.add(archMesh);

  // Inner Glowing Frosted Glass Arch Rim
  const innerArchGeo = new THREE.TorusGeometry(archRadius - 0.14, 0.1, 16, 48, Math.PI);
  const innerArchMesh = new THREE.Mesh(innerArchGeo, warmCreamGlassMat);
  innerArchMesh.position.set(0, 1.2, 0.06);
  group.add(innerArchMesh);

  // Saffron Glow Inner Core Arc
  const glowCoreGeo = new THREE.TorusGeometry(archRadius - 0.22, 0.05, 12, 48, Math.PI);
  const glowCoreMesh = new THREE.Mesh(glowCoreGeo, saffronGlowMat);
  glowCoreMesh.position.set(0, 1.2, 0.08);
  group.add(glowCoreMesh);

  // Apex Keystone Block
  const keystoneGeo = new THREE.BoxGeometry(0.65, 0.55, 0.72);
  const keystoneMesh = new THREE.Mesh(keystoneGeo, maroonFrameMat);
  keystoneMesh.position.set(0, 1.2 + archRadius + 0.05, 0);
  group.add(keystoneMesh);

  // Keystone Glass Accent
  const keystoneGlass = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.76), warmCreamGlassMat);
  keystoneGlass.position.set(0, 1.2 + archRadius + 0.05, 0);
  group.add(keystoneGlass);

  // 4. DEPTH TUNNEL OF LIGHT
  const tunnelGroup = new THREE.Group();
  const ringCount = 9;
  for (let i = 0; i < ringCount; i++) {
    const tProgress = i / ringCount;
    const rScale = 1.0 - tProgress * 0.45;
    const zPos = -i * 0.45 - 0.15;
    const ringGeo = new THREE.TorusGeometry(archRadius * rScale - 0.08, 0.035, 12, 32, Math.PI);
    const ringMat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? new THREE.Color("#F4A63A") : new THREE.Color("#F7EDE0"),
      transparent: true,
      opacity: Math.max(0.12, 0.95 - tProgress * 0.8),
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 1.2 * rScale, zPos);
    tunnelGroup.add(ringMesh);

    // Tunnel side posts for depth feel
    [-1, 1].forEach((s) => {
      const postGeo = new THREE.BoxGeometry(0.05, pillarHeight * rScale, 0.05);
      const postMesh = new THREE.Mesh(postGeo, ringMat);
      postMesh.position.set(s * pDist * rScale, -0.4 * rScale, zPos);
      tunnelGroup.add(postMesh);
    });
  }
  group.add(tunnelGroup);

  // Soft depth backdrop glow plane inside portal
  const backdropGeo = new THREE.PlaneGeometry(archRadius * 2.5, pillarHeight + archRadius);
  const bgCanvas = document.createElement("canvas");
  bgCanvas.width = 256;
  bgCanvas.height = 256;
  const bgCtx = bgCanvas.getContext("2d");
  if (bgCtx) {
    const grad = bgCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(244, 166, 58, 0.95)");
    grad.addColorStop(0.35, "rgba(247, 237, 224, 0.55)");
    grad.addColorStop(0.75, "rgba(122, 31, 46, 0.35)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, 256, 256);
  }
  const bgTexture = new THREE.CanvasTexture(bgCanvas);
  const bgMat = new THREE.MeshBasicMaterial({
    map: bgTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const bgMesh = new THREE.Mesh(backdropGeo, bgMat);
  bgMesh.position.set(0, 0.4, -4.0);
  group.add(bgMesh);

  return group;
}

export default function PortalStage({
  tag = "AKSHAY JAIN · BRAND & EXPERIENTIAL MARKETER · INDORE",
  title = "IMMERSIVE STAGE",
  subtitle = "Spatial experiences and virtual expo builds turned into reality",
  proofLine = "₹50 lakh+ annual recurring billing · 10+ clients · 3-year Kirloskar national contract",
  glow = "#F4A63A",
  ariaLabel = "3D Walk-in Portal Arch with depth tunnel and virtual expo hotspots",
  className,
}: PortalStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [hotspotScreenPositions, setHotspotScreenPositions] = useState<Record<number, { x: number; y: number }>>({});
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setHasWebGL(false);
      return;
    }

    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.autoClear = false;
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.environment = studioLight(renderer);
    scene.environmentIntensity = 0.9;

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
    camera.position.z = DISTANCE;

    const pivot = new THREE.Group();
    scene.add(pivot);

    const portalGroup = createPortalArch(glow);
    pivot.add(portalGroup);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 880 ? 1.25 : 1.5);
    let w = host.clientWidth || 1;
    let h = host.clientHeight || 1;
    let time = 0;
    let last = performance.now();
    let frame = 0;
    let visible = true;
    let dead = false;

    const updateProjection = () => {
      w = Math.max(1, host.clientWidth);
      h = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const render = () => {
      if (dead) return;

      // Scroll push effect: Camera pushes into doorway on scroll
      let scrollPush = 0;
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        // Progress of section scrolling past top
        const scrollProgress = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));
        scrollPush = scrollProgress * 11.5; // Pushes camera from 14 down to ~2.5
      }

      const camZ = Math.max(1.8, DISTANCE - scrollPush);
      camera.position.z = camZ;

      if (!calm) {
        // Slow idle rotation & float
        pivot.rotation.y = Math.sin(time * 0.45) * 0.12 + pointer.x * 0.12;
        pivot.rotation.x = pointer.y * 0.08;
        pivot.position.y = Math.sin(time * 0.9) * 0.12;
      } else {
        pivot.rotation.set(0, 0, 0);
        pivot.position.set(0, 0, 0);
      }

      pivot.updateMatrixWorld(true);

      // Project hotspots to 2D screen positions
      const newScreenPos: Record<number, { x: number; y: number }> = {};
      const projVec = new THREE.Vector3();

      HOTSPOTS.forEach((spot) => {
        projVec.set(spot.pos[0], spot.pos[1], spot.pos[2]);
        projVec.applyMatrix4(pivot.matrixWorld);
        projVec.project(camera);

        const x = (projVec.x * 0.5 + 0.5) * w;
        const y = (-projVec.y * 0.5 + 0.5) * h;
        newScreenPos[spot.id] = { x, y };
      });

      setHotspotScreenPositions(newScreenPos);

      renderer.clear();
      renderer.render(scene, camera);
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const raw = now - last;
      const dt = Math.min(0.05, raw / 1000);
      last = now;
      time += dt;

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));

      render();
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || calm) return;
      const box = host.getBoundingClientRect();
      pointer.tx = Math.min(1, Math.max(-1, ((event.clientX - box.left) / box.width) * 2 - 1));
      pointer.ty = Math.min(1, Math.max(-1, ((event.clientY - box.top) / box.height) * 2 - 1));
    };

    const handleScroll = () => {
      if (calm) render();
    };

    const sizes = new ResizeObserver(() => {
      updateProjection();
      render();
    });

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !calm) {
        last = performance.now();
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    });

    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateProjection();
    sizes.observe(host);
    view.observe(host);
    host.style.opacity = "1";

    if (!calm) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    } else {
      render();
    }

    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      view.disconnect();
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("scroll", handleScroll);

      portalGroup.traverse((node) => {
        const mesh = node as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry.dispose();
          [mesh.material].flat().forEach((mat) => {
            Object.values(mat).forEach((val) => {
              if (val instanceof THREE.Texture) val.dispose();
            });
            mat.dispose();
          });
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [glow]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn(
        "relative min-h-[92svh] w-full overflow-hidden bg-black text-foreground flex flex-col items-center justify-between py-12 md:py-16",
        className
      )}
    >
      {/* Top Header Information */}
      <div className="relative z-20 w-[var(--container)] mx-auto flex flex-col items-center text-center px-4">
        {tag && (
          <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-[#F4A63A] mb-3 font-semibold">
            {tag}
          </span>
        )}
        {title && (
          <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#F7EDE0] max-w-4xl">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base md:text-lg text-foreground/80 font-sans">
            {subtitle}
          </p>
        )}
        {proofLine && (
          <div className="mt-4 px-4 py-1.5 rounded-full bg-[#7A1F2E]/40 border border-[#F4A63A]/40 font-mono text-xs md:text-sm text-[#F7EDE0] flex items-center gap-2 max-w-3xl text-balance">
            <span className="inline-block size-2 rounded-full bg-[#F4A63A] animate-pulse" />
            <span>{proofLine}</span>
          </div>
        )}
      </div>

      {/* 3D Canvas Container */}
      <div className="relative w-full max-w-6xl h-[55svh] md:h-[62svh] mt-10 md:mt-12 mb-6 flex items-center justify-center">
        {hasWebGL ? (
          <div
            ref={hostRef}
            role="img"
            aria-label={ariaLabel}
            className="absolute inset-0 opacity-0 transition-opacity duration-700"
          />
        ) : (
          /* WebGL Fallback Illustration */
          <div className="relative w-72 h-80 md:w-96 md:h-[26rem] flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#7A1F2E]/30 to-black border border-[#F4A63A]/40 p-6">
            <svg viewBox="0 0 200 240" fill="none" className="w-48 h-56 text-[#7A1F2E]">
              <path d="M30 200 V90 A70 70 0 0 1 170 90 V200" stroke="#7A1F2E" strokeWidth="24" strokeLinecap="round" />
              <path d="M42 200 V90 A58 58 0 0 1 158 90 V200" stroke="#F7EDE0" strokeWidth="6" opacity="0.9" />
              <circle cx="100" cy="90" r="45" fill="none" stroke="#F4A63A" strokeWidth="4" strokeDasharray="6 4" />
              <rect x="70" y="195" width="60" height="24" rx="4" fill="#2D0C12" stroke="#F4A63A" strokeWidth="2" />
              <text x="100" y="212" fill="#F7EDE0" fontSize="14" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                AJ
              </text>
            </svg>
            <p className="mt-3 font-mono text-xs text-[#F4A63A]">3D Expo Portal Stage</p>
          </div>
        )}

        {/* Floating Hotspots Overlay */}
        <div className="absolute inset-0 pointer-events-none z-30">
          {HOTSPOTS.map((spot) => {
            const screenPos = hotspotScreenPositions[spot.id];
            if (!screenPos) return null;
            const isActive = activeHotspot === spot.id;

            return (
              <div
                key={spot.id}
                style={{
                  left: `${screenPos.x}px`,
                  top: `${screenPos.y}px`,
                  transform: "translate(-50%, -50%)",
                }}
                className="absolute pointer-events-auto transition-transform duration-200"
              >
                <button
                  type="button"
                  onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  className="group relative flex items-center justify-center p-2 focus:outline-none"
                  aria-label={spot.text}
                >
                  {/* Outer Pulsing Ring */}
                  <span className="absolute size-7 rounded-full bg-[#F4A63A]/40 animate-ping" />
                  {/* Inner Pin Dot */}
                  <span className="relative size-4 rounded-full bg-[#F4A63A] border-2 border-[#F7EDE0] shadow-md shadow-[#F4A63A]/50 group-hover:scale-125 transition-transform" />
                </button>

                {/* Tooltip Card */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-3 rounded-xl bg-black/95 border border-[#F4A63A] shadow-xl backdrop-blur-md text-left text-xs font-mono text-[#F7EDE0] z-40 pointer-events-none"
                    >
                      <div className="flex items-center gap-2 text-[#F4A63A] font-bold mb-1">
                        <span className="size-1.5 rounded-full bg-[#F4A63A]" />
                        <span>FEATURE #{spot.id}</span>
                      </div>
                      <p className="leading-snug">{spot.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative z-20 w-[var(--container)] mx-auto flex flex-wrap items-center justify-center gap-4 px-4 pt-2">
        <a
          href="#gallery"
          className="px-7 py-3.5 rounded-full bg-[#7A1F2E] text-[#F7EDE0] border border-[#F4A63A] font-mono text-sm font-semibold tracking-wide hover:bg-[#5C1723] transition-all shadow-lg shadow-[#7A1F2E]/40 hover:scale-105"
        >
          Explore Stalls
        </a>
        <a
          href="#contact"
          className="px-7 py-3.5 rounded-full bg-transparent text-[#F7EDE0] border border-[#F7EDE0]/30 font-mono text-sm font-medium hover:border-[#F4A63A] hover:text-[#F4A63A] transition-all"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
