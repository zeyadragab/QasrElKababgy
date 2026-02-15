import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

// Simple 3D food representation using geometric shapes
function FoodModel({ category }) {
  // Different shapes based on food category
  const renderFood = () => {
    switch (category) {
      case 'kebabs':
        // Cylinder for kebab
        return (
          <group>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.3, 0.3, 2, 32]} />
              <meshStandardMaterial color="#8B4513" roughness={0.5} metalness={0.2} />
            </mesh>
            <mesh position={[0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.25, 0.25, 1.5, 32]} />
              <meshStandardMaterial color="#A0522D" roughness={0.4} metalness={0.1} />
            </mesh>
          </group>
        );
      case 'grills':
        // Box for grilled items
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.5, 0.4, 1]} />
              <meshStandardMaterial color="#CD853F" roughness={0.6} metalness={0.1} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[1.3, 0.2, 0.8]} />
              <meshStandardMaterial color="#8B4513" roughness={0.5} metalness={0.1} />
            </mesh>
          </group>
        );
      case 'appetizers':
        // Sphere for appetizers
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.6, 32, 32]} />
              <meshStandardMaterial color="#DEB887" roughness={0.4} metalness={0.2} />
            </mesh>
            <mesh position={[0.5, 0.2, 0]}>
              <sphereGeometry args={[0.4, 32, 32]} />
              <meshStandardMaterial color="#F4A460" roughness={0.4} metalness={0.2} />
            </mesh>
          </group>
        );
      case 'sandwiches':
        // Layered boxes for sandwich
        return (
          <group>
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[1.2, 0.2, 0.8]} />
              <meshStandardMaterial color="#DEB887" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.1, 0.3, 0.75]} />
              <meshStandardMaterial color="#8B4513" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[1.2, 0.2, 0.8]} />
              <meshStandardMaterial color="#D2691E" roughness={0.7} />
            </mesh>
          </group>
        );
      default:
        // Default torus for other items
        return (
          <mesh>
            <torusGeometry args={[0.7, 0.3, 16, 100]} />
            <meshStandardMaterial color="#CD853F" roughness={0.5} metalness={0.3} />
          </mesh>
        );
    }
  };

  return (
    <group>
      {renderFood()}
      {/* Plate/Base */}
      <mesh position={[0, -0.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.1, 64]} />
        <meshStandardMaterial color="#F5F5DC" roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  );
}

function LoadingPlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-gray-400 animate-pulse">Loading 3D Model...</div>
    </div>
  );
}

export default function FoodModel3D({ category = 'default', className = '' }) {
  const { t } = useTranslation();

  return (
    <div className={`relative ${className}`}>
      <Canvas shadows>
        <Suspense fallback={<LoadingPlaceholder />}>
          <PerspectiveCamera makeDefault position={[0, 2, 5]} />
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={8}
            autoRotate
            autoRotateSpeed={2}
          />

          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />

          {/* Food Model */}
          <FoodModel category={category} />

          {/* Environment for reflections */}
          <Environment preset="sunset" />
        </Suspense>
      </Canvas>

      {/* Instructions */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <p className="text-xs text-gray-500 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
          {t('language') === 'ar' ? 'اسحب للتدوير • اسحب بإصبعين للتكبير' : 'Drag to rotate • Pinch to zoom'}
        </p>
      </div>
    </div>
  );
}
