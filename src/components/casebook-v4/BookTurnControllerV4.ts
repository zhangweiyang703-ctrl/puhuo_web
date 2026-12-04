import * as THREE from "three";

/** Drives the hard-cover/page reveal with critically damped motion. */
export class BookTurnControllerV4 {
  private value = 0;
  private target = 0;

  setTargetOpen(open: boolean) {
    this.target = open ? 1 : 0;
  }

  force(value: number) {
    this.value = THREE.MathUtils.clamp(value, 0, 1);
    this.target = this.value;
  }

  get progress() {
    return this.value;
  }

  update(dt: number) {
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lambda = reduced ? 12 : 3.35;
    this.value = THREE.MathUtils.damp(this.value, this.target, lambda, dt);
    if (Math.abs(this.value - this.target) < 0.0008) this.value = this.target;
    return this.value;
  }
}
