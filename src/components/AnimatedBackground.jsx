import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#89004f', '#c33b80', '#ff69b4', '#ffa8d9', '#ffe0ff']

function Particle() {
  const [rnd] = useState(() => ({
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10,
    driftX: (Math.random() - 0.5) * 60,
    driftY: (Math.random() - 0.5) * 60,
    opacity: 0.15 + Math.random() * 0.25,
  }))

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: rnd.size,
        height: rnd.size,
        left: `${rnd.x}%`,
        top: `${rnd.y}%`,
        backgroundColor: rnd.color,
        opacity: rnd.opacity,
      }}
      animate={{
        x: [0, rnd.driftX, -rnd.driftX * 0.5, rnd.driftX * 0.7, 0],
        y: [0, rnd.driftY, -rnd.driftY * 0.3, rnd.driftY * 0.8, 0],
        scale: [1, 1.2, 0.9, 1.1, 1],
        opacity: [0.2, 0.4, 0.2, 0.35, 0.2],
      }}
      transition={{
        duration: rnd.duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: rnd.delay,
      }}
    />
  )
}

function FloatingShape({ className, color }) {
  const [rnd] = useState(() => 25 + Math.random() * 15)

  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${color}40, ${color}10)`,
      }}
      animate={{
        y: [0, -20, 10, -15, 0],
        x: [0, 15, -10, 5, 0],
        rotate: [0, 5, -3, 8, 0],
        scale: [1, 1.05, 0.97, 1.03, 1],
      }}
      transition={{
        duration: rnd,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

function NeuralLine() {
  const [rnd] = useState(() => ({
    x1: Math.random() * 100,
    y1: Math.random() * 100,
    x2: Math.random() * 100,
    y2: Math.random() * 100,
    opacity: Math.random() * 0.08 + 0.03,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
  }))

  return (
    <motion.svg
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    >
      <motion.line
        x1={`${rnd.x1}%`}
        y1={`${rnd.y1}%`}
        x2={`${rnd.x2}%`}
        y2={`${rnd.y2}%`}
        stroke="#c33b80"
        strokeWidth="0.5"
        strokeOpacity={rnd.opacity}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 1, 1, 0],
          opacity: [0, rnd.opacity, rnd.opacity, 0],
        }}
        transition={{
          duration: rnd.duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: rnd.delay,
        }}
      />
    </motion.svg>
  )
}

function BrainShape() {
  return (
    <motion.div
      className="absolute"
      style={{
        width: 280,
        height: 280,
        borderRadius: '40% 60% 60% 40% / 50% 40% 60% 50%',
        background: 'radial-gradient(circle at 40% 40%, #ffa8d910, #89004f08)',
        border: '1px solid #ffa8d920',
        filter: 'blur(60px)',
      }}
      animate={{
        y: [0, -30, 15, -20, 0],
        x: [0, 20, -15, 10, 0],
        rotate: [0, 8, -5, 10, 0],
        scale: [1, 1.08, 0.95, 1.05, 1],
        borderRadius: [
          '40% 60% 60% 40% / 50% 40% 60% 50%',
          '45% 55% 50% 50% / 45% 55% 45% 55%',
          '35% 65% 55% 45% / 55% 45% 55% 45%',
          '50% 50% 60% 40% / 40% 60% 40% 60%',
          '40% 60% 60% 40% / 50% 40% 60% 50%',
        ],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export default function AnimatedBackground() {
  const particles = useMemo(
    () => Array.from({ length: 40 }, (_, i) => <Particle key={`p-${i}`} />),
    []
  )
  const neuralLines = useMemo(
    () => Array.from({ length: 8 }, (_, i) => <NeuralLine key={`nl-${i}`} />),
    []
  )

  return (
    <div className="absolute inset-0 overflow-hidden">
      <BrainShape />
      <FloatingShape
        className="top-[10%] right-[15%] w-72 h-72"
        color="#ff69b4"
      />
      <FloatingShape
        className="bottom-[20%] left-[10%] w-96 h-96"
        color="#c33b80"
      />
      <FloatingShape
        className="top-[40%] left-[50%] w-48 h-48"
        color="#89004f"
      />
      {neuralLines}
      {particles}
    </div>
  )
}
