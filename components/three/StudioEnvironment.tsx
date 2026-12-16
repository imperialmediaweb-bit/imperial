'use client';

import { Environment, Lightformer } from '@react-three/drei';

export interface StudioEnvironmentProps {
  /** Overall brightness of the procedural light rig. Default 1. */
  intensity?: number;
  /** Accent colour of the rim lightformers. Default gold. */
  accent?: string;
  /** Cubemap resolution. Default 256. */
  resolution?: number;
}

/**
 * Procedural studio environment built from Lightformers (no HDR download, works
 * offline). Gives metals and glass something to reflect: a large soft top light,
 * two cool side strips and a warm accent rim.
 */
export function StudioEnvironment({
  intensity = 1,
  accent = '#c9a96e',
  resolution = 256,
}: StudioEnvironmentProps) {
  return (
    <Environment resolution={resolution} frames={1}>
      <color attach="background" args={['#06060a']} />
      <Lightformer
        form="rect"
        intensity={3.5 * intensity}
        color="#ffffff"
        position={[0, 6, -2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[14, 6, 1]}
      />
      <Lightformer
        form="ring"
        intensity={1.2 * intensity}
        color="#9aa4b8"
        position={[0, 0, -8]}
        scale={[18, 18, 1]}
      />
      <Lightformer
        form="rect"
        intensity={2.5 * intensity}
        color="#b8c6ff"
        position={[-8, 1, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[2, 10, 1]}
      />
      <Lightformer
        form="rect"
        intensity={2.5 * intensity}
        color="#b8c6ff"
        position={[8, 1, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[2, 10, 1]}
      />
      <Lightformer
        form="ring"
        intensity={4 * intensity}
        color={accent}
        position={[0, -3, 6]}
        rotation={[-Math.PI / 4, 0, 0]}
        scale={[4, 4, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.5 * intensity}
        color={accent}
        position={[0, 2, 8]}
        scale={[10, 1, 1]}
      />
    </Environment>
  );
}
