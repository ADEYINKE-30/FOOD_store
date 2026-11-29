import { createContext } from 'react'
import type { CartLine, CustomerProfile, StoreOrder } from '../api/storeApi'
import type { HomeProduct } from '../data/homeData'

export interface AccountProfile {
  id: string
  fullName: string
  email: string
  phone: string
  deliveryAddress: string
  city: string
  postalCode: string
}

export interface StoreContextValue {
  products: HomeProduct[]
  productsLoading: boolean
  productsError: string
  adminToken: string | null
  setAdminToken: (token: string | null) => void
  customer: CustomerProfile | null
  customerToken: string | null
  customerLoading: boolean
  storeError: string
  clearStoreError: () => void
  registerCustomer: (name: string, email: string, password: string) => Promise<void>
  loginCustomer: (email: string, password: string) => Promise<void>
  logoutCustomer: () => void
  cartItems: CartLine[]
  wishlistIds: string[]
  orders: StoreOrder[]
  cartCount: number
  addToCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  toggleWishlist: (productId: string) => Promise<void>
  clearCart: () => Promise<void>
  placeOrder: (address: Pick<AccountProfile, 'phone' | 'deliveryAddress' | 'city' | 'postalCode'>) => Promise<StoreOrder>
  addProduct: (product: Omit<HomeProduct, 'id'>) => Promise<HomeProduct>
  updateProduct: (product: HomeProduct) => Promise<void>
  deleteProduct: (productId: string) => Promise<void>
  profile: AccountProfile
  updateProfile: (profile: Omit<AccountProfile, 'id' | 'email'>) => Promise<void>
}

export const StoreContext = createContext<StoreContextValue | null>(null)
