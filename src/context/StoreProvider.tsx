import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  createProduct as createProductRequest,
  deleteProduct as deleteProductRequest,
  getProducts,
  updateProduct as updateProductRequest,
} from '../api/storeApi'
import type { HomeProduct } from '../data/homeData'
import {
  StoreContext,
  type CartLine,
  type DemoOrder,
  type DemoOrderItem,
  type DemoOrderStatus,
  type DemoProfile,
  type DemoUser,
  type DemoUserRole,
  type DemoUserStatus,
  type StoreContextValue,
} from './storeContext'

const CART_STORAGE_KEY = 'organic-foods-cart-v1'
const WISHLIST_STORAGE_KEY = 'organic-foods-wishlist-v1'
const ORDERS_STORAGE_KEY = 'organic-foods-orders-v1'
const PROFILE_STORAGE_KEY = 'organic-foods-demo-profile-v1'
const USERS_STORAGE_KEY = 'organic-foods-demo-users-v1'
const ADMIN_TOKEN_STORAGE_KEY = 'organic-foods-admin-token-v1'

const emptyDemoProfile: DemoProfile = {
  fullName: '',
  email: '',
  phone: '',
  deliveryAddress: '',
}

const sampleDemoUsers: DemoUser[] = [
  { id: 'demo-user-1', name: 'Sample Customer One', email: 'customer1@example.com', role: 'customer', status: 'active' },
  { id: 'demo-user-2', name: 'Sample Customer Two', email: 'customer2@example.com', role: 'customer', status: 'active' },
  { id: 'demo-user-3', name: 'Sample Administrator', email: 'admin@example.com', role: 'admin', status: 'active' },
]

function readProfile(): DemoProfile {
  try {
    const storedValue = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!storedValue) return emptyDemoProfile
    const parsed: unknown = JSON.parse(storedValue)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'fullName' in parsed &&
      typeof parsed.fullName === 'string' &&
      'email' in parsed &&
      typeof parsed.email === 'string' &&
      'phone' in parsed &&
      typeof parsed.phone === 'string' &&
      'deliveryAddress' in parsed &&
      typeof parsed.deliveryAddress === 'string'
    ) {
      return {
        fullName: parsed.fullName,
        email: parsed.email,
        phone: parsed.phone,
        deliveryAddress: parsed.deliveryAddress,
      }
    }
    throw new TypeError('Expected profile fields to be strings')
  } catch (error) {
    console.error('Unable to read the saved demo profile; using an empty profile.', error)
    return emptyDemoProfile
  }
}

function isDemoUserRole(role: unknown): role is DemoUserRole {
  return role === 'customer' || role === 'admin'
}

function isDemoUserStatus(status: unknown): status is DemoUserStatus {
  return status === 'active' || status === 'disabled'
}

function isDemoUser(user: unknown): user is DemoUser {
  return (
    typeof user === 'object' &&
    user !== null &&
    'id' in user &&
    typeof user.id === 'string' &&
    'name' in user &&
    typeof user.name === 'string' &&
    'email' in user &&
    typeof user.email === 'string' &&
    'role' in user &&
    isDemoUserRole(user.role) &&
    'status' in user &&
    isDemoUserStatus(user.status)
  )
}

function readDemoUsers(): DemoUser[] {
  try {
    const storedValue = localStorage.getItem(USERS_STORAGE_KEY)
    if (!storedValue) return sampleDemoUsers
    const parsed: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsed)) throw new TypeError('Expected demo user data to be an array')
    return parsed.filter(isDemoUser)
  } catch (error) {
    console.error('Unable to read the saved demo users; using sample users.', error)
    return sampleDemoUsers
  }
}

function readCart(): CartLine[] {
  try {
    const storedValue = localStorage.getItem(CART_STORAGE_KEY)
    if (!storedValue) return []
    const parsed: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsed)) throw new TypeError('Expected cart data to be an array')
    return parsed.filter(
      (item): item is CartLine =>
        typeof item === 'object' &&
        item !== null &&
        'productId' in item &&
        typeof item.productId === 'string' &&
        'quantity' in item &&
        typeof item.quantity === 'number' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    )
  } catch (error) {
    console.error('Unable to read the saved cart; starting with an empty cart.', error)
    return []
  }
}

function readWishlist(): string[] {
  try {
    const storedValue = localStorage.getItem(WISHLIST_STORAGE_KEY)
    if (!storedValue) return []
    const parsed: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsed)) throw new TypeError('Expected wishlist data to be an array')
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch (error) {
    console.error('Unable to read the saved wishlist; starting with an empty wishlist.', error)
    return []
  }
}

function isDemoOrderItem(item: unknown): item is DemoOrderItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'productId' in item &&
    typeof item.productId === 'string' &&
    'name' in item &&
    typeof item.name === 'string' &&
    'unitPrice' in item &&
    typeof item.unitPrice === 'number' &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0 &&
    'quantity' in item &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  )
}

function isDemoOrderStatus(status: unknown): status is DemoOrderStatus {
  return status === 'pending' ||
    status === 'processing' ||
    status === 'shipped' ||
    status === 'delivered' ||
    status === 'cancelled'
}

