"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { tracks } from "@/data/portfolio";
import { clips, totalMonths, yearMarks, type Clip } from "@/lib/timeline";

const WIDTH = 10;
const LANE = 1.5;
const xAt = (month: number) => (month / totalMonths) * WIDTH - WIDTH / 2;
const monthAt = (x: number) => ((x + WIDTH / 2) / WIDTH) * totalMonths - 0.5;
const zAt = (lane: number) => (lane - (tracks.length - 1) / 2) * LANE;

type Props = {
    month: number;
    active: boolean;
    onScrub: (month: number) => void;
    onReady: () => void;
};

function Camera() {
    const { camera, size, invalidate } = useThree();
    useLayoutEffect(() => {
        const perspective = camera as THREE.PerspectiveCamera;
        const halfFov = THREE.MathUtils.degToRad(perspective.fov / 2);
        const distance = Math.max(7, (WIDTH / 2 + 1.3) / (Math.tan(halfFov) * (size.width / size.height)));
        camera.position.set(0, distance * 0.76, distance * 0.65);
        camera.lookAt(0, 0, 0);
        invalidate();
    }, [camera, size, invalidate]);
    return null;
}

function Block({ clip, on }: { clip: Clip; on: boolean }) {
    const mesh = useRef<THREE.Group>(null);
    const lane = tracks.findIndex((track) => track.id === clip.role.track);
    const width = ((clip.to - clip.from) / totalMonths) * WIDTH - 0.05;
    const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(width, 0.36, 1)), [width]);

    // The clip under the playhead lifts slightly.
    useFrame((_, delta) => {
        if (mesh.current) mesh.current.position.y = THREE.MathUtils.damp(mesh.current.position.y, on ? 0.45 : 0.15, 8, delta);
    });

    return (
        <group ref={mesh} position={[xAt((clip.from + clip.to) / 2), 0.15, zAt(lane)]}>
            <mesh>
                <boxGeometry args={[width, 0.36, 1]} />
                <meshStandardMaterial color={on ? "#3C93E0" : "#39424F"} roughness={0.55} metalness={0.15} />
            </mesh>
            <lineSegments geometry={edges}>
                <lineBasicMaterial color={on ? "#C5E1FA" : "#78859A"} />
            </lineSegments>
        </group>
    );
}

function Stage({ month, onScrub, onReady }: Omit<Props, "active">) {
    const world = useRef<THREE.Group>(null);
    const playhead = useRef<THREE.Group>(null);

    useLayoutEffect(() => onReady(), [onReady]);

    useFrame(({ pointer }, delta) => {
        if (playhead.current) playhead.current.position.x = THREE.MathUtils.damp(playhead.current.position.x, xAt(month + 0.5), 12, delta);
        if (world.current) {
            world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.08, 4, delta);
            world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.05, 4, delta);
        }
    });

    const scrub = (event: ThreeEvent<PointerEvent>) => onScrub(monthAt(world.current!.worldToLocal(event.point.clone()).x));

    return (
        <group ref={world}>
            {tracks.map((track, lane) => (
                <mesh key={track.id} position={[0, -0.03, zAt(lane)]}>
                    <boxGeometry args={[WIDTH, 0.04, 1.18]} />
                    <meshBasicMaterial color="#1B212B" />
                </mesh>
            ))}
            {yearMarks.map(({ year, at }) => (
                <mesh key={year} position={[at * WIDTH - WIDTH / 2, 0, 0]}>
                    <boxGeometry args={[0.012, 0.012, tracks.length * LANE + 0.3]} />
                    <meshBasicMaterial color="#333C4B" />
                </mesh>
            ))}
            {clips.map((clip) => (
                <Block key={clip.role.id} clip={clip} on={month >= clip.from && month < clip.to} />
            ))}
            <group ref={playhead} position={[xAt(month + 0.5), 0, 0]}>
                <mesh position={[0, 0.45, 0]}>
                    <boxGeometry args={[0.025, 0.025, tracks.length * LANE + 0.5]} />
                    <meshBasicMaterial color="#4DA3F0" />
                </mesh>
                <mesh position={[0, 0.45, -(tracks.length * LANE + 0.5) / 2]} rotation={[Math.PI, 0, 0]}>
                    <coneGeometry args={[0.13, 0.26, 3]} />
                    <meshBasicMaterial color="#4DA3F0" />
                </mesh>
            </group>
            {/* Invisible surface that turns pointer movement into scrubbing. */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]} onPointerDown={scrub} onPointerMove={scrub}>
                <planeGeometry args={[WIDTH, tracks.length * LANE + 0.6]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
        </group>
    );
}

export default function TimelineScene({ active, ...props }: Props) {
    return (
        <Canvas
            dpr={[1, 2]}
            frameloop={active ? "always" : "never"}
            camera={{ fov: 35 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            className="cursor-ew-resize"
        >
            <Camera />
            <ambientLight intensity={1.4} />
            <directionalLight position={[3, 6, 4]} intensity={1.8} />
            <Stage {...props} />
        </Canvas>
    );
}
