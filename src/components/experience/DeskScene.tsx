"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Sparkles, useTexture } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import gsap from "gsap";

/* ---------------- 桌面木纹（程序生成） ---------------- */
function useDeskTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#141018";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 160; i++) {
      const y = Math.random() * 512;
      const alpha = 0.02 + Math.random() * 0.05;
      g.strokeStyle = `rgba(${90 + Math.random() * 40},${60 + Math.random() * 30},${45},${alpha})`;
      g.lineWidth = 0.6 + Math.random() * 1.8;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) {
        g.lineTo(x, y + Math.sin(x * 0.02 + i) * 3);
      }
      g.stroke();
    }
    const v = g.createRadialGradient(256, 256, 60, 256, 256, 340);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,0.6)");
    g.fillStyle = v;
    g.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 2);
    return t;
  }, []);
}

/* ---------------- 封面（Logo + 标题） ---------------- */
function useCoverTexture() {
  const logo = useTexture("/logo-white.png");
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 1024;
    const g = c.getContext("2d")!;

    const grad = g.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, "#0e1622");
    grad.addColorStop(1, "#080b12");
    g.fillStyle = grad;
    g.fillRect(0, 0, 768, 1024);

    g.strokeStyle = "rgba(148,197,255,0.05)";
    g.lineWidth = 1;
    for (let x = 0; x <= 768; x += 48) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 1024);
      g.stroke();
    }
    for (let y = 0; y <= 1024; y += 48) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(768, y);
      g.stroke();
    }

    g.strokeStyle = "rgba(34,211,238,0.5)";
    g.lineWidth = 2;
    g.strokeRect(44, 44, 680, 936);

    g.strokeStyle = "#22d3ee";
    g.lineWidth = 3;
    const L = 26;
    [
      [44, 44, 1, 1],
      [724, 44, -1, 1],
      [44, 980, 1, -1],
      [724, 980, -1, -1]
    ].forEach(([x, y, sx, sy]) => {
      g.beginPath();
      g.moveTo(x + L * sx, y);
      g.lineTo(x, y);
      g.lineTo(x, y + L * sy);
      g.stroke();
    });

    const img = logo.image as HTMLImageElement;
    g.drawImage(img, 254, 270, 260, 241);

    g.textAlign = "center";
    g.fillStyle = "#f2f6fb";
    g.font = "700 82px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    g.fillText("普火科技", 384, 636);
    g.fillStyle = "rgba(242,246,251,0.5)";
    g.font = "500 28px Consolas, monospace";
    g.fillText("P U H U O   T E C H N O L O G Y", 384, 686);
    g.fillStyle = "#22d3ee";
    g.fillRect(304, 726, 160, 3);
    g.fillStyle = "rgba(242,246,251,0.9)";
    g.font = "500 40px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    g.fillText("企业 AI 数字手册", 384, 806);
    g.fillStyle = "rgba(242,246,251,0.38)";
    g.font = "400 26px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    g.fillText("先验证 · 后付费", 384, 856);

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [logo]);
}

/* ---------------- 书 ---------------- */
const BOOK_W = 1.55;
const BOOK_D = 2.1;
const PAGES_H = 0.13;

