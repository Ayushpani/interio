import type { RoomId } from '../store/store'

export interface RoomData {
    id: RoomId
    name: string
    type: 'exterior' | 'interior'
    image: string
    products: { id: string; name: string; x: number; y: number; img: string; price: string; description: string }[]
    portals: { targetRoom: RoomId; label: string; x: number; y: number }[]
}

export const WORLD_DATA: Record<RoomId, RoomData> = {
    exterior: {
        id: 'exterior',
        name: 'The Residence',
        type: 'exterior',
        // Luxury Mansion Exterior (Dusk/Night) - High Res
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=3840&auto=format&fit=crop',
        products: [],
        portals: [
            { targetRoom: 'living_room', label: 'Enter Living Room', x: 45, y: 65 },
            { targetRoom: 'backyard', label: 'Go to Garden', x: 80, y: 75 },
            { targetRoom: 'bedroom', label: 'Master Suite (Upstairs)', x: 20, y: 35 },
        ],
    },
    living_room: {
        id: 'living_room',
        name: 'Main Lounge',
        type: 'interior',
        // Wide Living Room - High Res
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=3840&auto=format&fit=crop',
        products: [
            {
                id: 'sofa',
                name: 'Cloud Sofa',
                x: 45,
                y: 60,
                price: '$4,200',
                img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
                description: 'Italian leather sectional with deep seating and plush cushions.'
            },
            {
                id: 'lamp',
                name: 'Arco Lamp',
                x: 75,
                y: 45,
                price: '$1,850',
                img: 'https://images.unsplash.com/photo-1513506003013-1b6a515ce9d5?q=80&w=800&auto=format&fit=crop',
                description: 'Iconic mid-century modern floor lamp with marble base.'
            },
        ],
        portals: [
            { targetRoom: 'exterior', label: 'Exit to Driveway', x: 5, y: 50 },
            { targetRoom: 'backyard', label: 'Step Outside', x: 90, y: 60 },
            { targetRoom: 'bedroom', label: 'Upstairs', x: 15, y: 20 },
        ],
    },
    bedroom: {
        id: 'bedroom',
        name: 'Master Suite',
        type: 'interior',
        // Bedroom with view - High Res
        image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=3840&auto=format&fit=crop',
        products: [
            {
                id: 'bed',
                name: 'Silk King Bed',
                x: 50,
                y: 60,
                price: '$5,500',
                img: 'https://images.unsplash.com/photo-1505693416388-b0346ef00932?q=80&w=800&auto=format&fit=crop',
                description: 'Hand-crafted king bed with 100% mulberry silk bedding.'
            },
            {
                id: 'chair',
                name: 'Lounge Chair',
                x: 75,
                y: 70,
                price: '$2,100',
                img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=800&auto=format&fit=crop',
                description: 'Velvet accent chair with gold legs.'
            },
        ],
        portals: [
            { targetRoom: 'living_room', label: 'Downstairs', x: 10, y: 70 },
            { targetRoom: 'exterior', label: 'Balcony View', x: 90, y: 40 },
        ],
    },
    backyard: {
        id: 'backyard',
        name: 'Zen Garden',
        type: 'interior',
        // Luxury Pool/Garden - High Res
        image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=3840&auto=format&fit=crop',
        products: [
            {
                id: 'firepit',
                name: 'Concrete Fire Pit',
                x: 50,
                y: 75,
                price: '$3,800',
                img: 'https://images.unsplash.com/photo-1623653139049-5f2c14c33f2d?q=80&w=800&auto=format&fit=crop',
                description: 'Minimalist concrete fire pit with automated ignition.'
            },
            {
                id: 'lounger',
                name: 'Poolside Lounger',
                x: 30,
                y: 65,
                price: '$1,200',
                img: 'https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?q=80&w=800&auto=format&fit=crop',
                description: 'Teak wood lounger with weather-resistant cushions.'
            },
        ],
        portals: [
            { targetRoom: 'living_room', label: 'Back Inside', x: 10, y: 50 },
            { targetRoom: 'exterior', label: 'Side Gate', x: 90, y: 60 },
        ],
    },
}
