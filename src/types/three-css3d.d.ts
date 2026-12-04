declare module "three/examples/jsm/renderers/CSS3DRenderer.js" {
  import type { Object3D } from "three";

  export class CSS3DObject extends Object3D {
    constructor(element?: HTMLElement);
    element: HTMLElement;
  }

  export class CSS3DRenderer {
    constructor(parameters?: { element?: HTMLElement });
    domElement: HTMLElement;
    getSize(): { width: number; height: number };
    render(scene: import("three").Scene, camera: import("three").Camera): void;
    setSize(width: number, height: number): void;
  }
}
