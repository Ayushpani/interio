"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '@/src/store/store'
import { WORLD_DATA } from '@/src/data/world'

// Helper to flatten products from all rooms
const allProducts = Object.values(WORLD_DATA).flatMap(room => room.products)

interface CartDrawerProps {
    isOpen: boolean
    onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    // FIX: Use individual selectors to avoid creating new object references
    const cart = useStore((s) => s.cart)
    const removeFromCart = useStore((s) => s.removeFromCart)
    const clearCart = useStore((s) => s.clearCart)

    const cartItems = cart.map(id => allProducts.find(p => p.id === id)).filter(Boolean)

    // Calculate Total
    const total = cartItems.reduce((acc, item) => {
        const price = parseFloat(item!.price.replace(/[^0-9.-]+/g, ""))
        return acc + price
    }, 0)

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-black/80 backdrop-blur-xl border-l border-white/10 z-[70] flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h2 className="text-white text-xl font-light tracking-widest uppercase flex items-center gap-3">
                                <ShoppingBag size={18} />
                                Your Collection
                                {cart.length > 0 && (
                                    <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full">{cart.length}</span>
                                )}
                            </h2>
                            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-white/30 space-y-4">
                                    <ShoppingBag size={48} strokeWidth={1} />
                                    <p className="tracking-widest text-sm uppercase">Your cart is empty</p>
                                    <p className="text-xs text-white/20">Click on product hotspots to add items</p>
                                </div>
                            ) : (
                                cartItems.map((item, idx) => (
                                    <motion.div
                                        key={`${item!.id}-${idx}`}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex gap-4 items-center bg-white/5 p-4 rounded-lg border border-white/5 group hover:bg-white/10 transition-colors"
                                    >
                                        <div className="w-16 h-16 bg-white/10 rounded-lg flex-shrink-0 overflow-hidden">
                                            <img src={item!.img} alt={item!.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-white font-medium text-sm truncate">{item!.name}</h3>
                                            <p className="text-white/60 text-xs mt-1">{item!.price}</p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(idx)}
                                            className="text-white/20 hover:text-red-400 transition-colors p-1"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cartItems.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-black/40 space-y-4">
                                <div className="flex justify-between items-end text-white">
                                    <span className="text-sm opacity-60 tracking-widest uppercase">Total Estimate</span>
                                    <span className="text-2xl font-bold">${total.toLocaleString()}</span>
                                </div>
                                <button className="w-full py-4 bg-white text-black font-bold tracking-[0.2em] uppercase text-xs hover:bg-gray-200 transition-colors rounded-lg">
                                    Request Quote
                                </button>
                                <button
                                    onClick={clearCart}
                                    className="w-full py-2 text-white/30 hover:text-white/60 text-xs tracking-widest uppercase transition-colors"
                                >
                                    Clear All
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
