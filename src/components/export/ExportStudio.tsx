"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { makeCoverTexture, makePageTexture, makeSpreadTexture, makeWoodTexture } from "@/components/experience/textures";

const BOOK_W = 1.55;
const BOOK_D = 2.1;
const PAGES_H = 0.13;

type Shot = {
  file: string;
  label: string;
  cam: [number, number, number];
  look: [number, number, number];
  fov: number;
  open: number;
  lift: number;
};

const SHOTS: Shot[] = [
  { file: "hero_closed_book_01", label: "首页闭合封面 · 主视角", cam: [0, 2.2, 3.6], look: [0, 0.05, 0], fov: 38, open: 0, lift: 0 },
  { file: "hero_closed_book_02", label: "首页闭合封面 · 斜侧备选", cam: [1.9, 1.7, 2.8], look: [0, 0.05, 0], fov: 40, open: 0, lift: 0 },
  { file: "hero_open_book_top_01", label: "打开俯视 · 空白跨页", cam: [0, 3.4, 0.01], look: [0, 0, 0], fov: 42, open: 1, lift: 0 },
  { file: "hero_open_book_angle_01", label: "打开斜侧 · 氛围主视觉", cam: [1.6, 1.9, 2.6], look: [0, 0.1, 0], fov: 40, open: 1, lift: 0.12 },
  { file: "page_turn_01", label: "翻页阶段 1 · 刚掀起", cam: [0.5, 2.0, 3.0], look: [0.1, 0.15, 0], fov: 40, open: 1, lift: 0.28 },
  { file: "page_turn_02", label: "翻页阶段 2 · 中段弯曲", cam: [0.4, 2.1, 2.9], look: [0.1, 0.2, 0], fov: 40, open: 1, lift: 0.58 },
  { file: "page_turn_03", label: "翻页阶段 3 · 即将落下", cam: [0.3, 2.0, 3.0], look: [0, 0.12, 0], fov: 40, open: 1, lift: 0.88 },
  { file: "detail_spine_01", label: "细节 · 书脊装订", cam: [-1.15, 0.55, 0.15], look: [-0.72, 0.08, 0], fov: 34, open: 0, lift: 0 },
  { file: "detail_page_edge_01", label: "细节 · 纸页边缘层次", cam: [0.95, 0.5, 0.6], look: [0.62, 0.07, 0], fov: 34, open: 0, lift: 0 },
  { file: "cover_detail_01", label: "细节 · 封面 Logo 压印", cam: [0, 1.15, 0.95], look: [0, 0.08, 0.25], fov: 30, open: 0, lift: 0 }
];

