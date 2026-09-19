"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Vector2 } from "three";

const vertex = `
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uTime;
void main(){
  vNormal = normalize(normalMatrix * normal);
  vec3 p = position;
  p += normal * sin(position.y * 5.0 + uTime * .7) * .055;
  vPosition = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
}`;
const fragment = `
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uTime;
uniform vec2 uPointer;
uniform float uIntensity;
void main(){
  float fresnel = pow(1.0 - max(dot(normalize(vNormal),vec3(0.0,0.0,1.0)),0.0),2.2);
  float wave = sin(vPosition.y*10.0 + vPosition.x*5.0 + uTime*.8 + uPointer.x*3.0)*.5+.5;
  float filament = pow(smoothstep(.68,.98,wave),5.0);
  vec3 deep = mix(vec3(.045,.12,.27),vec3(.19,.39,.63),smoothstep(-1.4,1.4,vPosition.y));
  vec3 bright = mix(vec3(.30,.55,.95),vec3(.55,.87,.92),wave);
  vec3 color = mix(deep,bright,clamp(fresnel*uIntensity*.9 + wave*.24,0.0,1.0));
  color += vec3(.18,.49,.63)*filament*.2;
  color += vec3(.18,.32,.52)*pow(fresnel,5.0);
  gl_FragColor = vec4(color,1.0);
}`;

function MaterialObject({ intensity, pointer }) {
  const mesh = useRef();
  const material = useRef();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new Vector2() },
      uIntensity: { value: 1.2 },
    }),
    [],
  );
  useFrame((state, delta) => {
    if (document.hidden) return;
    material.current.uniforms.uTime.value += Math.min(delta, 0.05);
    material.current.uniforms.uPointer.value.set(
      pointer.current.x,
      pointer.current.y,
    );
    material.current.uniforms.uIntensity.value +=
      (intensity - material.current.uniforms.uIntensity.value) *
      Math.min(1, delta * 3);
    mesh.current.rotation.y += delta * 0.08;
  });
  return (
    <mesh ref={mesh} rotation={[0.15, 0, 0.2]}>
      <icosahedronGeometry args={[1.55, 24]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function ShaderLab({ intensity, pointer, active }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 8.5], fov: 45 }}
    >
      <MaterialObject intensity={intensity} pointer={pointer} />
    </Canvas>
  );
}
