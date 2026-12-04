import * as THREE from 'three';
import { FINISH_PRESETS, type AssemblyMaterials, type FinishPresetId } from './materials';

export interface InspectedPartMeta {
  id: string;
  name: string;
  subsystem: string;
  materialNote: string;
}

interface ExplodablePart {
  object: THREE.Object3D;
  restPos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
}

export interface CoreAssemblyHandle {
  rootGroup: THREE.Group;
  interactables: THREE.Object3D[];
  update: (dt: number, elapsed: number, explodeTarget: number, speedMultiplier: number) => void;
  updateOrbitalColors: (finishId: FinishPresetId) => void;
  dispose: () => void;
}

// Module-scope reusable scratch objects so animation loop creates zero GC pressure
const _vec3A = new THREE.Vector3();
const _mat4A = new THREE.Matrix4();
const _quatA = new THREE.Quaternion();
const _eulerA = new THREE.Euler();
const _scaleA = new THREE.Vector3(1, 1, 1);
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();

const ORBITAL_NODE_COUNT = 36;

function tagPart(
  obj: THREE.Object3D,
  meta: InspectedPartMeta,
  castShadow: boolean,
  receiveShadow: boolean
) {
  obj.userData.partMeta = meta;
  obj.traverse((child) => {
    child.userData.partMeta = meta;
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = castShadow;
      child.receiveShadow = receiveShadow;
    }
  });
}

/**
 * Builds the composite 10-part Engineering & Compute Core Assembly (THREE.Group),
 * pivoted cleanly at bottom-center (y = 0) with grounded floor contact shadow and
 * 36-instance InstancedMesh orbital telemetry nodes.
 */
