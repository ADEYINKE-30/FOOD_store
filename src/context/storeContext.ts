import { createContext } from 'react'
import type { HomeProduct } from '../data/homeData'

export interface CartLine {
  productId: string
  quantity: number
}

export interface DemoOrderItem {
  productId: string
  name: string
  unitPrice: number
  quantity: number
}

export const demoOrderStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const
export type DemoOrderStatus = (typeof demoOrderStatuses)[number]

export interface DemoOrder {
  id: string
  placedAt: string
  items: DemoOrderItem[]
  total: number
  status: DemoOrderStatus
}

export type DemoUserRole = 'customer' | 'admin'
export type DemoUserStatus = 'active' | 'disabled'

export interface DemoUser {
  id: string
  name: string
  email: string
  role: DemoUserRole
  status: DemoUserStatus
}

export interface DemoProfile {
  fullName: string
  email: string
  phone: string
  deliveryAddress: string
}

export interface StoreContextValue {
  products: HomeProduct[]
  productsLoading: boolean
  productsError: string
  adminToken: string | null
  setAdminToken: (token: string | null) => void
  cartItems: CartLine[]
  wishlistIds: string[]
  orders: DemoOrder[]
  cartCount: number
  addToCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  toggleWishlist: (productId: string) => void
  clearCart: () => void
  placeOrder: () => DemoOrder | null
  addProduct: (product: Omit<HomeProduct, 'id'>) => Promise<HomeProduct>
  updateProduct: (product: HomeProduct) => Promise<void>
  deleteProduct: (productId: string) => Promise<void>
  updateOrderStatus: (orderId: string, status: DemoOrderStatus) => void
  profile: DemoProfile
  updateProfile: (profile: DemoProfile) => void
  demoUsers: DemoUser[]
  addDemoUser: (user: Omit<DemoUser, 'id'>) => boolean
  updateDemoUser: (user: DemoUser) => void
  deleteDemoUser: (userId: string) => void
}

export const StoreContext = createContext<StoreContextValue | null>(null)
