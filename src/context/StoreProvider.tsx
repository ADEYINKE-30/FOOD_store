import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  createProduct as createProductRequest,
  deleteProduct as deleteProductRequest,
  getAccount,
  getOrders,
  getProducts,
  loginCustomer as loginCustomerRequest,
  placeOrder as placeOrderRequest,
  registerCustomer as registerCustomerRequest,
  saveAccount,
  saveCart,
  saveWishlist,
  StoreApiError,
  updateProduct as updateProductRequest,
  type CartLine,
  type CustomerProfile,
  type StoreOrder,
} from '../api/storeApi'
import type { HomeProduct } from '../data/homeData'
import {
  StoreContext,
  type AccountProfile,
  type StoreContextValue,
} from './storeContext'

const CART_STORAGE_KEY = 'organic-foods-cart-v1'
const WISHLIST_STORAGE_KEY = 'organic-foods-wishlist-v1'
const ADMIN_TOKEN_STORAGE_KEY = 'organic-foods-admin-token-v1'
const CUSTOMER_TOKEN_STORAGE_KEY = 'organic-foods-customer-token-v1'
const MAX_CART_QUANTITY = 99

const emptyProfile: AccountProfile = {
  id: '',
  fullName: '',
  email: '',
  phone: '',
  deliveryAddress: '',
  city: '',
  postalCode: '',
}

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new TypeError('Expected cart data to be an array')
    return parsed.filter(
      (item): item is CartLine =>
        typeof item === 'object'
        && item !== null
        && 'productId' in item
        && typeof item.productId === 'string'
        && 'quantity' in item
        && typeof item.quantity === 'number'
        && Number.isInteger(item.quantity)
        && item.quantity > 0,
    )
  } catch (error) {
    console.error('Unable to read the saved cart; starting with an empty cart.', error)
    return []
  }
}

function readWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new TypeError('Expected wishlist data to be an array')
    return [...new Set(parsed.filter((item): item is string => typeof item === 'string'))]
  } catch (error) {
    console.error('Unable to read the saved wishlist; starting with an empty wishlist.', error)
    return []
  }
}

