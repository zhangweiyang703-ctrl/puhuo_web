declare module "page-flip" {
  export interface PageFlipOptions {
    width: number;
    height: number;
    size?: "fixed" | "stretch";
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    showCover?: boolean;
    usePortrait?: boolean;
    flippingTime?: number;
    maxShadowOpacity?: number;
    drawShadow?: boolean;
    mobileScrollSupport?: boolean;
    swipeDistance?: number;
    startPage?: number;
    autoSize?: boolean;
    clickEventForward?: boolean;
    useMouseEvents?: boolean;
    startZIndex?: number;
  }

  export interface FlipEvent {
    data: number;
    object: PageFlip;
  }

  export interface StateEvent {
    data: string;
    object: PageFlip;
  }

  export class PageFlip {
    constructor(inBlock: HTMLElement, settings: PageFlipOptions);
    loadFromHTML(items: NodeListOf<HTMLElement>): void;
    on(event: "flip", callback: (e: FlipEvent) => void): void;
    on(event: "changeState", callback: (e: StateEvent) => void): void;
    on(
      event: "changeOrientation" | "init" | "update",
      callback: (e: { data: unknown; object: PageFlip }) => void
    ): void;
    flipNext(): void;
    flipPrev(): void;
    flip(page: number, corner?: string): void;
    turnToPage(page: number): void;
    destroy(): void;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getState(): string;
  }
}
