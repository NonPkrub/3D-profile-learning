import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";
import { Room } from "./Optimized-room";
import { CSM } from "./Chainsaw_man";
import { Tanjiro } from "./Tanjiro"
import { Sharks } from "./Base_basic_shaded";
import HeroLights from "./HeroLights";
import Particles from "./Particles";

const HeroExperience = () => {
  const isTablet = useMediaQuery({ query: "(min-width: 1024px)" });
  const isMobile = useMediaQuery({ query: "(min-width: 768px)" });
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      <ambientLight intensity={0.2} color="#1a1a40" />
      <directionalLight position={[5, 5, 5]} intensity={5} />

      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <HeroLights />
      <Particles count={100} />
      <group
      // scale={isMobile?4:3} 
      scale={5} 
      position={[0,-3.5,0]}
      rotation={[0,-Math.PI/4,0]}
      >
        {/* <Room /> */}
        {/* <CSM/> */}
        {/* <Tanjiro/> */}
        <Sharks />
      </group>
    </Canvas>
  );
};

export default HeroExperience;
