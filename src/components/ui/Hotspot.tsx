"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface HotspotProps {
    x: number
    y: number
    type: 'product' | 'portal'
    label?: string
    onClick: () => void
}

export function Hotspot({ x, y, type, label, onClick }: HotspotProps) {
    const [isHovered, setIsHovered] = useState(false)
    const isPortal = type === 'portal'

    return (
        <motion.button
            className="absolute cursor-pointer z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                y: isPortal ? [0, -10, 0] : 0
            }}
            transition={isPortal ? {
                y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                default: { duration: 0.5 }
            } : {}}
            whileHover={{ scale: 1.1 }}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative flex items-center justify-center">

                {isPortal ? (
                    // --- PORTAL STYLE (High Contrast) ---
                    <div className={`
                flex items-center justify-center w-14 h-14 rounded-full 
                bg-black/60 backdrop-blur-md border border-white/50 shadow-[0_0_20px_rgba(0,0,0,0.5)]
                transition-all duration-300 group
                ${isHovered ? 'bg-white text-black scale-110' : 'text-white'}
            `}>
                        <ArrowRight className="w-6 h-6" />
                    </div>
                ) : (
                    // --- PRODUCT STYLE (Visible Dot) ---
                    <>
                        {/* Ring Animation */}
                        <motion.div
                            className="absolute rounded-full border-2 border-white/60 w-12 h-12 shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        />

                        {/* Center Dot */}
                        <div className={`
                    relative flex items-center justify-center w-5 h-5 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors duration-300
                    ${isHovered ? 'bg-white scale-125' : 'bg-white border-2 border-black/20'}
                `}>
                        </div>
                    </>
                )}

                {/* Label Tooltip */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            className="absolute left-8 ml-4 pointer-events-none z-30"
                            initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: -5, filter: 'blur(4px)' }}
                        >
                            <div className="bg-black/90 text-white text-xs font-bold tracking-widest px-4 py-2 rounded-full border border-white/20 shadow-2xl flex items-center gap-2 whitespace-nowrap">
                                {label}
                                {isPortal && <ArrowRight size={10} />}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.button>
    )
}
