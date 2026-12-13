// 'use client';

// import { Canvas, useFrame } from '@react-three/fiber';
// import { useEffect, useRef } from 'react';
// import { CanvasTexture, ShaderMaterial, Vector2 } from 'three';

// const vertexShader = `
//   varying vec2 vUv;
//   varying vec3 vNormal;
//   varying vec3 vPosition;

//   void main() {
//     vUv = uv;
//     vNormal = normalize(normalMatrix * normal);
//     vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
//     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//   }
// `;

// const fragmentShader = `
//   uniform sampler2D backgroundTexture;
//   uniform float refractionRatio;
//   uniform float opacity;

//   varying vec2 vUv;
//   varying vec3 vNormal;
//   varying vec3 vPosition;

//   void main() {
//     vec3 I = normalize(vPosition);
//     vec3 N = normalize(vNormal);
//     vec3 refracted = refract(I, N, refractionRatio);
//     vec2 uv = vUv + refracted.xy * 0.1;
//     vec4 color = texture2D(backgroundTexture, uv);
//     gl_FragColor = vec4(color.rgb, opacity);
//   }
// `;

// function GlassPlane() {
//   const meshRef = useRef<any>();
//   const materialRef = useRef<any>();

//   useEffect(() => {
//     const matrixCanvas = document.getElementById('matrix-canvas') as HTMLCanvasElement;
//     if (matrixCanvas) {
//       const texture = new CanvasTexture(matrixCanvas);
//       texture.needsUpdate = true;

//       const shaderMaterial = new ShaderMaterial({
//         uniforms: {
//           backgroundTexture: { value: texture },
//           refractionRatio: { value: 1.0 / 1.5 }, // air to glass
//           opacity: { value: 0.2 }
//         },
//         vertexShader,
//         fragmentShader,
//         transparent: true,
//         side: 2
//       });

//       materialRef.current = shaderMaterial;
//       meshRef.current.material = shaderMaterial;
//     }
//   }, []);

//   useFrame(() => {
//     if (materialRef.current && materialRef.current.uniforms.backgroundTexture.value) {
//       materialRef.current.uniforms.backgroundTexture.value.needsUpdate = true;
//     }
//   });

//   return (
//     <mesh ref={meshRef} position={[0, 0, 0]}>
//       <planeGeometry args={[100, 100]} />
//     </mesh>
//   );
// }

// export default function GlassBackground({ children }: { children: React.ReactNode }) {
//   return (
//     <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
//       <Canvas
//         camera={{ position: [0, 0, 5], fov: 75 }}
//         style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'none' }}
//         gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
//       >
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[10, 10, 5]} intensity={1} />
//         <GlassPlane />
//       </Canvas>
//       <div style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, width: '100%', height: '100%', pointerEvents: 'auto' }}>
//         {children}
//       </div>
//     </div>
//   );
// }
