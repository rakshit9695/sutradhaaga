"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * "Woven silk light": a full-bleed fragment shader of flowing gold threads
 * over a deep indigo-black ground, gently reactive to the pointer. Rendered
 * BEHIND the hero's CSS gradient + content, so it is pure enhancement — if a
 * device can't run it, the hero still looks complete.
 */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRes;

  float hash(vec2 p){
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = uv;
    p.x *= uRes.x / max(uRes.y, 1.0);
    float t = uTime * 0.045;

    vec2 q = vec2(fbm(p * 2.0 + t), fbm(p * 2.0 - t + 5.2));
    float n = fbm(p * 3.0 + q * 1.6 + vec2(0.0, t * 2.0) + uMouse * 0.25);

    // woven weft striations
    float weft = sin(uv.y * 240.0 + n * 6.2833) * 0.5 + 0.5;
    weft = pow(weft, 7.0);

    float threads = smoothstep(0.52, 0.86, n);

    vec3 ink = vec3(0.071, 0.060, 0.046);
    vec3 indigo = vec3(0.075, 0.105, 0.205);
    vec3 zari = vec3(0.78, 0.62, 0.27);
    vec3 zariLight = vec3(0.96, 0.84, 0.52);

    vec3 col = mix(ink, indigo, smoothstep(0.15, 0.85, n));
    col = mix(col, zari, threads * 0.55);
    col += zariLight * weft * threads * 0.55;

    // warm copper glow trailing the pointer
    float d = distance(uv, uMouse * 0.5 + 0.5);
    col += vec3(0.76, 0.36, 0.16) * smoothstep(0.45, 0.0, d) * 0.10;

    float vig = smoothstep(1.25, 0.35, length(uv - 0.5));
    col *= vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const target = useRef(new THREE.Vector2(0, 0));
  const { size, viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uRes: { value: new THREE.Vector2(1, 1) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value += delta;
    u.uRes.value.set(size.width, size.height);
    // pointer is in NDC (-1..1); ease toward it
    target.current.set(state.pointer.x, state.pointer.y);
    (u.uMouse.value as THREE.Vector2).lerp(target.current, 0.04);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function SilkCanvas() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <SilkPlane />
    </Canvas>
  );
}
