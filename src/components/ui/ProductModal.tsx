"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag } from 'lucide-react'
import { useStore } from '@/src/store/store'
import { WORLD_DATA } from '@/src/data/world'

export function ProductModal() {
    const { selectedProductId, setSelectedProduct, addToCart, currentRoom } = useStore()

    // Find product details
    const product = WORLD_DATA[currentRoom]?.products.find(p => p.id === selectedProductId)

    if (!selectedProductId || !product) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                onClick={() => setSelectedProduct(null)}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-md w-full shadow-2xl relative overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={() => setSelectedProduct(null)}
                        className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    {/* Content */}
                    <div className="flex flex-col gap-6">
                        <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black/20">
                            <img
                                src={product.img}
                                alt={product.name}
                                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        <div className="space-y-2 text-white">
                            <h2 className="text-2xl font-light tracking-wide">{product.name}</h2>
                            <p className="text-white/60 text-sm leading-relaxed">{product.description}</p>
                            <p className="text-xl font-bold mt-2">{product.price}</p>
                        </div>

                        <button
                            onClick={() => {
                                addToCart(product.id)
                                setSelectedProduct(null)
                            }}
                            className="w-full py-4 bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 rounded-lg"
                        >
                            <ShoppingBag size={16} />
                            Add to Cart
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}
