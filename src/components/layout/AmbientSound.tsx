"use client"

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export function AmbientSound() {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [isPlaying, setIsPlaying] = useState(false)

    const toggleSound = () => {
        if (!audioRef.current) return

        if (isPlaying) {
            audioRef.current.pause()
        } else {
            audioRef.current.play().catch(e => console.log("Audio play failed:", e))
        }
        setIsPlaying(!isPlaying)
    }

    // Auto-play attempt on mount (often blocked by browsers until interaction)
    useEffect(() => {
        const playAudio = async () => {
            if (audioRef.current) {
                try {
                    audioRef.current.volume = 0.2
                    await audioRef.current.play()
                    setIsPlaying(true)
                } catch (err) {
                    // Autoplay was prevented
                    console.log("Autoplay prevented")
                }
            }
        }
        document.addEventListener('click', playAudio, { once: true })
        return () => document.removeEventListener('click', playAudio)
    }, [])

    return (
        <div className="fixed bottom-8 right-8 z-50 pointer-events-auto">
            <button
                onClick={toggleSound}
                className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-all border border-white/10"
            >
                {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <audio ref={audioRef} loop src="/ambience.mp3" />
        </div>
    )
}
