"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Map, Home, Armchair, BedDouble, Trees, X } from 'lucide-react'
import { useStore, RoomId } from '@/src/store/store'

interface NavMenuProps {
    isOpen: boolean
    onClose: () => void
}

const ROOM_ICONS = {
    exterior: Home,
    living_room: Armchair,
    bedroom: BedDouble,
    backyard: Trees
}

export function NavMenu({ isOpen, onClose }: NavMenuProps) {
    const { setCurrentRoom, currentRoom } = useStore()

    const rooms: { id: RoomId; label: string }[] = [
        { id: 'exterior', label: 'The Residence' },
        { id: 'living_room', label: 'Living Room' },
        { id: 'bedroom', label: 'Master Suite' },
        { id: 'backyard', label: 'Zen Garden' }
    ]

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                    />

                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed left-0 top-0 h-full w-full max-w-xs bg-black/90 backdrop-blur-xl border-r border-white/10 z-[70] p-8 flex flex-col shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <h2 className="text-white text-xs font-bold tracking-[0.3em] uppercase opacity-50">Navigation</h2>
                            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {rooms.map((room) => {
                                const Icon = ROOM_ICONS[room.id]
                                const isActive = currentRoom === room.id

                                return (
                                    <button
                                        key={room.id}
                                        onClick={() => {
                                            setCurrentRoom(room.id)
                                            onClose()
                                        }}
                                        className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all duration-300 group
                                            ${isActive ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'}
                                        `}
                                    >
                                        <div className={`p-2 rounded-full ${isActive ? 'bg-white text-black' : 'bg-white/10 text-white group-hover:bg-white/20'}`}>
                                            <Icon size={16} />
                                        </div>
                                        <span className={`text-sm uppercase tracking-widest ${isActive ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                                            {room.label}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>

                        <div className="mt-auto">
                            <p className="text-white/20 text-xs text-center tracking-widest uppercase">Interior.Scapes v2.0</p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
