 "use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import "./PuhuoThreeBookStage.css";

export type PuhuoStageMode = "cover" | "open";

export type PuhuoThreeBookStageProps = {
  mode: PuhuoStageMode;
  onOpen?: () => void;
  children?: React.ReactNode;
  /** Optional real texture already placed in the project's public directory. */
  deskTextureUrl?: string;
  /** Optional real cover texture. If omitted, use a restrained solid PBR material. */
  coverTextureUrl?: string;
  className?: string;
};

const DESK_COLOR = 0x302116;
const COVER_COLOR = 0x14231f;
const PAPER_COLOR = 0xeee9dd;

function makeCoverArtwork(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1365;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(196,166,108,.72)";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 928, 1269);

  ctx.fillStyle = "#e9d6a8";
  ctx.font = "700 62px Arial, sans-serif";
  ctx.fillText("puhuo", 110, 170);

  ctx.fillStyle = "rgba(233,214,168,.58)";
  ctx.font = "24px 'Microsoft YaHei', sans-serif";
  ctx.fillText("普火科技 · 2026", 112, 220);

  ctx.fillStyle = "#f3ead8";
  ctx.font = "500 74px 'Microsoft YaHei', 'Noto Sans SC', sans-serif";
  ctx.fillText("把 AI 火种，", 112, 610);
  ctx.fillStyle = "#d4b77c";
  ctx.fillText("点进真实业务。", 112, 720);

  ctx.fillStyle = "rgba(233,214,168,.8)";
  ctx.font = "26px 'Microsoft YaHei', sans-serif";
  ctx.fillText("企业 AI 产品案例集", 116, 830);

  ctx.strokeStyle = "rgba(196,166,108,.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(112, 1110);
  ctx.lineTo(910, 1110);
  ctx.stroke();

  ctx.fillStyle = "rgba(233,214,168,.62)";
  ctx.font = "20px 'Microsoft YaHei', sans-serif";
  ctx.fillText("品牌 / 产品 / 案例", 112, 1170);
  ctx.fillText("从场景出发", 760, 1170);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Three.js is responsible for the physical stage:
 * desk, book block, hardcover, spine, paper edges, PBR lighting and camera.
 *
 * Keep the actual page content (video + Chinese title + page-flip controls)
 * in React/HTML as children. This hybrid avoids baking text into generated
 * videos and allows the existing page-flip engine to remain accessible.
 */
export default function PuhuoThreeBookStage({
  mode,
  onOpen,
  children,
  deskTextureUrl = "/assets/textures/walnut-desk-4k.jpg",
  coverTextureUrl,
  className = "",
}: PuhuoThreeBookStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(mode);
  const onOpenRef = useRef(onOpen);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    onOpenRef.current = onOpen;
  }, [onOpen]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let isMobile = false;
    let hover = false;
    let openProgress = 0;
    let pointerX = 0;
    let pointerY = 0;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x120e0b);
    scene.fog = new THREE.Fog(0x120e0b, 18, 42);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 7.2, 8.4);
    camera.lookAt(1.45, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = "puhuo-three-canvas";
    host.prepend(renderer.domElement);

    // Lighting: a broad warm key, a restrained cool fill and soft ambient lift.
    scene.add(new THREE.HemisphereLight(0xd9d4c8, 0x24170f, 1.15));

    const key = new THREE.DirectionalLight(0xffe4bf, 3.0);
    key.position.set(-5.5, 9.5, 5.8);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -9;
    key.shadow.bias = -0.00018;
    key.shadow.normalBias = 0.025;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xb7c7d0, 0.75);
    fill.position.set(5, 5, -5);
    scene.add(fill);

    const rim = new THREE.PointLight(0xffd9a6, 18, 15, 2);
    rim.position.set(-2.8, 3.8, -2.6);
    scene.add(rim);

    // Desk: use a real photograph/texture if one exists. No CSS wood gradients
    // and no procedural fake grain. Solid PBR fallback keeps geometry visible.
    const deskMaterial = new THREE.MeshStandardMaterial({
      color: DESK_COLOR,
      roughness: 0.78,
      metalness: 0.02,
    });

    const desk = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), deskMaterial);
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = -0.08;
    desk.receiveShadow = true;
    scene.add(desk);

    const loader = new THREE.TextureLoader();
    let deskTexture: THREE.Texture | null = null;
    if (deskTextureUrl) {
      deskTexture = loader.load(
        deskTextureUrl,
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.wrapS = THREE.RepeatWrapping;
          texture.wrapT = THREE.RepeatWrapping;
          texture.repeat.set(2.6, 2.0);
          texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
          deskMaterial.map = texture;
          deskMaterial.color.set(0xffffff);
          deskMaterial.needsUpdate = true;
        },
        undefined,
        () => {
          // Intentionally keep the honest solid PBR fallback; never draw fake grain.
          host.dataset.deskTexture = "missing";
        }
      );
    }

    const bookRoot = new THREE.Group();
    scene.add(bookRoot);

    const paperEdge = new THREE.MeshStandardMaterial({
      color: 0xd8d1c3,
      roughness: 0.94,
      metalness: 0,
    });
    const paperTop = new THREE.MeshStandardMaterial({
      color: PAPER_COLOR,
      roughness: 0.96,
      metalness: 0,
    });
    const coverMaterial = new THREE.MeshPhysicalMaterial({
      color: COVER_COLOR,
      roughness: 0.68,
      metalness: 0.04,
      clearcoat: 0.16,
      clearcoatRoughness: 0.82,
    });
    const spineMaterial = new THREE.MeshStandardMaterial({
      color: 0x101b18,
      roughness: 0.62,
      metalness: 0.03,
    });

    // Closed book block, offset to the right of the spine.
    const closedBlock = new THREE.Mesh(
      new THREE.BoxGeometry(3.05, 0.22, 4.08),
      paperEdge
    );
    closedBlock.position.set(1.53, 0.12, 0);
    closedBlock.castShadow = true;
    closedBlock.receiveShadow = true;
    bookRoot.add(closedBlock);

    // Fine page-edge layers make the closed book read as a real object.
    for (let i = 0; i < 5; i += 1) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(3.015, 0.004, 4.045),
        new THREE.MeshStandardMaterial({
          color: i % 2 ? 0xc9c0b1 : 0xe9e2d5,
          roughness: 1,
        })
      );
      line.position.set(1.53, 0.245 + i * 0.006, 0);
      bookRoot.add(line);
    }

    // The cover pivots on the spine. A slight hover lift is animated below.
    const coverPivot = new THREE.Group();
    coverPivot.position.set(0, 0.29, 0);
    bookRoot.add(coverPivot);

    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(3.14, 0.095, 4.18),
      coverMaterial
    );
    cover.position.x = 1.57;
    cover.castShadow = true;
    cover.receiveShadow = true;
    coverPivot.add(cover);

    const coverArtwork = makeCoverArtwork();
    const coverArtworkMaterial = new THREE.MeshBasicMaterial({
      map: coverArtwork,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const coverArtworkPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.02, 4.05),
      coverArtworkMaterial
    );
    coverArtworkPlane.rotation.x = -Math.PI / 2;
    coverArtworkPlane.position.set(0, 0.049, 0);
    cover.add(coverArtworkPlane);

    if (coverTextureUrl) {
      loader.load(
        coverTextureUrl,
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
          coverMaterial.map = texture;
          coverMaterial.color.set(0xffffff);
          coverMaterial.needsUpdate = true;
        },
        undefined,
        () => {
          host.dataset.coverTexture = "missing";
        }
      );
    }

    // Spine, with rounded profile and a subtle highlight strip.
    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 4.12, 32, 1, false),
      spineMaterial
    );
    spine.rotation.x = Math.PI / 2;
    spine.position.set(0, 0.18, 0);
    spine.castShadow = true;
    bookRoot.add(spine);

    const spineHighlight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.108, 0.108, 3.98, 32, 1, true, 0, Math.PI * 0.35),
      new THREE.MeshStandardMaterial({
        color: 0x9c8052,
        roughness: 0.55,
        metalness: 0.18,
      })
    );
    spineHighlight.rotation.x = Math.PI / 2;
    spineHighlight.position.set(-0.01, 0.185, 0);
    bookRoot.add(spineHighlight);

    // Open spread: separate left/right page groups allow a portrait single-page
    // composition on narrow screens without shrinking the whole book to a stamp.
    const openGroup = new THREE.Group();
    openGroup.visible = false;
    bookRoot.add(openGroup);

    const leftPageGroup = new THREE.Group();
    leftPageGroup.position.x = -1.55;
    openGroup.add(leftPageGroup);

    const rightPageGroup = new THREE.Group();
    rightPageGroup.position.x = 1.55;
    openGroup.add(rightPageGroup);

    const makePage = (target: THREE.Group) => {
      const stack = new THREE.Mesh(
        new THREE.BoxGeometry(3.0, 0.085, 4.0),
        paperEdge
      );
      stack.position.y = 0.19;
      stack.castShadow = true;
      stack.receiveShadow = true;
      target.add(stack);

      const top = new THREE.Mesh(
        new THREE.PlaneGeometry(2.94, 3.94),
        paperTop
      );
      top.rotation.x = -Math.PI / 2;
      top.position.y = 0.236;
      top.receiveShadow = true;
      target.add(top);

      // Thin visible page edge, not a fake CSS border.
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(2.96, 0.012, 3.96),
        new THREE.MeshStandardMaterial({ color: 0xf6f1e7, roughness: 1 })
      );
      edge.position.y = 0.238;
      target.add(edge);
    };

    makePage(leftPageGroup);
    makePage(rightPageGroup);

    const openSpine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 4.0, 28),
      spineMaterial
    );
    openSpine.rotation.x = Math.PI / 2;
    openSpine.position.set(0, 0.22, 0);
    openSpine.castShadow = true;
    openGroup.add(openSpine);

    // A restrained contact shadow under the book improves grounding.
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 4.8),
      new THREE.ShadowMaterial({ opacity: 0.24 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.065, 0.05);
    shadow.receiveShadow = true;
    scene.add(shadow);

    const clock = new THREE.Clock();
    const targetLook = new THREE.Vector3(1.53, 0.12, 0);
    const targetCamera = new THREE.Vector3(0, 7.1, 8.5);
    const currentLook = targetLook.clone();
    const currentCamera = targetCamera.clone();

    const resize = () => {
      if (disposed) return;
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      const aspect = width / height;
      isMobile = aspect < 0.82;

      camera.aspect = aspect;
      camera.fov = isMobile ? 31 : 34;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);

      // Portrait: show one full page, not a tiny two-page spread.
      leftPageGroup.visible = !isMobile;
      rightPageGroup.visible = true;

      const openX = isMobile ? 1.55 : 0;
      const openDistance = isMobile ? 9.2 : 9.8;
      const closedDistance = isMobile ? 8.8 : 8.8;
      const progress = modeRef.current === "open" ? 1 : 0;
      targetLook.set(
        THREE.MathUtils.lerp(1.53, openX, progress),
        0.12,
        0
      );
      targetCamera.set(
        openX,
        openDistance * 0.72,
        openDistance
      );
      if (progress === 0) {
        targetLook.set(1.53, 0.12, 0);
        targetCamera.set(1.53, closedDistance * 0.72, closedDistance);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const pointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const pointerEnter = () => {
      hover = true;
    };
    const pointerLeave = () => {
      hover = false;
      pointerX = 0;
      pointerY = 0;
    };

    host.addEventListener("pointermove", pointerMove);
    host.addEventListener("pointerenter", pointerEnter);
    host.addEventListener("pointerleave", pointerLeave);

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (
        modeRef.current === "cover" &&
        !(target instanceof Element && target.closest(".puhuo-three-stage__open"))
      ) {
        onOpenRef.current?.();
      }
    };
    host.addEventListener("click", onClick);

    renderer.setAnimationLoop(() => {
      if (disposed) return;

      const dt = Math.min(clock.getDelta(), 0.04);
      const wantsOpen = modeRef.current === "open";
      const targetProgress = wantsOpen ? 1 : 0;
      const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 3.2;

      openProgress = THREE.MathUtils.damp(openProgress, targetProgress, speed, dt);

      const hoverLift = !wantsOpen && hover ? 0.055 : 0;
      coverPivot.rotation.z = Math.PI * openProgress + hoverLift;
      coverPivot.position.y = THREE.MathUtils.lerp(0.29, 0.12, openProgress) + Math.sin(openProgress * Math.PI) * 0.025;

      openGroup.visible = openProgress > 0.04;
      closedBlock.visible = openProgress < 0.94;
      spine.visible = openProgress < 0.94;
      leftPageGroup.visible = openProgress > 0.04 && !isMobile;
      rightPageGroup.visible = openProgress > 0.04;

      const openX = isMobile ? 1.55 : 0;
      const desiredLook = wantsOpen
        ? new THREE.Vector3(openX, 0.12, 0)
        : new THREE.Vector3(1.53, 0.12, 0);
      const desiredDistance = wantsOpen
        ? (isMobile ? 9.2 : 9.8)
        : (isMobile ? 8.8 : 8.8);

      const parallax = wantsOpen ? 0.08 : 0.12;
      const desiredCamera = new THREE.Vector3(
        (wantsOpen ? openX : 1.53) + pointerX * parallax,
        desiredDistance * 0.72 + Math.abs(pointerY) * 0.06,
        desiredDistance
      );

      currentLook.lerp(desiredLook, 1 - Math.exp(-dt * 2.8));
      currentCamera.lerp(desiredCamera, 1 - Math.exp(-dt * 2.2));
      camera.position.copy(currentCamera);
      camera.lookAt(currentLook);

      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", pointerMove);
      host.removeEventListener("pointerenter", pointerEnter);
      host.removeEventListener("pointerleave", pointerLeave);
      host.removeEventListener("click", onClick);
      renderer.setAnimationLoop(null);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => {
            const map = (material as THREE.MeshStandardMaterial).map;
            if (map && map !== deskTexture && map !== coverArtwork) map.dispose();
            material.dispose();
          });
        }
      });

      deskTexture?.dispose();
      coverArtwork.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [deskTextureUrl, coverTextureUrl]);

  return (
    <div
      ref={hostRef}
      className={`puhuo-three-stage ${className}`}
      data-stage-mode={mode}
      aria-label="普火科技动态案例画册三维场景"
    >
      <div className="puhuo-three-stage__content">{children}</div>
      {mode === "cover" && (
        <button
          type="button"
          className="puhuo-three-stage__open"
          onClick={onOpen}
          aria-label="打开案例画册"
        >
          点击打开画册
        </button>
      )}
    </div>
  );
}
