'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function GraduationCap() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} scale={0.8}>
      {/* Cap base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 0.15, 1]} />
        <meshStandardMaterial color="#1C2F57" metalness={0.3} roughness={0.4} />
      </mesh>
      {/* Cap top */}
      <mesh position={[0, 0.4, -0.1]}>
        <boxGeometry args={[1.3, 0.5, 1.1]} />
        <meshStandardMaterial color="#0A1A33" metalness={0.3} roughness={0.4} />
      </mesh>
      {/* Tassel */}
      <mesh position={[0.5, 0.2, 0.4]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Tassel end */}
      <mesh position={[0.7, -0.2, 0.5]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const count = 50;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (mesh.current) {
      for (let i = 0; i < count; i++) {
        const t = state.clock.elapsedTime * 0.2 + i;
        dummy.position.set(
          Math.sin(t) * 3,
          Math.cos(t * 0.7) * 2,
          Math.sin(t * 0.5) * 3
        );
        dummy.scale.setScalar(0.02 + Math.sin(t * 2) * 0.01);
        dummy.updateMatrix();
        mesh.current.setMatrixAt(i, dummy.matrix);
      }
      mesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#E7B7C6" emissive="#E7B7C6" emissiveIntensity={0.5} />
      </instancedMesh>
      <pointLight ref={lightRef} position={[0, 0, 0]} color="#E7B7C6" intensity={2} />
    </>
  );
}

function Scene3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-5, -5, -5]} color="#E7B7C6" intensity={0.5} />

      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <GraduationCap />
      </Float>

      {!isMobile && <ParticleField />}

      <Sparkles
        count={isMobile ? 30 : 100}
        size={isMobile ? 2 : 4}
        speed={0.3}
        color="#E7B7C6"
        scale={[8, 8, 8]}
      />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(28, 47, 87, 0.4) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <motion.div
        style={{ y, opacity, position: 'relative', zIndex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto' }}
      >
        {/* 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ height: '350px', marginBottom: '2rem' }}
        >
          <Scene3D />
        </motion.div>

        {/* Name and Title */}
        <div style={{ textAlign: 'center', padding: '0 20px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--color-dusty-blue)',
              marginBottom: '16px'
            }}>
              You are cordially invited to
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              fontWeight: 400,
              color: 'var(--color-blush-light)',
              marginBottom: '8px',
              lineHeight: 1.1
            }}
          >
            Dr. Leen <span className="foil-text">Zraiqat</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{ margin: '20px 0' }}
          >
            <div className="divider">
              <div className="divider-line" />
              <div className="divider-diamond" />
              <div className="divider-line" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
              fontStyle: 'italic',
              color: 'var(--color-blush)',
              marginBottom: '8px'
            }}
          >
            Doctor of Dental Surgery
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              color: 'var(--color-dusty-blue)',
              letterSpacing: '0.1em'
            }}
          >
            Graduation Celebration
          </motion.p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-dusty-blue)'
          }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              width: '24px',
              height: '40px',
              border: '1px solid var(--color-dusty-blue)',
              borderRadius: '12px',
              position: 'relative'
            }}
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                width: '4px',
                height: '8px',
                background: 'var(--color-blush)',
                borderRadius: '2px',
                position: 'absolute',
                top: '6px',
                left: '50%',
                transform: 'translateX(-50%)'
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}