function toAccountProfile(customer: CustomerProfile): AccountProfile {
  return {
    id: customer.id,
    fullName: customer.name,
    email: customer.email,
    phone: customer.phone,
    deliveryAddress: customer.deliveryAddress,
    city: customer.city,
    postalCode: customer.postalCode,
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'The request could not be completed.'
}

function mergeCart(
  localCart: CartLine[],
  serverCart: CartLine[],
  products: HomeProduct[],
): CartLine[] {
  const quantities = new Map<string, number>()
  for (const line of [...localCart, ...serverCart]) {
    quantities.set(line.productId, Math.max(quantities.get(line.productId) ?? 0, line.quantity))
  }
  return [...quantities.entries()].flatMap(([productId, quantity]) => {
    const product = products.find((item) => item.id === productId)
    if (!product || product.stock < 1) return []
    return [{ productId, quantity: Math.min(quantity, product.stock, MAX_CART_QUANTITY) }]
  })
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<HomeProduct[]>([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState('')
  const [adminToken, setAdminTokenState] = useState(
    () => sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY),
  )
  const [customerToken, setCustomerTokenState] = useState(
    () => sessionStorage.getItem(CUSTOMER_TOKEN_STORAGE_KEY),
  )
  const [customer, setCustomer] = useState<CustomerProfile | null>(null)
  const [customerLoading, setCustomerLoading] = useState(Boolean(customerToken))
  const [storeError, setStoreError] = useState('')
  const [cartItems, setCartItems] = useState(readCart)
  const [wishlistIds, setWishlistIds] = useState(readWishlist)
  const [orders, setOrders] = useState<StoreOrder[]>([])
  const initialCustomerToken = useRef(customerToken)

  useEffect(() => {
    let active = true
    getProducts()
      .then((loadedProducts) => {
        if (active) setProducts(loadedProducts)
      })
      .catch((error: unknown) => {
        if (active) setProductsError(errorMessage(error))
      })
      .finally(() => {
        if (active) setProductsLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const storedToken = initialCustomerToken.current
    if (typeof storedToken !== 'string') return
    const token = storedToken

    let active = true
    async function hydrateExistingSession() {
      try {
        const [account, customerOrders] = await Promise.all([getAccount(token), getOrders(token)])
        if (!active) return
        setCustomer(account.customer)
        setCartItems(account.cartItems)
        setWishlistIds(account.wishlistIds)
        setOrders(customerOrders)
      } catch (error) {
        if (!active) return
        setStoreError(errorMessage(error))
        if (error instanceof StoreApiError && error.status === 401) {
          sessionStorage.removeItem(CUSTOMER_TOKEN_STORAGE_KEY)
          setCustomerTokenState(null)
        }
      } finally {
        if (active) setCustomerLoading(false)
      }
    }
    void hydrateExistingSession()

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

  const establishCustomerSession = useCallback(async (token: string): Promise<void> => {
    setCustomerLoading(true)
    setStoreError('')
    try {
      const [account, customerOrders, catalog] = await Promise.all([
        getAccount(token),
        getOrders(token),
        getProducts(),
      ])
      const mergedCart = mergeCart(cartItems, account.cartItems, catalog)
      const mergedWishlist = [...new Set([
        ...account.wishlistIds,
        ...wishlistIds.filter((id) => catalog.some((product) => product.id === id)),
      ])]
      const savedCart = await saveCart(token, mergedCart)
      const savedWishlist = await saveWishlist(token, mergedWishlist)
      setProducts(catalog)
      setProductsError('')
      sessionStorage.setItem(CUSTOMER_TOKEN_STORAGE_KEY, token)
      setCustomerTokenState(token)
      setCustomer(account.customer)
      setCartItems(savedCart)
      setWishlistIds(savedWishlist)
      setOrders(customerOrders)
    } finally {
      setCustomerLoading(false)
    }
  }, [cartItems, wishlistIds])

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
    customer,
    customerToken,
    customerLoading,
    storeError,
    clearStoreError() {
      setStoreError('')
    },
    async registerCustomer(name, email, password) {
      const result = await registerCustomerRequest(name, email, password)
      await establishCustomerSession(result.token)
    },
    async loginCustomer(email, password) {
      const result = await loginCustomerRequest(email, password)
      await establishCustomerSession(result.token)
    },
    logoutCustomer() {
      sessionStorage.removeItem(CUSTOMER_TOKEN_STORAGE_KEY)
      setCustomerTokenState(null)
      setCustomer(null)
      setOrders([])
      setCartItems([])
      setWishlistIds([])
      setStoreError('')
    },
    cartItems,
    wishlistIds,
    orders,
    cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
    async addToCart(productId) {
      const product = products.find((item) => item.id === productId)
      if (!product || product.stock === 0) return
      const current = cartItems.find((item) => item.productId === productId)
      if (current && current.quantity >= Math.min(product.stock, MAX_CART_QUANTITY)) return
      const next = current
        ? cartItems.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
        : [...cartItems, { productId, quantity: 1 }]
      try {
        setCartItems(customerToken ? await saveCart(customerToken, next) : next)
        setStoreError('')
      } catch (error) {
        setStoreError(errorMessage(error))
      }
    },
    async updateQuantity(productId, quantity) {
      if (!Number.isFinite(quantity) || quantity < 1) return
      const product = products.find((item) => item.id === productId)
      if (!product || product.stock === 0) return
      const safeQuantity = Math.min(Math.floor(quantity), product.stock, MAX_CART_QUANTITY)
      const next = cartItems.map((item) =>
        item.productId === productId ? { ...item, quantity: safeQuantity } : item,
      )
      try {
        setCartItems(customerToken ? await saveCart(customerToken, next) : next)
        setStoreError('')
      } catch (error) {
        setStoreError(errorMessage(error))
      }
    },
    async removeFromCart(productId) {
      const next = cartItems.filter((item) => item.productId !== productId)
      try {
        setCartItems(customerToken ? await saveCart(customerToken, next) : next)
        setStoreError('')
      } catch (error) {
        setStoreError(errorMessage(error))
      }
    },
    async toggleWishlist(productId) {
      const next = wishlistIds.includes(productId)
        ? wishlistIds.filter((id) => id !== productId)
        : [...wishlistIds, productId]
      try {
        setWishlistIds(customerToken ? await saveWishlist(customerToken, next) : next)
        setStoreError('')
      } catch (error) {
        setStoreError(errorMessage(error))
      }
    },
    async clearCart() {
      try {
        setCartItems(customerToken ? await saveCart(customerToken, []) : [])
        setStoreError('')
      } catch (error) {
        setStoreError(errorMessage(error))
      }
    },
    async placeOrder(address) {
      if (!customerToken) throw new Error('Sign in before placing your order.')
      const order = await placeOrderRequest(customerToken, address)
      setOrders((current) => [order, ...current])
      setCartItems([])
      try {
        setProducts(await getProducts())
        setProductsError('')
      } catch (error) {
        setProductsError(errorMessage(error))
      }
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
        return [{ ...item, quantity: Math.min(item.quantity, savedProduct.stock, MAX_CART_QUANTITY) }]
      }))
    },
    async deleteProduct(productId) {
      await deleteProductRequest(productId, adminToken)
      setProducts((current) => current.filter((product) => product.id !== productId))
      setCartItems((current) => current.filter((item) => item.productId !== productId))
      setWishlistIds((current) => current.filter((id) => id !== productId))
    },
    profile: customer ? toAccountProfile(customer) : emptyProfile,
    async updateProfile(profile) {
      if (!customerToken) throw new Error('Sign in to update your profile.')
      const updatedCustomer = await saveAccount(customerToken, {
        name: profile.fullName,
        phone: profile.phone,
        deliveryAddress: profile.deliveryAddress,
        city: profile.city,
        postalCode: profile.postalCode,
      })
      setCustomer(updatedCustomer)
    },
  }), [
    adminToken,
    cartItems,
    customer,
    customerLoading,
    customerToken,
    establishCustomerSession,
    orders,
    products,
    productsError,
    productsLoading,
    storeError,
    wishlistIds,
  ])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
