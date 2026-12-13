export interface ScrollWorldState {
  /** Normalized scroll progress from 0 (Hero) to 1 (Contact Finale) */
  targetProgress: number;
  /** Smoothly damped scroll progress used by the 3D camera and meshes */
  progress: number;
  /** Instantaneous normalized scroll velocity for cinematic camera dynamics */
  velocity: number;
  /** Normalized pointer X (-1 to 1) */
  pointerX: number;
  /** Normalized pointer Y (-1 to 1) */
  pointerY: number;
  /** Smoothed pointer values */
  smoothPointerX: number;
  smoothPointerY: number;
  /** Currently focused section index (0..7) */
  activeSection: number;
  /** Whether prefers-reduced-motion is enabled */
  reducedMotion: boolean;
  /** Optional listener notified when software WebGL needs a fresh frame */
  onWake?: () => void;
}

export const scrollState: ScrollWorldState = {
  targetProgress: 0,
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  activeSection: 0,
  reducedMotion: false,
};

export function setScrollTarget(progress: number, velocity = 0) {
  const clamped = Math.max(0, Math.min(1, progress));
  scrollState.targetProgress = clamped;
  scrollState.velocity = velocity;
  if (scrollState.onWake) scrollState.onWake();
}

export function setPointerTarget(nx: number, ny: number) {
  scrollState.pointerX = Math.max(-1, Math.min(1, nx));
  scrollState.pointerY = Math.max(-1, Math.min(1, ny));
  if (scrollState.onWake) scrollState.onWake();
}
