import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { CSS3DObject, CSS3DRenderer } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { BookCameraV4 } from "./BookCameraV4";
import { BookTurnControllerV4 } from "./BookTurnControllerV4";
import type { BookStateV4 } from "./BookStateMachineV4";

type FrameMetrics = {
  openProgress: number;
  spreadWidthFill: number;
  spreadHeightFill: number;
  modelsReady: boolean;
};

type BookShellOptions = {
  onFrame?: (metrics: FrameMetrics) => void;
};

type VideoSurface = {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  originalUV: Float32Array;
  minU: number;
  maxU: number;
};

const MODEL_PATHS = {
  closed: "/assets/models/book-v1/puhuo_closed_book_v1.glb",
  open: "/assets/models/book-v1/puhuo_open_book_v1.glb",
  turning: "/assets/models/book-v1/puhuo_turning_page_v1.glb",
} as const;

function findNamedObject<T extends THREE.Object3D>(root: THREE.Object3D, name: string): T | null {
  let found: T | null = null;
  root.traverse((object) => {
    if (!found && object.name === name) found = object as T;
  });
  return found;
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      for (const value of Object.values(material) as Array<unknown>) {
        if (value instanceof THREE.Texture) value.dispose();
      }
      material.dispose();
    }
  });
}

/**
 * BookShellV4 keeps the supplied production GLB assets authoritative. The
 * procedural book from the previous iteration is intentionally not used as a
 * parallel model: GLB geometry, PBR textures, page layers, hinges, gold rules,
 * and the two pre-split video UV surfaces drive the final photograph.
 */
export class BookShellV4 {
  readonly overlayElement: HTMLDivElement;
  private readonly host: HTMLDivElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly cssRenderer: CSS3DRenderer;
  private readonly scene = new THREE.Scene();
  private readonly modelRoot = new THREE.Group();
  private readonly cameraRig = new BookCameraV4();
  private readonly turn = new BookTurnControllerV4();
  private readonly clock = new THREE.Clock();
  private readonly resizeObserver: ResizeObserver;
  private readonly overlayObject: CSS3DObject;
  private readonly videoSurfaces: VideoSurface[] = [];
  private readonly clonedVideoMaterials: THREE.MeshStandardMaterial[] = [];

  private closedModel: THREE.Group | null = null;
  private openModel: THREE.Group | null = null;
  private turningModel: THREE.Group | null = null;
  private closedCoverPivot: THREE.Object3D | null = null;
  private turningPivot: THREE.Object3D | null = null;
  private videoTexture: THREE.VideoTexture | null = null;
  private videoElement: HTMLVideoElement | null = null;
  private videoMetaListener: (() => void) | null = null;
  private modelsReady = false;
  private closing = false;
  private disposed = false;
  private frameCount = 0;

  constructor(host: HTMLDivElement, options: BookShellOptions = {}) {
    this.host = host;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.className = "v4-webgl";
    host.appendChild(this.renderer.domElement);

    this.cssRenderer = new CSS3DRenderer();
    this.cssRenderer.domElement.className = "v4-css3d";
    host.appendChild(this.cssRenderer.domElement);

    this.scene.background = new THREE.Color(0x120d0a);
    this.scene.fog = new THREE.Fog(0x120d0a, 12.5, 27);
    this.scene.add(this.modelRoot);

    // Matches VIDEO_SURFACE_LEFT + VIDEO_SURFACE_RIGHT in puhuo_open_book_v1.glb:
    // 6.26 × 4.26 world units. CSS text stays an independent layer, never baked
    // into the MiniMax video or the GLB texture.
    this.overlayElement = document.createElement("div");
    this.overlayElement.className = "v4-overlay-plane";
    this.overlayElement.style.width = "6260px";
    this.overlayElement.style.height = "4260px";
    this.overlayObject = new CSS3DObject(this.overlayElement);
    this.overlayObject.position.set(0, 0.358, 0);
    this.overlayObject.rotation.x = -Math.PI / 2;
    this.overlayObject.scale.setScalar(0.001);
    this.overlayObject.visible = false;
    this.scene.add(this.overlayObject);

    this.buildEnvironment();
    void this.loadProductionModels();

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.resize();

    this.renderer.setAnimationLoop(() => {
      if (this.disposed) return;
      const dt = Math.min(this.clock.getDelta(), 1 / 24);
      const progress = this.turn.update(dt);
      this.applyOpenProgress(progress);
      this.cameraRig.update(dt);
      this.renderer.render(this.scene, this.cameraRig.camera);
      this.cssRenderer.render(this.scene, this.cameraRig.camera);

      this.frameCount += 1;
      if (this.frameCount % 4 === 0 && options.onFrame) {
        options.onFrame(this.measure(progress));
      }
    });
  }

