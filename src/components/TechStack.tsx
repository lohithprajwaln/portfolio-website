import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import { coreStack } from "./techStackData";

const BASE = import.meta.env.BASE_URL;
const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  `${BASE}images/react2.webp`,
  `${BASE}images/next2.webp`,
  `${BASE}images/node2.webp`,
  `${BASE}images/express.webp`,
  `${BASE}images/mongo.webp`,
  `${BASE}images/mysql.webp`,
  `${BASE}images/typescript.webp`,
  `${BASE}images/javascript.webp`,
];
const textures = imageUrls.map((url) => textureLoader.load(url));

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20);

const spheres = [...Array(24)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  materialIndex: Math.floor(Math.random() * imageUrls.length),
}));

type SphereProps = {
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshStandardMaterial;
  isActive: boolean;
};

function SphereGeo({
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const impulseVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    const clampedDelta = Math.min(0.1, delta);
    const pos = api.current.translation();
    impulseVec.set(pos.x, pos.y, pos.z).normalize();
    impulseVec.set(
      impulseVec.x * -50 * clampedDelta * scale,
      impulseVec.y * -150 * clampedDelta * scale,
      impulseVec.z * -50 * clampedDelta * scale
    );

    api.current.applyImpulse(impulseVec, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  isActive: boolean;
};

function Pointer({ isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const vec = useMemo(() => new THREE.Vector3(), []);
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    targetVec.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    vec.lerp(targetVec, 0.2);
    ref.current.setNextKinematicTranslation(vec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => setIsActive(true),
      onEnterBack: () => setIsActive(true),
      onLeave: () => setIsActive(false),
      onLeaveBack: () => setIsActive(false),
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, []);
  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshStandardMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.45,
          roughness: 0.85,
        })
    );
  }, []);

  return (
    <div className="techstack" ref={containerRef}>
      <div className="techstack-header">
        <h2>My Techstack</h2>
        <div className="techstack-tags" aria-label="Core Tech Stack">
          {coreStack.map((skill) => (
            <span key={skill} className="techstack-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <Canvas
        dpr={[1, 1.25]}
        frameloop={isActive ? "always" : "demand"}
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={0.9} color="#ffe6db" />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="#ffaa80"
        />
        <directionalLight
          position={[0, 5, -4]}
          intensity={2.2}
          color="#ff5e2b"
        />
        <Physics gravity={[0, 0, 0]} paused={!isActive}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              scale={props.scale}
              material={materials[props.materialIndex]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files={`${BASE}models/char_enviorment.hdr`}
          environmentIntensity={0.22}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false} multisampling={0}>
          <N8AO
            halfRes
            quality="performance"
            aoSamples={6}
            denoiseSamples={2}
            color="#2e0600"
            aoRadius={2}
            intensity={1.15}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
