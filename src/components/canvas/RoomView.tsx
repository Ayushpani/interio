"use client"

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Hotspot } from '../ui/Hotspot'
import type { RoomId } from '@/src/store/store'

interface Product {
    id: string
    name: string
    x: number
    y: number
}

interface Portal {
    targetRoom: RoomId
    label: string
    x: number
    y: number
}

interface RoomViewProps {
    imageSrc: string
    products: Product[]
    portals: Portal[]
    onProductClick: (id: string) => void
    onPortalClick: (roomId: RoomId) => void
}

export function RoomView({ imageSrc, products, portals, onProductClick, onPortalClick }: RoomViewProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [constraints, setConstraints] = useState({ left: 0, right: 0, top: 0, bottom: 0 })

    // Mouse parallax 
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const parallaxX = useSpring(mouseX, { stiffness: 50, damping: 30 })
    const parallaxY = useSpring(mouseY, { stiffness: 50, damping: 30 })

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!containerRef.current) return
        const { clientWidth, clientHeight } = containerRef.current
        // Normalize to -1..1 range, then scale for subtle effect
        const nx = (e.clientX / clientWidth - 0.5) * -15
        const ny = (e.clientY / clientHeight - 0.5) * -8
        mouseX.set(nx)
        mouseY.set(ny)
    }, [mouseX, mouseY])

    // Drag constraints
    useEffect(() => {
        const updateConstraints = () => {
            if (!containerRef.current) return
            const { clientWidth, clientHeight } = containerRef.current
            const imageWidth = clientHeight * (16 / 9) * 1.5

            setConstraints({
                left: -(imageWidth - clientWidth),
                right: 0,
                top: 0,
                bottom: 0,
            })
        }

        updateConstraints()
        window.addEventListener('resize', updateConstraints)
        return () => window.removeEventListener('resize', updateConstraints)
    }, [])

    return (
        <div
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden bg-black"
            onMouseMove={handleMouseMove}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={imageSrc}
                    initial={{ opacity: 0, scale: 1.1, filter: "blur(12px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full"
                >
                    <motion.div
                        drag="x"
                        dragConstraints={constraints}
                        dragElastic={0.05}
                        dragTransition={{ bounceStiffness: 100, bounceDamping: 20 }}
                        whileDrag={{ cursor: 'grabbing' }}
                        className="relative h-full flex items-center"
                        style={{ cursor: 'grab', minWidth: '150%' }}
                    >
                        {/* Background Image with Parallax */}
                        <motion.div
                            className="absolute inset-0 bg-cover bg-center pointer-events-none will-change-transform"
                            style={{
                                backgroundImage: `url(${imageSrc})`,
                                x: parallaxX,
                                y: parallaxY,
                                scale: 1.05, // Slight overscale to prevent gap edges
                            }}
                        />

                        <motion.img
                            src={imageSrc}
                            alt="Room Background"
                            className="h-full w-auto max-w-none object-cover pointer-events-none select-none opacity-0"
                            draggable={false}
                            style={{
                                x: parallaxX,
                                y: parallaxY,
                            }}
                        />

                        {/* Interactive Layer */}
                        <div className="absolute inset-0 z-10">
                            {products.map((p) => (
                                <Hotspot
                                    key={p.id}
                                    x={p.x}
                                    y={p.y}
                                    type="product"
                                    label={p.name}
                                    onClick={() => onProductClick(p.id)}
                                />
                            ))}

                            {portals.map((p, i) => (
                                <Hotspot
                                    key={`portal-${i}`}
                                    x={p.x}
                                    y={p.y}
                                    type="portal"
                                    label={p.label}
                                    onClick={() => onPortalClick(p.targetRoom)}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Drag Hint - fades out after a few seconds */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: [0, 0.6, 0.6, 0], y: [20, 0, 0, -10] }}
                transition={{ duration: 5, times: [0, 0.2, 0.8, 1], delay: 2 }}
                className="absolute bottom-14 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-[0.3em] uppercase pointer-events-none z-30 flex items-center gap-2"
            >
                <motion.span
                    animate={{ x: [-3, 3, -3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    ←
                </motion.span>
                Drag to Explore
                <motion.span
                    animate={{ x: [3, -3, 3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    →
                </motion.span>
            </motion.div>
        </div>
    )
}
