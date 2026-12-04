import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createCoreAssembly,
  type InspectedPartMeta,
} from './assemblyModel';
import { createAssemblyMaterials, type FinishPresetId } from './materials';
import {
  createBrushedRoughnessTexture,
  createContactShadowTexture,
  createFloorGridTexture,
  createSchematicDialTexture,
} from './textures';

export type CameraPresetId = 'overview' | 'closeup' | 'top' | 'low';

export interface CameraPresetConfig {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPresetConfig> = {
  overview: {
    id: 'overview',
    label: 'Overview',
    position: [4.35, 2.75, 5.15],
    target: [0, 1.32, 0],
  },
  closeup: {
    id: 'closeup',
    label: 'Core Close-Up',
    position: [2.1, 2.05, 2.75],
    target: [0, 1.56, 0],
  },
  top: {
    id: 'top',
    label: 'Top Schematic',
    position: [0.05, 5.55, 1.4],
    target: [0, 1.45, 0],
  },
  low: {
    id: 'low',
    label: 'Low Angle',
    position: [4.25, 0.92, 4.05],
    target: [0, 1.42, 0],
  },
};

export interface ThreeSceneCanvasProps {
  finishPreset: FinishPresetId;
  explodeValue: number;
  speedMultiplier: number;
  autoOrbit: boolean;
  cameraPresetRequest: { id: CameraPresetId; seq: number };
  onSelectPart: (part: InspectedPartMeta | null) => void;
}

function detectSoftwareWebGL(): boolean {
  const canvas = document.createElement('canvas');
  const gl = (canvas.getContext('webgl2') ||
    canvas.getContext('webgl')) as WebGLRenderingContext | null;
  if (!gl) return true;
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName = dbg
    ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
    : '';
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
    rendererName
  );
}

function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  fn: () => void
): () => void {
  const gl = renderer.getContext();
  if (!(gl instanceof WebGL2RenderingContext)) {
    const id = window.setTimeout(fn, 80);
    return () => window.clearTimeout(id);
  }

  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!sync) {
    const id = window.setTimeout(fn, 80);
    return () => window.clearTimeout(id);
  }
  gl.flush();

  let timer = 0;
  let disposed = false;

  const poll = () => {
    if (disposed) return;
    if (gl.clientWaitSync(sync, 0, 0) === gl.TIMEOUT_EXPIRED) {
      timer = window.setTimeout(poll, 4);
      return;
    }
    gl.deleteSync(sync);
    timer = window.setTimeout(fn, 80);
  };
  poll();

  return () => {
    disposed = true;
    window.clearTimeout(timer);
    gl.deleteSync(sync);
  };
}

