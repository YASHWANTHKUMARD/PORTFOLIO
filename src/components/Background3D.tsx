"use client";

import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

function AnimatedShapes() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#00f0ff" />

            <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[-5, 2, -5]}>
                <Sphere args={[1.5, 64, 64]}>
                    <MeshDistortMaterial color="#00f0ff" attach="material" distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
                </Sphere>
            </Float>

            <Float speed={1.5} rotationIntensity={2} floatIntensity={2} position={[5, -2, -6]}>
                <Torus args={[1.2, 0.4, 32, 100]}>
                    <meshStandardMaterial color="#8b5cf6" roughness={0.1} metalness={0.8} wireframe={true} />
                </Torus>
            </Float>

            <Float speed={2.5} rotationIntensity={1} floatIntensity={1} position={[0, -5, -8]}>
                <Sphere args={[2, 32, 32]}>
                    <meshStandardMaterial color="#3b82f6" roughness={0.3} metalness={0.6} wireframe={true} opacity={0.3} transparent />
                </Sphere>
            </Float>
        </>
    );
}

export default function Background3D() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-30 mix-blend-screen overflow-hidden">
            <Canvas camera={{ position: [0, 0, 10] }}>
                <Suspense fallback={null}>
                    <AnimatedShapes />
                </Suspense>
            </Canvas>
        </div>
    );
}
