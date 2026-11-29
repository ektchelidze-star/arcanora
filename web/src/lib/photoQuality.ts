"use client";

/**
 * Client-side photo quality hints (DESIGN-SYSTEM §9.A.2): too dark / blurry → "retake".
 * Heuristics only (mean luminance and variance of the Laplacian on a 160px thumbnail); never blocks upload.
 */
export type Quality = "ok" | "dark" | "blurry";

export async function checkPhoto(file: File): Promise<Quality> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = 160 / Math.max(bmp.width, bmp.height);
    const w = Math.max(1, Math.round(bmp.width * scale)), h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = new OffscreenCanvas(w, h);
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(bmp, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);
    const lum = new Float32Array(w * h);
    let sum = 0;
    for (let i = 0; i < w * h; i++) { const v = 0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]; lum[i] = v; sum += v; }
    if (sum / (w * h) < 50) return "dark";
    let lsum = 0, lsq = 0, n = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = lum[i - 1] + lum[i + 1] + lum[i - w] + lum[i + w] - 4 * lum[i];
      lsum += l; lsq += l * l; n++;
    }
    const variance = lsq / n - (lsum / n) ** 2;
    return variance < 40 ? "blurry" : "ok";
  } catch {
    return "ok";
  }
}