  pointerMove(x: number, y: number) {
    this.cameraRig.setPointer(x, y);
  }

  private buildEnvironment() {
    const loader = new THREE.TextureLoader();
    const deskMaterial = new THREE.MeshStandardMaterial({
      color: 0x40301f,
      roughness: 0.73,
      metalness: 0.025,
    });
    const deskTexture = loader.load(
      "/assets/photography/desk_walnut_placeholder.jpg",
      (texture) => {
        if (this.disposed) return;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(1.45, 1.05);
        texture.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
        deskMaterial.map = texture;
        deskMaterial.color.set(0xd9c8b6);
        deskMaterial.needsUpdate = true;
      }
    );

    const desk = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), deskMaterial);
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = -0.035;
    desk.receiveShadow = true;
    this.scene.add(desk);

    this.scene.add(new THREE.HemisphereLight(0xe6dccb, 0x221510, 0.7));
    const key = new THREE.DirectionalLight(0xffe2b8, 2.42);
    key.position.set(-5.4, 8.4, 5.2);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -7;
    key.shadow.camera.right = 7;
    key.shadow.camera.top = 7;
    key.shadow.camera.bottom = -7;
    key.shadow.bias = -0.00016;
    key.shadow.normalBias = 0.024;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xbccbd7, 0.4);
    fill.position.set(5.5, 4.8, -3.8);
    this.scene.add(fill);
    const warmNear = new THREE.PointLight(0xffd69b, 9, 13, 2);
    warmNear.position.set(-2.2, 2.1, 3.0);
    this.scene.add(warmNear);

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.7, 5.25),
      new THREE.ShadowMaterial({ opacity: 0.29 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -0.028, 0.02);
    contactShadow.receiveShadow = true;
    this.scene.add(contactShadow);

    if (this.disposed) {
      deskTexture.dispose();
      deskMaterial.dispose();
      desk.geometry.dispose();
      contactShadow.geometry.dispose();
      (contactShadow.material as THREE.Material).dispose();
      return;
    }

    // Environment resources are intentionally retained until shell disposal;
    // a texture callback can otherwise race with React strict-mode unmounting.
    this.retainedObjects.push(deskTexture, deskMaterial, desk.geometry);
    this.retainedObjects.push(contactShadow.geometry, contactShadow.material as THREE.Material);
  }

  private readonly retainedObjects: Array<{ dispose: () => void }> = [];

  private async loadProductionModels() {
    const loader = new GLTFLoader();
    try {
      const [closed, open, turning] = await Promise.all([
        loader.loadAsync(MODEL_PATHS.closed),
        loader.loadAsync(MODEL_PATHS.open),
        loader.loadAsync(MODEL_PATHS.turning),
      ]);
      if (this.disposed) {
        disposeObject(closed.scene);
        disposeObject(open.scene);
        disposeObject(turning.scene);
        return;
      }

      this.prepareModel(closed.scene, false);
      this.prepareModel(open.scene, false);
      this.prepareModel(turning.scene, true);

      this.closedModel = closed.scene;
      this.openModel = open.scene;
      this.turningModel = turning.scene;
      this.closedCoverPivot = findNamedObject<THREE.Object3D>(
        closed.scene,
        "CLOSED_FRONT_COVER_PIVOT"
      );
      this.turningPivot = findNamedObject<THREE.Object3D>(
        turning.scene,
        "TURNING_PAGE_PIVOT"
      );

      this.openModel.visible = false;
      this.turningModel.visible = false;
      this.prepareVideoSurfaces();

      this.modelRoot.add(this.closedModel, this.openModel, this.turningModel);
      this.modelsReady = true;
      if (this.videoElement) this.setVideo(this.videoElement);
    } catch (error) {
      if (this.disposed) return;
      this.host.dataset.bookModels = "error";
      console.error("V4 book model loading failed", error);
    }
  }

  private prepareModel(root: THREE.Group, doubleSided = false) {
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (!(material instanceof THREE.MeshStandardMaterial)) continue;
        if (doubleSided) material.side = THREE.DoubleSide;
        for (const value of Object.values(material) as Array<unknown>) {
          if (value instanceof THREE.Texture) {
            value.colorSpace = THREE.SRGBColorSpace;
            value.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
          }
        }
      }
    });
  }

  private prepareVideoSurfaces() {
    if (!this.openModel) return;
    const names = ["VIDEO_SURFACE_LEFT", "VIDEO_SURFACE_RIGHT"];
    for (const name of names) {
      const mesh = findNamedObject<
        THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>
      >(this.openModel, name);
      if (!mesh) continue;

      // Warm_Paper_Surface_PBR is shared with page-edge meshes in the GLB.
      // Clone it so VideoTexture replaces only the two designated surfaces.
      const clonedMaterial = mesh.material.clone();
      // Emissive-only mapping preserves the MiniMax exposure. Using the video
      // as both albedo and emissive under the scene key light washed it out.
      clonedMaterial.color = new THREE.Color(0x000000);
      clonedMaterial.roughness = 0.58;
      clonedMaterial.metalness = 0.02;
      clonedMaterial.emissive = new THREE.Color(0xffffff);
      clonedMaterial.emissiveIntensity = 0.58;
      clonedMaterial.map = null;
      clonedMaterial.emissiveMap = null;
      mesh.material = clonedMaterial;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.visible = false;

      const uv = mesh.geometry.attributes.uv as THREE.BufferAttribute;
      let minU = Number.POSITIVE_INFINITY;
      let maxU = Number.NEGATIVE_INFINITY;
      for (let i = 0; i < uv.count; i += 1) {
        minU = Math.min(minU, uv.getX(i));
        maxU = Math.max(maxU, uv.getX(i));
      }

      this.videoSurfaces.push({
        mesh,
        originalUV: Float32Array.from(uv.array as ArrayLike<number>),
        minU,
        maxU,
      });
      this.clonedVideoMaterials.push(clonedMaterial);
    }
  }

  setPhase(state: BookStateV4) {
    this.closing = state === "CLOSING";
    this.turn.setTargetOpen(state !== "CLOSING" && state !== "CLOSED");
    this.cameraRig.setPhase(
      state === "CLOSED" || state === "HOVER_PREVIEW"
        ? "closed"
        : state === "FOCUSED"
          ? "focused"
          : "open"
    );
    if (state === "CLOSED") this.turn.force(0);
  }

  setVideo(element: HTMLVideoElement | null) {
    // A video element can arrive before the async GLB load finishes. Allow the
    // same element to rebind once VIDEO_SURFACE_LEFT/RIGHT become available.
    if (this.videoElement === element && this.videoTexture && this.videoSurfaces.length > 0) {
      return;
    }
    this.removeVideoTexture();
    this.videoElement = element;
    if (!element) return;

    const texture = new THREE.VideoTexture(element);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy(), 8);
    this.videoTexture = texture;
    this.cropVideoTexture(element);

    this.videoMetaListener = () => this.cropVideoTexture(element);
    element.addEventListener("loadedmetadata", this.videoMetaListener);
  }

  private cropVideoTexture(element: HTMLVideoElement) {
    const texture = this.videoTexture;
    if (!texture) return;
    const videoAspect =
      element.videoWidth && element.videoHeight
        ? element.videoWidth / element.videoHeight
        : 1344 / 768;
    const spreadAspect = 6.26 / 4.26;
    const widthScale = THREE.MathUtils.clamp(spreadAspect / videoAspect, 0.2, 1);

    for (const surface of this.videoSurfaces) {
      const uv = surface.mesh.geometry.attributes.uv as THREE.BufferAttribute;
      const range = surface.maxU - surface.minU;
      const cropStart = surface.minU + (range * (1 - widthScale)) / 2;
      const cropEnd = surface.minU + (range * (1 + widthScale)) / 2;

      for (let i = 0; i < uv.count; i += 1) {
        const originalU = surface.originalUV[i * 2];
        const normalized = range === 0 ? 0 : (originalU - surface.minU) / range;
        uv.setXY(i, THREE.MathUtils.lerp(cropStart, cropEnd, normalized), surface.originalUV[i * 2 + 1]);
      }
      uv.needsUpdate = true;

      surface.mesh.material.emissiveMap = texture;
      surface.mesh.material.needsUpdate = true;
    }
  }

  private removeVideoTexture() {
    if (this.videoMetaListener && this.videoElement) {
      this.videoElement.removeEventListener("loadedmetadata", this.videoMetaListener);
    }
    this.videoMetaListener = null;
    this.videoElement = null;
    if (this.videoTexture) {
      this.videoTexture.dispose();
      this.videoTexture = null;
    }
    for (const material of this.clonedVideoMaterials) {
      material.map = null;
      material.emissiveMap = null;
      material.needsUpdate = true;
    }
  }

  private applyOpenProgress(progress: number) {
    if (!this.closedModel || !this.openModel) return;
    const eased = THREE.MathUtils.smoothstep(progress, 0, 1);

    // The supplied closed GLB has a real pivot at the spine. It carries the
    // opening motion; the open GLB takes over before the spread settles.
    if (this.closedCoverPivot) {
      this.closedCoverPivot.rotation.z = Math.PI * eased;
      this.closedCoverPivot.position.y =
        0.245 - eased * 0.042 + Math.sin(eased * Math.PI) * 0.042;
    }

    const swap = 0.62;
    this.closedModel.visible = progress < swap;
    this.openModel.visible = progress >= swap;

    const videoVisible = Boolean(this.videoTexture) && progress > 0.66;
    for (const surface of this.videoSurfaces) surface.mesh.visible = videoVisible;
    this.overlayObject.visible = progress > 0.76;

    if (this.turningModel && this.turningPivot) {
      const turningVisible = this.closing && progress > 0.04 && progress < 0.96;
      this.turningModel.visible = turningVisible;
      // On close, progress returns from 1 to 0. The supplied template starts on
      // the right page and lands on the left page around the same spine pivot.
      this.turningPivot.rotation.z = Math.PI * (1 - eased);
      this.turningPivot.position.y = 0.294 + Math.sin((1 - eased) * Math.PI) * 0.055;
    }
  }

  private measure(progress: number): FrameMetrics {
    const camera = this.cameraRig.camera;
    const left = new THREE.Vector3(-3.13, 0.32, 0).project(camera);
    const right = new THREE.Vector3(3.13, 0.32, 0).project(camera);
    const near = new THREE.Vector3(0, 0.32, -2.13).project(camera);
    const far = new THREE.Vector3(0, 0.32, 2.13).project(camera);
    return {
      openProgress: progress,
      spreadWidthFill: Math.abs(right.x - left.x) / 2,
      spreadHeightFill: Math.abs(far.y - near.y) / 2,
      modelsReady: this.modelsReady,
    };
  }

  private resize() {
    if (this.disposed) return;
    const width = Math.max(1, this.host.clientWidth);
    const height = Math.max(1, this.host.clientHeight);
    this.renderer.setSize(width, height, false);
    this.cssRenderer.setSize(width, height);
    this.cameraRig.resize(width, height);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.resizeObserver.disconnect();
    this.removeVideoTexture();
    for (const material of this.clonedVideoMaterials) material.dispose();
    this.clonedVideoMaterials.length = 0;
    this.videoSurfaces.length = 0;
    disposeObject(this.modelRoot);
    this.scene.remove(this.overlayObject, this.modelRoot);
    for (const item of this.retainedObjects) item.dispose();
    this.retainedObjects.length = 0;
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.host) {
      this.host.removeChild(this.renderer.domElement);
    }
    if (this.cssRenderer.domElement.parentElement === this.host) {
      this.host.removeChild(this.cssRenderer.domElement);
    }
  }
}
