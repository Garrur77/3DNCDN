"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, useGLTF, Float } from "@react-three/drei"
import { Suspense, useRef } from "react"
import { motion } from "framer-motion"
import type { Group } from "three"

function Model() {
  const { scene } = useGLTF("/model.glb")
  const modelRef = useRef<Group>(null)

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        ref={modelRef}
        scale={[1.5, 1.5, 1.5]}
        onPointerOver={() => {
          if (modelRef.current) {
            modelRef.current.scale.set(1.55, 1.55, 1.55)
          }
        }}
        onPointerOut={() => {
          if (modelRef.current) {
            modelRef.current.scale.set(1.5, 1.5, 1.5)
          }
        }}
      >
        <primitive object={scene} />
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }} className="w-full h-full">
      {/* White background for the 3D canvas */}
      <color attach="background" args={["#ffffff"]} />
      <Suspense fallback={null}>
        {/* HDRI Environment Map - Replace /public/metallic.exr with actual file */}
        <Environment files="/metallic.exr" />

        {/* Additional lighting for realism */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

        <Model />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  )
}

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      {/* 3D Scene */}
      <div className="absolute inset-0">
        <Scene />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight"
          >
            Experience the
            <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Future
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Immerse yourself in cutting-edge technology with realistic 3D experiences that push the boundaries of web
            innovation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-semibold rounded-lg transition-all duration-300">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-900"
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-slate-900 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="w-1 h-3 bg-slate-900 rounded-full mt-2"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