function readOrders(): DemoOrder[] {
  try {
    const storedValue = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!storedValue) return []
    const parsed: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsed)) throw new TypeError('Expected order data to be an array')
    return parsed.flatMap((order) => {
      if (
        typeof order !== 'object' ||
        order === null ||
        !('id' in order) ||
        typeof order.id !== 'string' ||
        !('placedAt' in order) ||
        typeof order.placedAt !== 'string' ||
        !('items' in order) ||
        !Array.isArray(order.items) ||
        order.items.length === 0 ||
        !order.items.every(isDemoOrderItem) ||
        !('total' in order) ||
        typeof order.total !== 'number' ||
        !Number.isFinite(order.total)
      ) {
        return []
      }

      return [{
        id: order.id,
        placedAt: order.placedAt,
        items: order.items,
        total: order.total,
        status: 'status' in order && isDemoOrderStatus(order.status) ? order.status : 'pending',
      }]
    })
  } catch (error) {
    console.error('Unable to read saved demo orders; starting with an empty order history.', error)
    return []
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<HomeProduct[]>([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState('')
  const [adminToken, setAdminTokenState] = useState(
    () => sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY),
  )
  const [cartItems, setCartItems] = useState(readCart)
  const [wishlistIds, setWishlistIds] = useState(readWishlist)
  const [orders, setOrders] = useState(readOrders)
  const [profile, setProfile] = useState(readProfile)
  const [demoUsers, setDemoUsers] = useState(readDemoUsers)

  useEffect(() => {
    let active = true
    getProducts()
      .then((loadedProducts) => {
        if (active) setProducts(loadedProducts)
      })
      .catch((error: unknown) => {
        if (active) {
          setProductsError(error instanceof Error ? error.message : 'Unable to load products.')
        }
      })
      .finally(() => {
        if (active) setProductsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds))
  }, [wishlistIds])

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(demoUsers))
  }, [demoUsers])

  const value = useMemo<StoreContextValue>(() => ({
    products,
    productsLoading,
    productsError,
    adminToken,
    setAdminToken(token) {
      if (token) sessionStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token)
      else sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY)
      setAdminTokenState(token)
    },
    cartItems,
    wishlistIds,
    orders,
    profile,
    demoUsers,
    cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
    addToCart(productId) {
      const product = products.find((item) => item.id === productId)
      if (!product || product.stock === 0) return
      setCartItems((current) => {
        const existing = current.find((item) => item.productId === productId)
        if (existing && existing.quantity >= product.stock) return current
        if (existing) {
          return current.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
          )
        }
        return [...current, { productId, quantity: 1 }]
      })
    },
    updateQuantity(productId, quantity) {
      if (!Number.isFinite(quantity) || quantity < 1) return
      const product = products.find((item) => item.id === productId)
      if (!product || product.stock === 0) return
      const safeQuantity = Math.min(Math.floor(quantity), product.stock)
      setCartItems((current) =>
        current.map((item) =>
          item.productId === productId ? { ...item, quantity: safeQuantity } : item,
        ),
      )
    },
    removeFromCart(productId) {
      setCartItems((current) => current.filter((item) => item.productId !== productId))
    },
    toggleWishlist(productId) {
      setWishlistIds((current) =>
        current.includes(productId)
          ? current.filter((id) => id !== productId)
          : [...current, productId],
      )
    },
    clearCart() {
      setCartItems([])
    },
    placeOrder() {
      const exceedsInventory = cartItems.some((line) => {
        const product = products.find((item) => item.id === line.productId)
        return !product || line.quantity > product.stock
      })
      if (exceedsInventory) return null

      const items = cartItems.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId)
        return product
          ? [{ productId: product.id, name: product.name, unitPrice: product.price, quantity: line.quantity }]
          : []
      })
      if (items.length === 0 || items.length !== cartItems.length) return null

      const order: DemoOrder = {
        id: `OF-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        placedAt: new Date().toISOString(),
        items,
        total: items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
        status: 'pending',
      }
      setOrders((current) => [order, ...current])
      setProducts((current) =>
        current.map((product) => {
          const orderedItem = items.find((item) => item.productId === product.id)
          return orderedItem ? { ...product, stock: product.stock - orderedItem.quantity } : product
        }),
      )
      setCartItems([])
      return order
    },
    async addProduct(product) {
      const newProduct = await createProductRequest(product, adminToken)
      setProducts((current) => [...current, newProduct])
      return newProduct
    },
    async updateProduct(updatedProduct) {
      const savedProduct = await updateProductRequest(updatedProduct, adminToken)
      setProducts((current) =>
        current.map((product) => product.id === savedProduct.id ? savedProduct : product),
      )
      setCartItems((current) => current.flatMap((item) => {
        if (item.productId !== savedProduct.id) return [item]
        if (savedProduct.stock === 0) return []
        return [{ ...item, quantity: Math.min(item.quantity, savedProduct.stock) }]
      }))
    },
    async deleteProduct(productId) {
      await deleteProductRequest(productId, adminToken)
      setProducts((current) => current.filter((product) => product.id !== productId))
      setCartItems((current) => current.filter((item) => item.productId !== productId))
      setWishlistIds((current) => current.filter((id) => id !== productId))
    },
    updateOrderStatus(orderId, status) {
      setOrders((current) =>
        current.map((order) => order.id === orderId ? { ...order, status } : order),
      )
    },
    updateProfile(nextProfile) {
      setProfile(nextProfile)
    },
    addDemoUser(user) {
      if (demoUsers.some((item) => item.email.toLowerCase() === user.email.toLowerCase())) return false
      setDemoUsers((current) => [
        ...current,
        { ...user, id: `demo-user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` },
      ])
      return true
    },
    updateDemoUser(updatedUser) {
      setDemoUsers((current) =>
        current.map((user) => user.id === updatedUser.id ? updatedUser : user),
      )
    },
    deleteDemoUser(userId) {
      setDemoUsers((current) => current.filter((user) => user.id !== userId))
    },
  }), [adminToken, cartItems, demoUsers, orders, products, productsError, productsLoading, profile, wishlistIds])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
