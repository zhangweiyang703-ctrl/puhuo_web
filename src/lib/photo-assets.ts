export type AssetStatus = "ready" | "placeholder" | "missing";

export type LayerAsset = {
  path: string | null;
  status: AssetStatus;
  label: string;
  spec: string;
};

export const PHOTO_LAYERS = {
  desk: {
    path: "/assets/photography/desk_walnut_placeholder.jpg",
    status: "placeholder" as AssetStatus,
    label: "桌面背景",
    spec: "2400×1500 · 深胡桃木"
  },
  bookClosed: {
    path: "/assets/photography/book_closed_placeholder.png",
    status: "placeholder" as AssetStatus,
    label: "闭合书本",
    spec: "1300×1700 · 透明底"
  },
  bookOpenBase: {
    path: "/assets/photography/book_open_base_placeholder.png",
    status: "placeholder" as AssetStatus,
    label: "打开书底座",
    spec: "2200×1400 · 透明底"
  },
  paperTexture: {
    path: "/assets/photography/paper_texture_placeholder.jpg",
    status: "placeholder" as AssetStatus,
    label: "纸面纹理",
    spec: "1400×950"
  },
  spineDetail: { path: null, status: "missing" as AssetStatus, label: "书脊细节", spec: "≥1200×400" },
  coverMaterial: { path: null, status: "missing" as AssetStatus, label: "封面材质", spec: "≥1024²" }
} satisfies Record<string, LayerAsset>;

export type LayerKey = keyof typeof PHOTO_LAYERS;