export function createCoreAssembly(
  materials: AssemblyMaterials,
  isSoftwareGl: boolean,
  initialFinish: FinishPresetId = 'navy'
): CoreAssemblyHandle {
  const rootGroup = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const explodables: ExplodablePart[] = [];
  const interactables: THREE.Object3D[] = [];
  const enableShadow = !isSoftwareGl;

  // --- Part 0: Grounded Radial Contact Shadow Plane (y = 0.002) ---
  const shadowPlaneGeo = new THREE.PlaneGeometry(4.8, 4.8);
  geometries.push(shadowPlaneGeo);
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, materials.contactShadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.002;
  shadowPlane.renderOrder = 0;
  rootGroup.add(shadowPlane);

  // --- Part 1: Multi-Tier Architectural Plinth Base (LatheGeometry, rests on y = 0) ---
  const plinthPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.56, 0.0),
    new THREE.Vector2(1.56, 0.09),
    new THREE.Vector2(1.44, 0.14),
    new THREE.Vector2(1.32, 0.14),
    new THREE.Vector2(1.24, 0.25),
    new THREE.Vector2(1.06, 0.28),
    new THREE.Vector2(0.92, 0.34),
    new THREE.Vector2(0.0, 0.34),
  ];
  const plinthGeo = new THREE.LatheGeometry(plinthPoints, 48);
  geometries.push(plinthGeo);
  const plinthMesh = new THREE.Mesh(plinthGeo, materials.plinthMat);
  tagPart(
    plinthMesh,
    {
      id: 'plinth',
      name: 'Architectural Lathe Plinth',
      subsystem: 'Structural Foundation',
      materialNote: 'Matte Slate Alloy (Roughness 0.85)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(plinthMesh);
  interactables.push(plinthMesh);

  // --- Part 2: Floor Calibration Ring (RingGeometry with polygonOffset) ---
  const calRingGeo = new THREE.RingGeometry(1.62, 1.72, 64);
  geometries.push(calRingGeo);
  const calRingMesh = new THREE.Mesh(calRingGeo, materials.calibrationRingMat);
  calRingMesh.rotation.x = -Math.PI / 2;
  calRingMesh.position.y = 0.005;
  rootGroup.add(calRingMesh);

  // --- Part 3: Four Machined Vertical Stanchions (ExtrudeGeometry with bevels) ---
  const stanchionShape = new THREE.Shape();
  stanchionShape.moveTo(-0.08, 0);
  stanchionShape.lineTo(0.08, 0);
  stanchionShape.lineTo(0.055, 0.92);
  stanchionShape.lineTo(-0.055, 0.92);
  stanchionShape.closePath();

  const stanchionGeo = new THREE.ExtrudeGeometry(stanchionShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
  });
  stanchionGeo.center();
  geometries.push(stanchionGeo);

  const stanchionGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const arm = new THREE.Mesh(stanchionGeo, materials.machinedTrimMat);
    arm.position.set(Math.cos(angle) * 0.96, 0.78, Math.sin(angle) * 0.96);
    arm.rotation.y = -angle;
    arm.rotation.z = 0.08;
    stanchionGroup.add(arm);
  }
  tagPart(
    stanchionGroup,
    {
      id: 'stanchions',
      name: 'Machined Support Stanchions (×4)',
      subsystem: 'Load-Bearing Frame',
      materialNote: 'Brushed Machined Steel (Metalness 0.90)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(stanchionGroup);
  interactables.push(stanchionGroup);
  explodables.push({
    object: stanchionGroup,
    restPos: stanchionGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.18, 0),
  });

  // --- Part 4: Outer Beveled Octagonal Chassis Frame (ExtrudeGeometry with cutout) ---
  const octOuter = new THREE.Shape();
  const octR = 1.24;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * octR;
    const y = Math.sin(a) * octR;
    if (i === 0) octOuter.moveTo(x, y);
    else octOuter.lineTo(x, y);
  }
  octOuter.closePath();

  const octHole = new THREE.Path();
  octHole.absarc(0, 0, 0.94, 0, Math.PI * 2, true);
  octOuter.holes.push(octHole);

  const outerFrameGeo = new THREE.ExtrudeGeometry(octOuter, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  outerFrameGeo.center();
  geometries.push(outerFrameGeo);

  const outerGimbalGroup = new THREE.Group();
  outerGimbalGroup.position.set(0, 1.56, 0);
  const outerFrameMesh = new THREE.Mesh(outerFrameGeo, materials.chassisMat);
  outerGimbalGroup.add(outerFrameMesh);

  // Keyed chamfered lug markers around frame
  const lugGeo = new THREE.BoxGeometry(0.11, 0.22, 0.16);
  geometries.push(lugGeo);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const lug = new THREE.Mesh(lugGeo, materials.machinedTrimMat);
    lug.position.set(Math.cos(a) * 1.16, Math.sin(a) * 1.16, 0);
    lug.rotation.z = a + Math.PI / 2;
    outerGimbalGroup.add(lug);
  }

  tagPart(
    outerGimbalGroup,
    {
      id: 'outer-gimbal',
      name: 'Octagonal Chassis Gimbal',
      subsystem: 'Primary Stabilization Axis',
      materialNote: 'Brushed Anodized Alloy (Roughness 0.42)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(outerGimbalGroup);
  interactables.push(outerGimbalGroup);
  explodables.push({
    object: outerGimbalGroup,
    restPos: outerGimbalGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.45, 0.55),
  });

  // --- Part 5: Counter-Rotating Clearcoat Compute Ring ---
  const ringGroup = new THREE.Group();
  ringGroup.position.set(0, 1.56, 0);

  const torusGeo = new THREE.TorusGeometry(0.76, 0.068, 24, 64);
  geometries.push(torusGeo);
  const torusMesh = new THREE.Mesh(torusGeo, materials.clearcoatRingMat);
  ringGroup.add(torusMesh);

  const nodeCapGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16);
  geometries.push(nodeCapGeo);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cap = new THREE.Mesh(nodeCapGeo, materials.machinedTrimMat);
    cap.position.set(Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0);
    cap.rotation.z = a;
    ringGroup.add(cap);
  }

  tagPart(
    ringGroup,
    {
      id: 'clearcoat-ring',
      name: 'Clearcoat Compute Ring',
      subsystem: 'Secondary Gimbal Plane',
      materialNote: 'Clearcoat Lacquer Composite (Clearcoat 0.92)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(ringGroup);
  interactables.push(ringGroup);
  explodables.push({
    object: ringGroup,
    restPos: ringGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.42, -0.52),
  });

  // --- Part 6: Machined Rotor Hub & Stator Fins (LatheGeometry + Radial Fins) ---
  const rotorGroup = new THREE.Group();
  rotorGroup.position.set(0, 1.56, 0);

  const hubProfile = [
    new THREE.Vector2(0.0, -0.22),
    new THREE.Vector2(0.32, -0.22),
    new THREE.Vector2(0.42, -0.11),
    new THREE.Vector2(0.42, 0.11),
    new THREE.Vector2(0.32, 0.22),
    new THREE.Vector2(0.0, 0.22),
  ];
  const hubGeo = new THREE.LatheGeometry(hubProfile, 36);
  geometries.push(hubGeo);
  const hubMesh = new THREE.Mesh(hubGeo, materials.chassisMat);
  rotorGroup.add(hubMesh);

  const finGeo = new THREE.BoxGeometry(0.045, 0.28, 0.16);
  geometries.push(finGeo);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const fin = new THREE.Mesh(finGeo, materials.machinedTrimMat);
    fin.position.set(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45);
    fin.rotation.y = -a + Math.PI / 2;
    rotorGroup.add(fin);
  }

  tagPart(
    rotorGroup,
    {
      id: 'rotor-hub',
      name: 'Turbine Stator Hub',
      subsystem: 'Core Manifold',
      materialNote: 'Machined Collar + Radial Fins',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(rotorGroup);
  interactables.push(rotorGroup);
  explodables.push({
    object: rotorGroup,
    restPos: rotorGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.92, 0),
  });

  // --- Part 7: Top Procedural Schematic Dial Plate ---
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0, 1.81, 0);

  const dialCylinderGeo = new THREE.CylinderGeometry(0.35, 0.37, 0.04, 48);
  geometries.push(dialCylinderGeo);
  const dialBase = new THREE.Mesh(dialCylinderGeo, materials.machinedTrimMat);
  dialGroup.add(dialBase);

  const dialFaceGeo = new THREE.CircleGeometry(0.335, 48);
  geometries.push(dialFaceGeo);
  const dialFace = new THREE.Mesh(dialFaceGeo, materials.dialPlateMat);
  dialFace.rotation.x = -Math.PI / 2;
  dialFace.position.y = 0.022;
  dialGroup.add(dialFace);

  tagPart(
    dialGroup,
    {
      id: 'schematic-dial',
      name: 'Precision Telemetry Dial',
      subsystem: 'Procedural Canvas Interface',
      materialNote: 'Anisotropic Etched Plate (1024px Map)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(dialGroup);
  interactables.push(dialGroup);
  explodables.push({
    object: dialGroup,
    restPos: dialGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 1.38, 0),
  });

  // --- Part 8: Optical Faceted Core Prism (IcosahedronGeometry, renderOrder 2) ---
  const prismGeo = new THREE.IcosahedronGeometry(0.34, 0);
  geometries.push(prismGeo);
  const prismMesh = new THREE.Mesh(prismGeo, materials.prismCoreMat);
  prismMesh.position.set(0, 1.56, 0);
  prismMesh.renderOrder = 2;
  tagPart(
    prismMesh,
    {
      id: 'optical-prism',
      name: 'Optical Core Kernel',
      subsystem: 'Compute Singularity',
      materialNote: isSoftwareGl
        ? 'Optical Crystal Shader (Compat Mode)'
        : 'Physical Refractive Crystal (IOR 1.48)',
    },
    false,
    false
  );
  rootGroup.add(prismMesh);
  interactables.push(prismMesh);
  explodables.push({
    object: prismMesh,
    restPos: prismMesh.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.32, 0),
  });

  // --- Part 9: Curved Architectural Busbar Conduits (TubeGeometry along CatmullRomCurve3) ---
  const conduitGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cos * 1.15, 0.25, sin * 1.15),
      new THREE.Vector3(cos * 1.42, 0.72, sin * 1.42),
      new THREE.Vector3(cos * 1.28, 1.25, sin * 1.28),
      new THREE.Vector3(cos * 0.88, 1.48, sin * 0.88),
    ]);
    const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.028, 10, false);
    geometries.push(tubeGeo);
    const tubeMesh = new THREE.Mesh(tubeGeo, materials.conduitMat);
    conduitGroup.add(tubeMesh);
  }
  tagPart(
    conduitGroup,
    {
      id: 'conduits',
      name: 'Curved Signal Busbars (×4)',
      subsystem: 'Power & Data Routing',
      materialNote: 'Satin Conductor Alloy (TubeGeometry)',
    },
    enableShadow,
    enableShadow
  );
  rootGroup.add(conduitGroup);
  interactables.push(conduitGroup);
  explodables.push({
    object: conduitGroup,
    restPos: conduitGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.32, 0),
  });

  // --- Part 10: 36 Orbital Telemetry Nodes (THREE.InstancedMesh) ---
  const nodeGeo = new THREE.OctahedronGeometry(0.042, 0);
  geometries.push(nodeGeo);
  const orbitalInstancedMesh = new THREE.InstancedMesh(
    nodeGeo,
    materials.orbitalNodeMat,
    ORBITAL_NODE_COUNT
  );
  orbitalInstancedMesh.frustumCulled = false;

  const updateOrbitalColors = (finishId: FinishPresetId) => {
    const preset = FINISH_PRESETS[finishId];
    _colorA.setHex(preset.nodePrimaryHex);
    _colorB.setHex(preset.nodeAccentHex);
    for (let i = 0; i < ORBITAL_NODE_COUNT; i++) {
      orbitalInstancedMesh.setColorAt(i, i % 3 === 0 ? _colorB : _colorA);
    }
    if (orbitalInstancedMesh.instanceColor) {
      orbitalInstancedMesh.instanceColor.needsUpdate = true;
    }
  };
  updateOrbitalColors(initialFinish);

  // Initialize starting transforms once so bounding sphere can be computed cleanly
  for (let i = 0; i < ORBITAL_NODE_COUNT; i++) {
    const ring = i < 18 ? 0 : 1;
    const idx = i % 18;
    const a = (idx / 18) * Math.PI * 2;
    const radius = ring === 0 ? 1.56 : 1.84;
    _vec3A.set(Math.cos(a) * radius, 1.56, Math.sin(a) * radius);
    _mat4A.compose(_vec3A, _quatA.identity(), _scaleA);
    orbitalInstancedMesh.setMatrixAt(i, _mat4A);
  }
  orbitalInstancedMesh.instanceMatrix.needsUpdate = true;
  orbitalInstancedMesh.computeBoundingSphere();

  tagPart(
    orbitalInstancedMesh,
    {
      id: 'orbital-nodes',
      name: 'Orbital Telemetry Swarm (36×)',
      subsystem: 'Instanced Compute Array',
      materialNote: 'Single Draw-Call InstancedMesh',
    },
    false,
    false
  );
  rootGroup.add(orbitalInstancedMesh);

  let currentExplode = 0;
  let gimbalPhase = 0;

  const update = (
    dt: number,
    elapsed: number,
    explodeTarget: number,
    speedMultiplier: number
  ) => {
    // Exponential damping for exploded view transitions (framerate-independent)
    currentExplode = THREE.MathUtils.damp(currentExplode, explodeTarget, 6.5, dt);

    for (let i = 0; i < explodables.length; i++) {
      const part = explodables[i];
      part.object.position
        .copy(part.restPos)
        .addScaledVector(part.explodeOffset, currentExplode);
    }

    // Continuous smooth kinetic rotations (delta-scaled so Pause holds state cleanly)
    gimbalPhase += dt * speedMultiplier;

    outerGimbalGroup.rotation.x = Math.sin(gimbalPhase * 0.48) * 0.24;
    outerGimbalGroup.rotation.y = gimbalPhase * 0.35;

    ringGroup.rotation.x = Math.cos(gimbalPhase * 0.62) * 0.38 + 0.35;
    ringGroup.rotation.y = -gimbalPhase * 0.56;

    rotorGroup.rotation.y = gimbalPhase * 0.9;
    dialGroup.rotation.y = gimbalPhase * 0.22;

    prismMesh.rotation.y = -gimbalPhase * 0.72;
    prismMesh.rotation.z = gimbalPhase * 0.45;
    prismMesh.position.y =
      1.56 + currentExplode * 0.32 + Math.sin(elapsed * 2.1) * 0.032;

    // Update 36 InstancedMesh nodes with zero allocations
    const ringSpread = 1 + currentExplode * 0.28;
    for (let i = 0; i < ORBITAL_NODE_COUNT; i++) {
      const isOuter = i >= 18;
      const idx = i % 18;
      const baseAngle = (idx / 18) * Math.PI * 2;
      const angularVel = isOuter ? -0.32 : 0.46;
      const theta = baseAngle + gimbalPhase * angularVel;
      const radius = (isOuter ? 1.88 : 1.54) * ringSpread;
      const tilt = isOuter ? -0.34 : 0.28;

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      const y =
        1.56 +
        currentExplode * 0.25 +
        Math.sin(theta + (isOuter ? 1.1 : 0)) * (radius * Math.sin(tilt));

      _vec3A.set(x, y, z);
      _eulerA.set(gimbalPhase + i * 0.3, theta, 0);
      _quatA.setFromEuler(_eulerA);
      _mat4A.compose(_vec3A, _quatA, _scaleA);
      orbitalInstancedMesh.setMatrixAt(i, _mat4A);
    }
    orbitalInstancedMesh.instanceMatrix.needsUpdate = true;
  };

  const dispose = () => {
    for (const geo of geometries) {
      geo.dispose();
    }
  };

  return {
    rootGroup,
    interactables,
    update,
    updateOrbitalColors,
    dispose,
  };
}
