'use client';

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ThreeCanvas, type ThreeCanvasProps } from './ThreeCanvas';
import type { QualitySettings } from './quality';
import { StudioEnvironment } from './StudioEnvironment';

export interface LiquidMetalProps extends Pick<
  ThreeCanvasProps,
  'quality' | 'reducedMotion' | 'className' | 'style' | 'fallback' | 'label' | 'pauseWhenHidden'
> {
  color?: string;
  /** 0–1. Default 1. */
  metalness?: number;
  /** 0–1. Default 0.12. */
  roughness?: number;
  /** Surface displacement amount (0–1). Default 0.35. */
  distortion?: number;
  /** Noise frequency (0.5–4). Default 1.6. */
  frequency?: number;
  /** Animation speed. Default 1. */
  speed?: number;
  /** Shape: sphere or torus knot. Default "sphere". */
  shape?: 'sphere' | 'torusKnot';
  /** Studio light intensity. Default 1. */
  lightIntensity?: number;
  /** Accent colour of the environment rim light. Default gold. */
  accent?: string;
  /** Rotate slowly and tilt toward the pointer. Default true. */
  interactive?: boolean;
  background?: string;
  children?: ReactNode;
}

// GLSL 3D simplex noise (Ashima / Stefan Gustavson, MIT).
const noise3D = /* glsl */ `
vec4 permute4(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float snoise3(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute4(permute4(permute4(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

function Blob({
  color,
  metalness,
  roughness,
  distortion,
  frequency,
  speed,
  shape,
  interactive,
  quality,
  reduced,
}: Required<
  Pick<
    LiquidMetalProps,
    | 'color'
    | 'metalness'
    | 'roughness'
    | 'distortion'
    | 'frequency'
    | 'speed'
    | 'shape'
    | 'interactive'
  >
> & { quality: QualitySettings; reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const uniforms = useRef({
    uTime: { value: 0 },
    uDistortion: { value: distortion },
    uFrequency: { value: frequency },
  });
  const { pointer } = useThree();
  const detail = quality.level === 'low' ? 64 : quality.level === 'medium' ? 128 : 196;

  const material = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ color, metalness, roughness, envMapIntensity: 1.4 });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.current.uTime;
      shader.uniforms.uDistortion = uniforms.current.uDistortion;
      shader.uniforms.uFrequency = uniforms.current.uFrequency;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>\nuniform float uTime;\nuniform float uDistortion;\nuniform float uFrequency;\n${noise3D}\nvec3 displaced(vec3 p){ float n = snoise3(p * uFrequency * 0.55 + vec3(0.0, uTime * 0.3, uTime * 0.18)); float n2 = snoise3(p * uFrequency * 1.25 - uTime * 0.22) * 0.18; return p + normalize(p) * (n + n2) * uDistortion; }`,
        )
        .replace(
          '#include <beginnormal_vertex>',
          `vec3 dp = displaced(position);\nfloat e = 0.015;\nvec3 t1 = normalize(cross(normal, vec3(0.0, 1.0, 0.0)));\nif (length(t1) < 0.001) t1 = normalize(cross(normal, vec3(1.0, 0.0, 0.0)));\nvec3 t2 = normalize(cross(normal, t1));\nvec3 dp1 = displaced(position + t1 * e);\nvec3 dp2 = displaced(position + t2 * e);\nvec3 objectNormal = normalize(cross(dp1 - dp, dp2 - dp));`,
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = dp;');
    };
    m.customProgramCacheKey = () => 'imperial-liquid-metal';
    return m;
  }, [color, metalness, roughness]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, delta) => {
    uniforms.current.uDistortion.value = THREE.MathUtils.damp(
      uniforms.current.uDistortion.value,
      distortion,
      4,
      delta,
    );
    uniforms.current.uFrequency.value = frequency;
    if (reduced) return;
    uniforms.current.uTime.value = state.clock.elapsedTime * speed;
    const m = mesh.current;
    if (!m) return;
    const dt = Math.min(delta, 1 / 30);
    m.rotation.y += dt * 0.15 * speed;
    if (interactive) {
      m.rotation.x = THREE.MathUtils.damp(m.rotation.x, -pointer.y * 0.4, 3, dt);
      m.rotation.z = THREE.MathUtils.damp(m.rotation.z, pointer.x * 0.25, 3, dt);
    }
  });

  return (
    <mesh ref={mesh} material={material}>
      {shape === 'torusKnot' ? (
        <torusKnotGeometry args={[1.1, 0.42, detail * 2, Math.max(24, detail / 3)]} />
      ) : (
        <sphereGeometry args={[1.6, detail, detail]} />
      )}
    </mesh>
  );
}

const defaultFallback = (
  <div
    aria-hidden
    style={{
      position: 'absolute',
      inset: 0,
      background:
        'radial-gradient(45% 45% at 50% 50%, rgba(220,220,230,0.5), rgba(120,120,140,0.2) 55%, transparent 70%), #06060a',
    }}
  />
);

/**
 * 3D 04 — Liquid Metal
 *
 * A high-resolution sphere (or torus knot) whose vertices are displaced in the vertex
 * shader by layered 3D simplex noise, injected into MeshStandardMaterial through
 * onBeforeCompile so PBR lighting and reflections remain. Normals are recomputed from
 * the displaced neighbours for correct specular highlights. Reflections come from a
 * procedural Lightformer studio (no HDR download).
 */
export function LiquidMetal({
  color = '#d9d9df',
  metalness = 1,
  roughness = 0.22,
  distortion = 0.3,
  frequency = 1,
  speed = 1,
  shape = 'sphere',
  lightIntensity = 1,
  accent = '#c9a96e',
  interactive = true,
  background = '#06060a',
  children,
  fallback = defaultFallback,
  label = 'A liquid metal sphere with a rippling reflective surface',
  ...canvas
}: LiquidMetalProps) {
  return (
    <ThreeCanvas
      {...canvas}
      fallback={fallback}
      label={label}
      background={background}
      camera={{ position: [0, 0, 6], fov: 40, near: 0.1, far: 40 }}
      gl={{ toneMapping: THREE.ACESFilmicToneMapping }}
    >
      {({ quality, reduced }) => (
        <>
          <color attach="background" args={[background]} />
          <StudioEnvironment
            intensity={lightIntensity}
            accent={accent}
            resolution={quality.level === 'low' ? 128 : 256}
          />
          <Blob
            color={color}
            metalness={metalness}
            roughness={roughness}
            distortion={distortion}
            frequency={frequency}
            speed={speed}
            shape={shape}
            interactive={interactive && !reduced}
            quality={quality}
            reduced={reduced}
          />
          {children}
        </>
      )}
    </ThreeCanvas>
  );
}

