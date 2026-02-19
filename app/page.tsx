"use client"

import { useState } from 'react'
import { useStore } from '../src/store/store'
import { WORLD_DATA } from '../src/data/world'
import { RoomView } from '../src/components/canvas/RoomView'
import { ProductModal } from '../src/components/ui/ProductModal'
import { AmbientSound } from '../src/components/layout/AmbientSound'
import { Preloader } from '../src/components/ui/Preloader'
import { CartDrawer } from '../src/components/ui/CartDrawer'
import { NavMenu } from '../src/components/layout/NavMenu'
import { ParticleOverlay } from '../src/components/effects/ParticleOverlay'
import { TransitionOverlay } from '../src/components/effects/TransitionOverlay'
import { CustomCursor } from '../src/components/effects/CustomCursor'
import { ArrowLeft, ShoppingBag, Menu } from 'lucide-react'

export default function Home() {
  const { currentRoom, setCurrentRoom, cart, setSelectedProduct } = useStore()
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isNavOpen, setIsNavOpen] = useState(false)

  const roomData = WORLD_DATA[currentRoom]

  if (!roomData) return <div className="flex items-center justify-center h-screen bg-black text-white">Loading Experience...</div>

  return (
    <main className="relative min-h-screen bg-black overflow-hidden font-sans cursor-none">
      <Preloader />
      <CustomCursor />
      <TransitionOverlay />
      <ParticleOverlay />

      <RoomView
        imageSrc={roomData.image}
        products={roomData.products}
        portals={roomData.portals}
        onProductClick={(id) => {
          setSelectedProduct(id)
        }}
        onPortalClick={(targetRoom) => {
          setCurrentRoom(targetRoom)
        }}
      />

      <ProductModal />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <NavMenu isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* Visibility Gradients */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none z-40" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-40" />

      {/* Premium Header UI */}
      <header className="absolute top-0 left-0 w-full p-8 z-50 flex justify-between items-start pointer-events-none">

        {/* Brand / Nav Trigger */}
        <div className="pointer-events-auto flex items-start gap-4">
          <button
            onClick={() => setIsNavOpen(true)}
            className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:text-white hover:bg-white/20 transition-all border border-white/20 shadow-lg cursor-none"
          >
            <Menu size={20} />
          </button>

          <div className="hidden md:block">
            <h1 className="text-white text-3xl font-light tracking-[0.2em] uppercase drop-shadow-lg">
              Interior<span className="font-bold opacity-100">.Scapes</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-8 h-[1px] bg-white"></div>
              <p className="text-white text-xs tracking-widest uppercase">{roomData.name}</p>
            </div>
          </div>
        </div>

        {/* Navigation / Cart */}
        <div className="flex gap-4 pointer-events-auto">
          {currentRoom !== 'exterior' && (
            <button
              onClick={() => setCurrentRoom('exterior')}
              className="group flex items-center gap-2 text-white/90 hover:text-white transition-colors cursor-none"
            >
              <div className="p-2 border border-white/30 rounded-full group-hover:bg-white/10 transition-all bg-black/20 backdrop-blur-sm">
                <ArrowLeft size={16} />
              </div>
              <span className="text-xs uppercase tracking-widest hidden md:block drop-shadow-md">Return to View</span>
            </button>
          )}

          <button
            onClick={() => setIsCartOpen(true)}
            className="group relative p-3 border border-white/30 rounded-full hover:bg-white hover:text-black hover:border-white transition-all text-white bg-black/20 backdrop-blur-sm shadow-lg cursor-none"
          >
            <ShoppingBag size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black text-[10px] font-bold flex items-center justify-center rounded-full animate-bounce">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.2)_100%)] z-10" />

      <AmbientSound />
    </main>
  )
}