function Book({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const coverTex = useCoverTexture();
  const group = useRef<THREE.Group>(null);
  const pivot = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!pivot.current) return;
    if (opened) {
      gsap.to(pivot.current.rotation, { z: Math.PI * 0.98, duration: 1.5, ease: "power2.inOut" });
      gsap.to(pivot.current.position, { y: 0.02, duration: 1.5, ease: "power2.inOut" });
    } else {
      gsap.to(pivot.current.rotation, { z: 0, duration: 1, ease: "power3.out" });
      gsap.to(pivot.current.position, { y: PAGES_H + 0.02, duration: 1, ease: "power3.out" });
    }
  }, [opened]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const target = hovered && !opened ? 1.035 : 1;
    const s = THREE.MathUtils.damp(group.current.scale.x, target, 8, dt);
    group.current.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      {/* 内页纸叠 */}
      <mesh position={[0.03, PAGES_H / 2 + 0.008, 0]}>
        <boxGeometry args={[BOOK_W - 0.07, PAGES_H, BOOK_D - 0.09]} />
        <meshStandardMaterial color="#e8e4d9" roughness={0.95} />
      </mesh>
      {/* 封底 */}
      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[BOOK_W, 0.01, BOOK_D]} />
        <meshStandardMaterial color="#0d1420" roughness={0.4} metalness={0.25} />
      </mesh>
      {/* 封面：绕书脊翻开 */}
      <group ref={pivot} position={[-BOOK_W / 2 + 0.012, PAGES_H + 0.02, 0]}>
        <mesh
          position={[BOOK_W / 2 - 0.012, 0.007, 0]}
          onClick={(e) => {
            e.stopPropagation();
            if (!opened) onOpen();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (!opened) {
              setHovered(true);
              document.body.style.cursor = "pointer";
            }
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
        >
          <boxGeometry args={[BOOK_W, 0.014, BOOK_D]} />
          <meshStandardMaterial attach="material-0" color="#0b121c" roughness={0.45} metalness={0.2} />
          <meshStandardMaterial attach="material-1" color="#0b121c" roughness={0.45} metalness={0.2} />
          <meshStandardMaterial attach="material-2" map={coverTex} roughness={0.32} metalness={0.12} emissive="#123c48" emissiveIntensity={hovered ? 0.5 : 0.16} />
          <meshStandardMaterial attach="material-3" color="#0a1017" roughness={0.5} />
          <meshStandardMaterial attach="material-4" color="#101a26" roughness={0.4} metalness={0.2} />
          <meshStandardMaterial attach="material-5" color="#101a26" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------- 摄像机：漂移 + 视差 + 推进 ---------------- */
function Rig({ opened }: { opened: boolean }) {
  const { camera, pointer } = useThree();
  const base = useRef({ x: 0, y: 2.15, z: 4.0 });

  useEffect(() => {
    if (opened) {
      gsap.to(base.current, { y: 1.5, z: 2.4, duration: 1.7, ease: "power2.inOut" });
    } else {
      gsap.to(base.current, { y: 2.15, z: 4.0, duration: 1.3, ease: "power2.out" });
    }
  }, [opened]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const driftX = Math.sin(t * 0.22) * 0.1;
    const driftY = Math.cos(t * 0.17) * 0.05;
    const px = (pointer as { x: number }).x * 0.2;
    const py = (pointer as { y: number }).y * 0.12;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, base.current.x + driftX + px, 3, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, base.current.y + driftY + py, 3, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, base.current.z, 3, dt);
    camera.lookAt(0, 0.05, 0);
  });

  return null;
}

/* ---------------- 场景入口 ---------------- */
export default function DeskScene({ onOpened }: { onOpened: () => void }) {
  const deskTex = useDeskTexture();
  const [opened, setOpened] = useState(false);
  const [hint, setHint] = useState(true);

  function handleOpen() {
    if (opened) return;
    setOpened(true);
    setHint(false);
    setTimeout(onOpened, 2150);
  }

  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 2.15, 4.0], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <color attach="background" args={["#07090d"]} />
        <fog attach="fog" args={["#07090d", 6.5, 13]} />
        <ambientLight intensity={0.35} />
        <spotLight position={[3, 5.5, 3]} angle={0.5} penumbra={0.85} intensity={1.8} color="#dbeafe" />
        <pointLight position={[-3.5, 2.4, -2.5]} intensity={14} color="#22d3ee" distance={10} />
        <pointLight position={[2.5, 1.2, 3]} intensity={5} color="#f5e9d8" distance={8} />

        <Suspense fallback={null}>
          {/* 桌面 */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[16, 11]} />
            <meshStandardMaterial map={deskTex} roughness={0.82} metalness={0.08} />
          </mesh>
          {/* 封面下方冷色氛围光斑 */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
            <circleGeometry args={[2.4, 48]} />
            <meshBasicMaterial color="#0d3b46" transparent opacity={0.22} />
          </mesh>
          <Book opened={opened} onOpen={handleOpen} />
        </Suspense>

        <ContactShadows position={[0, 0.004, 0]} opacity={0.6} scale={8} blur={2.6} far={2.2} color="#000000" />
        <Sparkles count={70} scale={[7, 2.6, 6]} position={[0, 1.5, 0]} size={1.6} speed={0.25} color="#9bd8ff" opacity={0.4} />
        <Rig opened={opened} />
      </Canvas>

      {/* HUD 覆盖层 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.png" alt="" className="h-6 w-auto opacity-90" />
          <span className="font-mono text-[10px] tracking-[0.28em] text-white/50">PUHUO TECHNOLOGY</span>
        </div>
        <span className="hidden font-mono text-[10px] tracking-[0.24em] text-white/30 md:block">
          IMMERSIVE AI BROCHURE
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 pb-8">
        <AnimatePresence>
          {hint && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col items-center gap-3"
            >
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="font-mono text-[11px] tracking-[0.4em] text-cyan"
              >
                点击手册封面 · 开始浏览
              </motion.span>
              <span className="text-[13px] tracking-[0.2em] text-white/45">把 AI 火种，点进真实业务。</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
