/** Where a piece flies in from, relative to its resting place. */
export interface AssembleFrom {
  /** Horizontal offset in % of the frame width. */
  x?: number;
  /** Vertical offset in % of the frame height. */
  y?: number;
  /** Depth offset in px (positive = towards the viewer). */
  z?: number;
  rotateX?: number;
  rotateY?: number;
  rotate?: number;
  scale?: number;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * How far a piece has landed (0 … 1) at progress `p` (0 … count − 1). A piece assigned to
 * step `s` flies in while the progress travels from `s − 1` to `s`, so it is fully in place
 * when its step becomes active. Pieces of step 0 are there from the start.
 */
export function assembleT(p: number, step: number): number {
  if (step <= 0) return 1;
  return easeOutCubic(clamp01(p - (step - 1)));
}

/** CSS transform and opacity of a piece that has landed `t` of the way. */
export function pieceState(
  from: AssembleFrom | undefined,
  t: number,
  frame: { w: number; h: number },
): { transform: string; opacity: number } {
  const k = 1 - t;
  const f = from ?? { y: 12, z: 120 };
  const x = ((f.x ?? 0) / 100) * frame.w * k;
  const y = ((f.y ?? 0) / 100) * frame.h * k;
  const z = (f.z ?? 0) * k;
  const rx = (f.rotateX ?? 0) * k;
  const ry = (f.rotateY ?? 0) * k;
  const rz = (f.rotate ?? 0) * k;
  const s = 1 + ((f.scale ?? 1) - 1) * k;
  const r = (n: number) => Math.round(n * 100) / 100;
  return {
    transform: `translate3d(${r(x)}px, ${r(y)}px, ${r(z)}px) rotateX(${r(rx)}deg) rotateY(${r(ry)}deg) rotate(${r(rz)}deg) scale(${r(s)})`,
    // Fade in over the first 40 % of the flight so pieces do not pop.
    opacity: t <= 0 ? 0 : Math.min(1, t / 0.4),
  };
}

/**
 * The whole product leans back in 3D at the start and settles flat as it is assembled:
 * `tilt` degrees of rotateX (and a little rotateZ) at progress 0, none at the end.
 */
export function frameTransform(p: number, last: number, tilt: number): string {
  const k = last > 0 ? 1 - clamp01(p / last) : 0;
  const r = (n: number) => Math.round(n * 100) / 100;
  return `rotateX(${r(tilt * k)}deg) rotateZ(${r(-tilt * 0.25 * k)}deg) scale(${r(0.92 + 0.08 * (1 - k))})`;
}
