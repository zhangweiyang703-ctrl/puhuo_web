import * as THREE from "three";

export type BookCameraPhaseV4 = "closed" | "focused" | "open";

/**
 * A small, deterministic camera rig. It keeps the book framed as a physical
 * object rather than allowing the viewpoint to drift into an abstract void.
 */
export class BookCameraV4 {
  readonly camera: THREE.PerspectiveCamera;
  private readonly currentLook = new THREE.Vector3(1.52, 0.22, 0);
  private readonly desiredLook = new THREE.Vector3(1.52, 0.22, 0);
  private readonly currentPosition = new THREE.Vector3(1.52, 4.8, 2.35);
  private readonly desiredPosition = new THREE.Vector3(1.52, 4.8, 2.35);
  private phase: BookCameraPhaseV4 = "closed";
  private pointerX = 0;
  private pointerY = 0;

  constructor() {
    this.camera = new THREE.PerspectiveCamera(34, 1.6, 0.1, 80);
    this.camera.position.copy(this.currentPosition);
    this.camera.lookAt(this.currentLook);
  }

  setPhase(phase: BookCameraPhaseV4) {
    this.phase = phase;
  }

  setPointer(x: number, y: number) {
    this.pointerX = x;
    this.pointerY = y;
  }

  resize(width: number, height: number) {
    const aspect = Math.max(0.45, width / Math.max(1, height));
    this.camera.aspect = aspect;
    this.camera.fov = aspect < 1 ? 43 : aspect < 1.25 ? 38 : 34;
    this.camera.updateProjectionMatrix();
  }

  update(dt: number) {
    const aspect = this.camera.aspect;
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const bookWidth = 6.58;
    const targetWidthFill = aspect < 1 ? 0.88 : 0.79;
    const visibleWidth = bookWidth / targetWidthFill;
    const visibleHeight = visibleWidth / aspect;
    const openDistance = visibleHeight / (2 * Math.tan(fovRad / 2));
    const closedDistance = openDistance * 0.75;

    if (this.phase === "closed") {
      this.desiredLook.set(1.63, 0.22, 0);
      this.desiredPosition.set(
        1.52 + this.pointerX * 0.05,
        closedDistance * 0.9 - this.pointerY * 0.04,
        closedDistance * 0.41
      );
    } else {
      this.desiredLook.set(0, 0.19, 0);
      this.desiredPosition.set(
        this.pointerX * 0.11,
        openDistance * 0.91 - this.pointerY * 0.055,
        openDistance * 0.39
      );
    }

    this.currentLook.lerp(this.desiredLook, 1 - Math.exp(-dt * 3.1));
    this.currentPosition.lerp(this.desiredPosition, 1 - Math.exp(-dt * 2.35));
    this.camera.position.copy(this.currentPosition);
    this.camera.lookAt(this.currentLook);
  }
}
