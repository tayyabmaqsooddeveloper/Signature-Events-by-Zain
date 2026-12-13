import { Component, type ReactNode, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { IMAGES } from '../data/brandData';
import { FastLuxuryStage, type StageTheme } from './FastLuxuryStage';
import { detectSoftwareGl } from './proceduralAssets';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ArchitecturalFallback() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#070709]" aria-hidden="true">
      <img
        src={IMAGES.heroGrandWedding}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-25 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/70 via-[#070709]/65 to-[#070709]" />
    </div>
  );
}

interface SceneCanvasProps {
  mode: 'stage' | 'ambient';
  theme: StageTheme;
}

export function SceneCanvas({ mode, theme }: SceneCanvasProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);
  const [contextLost, setContextLost] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
      } else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported || contextLost) {
    return <ArchitecturalFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<ArchitecturalFallback />}>
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Canvas
          frameloop="always"
          shadows={false}
          dpr={isSoftwareGl ? 1 : [1, 1.5]}
          camera={{ fov: 46, near: 0.2, far: 120, position: [0, 3.15, 10.2] }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'default',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
            canvas.addEventListener('webglcontextrestored', handleRestored, false);
          }}
        >
          <FastLuxuryStage mode={mode} theme={theme} />
        </Canvas>
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            background:
              mode === 'stage'
                ? 'radial-gradient(ellipse at 50% 42%, rgba(7,7,9,0.06) 0%, rgba(7,7,9,0.5) 70%, rgba(7,7,9,0.88) 100%)'
                : 'radial-gradient(ellipse at 50% 38%, rgba(7,7,9,0.28) 0%, rgba(7,7,9,0.72) 68%, rgba(7,7,9,0.94) 100%)',
          }}
        />
      </div>
    </WebGLErrorBoundary>
  );
}
