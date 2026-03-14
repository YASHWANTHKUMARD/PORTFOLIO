"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

import * as THREE from "three";

export default function ParticleBackground() {
    const ref = useRef<THREE.Points>(null);

    // Generate random points in a sphere
    const [positions, colors] = useMemo(() => {
        const count = 3000;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        // Choose colors to match the theme: electric blue and purple
        const colorA = new THREE.Color("#00f0ff");
        const colorB = new THREE.Color("#8b5cf6");
        const tempColor = new THREE.Color();

        for (let i = 0; i < count; i++) {
            const phi = Math.random() * Math.PI * 2;
            const costheta = Math.random() * 2 - 1;
            const u = Math.random();

            const theta = Math.acos(costheta);
            // Radius between 1.5 and 3
            const r = 1.5 + 1.5 * Math.cbrt(u);

            positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
            positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
            positions[i * 3 + 2] = r * Math.cos(theta);

            // Interpolate colors based on y position roughly
            const mixRatio = Math.random();
            tempColor.lerpColors(colorA, colorB, mixRatio);
            tempColor.toArray(colors, i * 3);
        }

        return [positions, colors];
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.015}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
}
