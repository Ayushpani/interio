"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/src/store/store'
import { WORLD_DATA } from '@/src/data/world'
import { useEffect, useState } from 'react'

// Shows a cinematic room name reveal when transitioning
export function TransitionOverlay() {
    const currentRoom = useStore((s) => s.currentRoom)
    const [show, setShow] = useState(false)
    const [roomName, setRoomName] = useState('')

    useEffect(() => {
        const data = WORLD_DATA[currentRoom]
        if (data) {
            setRoomName(data.name)
            setShow(true)
            const timer = setTimeout(() => setShow(false), 1200)
            return () => clearTimeout(timer)
        }
    }, [currentRoom])

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="fixed inset-0 z-[80] flex items-center justify-center pointer-events-none bg-black/70 backdrop-blur-sm"
                >
                    <div className="text-center">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: 60 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-[1px] bg-white/50 mx-auto mb-4"
                        />
                        <motion.h2
                            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-white text-3xl md:text-5xl font-extralight tracking-[0.3em] uppercase"
                        >
                            {roomName}
                        </motion.h2>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: 60 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="h-[1px] bg-white/50 mx-auto mt-4"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
