import * as THREE from "three";

/** 深色木纹桌面 */
export function makeWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = "#161019";
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 260; i++) {
    const y = Math.random() * 1024;
    g.strokeStyle = `rgba(${86 + Math.random() * 44},${56 + Math.random() * 30},${42},${0.02 + Math.random() * 0.055})`;
    g.lineWidth = 0.6 + Math.random() * 2;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 40) g.lineTo(x, y + Math.sin(x * 0.018 + i) * 4);
    g.stroke();
  }
  const v = g.createRadialGradient(512, 512, 120, 512, 512, 660);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.62)");
  g.fillStyle = v;
  g.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 2);
  return t;
}

/** 封面（Logo + 标题 + 青色角标） */
export function makeCoverTexture(logo: HTMLImageElement | null): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 1024;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, "#101a28");
  grad.addColorStop(1, "#080b12");
  g.fillStyle = grad;
  g.fillRect(0, 0, 768, 1024);

  g.strokeStyle = "rgba(148,197,255,0.05)";
  for (let x = 0; x <= 768; x += 48) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1024); g.stroke();
  }
  for (let y = 0; y <= 1024; y += 48) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(768, y); g.stroke();
  }
  g.strokeStyle = "rgba(34,211,238,0.5)";
  g.lineWidth = 2;
  g.strokeRect(44, 44, 680, 936);
  g.strokeStyle = "#22d3ee";
  g.lineWidth = 4;
  const L = 30;
  ([[44, 44, 1, 1], [724, 44, -1, 1], [44, 980, 1, -1], [724, 980, -1, -1]] as const).forEach(([x, y, sx, sy]) => {
    g.beginPath();
    g.moveTo(x + L * sx, y);
    g.lineTo(x, y);
    g.lineTo(x, y + L * sy);
    g.stroke();
  });

  if (logo) g.drawImage(logo, 254, 268, 260, 241);
  g.textAlign = "center";
  g.fillStyle = "#f2f6fb";
  g.font = "700 82px 'Microsoft YaHei','PingFang SC',sans-serif";
  g.fillText("普火科技", 384, 636);
  g.fillStyle = "rgba(242,246,251,0.5)";
  g.font = "500 28px Consolas,monospace";
  g.fillText("P U H U O   T E C H N O L O G Y", 384, 686);
  g.fillStyle = "#22d3ee";
  g.fillRect(304, 726, 160, 4);
  g.fillStyle = "rgba(242,246,251,0.92)";
  g.font = "500 40px 'Microsoft YaHei','PingFang SC',sans-serif";
  g.fillText("企业 AI 数字手册", 384, 806);
  g.fillStyle = "rgba(242,246,251,0.38)";
  g.font = "400 26px 'Microsoft YaHei','PingFang SC',sans-serif";
  g.fillText("先验证 · 后付费", 384, 856);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** 深色高级跨页（空版模板：标题区 / 图像区 / 数据区） */
export function makeSpreadTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1536;
  c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = "#14171e";
  g.fillRect(0, 0, 1536, 1024);
  // 中缝
  const spine = g.createLinearGradient(748, 0, 788, 0);
  spine.addColorStop(0, "rgba(0,0,0,0.45)");
  spine.addColorStop(0.5, "rgba(0,0,0,0.12)");
  spine.addColorStop(1, "rgba(0,0,0,0.45)");
  g.fillStyle = spine;
  g.fillRect(728, 0, 80, 1024);

  const cyan = "rgba(34,211,238,0.85)";
  // 左页：大标题区 + 图像区
  g.fillStyle = cyan;
  g.fillRect(96, 150, 46, 4);
  g.fillStyle = "rgba(242,246,251,0.9)";
  g.font = "700 64px 'Microsoft YaHei','PingFang SC',sans-serif";
  g.fillText("BRAND STORY", 96, 240);
  g.fillStyle = "rgba(242,246,251,0.4)";
  g.font = "400 30px 'Microsoft YaHei',sans-serif";
  g.fillText("品牌介绍 / 品牌定位", 96, 292);
  const imgGrad = g.createLinearGradient(96, 340, 660, 700);
  imgGrad.addColorStop(0, "#1b2735");
  imgGrad.addColorStop(1, "#0e1420");
  g.fillStyle = imgGrad;
  g.fillRect(96, 340, 564, 360);
  g.strokeStyle = "rgba(34,211,238,0.35)";
  g.strokeRect(96, 340, 564, 360);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = `rgba(242,246,251,${0.22 - i * 0.03})`;
    g.fillRect(96, 740 + i * 34, 564 - i * 64, 12);
  }
  // 右页：数据区
  g.fillStyle = cyan;
  g.fillRect(836, 150, 46, 4);
  g.fillStyle = "rgba(242,246,251,0.9)";
  g.font = "700 64px 'Microsoft YaHei',sans-serif";
  g.fillText("KEY METRICS", 836, 240);
  for (let i = 0; i < 3; i++) {
    const y = 340 + i * 150;
    g.fillStyle = "rgba(255,255,255,0.04)";
    g.fillRect(836, y, 604, 110);
    g.fillStyle = cyan;
    g.font = "700 58px Consolas,monospace";
    g.fillText(["114", "1亿+", "15"][i], 866, y + 76);
    g.fillStyle = "rgba(242,246,251,0.45)";
    g.font = "400 26px 'Microsoft YaHei',sans-serif";
    g.fillText(["历史服务企业", "处理公域数据", "价值验证周期"][i], 1100, y + 66);
  }
  g.fillStyle = "rgba(242,246,251,0.2)";
  g.font = "400 22px 'Microsoft YaHei',sans-serif";
  g.fillText("PUHUO TECHNOLOGY · AI BROCHURE", 96, 964);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** 纸张页（细文字行 + 青色小标） */
export function makePageTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = "#efece3";
  g.fillRect(0, 0, 768, 1024);
  g.fillStyle = "rgba(34,211,238,0.9)";
  g.fillRect(72, 96, 40, 4);
  g.fillStyle = "rgba(20,22,28,0.75)";
  g.font = "700 44px 'Microsoft YaHei',sans-serif";
  g.fillText("AI SOLUTION", 72, 176);
  for (let i = 0; i < 12; i++) {
    g.fillStyle = `rgba(20,22,28,${0.34 - i * 0.015})`;
    g.fillRect(72, 240 + i * 38, 624 - (i % 3) * 120, 10);
  }
  g.fillStyle = "rgba(20,22,28,0.12)";
  g.fillRect(72, 740, 624, 200);
  g.fillStyle = "rgba(20,22,28,0.4)";
  g.font = "400 20px Consolas,monospace";
  g.fillText("PUHUO · PAGE", 72, 986);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
