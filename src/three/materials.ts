import * as THREE from 'three';

export type FinishPresetId = 'navy' | 'cobalt' | 'platinum';

export interface FinishPresetConfig {
  id: FinishPresetId;
  label: string;
  swatchHex: string;
  chassisHex: number;
  ringHex: number;
  metalTrimHex: number;
  conduitHex: number;
  prismHex: number;
  nodePrimaryHex: number;
  nodeAccentHex: number;
}

export const FINISH_PRESETS: Record<FinishPresetId, FinishPresetConfig> = {
  navy: {
    id: 'navy',
    label: 'Executive Navy',
    swatchHex: '#102A43',
    chassisHex: 0x16324f,
    ringHex: 0x2563eb,
    metalTrimHex: 0xcbd5e1,
    conduitHex: 0x60a5fa,
    prismHex: 0x3b82f6,
    nodePrimaryHex: 0x93c5fd,
    nodeAccentHex: 0x2563eb,
  },
  cobalt: {
    id: 'cobalt',
    label: 'Cobalt Steel',
    swatchHex: '#2563EB',
    chassisHex: 0x1e3a8a,
    ringHex: 0x38bdf8,
    metalTrimHex: 0xe2e8f0,
    conduitHex: 0xd97706,
    prismHex: 0x38bdf8,
    nodePrimaryHex: 0xbae6fd,
    nodeAccentHex: 0x38bdf8,
  },
  platinum: {
    id: 'platinum',
    label: 'Platinum Titanium',
    swatchHex: '#CBD5E1',
    chassisHex: 0x475569,
    ringHex: 0x94a3b8,
    metalTrimHex: 0xf8fafc,
    conduitHex: 0x2563eb,
    prismHex: 0x93c5fd,
    nodePrimaryHex: 0xf1f5f9,
    nodeAccentHex: 0x60a5fa,
  },
};

export interface AssemblyMaterials {
  plinthMat: THREE.MeshStandardMaterial;
  chassisMat: THREE.MeshStandardMaterial;
  machinedTrimMat: THREE.MeshStandardMaterial;
  clearcoatRingMat: THREE.MeshPhysicalMaterial;
  conduitMat: THREE.MeshStandardMaterial;
  prismCoreMat: THREE.MeshPhysicalMaterial;
  dialPlateMat: THREE.MeshStandardMaterial;
  calibrationRingMat: THREE.MeshStandardMaterial;
  orbitalNodeMat: THREE.MeshStandardMaterial;
  contactShadowMat: THREE.MeshBasicMaterial;
  floorMat: THREE.MeshStandardMaterial;
  applyFinish: (preset: FinishPresetId) => void;
  dispose: () => void;
}

export interface MaterialFactoryOptions {
  isSoftwareGl: boolean;
  brushedRoughnessMap: THREE.Texture;
  dialMap: THREE.Texture;
  contactShadowMap: THREE.Texture;
  floorGridMap: THREE.Texture;
  initialFinish?: FinishPresetId;
}

/**
 * Builds physically calibrated PBR materials with varied roughness (>= 0.25 spread)
 * and metalness separation across matte, anodized, brushed, clearcoat, and optical parts.
 */
export function createAssemblyMaterials({
  isSoftwareGl,
  brushedRoughnessMap,
  dialMap,
  contactShadowMap,
  floorGridMap,
  initialFinish = 'navy',
}: MaterialFactoryOptions): AssemblyMaterials {
  const preset = FINISH_PRESETS[initialFinish];

  // Matte architectural plinth base (roughness ~0.85, low metalness)
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0d2136,
    roughness: 0.85,
    metalness: 0.14,
  });

  // Anodized primary chassis housing (medium brushed roughness 0.42, metallic 0.72)
  const chassisMat = new THREE.MeshStandardMaterial({
    color: preset.chassisHex,
    roughness: 0.42,
    roughnessMap: brushedRoughnessMap,
    metalness: 0.74,
  });

  // Machined stanchions & rotor fins (crisp metallic specular 0.22 roughness)
  const machinedTrimMat = new THREE.MeshStandardMaterial({
    color: preset.metalTrimHex,
    roughness: 0.22,
    roughnessMap: brushedRoughnessMap,
    metalness: 0.9,
  });

  // High-gloss clearcoat rotating stabilizer ring
  const clearcoatRingMat = new THREE.MeshPhysicalMaterial({
    color: preset.ringHex,
    roughness: 0.2,
    metalness: 0.38,
    clearcoat: 0.92,
    clearcoatRoughness: 0.12,
  });

  // Curved precision conduit busbars
  const conduitMat = new THREE.MeshStandardMaterial({
    color: preset.conduitHex,
    roughness: 0.28,
    metalness: 0.86,
  });

  // Optical central core prism (transmission guarded cleanly for software WebGL)
  const prismCoreMat = new THREE.MeshPhysicalMaterial({
    color: preset.prismHex,
    roughness: isSoftwareGl ? 0.14 : 0.08,
    metalness: isSoftwareGl ? 0.18 : 0.05,
    transmission: isSoftwareGl ? 0 : 0.78,
    ior: 1.48,
    thickness: 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.68 : 0.96,
    depthWrite: false,
    emissive: new THREE.Color(preset.prismHex),
    emissiveIntensity: 0.22,
  });

  // Top procedural schematic plate with polygonOffset to avoid z-fighting
  const dialPlateMat = new THREE.MeshStandardMaterial({
    map: dialMap,
    roughness: 0.36,
    metalness: 0.42,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // Floor calibration ring
  const calibrationRingMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    roughness: 0.48,
    metalness: 0.65,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // InstancedMesh orbital nodes material (supports per-instance color)
  const orbitalNodeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.24,
    metalness: 0.65,
  });

  // Grounded contact shadow disc
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowMap,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });

  // Architectural floor stage plane
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorGridMap,
    roughness: 0.88,
    metalness: 0.08,
  });

  const allMaterials: THREE.Material[] = [
    plinthMat,
    chassisMat,
    machinedTrimMat,
    clearcoatRingMat,
    conduitMat,
    prismCoreMat,
    dialPlateMat,
    calibrationRingMat,
    orbitalNodeMat,
    contactShadowMat,
    floorMat,
  ];

  const applyFinish = (nextId: FinishPresetId) => {
    const next = FINISH_PRESETS[nextId];
    chassisMat.color.setHex(next.chassisHex);
    machinedTrimMat.color.setHex(next.metalTrimHex);
    clearcoatRingMat.color.setHex(next.ringHex);
    conduitMat.color.setHex(next.conduitHex);
    prismCoreMat.color.setHex(next.prismHex);
    prismCoreMat.emissive.setHex(next.prismHex);
  };

  const dispose = () => {
    for (const mat of allMaterials) {
      mat.dispose();
    }
  };

  return {
    plinthMat,
    chassisMat,
    machinedTrimMat,
    clearcoatRingMat,
    conduitMat,
    prismCoreMat,
    dialPlateMat,
    calibrationRingMat,
    orbitalNodeMat,
    contactShadowMat,
    floorMat,
    applyFinish,
    dispose,
  };
}
