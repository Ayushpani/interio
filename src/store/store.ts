import { create } from 'zustand'

export type RoomId = 'exterior' | 'living_room' | 'bedroom' | 'backyard'

interface AppState {
    currentRoom: RoomId
    cart: string[]
    isNavigating: boolean
    selectedProductId: string | null
    setCurrentRoom: (roomId: RoomId) => void
    addToCart: (productId: string) => void
    removeFromCart: (index: number) => void
    clearCart: () => void
    setNavigating: (isNavigating: boolean) => void
    setSelectedProduct: (productId: string | null) => void
}

export const useStore = create<AppState>((set) => ({
    currentRoom: 'exterior',
    cart: [],
    isNavigating: false,
    selectedProductId: null,
    setCurrentRoom: (roomId) => set({ currentRoom: roomId }),
    addToCart: (productId) => set((state) => ({ cart: [...state.cart, productId] })),
    removeFromCart: (index) => set((state) => ({
        cart: state.cart.filter((_, i) => i !== index)
    })),
    clearCart: () => set({ cart: [] }),
    setNavigating: (isNavigating) => set({ isNavigating }),
    setSelectedProduct: (productId) => set({ selectedProductId: productId }),
}))
