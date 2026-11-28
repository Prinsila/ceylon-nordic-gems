export type Category = 'All gemstones' | 'Topaz' | 'Garnet' | 'Amethyst' | 'Tanzanite'

export type Product = {
  id: number
  name: string
  detail: string
  price: string
  category: Exclude<Category, 'All gemstones'>
  image: string
  badge?: string
}