function download(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `${filename}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function ExportScene({ shot, token, onCaptured }: { shot: Shot; token: number; onCaptured: (s: Shot) => void }) {
  const { gl, scene, camera } = useThree();
  const woodTex = useMemo(() => makeWoodTexture(), []);
  const spreadTex = useMemo(() => makeSpreadTexture(), []);
  const pageTex = useMemo(() => makePageTexture(), []);
  const [coverTex, setCoverTex] = useState<THREE.CanvasTexture | null>(null);

  const pivot = useRef<THREE.Group>(null);
  const turn = useRef<THREE.Group>(null);
  const spread = useRef<THREE.Mesh>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setCoverTex(makeCoverTexture(img));
    img.src = "/logo-white.png";
  }, []);

  useEffect(() => {
    camera.position.set(...shot.cam);
    camera.lookAt(...shot.look);
    (camera as THREE.PerspectiveCamera).fov = shot.fov;
    camera.updateProjectionMatrix();
    if (pivot.current) {
      pivot.current.rotation.z = shot.open * Math.PI * 0.98;
      pivot.current.position.y = PAGES_H + 0.02 - shot.open * PAGES_H;
    }
    if (turn.current) turn.current.rotation.z = shot.lift * Math.PI * 0.92;
    if (spread.current) spread.current.visible = shot.open > 0.5;

    const t = setTimeout(() => {
      gl.render(scene, camera);
      download(gl.domElement.toDataURL("image/png"), shot.file);
      onCaptured(shot);
    }, 550);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#07090d", 6.5, 13]} />
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 5.5, 3]} angle={0.5} penumbra={0.85} intensity={1.8} color="#dbeafe" />
      <pointLight position={[-3.5, 2.4, -2.5]} intensity={14} color="#22d3ee" distance={10} />
      <pointLight position={[2.5, 1.2, 3]} intensity={5} color="#f5e9d8" distance={8} />

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 11]} />
        <meshStandardMaterial map={woodTex} roughness={0.82} metalness={0.08} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <circleGeometry args={[2.6, 48]} />
        <meshBasicMaterial color="#0d3b46" transparent opacity={0.2} />
      </mesh>

      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[BOOK_W, 0.01, BOOK_D]} />
        <meshStandardMaterial color="#0d1420" roughness={0.4} metalness={0.25} />
      </mesh>

      <mesh position={[0.03, PAGES_H / 2 + 0.008, 0]}>
        <boxGeometry args={[BOOK_W - 0.07, PAGES_H, BOOK_D - 0.09]} />
        <meshStandardMaterial color="#e8e4d9" roughness={0.95} />
      </mesh>

      <mesh ref={spread} rotation={[-Math.PI / 2, 0, 0]} position={[0.03, PAGES_H + 0.009, 0]} visible={false}>
        <planeGeometry args={[BOOK_W - 0.07, BOOK_D - 0.09]} />
        <meshStandardMaterial map={spreadTex} roughness={0.85} />
      </mesh>

      <group ref={turn} position={[-BOOK_W / 2 + 0.06, PAGES_H + 0.012, 0]}>
        <mesh position={[(BOOK_W - 0.12) / 2, 0, 0]}>
          <boxGeometry args={[BOOK_W - 0.12, 0.005, BOOK_D - 0.16]} />
          <meshStandardMaterial attach="material-0" color="#e9e5da" roughness={0.95} />
          <meshStandardMaterial attach="material-1" color="#e9e5da" roughness={0.95} />
          <meshStandardMaterial attach="material-2" map={pageTex} roughness={0.9} />
          <meshStandardMaterial attach="material-3" color="#d9d5c9" roughness={0.95} />
          <meshStandardMaterial attach="material-4" color="#dcd8cc" roughness={0.95} />
          <meshStandardMaterial attach="material-5" color="#dcd8cc" roughness={0.95} />
        </mesh>
      </group>

      <group ref={pivot} position={[-BOOK_W / 2 + 0.012, PAGES_H + 0.02, 0]}>
        <mesh position={[BOOK_W / 2 - 0.012, 0.007, 0]}>
          <boxGeometry args={[BOOK_W, 0.014, BOOK_D]} />
          <meshStandardMaterial attach="material-0" color="#0b121c" roughness={0.45} metalness={0.2} />
          <meshStandardMaterial attach="material-1" color="#0b121c" roughness={0.45} metalness={0.2} />
          <meshStandardMaterial attach="material-2" map={coverTex ?? undefined} roughness={0.32} metalness={0.12} />
          <meshStandardMaterial attach="material-3" color="#0a1017" roughness={0.5} />
          <meshStandardMaterial attach="material-4" color="#101a26" roughness={0.4} metalness={0.2} />
          <meshStandardMaterial attach="material-5" color="#101a26" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>
    </>
  );
}

export default function ExportStudio() {
  const [index, setIndex] = useState(0);
  const [token, setToken] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const [auto, setAuto] = useState(false);

  function shoot(i: number) {
    setIndex(i);
    setToken((t) => t + 1);
  }

  function shootAll() {
    setDone([]);
    setAuto(true);
    shoot(0);
  }

  function handleCaptured(s: Shot) {
    setDone((d) => (d.includes(s.file) ? d : [...d, s.file]));
    if (auto) {
      const next = SHOTS.findIndex((x) => x.file === s.file) + 1;
      if (next < SHOTS.length) shoot(next);
      else setAuto(false);
    }
  }

  return (
    <main className="min-h-screen bg-night p-6 text-white md:p-10">
      <header className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyan">ASSET STUDIO</div>
          <h1 className="mt-2 text-2xl font-bold">宣传册素材影棚 · 一键导出</h1>
          <p className="mt-1 text-[12.5px] text-white/50">
            与官网同源的桌面 / 书本 / 灯光材质，按任务书命名规范导出 1600px+ PNG（Retina 屏会导出 2 倍分辨率）。
          </p>
        </div>
        <button
          onClick={shootAll}
          className="rounded-full bg-gradient-to-r from-cyan-deep to-cyan px-6 py-3 text-[13px] font-bold text-white shadow-lg shadow-cyan/25 transition hover:brightness-110"
        >
          {auto ? "导出中…" : "导出全部 10 张"}
        </button>
      </header>

      <div className="mx-auto mt-8 max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="relative w-full" style={{ aspectRatio: "1.6" }}>
            <Canvas camera={{ position: [0, 2.2, 3.6], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true, preserveDrawingBuffer: true }}>
              <Suspense fallback={null}>
                <ExportScene shot={SHOTS[index]} token={token} onCaptured={handleCaptured} />
              </Suspense>
            </Canvas>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SHOTS.map((s, i) => (
            <div
              key={s.file}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                done.includes(s.file) ? "border-cyan/40 bg-cyan/[0.06]" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div>
                <div className="font-mono text-[9.5px] tracking-wider text-cyan">{s.file}.png</div>
                <div className="mt-0.5 text-[12.5px] text-white/75">{s.label}</div>
              </div>
              <button
                onClick={() => shoot(i)}
                className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[10px] tracking-widest text-white/70 transition hover:border-cyan/50 hover:text-cyan"
              >
                {done.includes(s.file) ? "再导出" : "导出"}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[10px] tracking-[0.2em] text-white/30">
          浏览器若拦截多文件下载，请允许「下载多个文件」后重试
        </p>
      </div>
    </main>
  );
}