export const ThreeSceneCanvas: React.FC<ThreeSceneCanvasProps> = ({
  finishPreset,
  explodeValue,
  speedMultiplier,
  autoOrbit,
  cameraPresetRequest,
  onSelectPart,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  // Live control refs read by the persistent WebGL animation loop
  const finishRef = useRef<FinishPresetId>(finishPreset);
  const explodeRef = useRef<number>(explodeValue);
  const speedRef = useRef<number>(speedMultiplier);
  const autoOrbitRef = useRef<boolean>(autoOrbit);
  const onSelectPartRef = useRef(onSelectPart);

  const applyFinishFnRef = useRef<((id: FinishPresetId) => void) | null>(null);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
  } | null>(null);

  useEffect(() => {
    finishRef.current = finishPreset;
    applyFinishFnRef.current?.(finishPreset);
  }, [finishPreset]);

  useEffect(() => {
    explodeRef.current = explodeValue;
  }, [explodeValue]);

  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    onSelectPartRef.current = onSelectPart;
  }, [onSelectPart]);

  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPresetRequest.id];
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...preset.position),
      target: new THREE.Vector3(...preset.target),
    };
  }, [cameraPresetRequest]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0b1f33;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.overview.position);

    // Procedural Studio IBL Environment on every device
    const roomEnv = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Studio Lighting Setup: Warm Key + Cool Hemisphere Fill + Cool Rim
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(5.2, 7.5, 4.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1.0;
      keyLight.shadow.camera.far = 22.0;
      keyLight.shadow.camera.left = -4.2;
      keyLight.shadow.camera.right = 4.2;
      keyLight.shadow.camera.top = 4.2;
      keyLight.shadow.camera.bottom = -4.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xc7d9f0, 0x081624, 0.78);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.95);
    rimLight.position.set(-5.0, 3.8, -4.5);
    scene.add(rimLight);

    // Procedural Textures & Materials
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const dialMap = createSchematicDialTexture(maxAnisotropy);
    const brushedRoughnessMap = createBrushedRoughnessTexture(maxAnisotropy);
    const contactShadowMap = createContactShadowTexture();
    const floorGridMap = createFloorGridTexture(maxAnisotropy);

    const materials = createAssemblyMaterials({
      isSoftwareGl,
      brushedRoughnessMap,
      dialMap,
      contactShadowMap,
      floorGridMap,
      initialFinish: finishRef.current,
    });

    // Studio Floor Stage
    const floorGeo = new THREE.CircleGeometry(28, 64);
    const floorMesh = new THREE.Mesh(floorGeo, materials.floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    // 10-Part Engineering Core Assembly + 36 Orbital Telemetry Nodes
    const assembly = createCoreAssembly(
      materials,
      isSoftwareGl,
      finishRef.current
    );
    scene.add(assembly.rootGroup);

    applyFinishFnRef.current = (nextId: FinishPresetId) => {
      materials.applyFinish(nextId);
      assembly.updateOrbitalColors(nextId);
    };

    // OrbitControls with Smooth Exponential Damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 2.6;
    controls.maxDistance = 11.5;
    controls.minPolarAngle = 0.2;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.autoRotate = autoOrbitRef.current;
    controls.autoRotateSpeed = 0.9;
    controls.update();

    const handleControlStart = () => {
      cameraGoalRef.current = null;
    };
    controls.addEventListener('start', handleControlStart);

    // Raycaster Selection with Pointer-Travel Guard so drags never trigger click selection
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const handlePointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };

    const handlePointerUp = (ev: PointerEvent) => {
      const moved = Math.hypot(ev.clientX - downX, ev.clientY - downY);
      if (moved > 5) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(assembly.interactables, true);
      if (hits.length > 0) {
        const meta = hits[0].object.userData.partMeta as
          | InspectedPartMeta
          | undefined;
        onSelectPartRef.current(meta || null);
      } else {
        onSelectPartRef.current(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // Responsive Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    // Persistent Clock & Frame Scheduling
    let rafId = 0;
    let cancelAfterDraw: (() => void) | null = null;
    let isDisposed = false;
    let prevTime = performance.now();
    let elapsed = 0;

    const tick = () => {
      if (isDisposed) return;

      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      elapsed += dt;

      // Damped camera preset transitions
      const goal = cameraGoalRef.current;
      if (goal) {
        const alpha = 1 - Math.exp(-6.5 * dt);
        camera.position.lerp(goal.pos, alpha);
        controls.target.lerp(goal.target, alpha);
        if (
          camera.position.distanceTo(goal.pos) < 0.025 &&
          controls.target.distanceTo(goal.target) < 0.025
        ) {
          camera.position.copy(goal.pos);
          controls.target.copy(goal.target);
          cameraGoalRef.current = null;
        }
      }

      controls.autoRotate = autoOrbitRef.current && speedRef.current > 0;
      controls.autoRotateSpeed = 0.85 * Math.max(speedRef.current, 0.5);
      controls.update();

      assembly.update(dt, elapsed, explodeRef.current, speedRef.current);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        cancelAfterDraw = scheduleAfterDraw(renderer, tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      cancelAfterDraw = scheduleAfterDraw(renderer, tick);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      if (cancelAfterDraw) cancelAfterDraw();

      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();

      floorGeo.dispose();
      assembly.dispose();
      materials.dispose();
      dialMap.dispose();
      brushedRoughnessMap.dispose();
      contactShadowMap.dispose();
      floorGridMap.dispose();
      envRT.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0B1F33] text-white p-6 text-center">
        <div className="max-w-md space-y-2">
          <h2 className="font-display text-xl font-bold">
            WebGL Context Unavailable
          </h2>
          <p className="text-sm text-slate-300">
            Interactive 3D rendering requires WebGL support in your browser.
          </p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
