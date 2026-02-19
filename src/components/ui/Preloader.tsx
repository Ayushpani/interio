"use client"

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        // Simulate loading time for aesthetic purposes
        const timer = setTimeout(() => {
            setIsVisible(false)
        }, 2500)
        return () => clearTimeout(timer)
    }, [])

    if (!isVisible) return null

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center pointer-events-none"
        >
            <div className="flex flex-col items-center gap-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-white text-4xl md:text-6xl font-hairline tracking-[0.3em] uppercase"
                >
                    Interior<span className="font-bold opacity-80">.Scapes</span>
                </motion.h1>

                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 100 }}
                    transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                    className="h-[1px] bg-white/50"
                />

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-white/40 text-xs tracking-[0.5em] uppercase"
                >
                    Loading Experience
                </motion.p>
            </div>
        </motion.div>
    )
}
