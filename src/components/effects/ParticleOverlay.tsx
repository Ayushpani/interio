"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Particle {
    id: number
    x: number
    y: number
    size: number
    duration: number
    delay: number
    opacity: number
    drift: number
}

// Floating ambient particles for atmosphere
export function ParticleOverlay() {
    const [particles, setParticles] = useState<Particle[]>([])

    // Generate particles ONLY on the client to avoid hydration mismatch
    useEffect(() => {
        setParticles(
            Array.from({ length: 30 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 3 + 1,
                duration: Math.random() * 20 + 15,
                delay: Math.random() * 10,
                opacity: Math.random() * 0.3 + 0.05,
                drift: Math.random() * 40 - 20,
            }))
        )
    }, [])

    if (particles.length === 0) return null

    return (
        <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-white"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                    }}
                    animate={{
                        y: [0, -200, -400],
                        x: [0, p.drift],
                        opacity: [0, p.opacity, 0],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: 'linear',
                    }}
                />
            ))}
        </div>
    )
}
