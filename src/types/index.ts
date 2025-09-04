export type Product = {
    id: number
    name: string
    price: number
    description: string
    images: string[]
    category: 'anillos' | 'aretes' | 'collares'
    stock: number
    featured?: boolean
}

export type CartItem = {
    id: number
    name: string
    price: number
    image: string
    quantity: number
}
