import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, Text3D, Center } from '@react-three/drei';
import { Suspense } from 'react';

// 3D Logo Model - Golden Crown/Emblem
function LogoModel() {
  return (
    <group>
      {/* Central Crown */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group>
          {/* Crown Base */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[1.2, 1.5, 0.3, 6]} />
            <meshStandardMaterial
              color="#DAA520"
              metalness={0.9}
              roughness={0.1}
              emissive="#DAA520"
              emissiveIntensity={0.3}
            />
          </mesh>

          {/* Crown Points */}
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const angle = (index * Math.PI * 2) / 6;
            const x = Math.cos(angle) * 1.3;
            const z = Math.sin(angle) * 1.3;

            return (
              <mesh
                key={index}
                position={[x, 0.5, z]}
                rotation={[0, angle, 0]}
              >
                <coneGeometry args={[0.3, 0.8, 4]} />
                <meshStandardMaterial
                  color="#FFD700"
                  metalness={0.9}
                  roughness={0.1}
                  emissive="#FFD700"
                  emissiveIntensity={0.2}
                />
              </mesh>
            );
          })}

          {/* Central Jewel */}
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.4, 32, 32]} />
            <meshStandardMaterial
              color="#FF6B6B"
              metalness={0.3}
              roughness={0.1}
              emissive="#FF4444"
              emissiveIntensity={0.5}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Decorative Rings */}
          <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.8, 0.1, 16, 50]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.9}
              roughness={0.2}
              emissive="#DAA520"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Inner Decorative Spheres */}
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const angle = (index * Math.PI * 2) / 6 + Math.PI / 6;
            const x = Math.cos(angle) * 0.8;
            const z = Math.sin(angle) * 0.8;

            return (
              <mesh
                key={`sphere-${index}`}
                position={[x, 0, z]}
              >
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial
                  color="#FF6B6B"
                  metalness={0.5}
                  roughness={0.2}
                  emissive="#FF4444"
                  emissiveIntensity={0.3}
                />
              </mesh>
            );
          })}

          {/* Bottom Plate */}
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[1.6, 1.8, 0.2, 32]} />
            <meshStandardMaterial
              color="#B8860B"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function LoadingPlaceholder() {
  return null;
}

export default function Logo3D({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas shadows>
        <Suspense fallback={<LoadingPlaceholder />}>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={2}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2}
          />

          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.3}
            penumbra={1}
            intensity={1.5}
            castShadow
            color="#FFD700"
          />
          <spotLight
            position={[-10, 10, -10]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#DAA520"
          />
          <pointLight position={[0, 10, 0]} intensity={1} color="#FFD700" />
          <pointLight position={[0, -5, 0]} intensity={0.5} color="#B8860B" />

          {/* 3D Logo Model */}
          <LogoModel />

          {/* Environment for reflections */}
          <Environment preset="sunset" />
        </Suspense>
      </Canvas>
    </div>
  );
}
