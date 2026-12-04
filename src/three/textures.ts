import * as THREE from 'three';

/**
 * Generates a high-resolution precision engineering dial & schematic texture
 * for the top hub plate of the 3D Compute Core assembly.
 */
export function createSchematicDialTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Deep slate anodized metallic backdrop
    const bgGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.52);
    bgGrad.addColorStop(0, '#132d48');
    bgGrad.addColorStop(0.65, '#0b1f33');
    bgGrad.addColorStop(1, '#071422');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // Fine concentric blueprint rings
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.24)';
    ctx.lineWidth = 2;
    [130, 220, 310, 390, 448].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Precision radial degree ticks (72 increments)
    for (let i = 0; i < 72; i++) {
      const angle = (i / 72) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const rInner = isMajor ? 398 : 418;
      const rOuter = 442;
      ctx.strokeStyle = isMajor
        ? 'rgba(96, 165, 250, 0.92)'
        : 'rgba(148, 197, 255, 0.35)';
      ctx.lineWidth = isMajor ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
      ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
      ctx.stroke();
    }

    // Orthogonal crosshair vectors
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(cx - 430, cy);
    ctx.lineTo(cx + 430, cy);
    ctx.moveTo(cx, cy - 430);
    ctx.lineTo(cx, cy + 430);
    ctx.stroke();
    ctx.setLineDash([]);

    // Technical arc segments
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 268, -0.35, 1.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 268, Math.PI - 0.35, Math.PI + 1.2);
    ctx.stroke();

    // Precision technical typography
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 32px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HP // CORE-05', cx, cy - 172);

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 20px monospace';
    ctx.fillText('FULL-STACK · SYSTEMS', cx, cy + 174);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a linear brushed-metal roughness variation map
 * to eliminate synthetic uniform plastic highlights.
 */
export function createBrushedRoughnessTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#b4b4b4';
    ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y++) {
      // Deterministic pseudo-random streaks for repeatable visual craft
      const wave = Math.sin(y * 0.47) * 18 + Math.cos(y * 1.13) * 14;
      const shade = Math.max(120, Math.min(235, Math.round(176 + wave)));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft radial ground contact shadow texture centered under the plinth.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, size * 0.48);
    grad.addColorStop(0, 'rgba(3, 10, 18, 0.85)');
    grad.addColorStop(0.45, 'rgba(5, 14, 24, 0.42)');
    grad.addColorStop(1, 'rgba(5, 14, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Subtle studio floor architectural calibration grid texture.
 */
export function createFloorGridTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0c2238';
    ctx.fillRect(0, 0, size, size);

    const step = 64;
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.08)';
    ctx.lineWidth = 1;

    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    // Major cross accent
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}
