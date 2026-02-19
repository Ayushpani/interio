"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Custom cursor that adds a trailing glow effect
export function CustomCursor() {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            setPos({ x: e.clientX, y: e.clientY })
        }

        const handleOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (target.closest('button') || target.closest('a') || target.style.cursor === 'pointer') {
                setIsHovering(true)
            } else {
                setIsHovering(false)
            }
        }

        window.addEventListener('mousemove', handleMove)
        window.addEventListener('mouseover', handleOver)
        return () => {
            window.removeEventListener('mousemove', handleMove)
            window.removeEventListener('mouseover', handleOver)
        }
    }, [])

    return (
        <>
            {/* Main glow */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full mix-blend-screen"
                animate={{
                    x: pos.x - 75,
                    y: pos.y - 75,
                    scale: isHovering ? 1.5 : 1,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
                style={{
                    width: 150,
                    height: 150,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)',
                }}
            />
            {/* Tight dot */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998] w-1 h-1 rounded-full bg-white/30"
                animate={{
                    x: pos.x - 2,
                    y: pos.y - 2,
                }}
                transition={{ type: 'spring', damping: 40, stiffness: 300 }}
            />
        </>
    )
}
