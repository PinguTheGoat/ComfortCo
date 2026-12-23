import * as THREE from "three";

export interface CottonTextureSet {
  roughnessMap: THREE.CanvasTexture;
}

const hash2d = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
};

/**
 * Generates a subtle 512x512 organic cotton micro-roughness map
 * to pair with the GLB's baked fabric normal & AO maps.
 */
export function createCottonTextures(maxAnisotropy: number): CottonTextureSet {
  const size = 512;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d")!;
  const roughData = roughCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const wale = Math.sin(((x % 6) / 6) * Math.PI * 2) * 0.5 + 0.5;
      const grain = hash2d(x, y);
      const roughByte = Math.round(212 + (1 - wale) * 26 + grain * 14);

      roughData.data[idx] = roughByte;
      roughData.data[idx + 1] = roughByte;
      roughData.data[idx + 2] = roughByte;
      roughData.data[idx + 3] = 255;
    }
  }

  roughCtx.putImageData(roughData, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(14, 14);
  roughnessMap.anisotropy = Math.min(8, maxAnisotropy);
  roughnessMap.needsUpdate = true;

  return { roughnessMap };
}

/**
 * Soft radial contact shadow for grounding beneath the floating 3D garment.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(22, 22, 20, 0.26)");
  grad.addColorStop(0.5, "rgba(22, 22, 20, 0.10)");
  grad.addColorStop(1, "rgba(22, 22, 20, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
