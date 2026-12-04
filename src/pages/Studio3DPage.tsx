import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { InspectedPartMeta } from '../three/assemblyModel';
import { FINISH_PRESETS, type FinishPresetId } from '../three/materials';
import {
  CAMERA_PRESETS,
  ThreeSceneCanvas,
  type CameraPresetId,
} from '../three/ThreeSceneCanvas';

const FINISH_LIST = Object.values(FINISH_PRESETS);
const CAMERA_LIST = Object.values(CAMERA_PRESETS);

export const Studio3DPage: React.FC = () => {
  const [finishPreset, setFinishPreset] = useState<FinishPresetId>('navy');
  const [explodePct, setExplodePct] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [cameraReq, setCameraReq] = useState<{
    id: CameraPresetId;
    seq: number;
  }>({ id: 'overview', seq: 0 });
  const [selectedPart, setSelectedPart] = useState<InspectedPartMeta | null>(
    null
  );
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  // 'H' shortcut toggles the single compact bottom-center control dock
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (
        ev.key.toLowerCase() === 'h' &&
        !(ev.target instanceof HTMLInputElement) &&
        !(ev.target instanceof HTMLTextAreaElement)
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerCameraPreset = (id: CameraPresetId) => {
    setCameraReq((prev) => ({ id, seq: prev.seq + 1 }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#020B12] text-white select-none">
      {/* Dedicated Full-Bleed Three.js WebGL Viewport */}
      <ThreeSceneCanvas
        finishPreset={finishPreset}
        explodeValue={explodePct / 100}
        speedMultiplier={speedMultiplier}
        autoOrbit={autoOrbit}
        cameraPresetRequest={cameraReq}
        onSelectPart={setSelectedPart}
      />

      {/* Minimal Top-Left Return & Selected Part Bar (No backdrop-filter over WebGL) */}
      <div className="fixed top-4 left-4 z-20 flex flex-wrap items-center gap-2.5 max-w-[92vw]">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#051822]/94 hover:bg-[#082433] border border-teal-400/25 text-xs font-semibold text-white transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-teal-300" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="px-3.5 py-2 rounded-xl bg-[#051822]/92 border border-teal-400/20">
          <p className="font-display text-xs sm:text-sm font-bold text-white leading-tight">
            Interactive 3D Engineering Core
          </p>
          <p className="font-mono text-[10px] text-teal-200/90 mt-0.5">
            Drag to orbit · Scroll to zoom · Click assembly parts to inspect
          </p>
        </div>

        {selectedPart && (
          <div className="px-3.5 py-2 rounded-xl bg-[#061C26]/95 border border-teal-400/40">
            <p className="font-display text-xs font-bold text-white">
              {selectedPart.name}
            </p>
            <p className="font-mono text-[10px] text-teal-200">
              {selectedPart.subsystem} · {selectedPart.materialNote}
            </p>
          </div>
        )}
      </div>

      {/* Single Compact Collapsible Bottom-Center Control Dock (<= 15% Viewport, zero backdrop-blur) */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-20 w-[min(940px,94vw)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#051822]/94 hover:bg-[#082433] border border-teal-400/25 text-[11px] font-mono text-teal-200 cursor-pointer transition-colors"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Controls (H)</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls (H)</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full rounded-2xl bg-[#051822]/94 border border-teal-400/25 px-4 py-3 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
              {/* Exploded View Slider */}
              <div className="flex items-center gap-2.5 min-w-[170px]">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-200 whitespace-nowrap">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Explode</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodePct}
                  onChange={(e) => setExplodePct(Number(e.target.value))}
                  aria-label="Exploded view separation"
                  className="w-24 sm:w-28 accent-[#14B8A6] cursor-pointer"
                />
                <span className="font-mono text-[11px] text-white tabular-nums w-8 text-right">
                  {explodePct}%
                </span>
              </div>

              {/* Finish Material Swatches */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-slate-300 hidden sm:inline">
                  Finish:
                </span>
                <div className="flex items-center gap-1.5">
                  {FINISH_LIST.map((preset) => {
                    const active = finishPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setFinishPreset(preset.id)}
                        title={preset.label}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#14B8A6] border-teal-300 text-[#02121A] font-bold'
                            : 'bg-[#061C26] border-teal-400/20 text-slate-200 hover:bg-[#092938]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                          style={{ backgroundColor: preset.swatchHex }}
                        />
                        <span className="hidden md:inline">
                          {preset.label.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Camera Framing Presets */}
              <div className="flex items-center gap-1 flex-wrap">
                {CAMERA_LIST.map((cam) => {
                  const active = cameraReq.id === cam.id;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => triggerCameraPreset(cam.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white text-[#02121A] border-white font-bold'
                          : 'bg-[#061C26] border-teal-400/20 text-slate-200 hover:bg-[#092938]'
                      }`}
                    >
                      {cam.label}
                    </button>
                  );
                })}
              </div>

              {/* Motion Speed & Auto-Orbit Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSpeedMultiplier((s) => (s === 0 ? 1 : 0))
                  }
                  aria-label={speedMultiplier === 0 ? 'Play motion' : 'Pause motion'}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#061C26] hover:bg-[#092938] border border-teal-400/20 text-[11px] font-mono text-white cursor-pointer"
                >
                  {speedMultiplier === 0 ? (
                    <>
                      <Play className="w-3 h-3 text-teal-300" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 text-teal-300" />
                      <span>Pause</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSpeedMultiplier((s) => (s === 2 ? 1 : 2))
                  }
                  className={`px-2 py-1 rounded-lg border text-[11px] font-mono cursor-pointer transition-colors ${
                    speedMultiplier === 2
                      ? 'bg-[#14B8A6] border-teal-300 text-[#02121A] font-bold'
                      : 'bg-[#061C26] border-teal-400/20 text-slate-200 hover:bg-[#092938]'
                  }`}
                >
                  2×
                </button>

                <button
                  type="button"
                  onClick={() => setAutoOrbit((v) => !v)}
                  title="Toggle auto-orbit"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-mono cursor-pointer transition-colors ${
                    autoOrbit
                      ? 'bg-teal-400/15 border-teal-400/50 text-teal-200'
                      : 'bg-[#061C26] border-teal-400/20 text-slate-300 hover:bg-[#092938]'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden sm:inline">Orbit</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
