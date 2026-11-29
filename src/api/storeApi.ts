import type { HomeProduct } from '../data/homeData'

const defaultApiUrl = import.meta.env.PROD
  ? 'https://organics-store-backend.onrender.com'
  : 'http://localhost:5000'
const API_BASE_URL = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(/\/$/, '')

export class StoreApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'StoreApiError'
    this.status = status
  }
}

export interface CustomerProfile {
  id: string
  name: string
  email: string
  phone: string
  deliveryAddress: string
  city: string
  postalCode: string
}

export interface CartLine {
  productId: string
  quantity: number
}

export const orderStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const
export type OrderStatus = (typeof orderStatuses)[number]

export interface StoreOrder {
  id: string
  placedAt: string
  items: Array<{
    productId: string
    name: string
    unitPrice: number
    quantity: number
  }>
  total: number
  status: OrderStatus
  paymentMethod: 'cash_on_delivery'
  paymentStatus: 'unpaid' | 'paid'
  customerName: string
  customerEmail: string
  phone: string
  deliveryAddress: string
  city: string
  postalCode: string
}

export interface AdminCustomer {
  id: string
  name: string
  email: string
  phone: string
  status: 'active' | 'disabled'
  createdAt: string
}

function isHomeProduct(value: unknown): value is HomeProduct {
  if (typeof value !== 'object' || value === null) return false
  const product = value as Record<string, unknown>

  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.slug === 'string' &&
    typeof product.category === 'string' &&
    typeof product.image === 'string' &&
    typeof product.description === 'string' &&
    typeof product.price === 'number' &&
    Number.isFinite(product.price) &&
    typeof product.stock === 'number' &&
    Number.isInteger(product.stock) &&
    product.stock >= 0
  )
}

async function request(path: string, options: {
  method?: string
  token?: string | null
  body?: unknown
} = {}): Promise<unknown> {
  const headers = new Headers()
  if (options.body !== undefined) headers.set('content-type', 'application/json')
  if (options.token) headers.set('authorization', `Bearer ${options.token}`)

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })
  const payload: unknown = response.status === 204 ? undefined : await response.json()

  if (!response.ok) {
    const message = (
      typeof payload === 'object'
      && payload !== null
      && 'error' in payload
      && typeof payload.error === 'string'
    ) ? payload.error : `Request failed with status ${response.status}.`
    throw new StoreApiError(message, response.status)
  }
  return payload
}

function readProduct(payload: unknown): HomeProduct {
  if (
    typeof payload !== 'object'
    || payload === null
    || !('product' in payload)
    || !isHomeProduct(payload.product)
  ) {
    throw new Error('The API returned an invalid product.')
  }
  return payload.product
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isCustomerProfile(value: unknown): value is CustomerProfile {
  return (
    isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.email === 'string'
    && typeof value.phone === 'string'
    && typeof value.deliveryAddress === 'string'
    && typeof value.city === 'string'
    && typeof value.postalCode === 'string'
  )
}

function isCartLine(value: unknown): value is CartLine {
  return (
    isRecord(value)
    && typeof value.productId === 'string'
    && typeof value.quantity === 'number'
    && Number.isInteger(value.quantity)
    && value.quantity > 0
  )
}

function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === 'string' && orderStatuses.some((status) => status === value)
}

function isStoreOrder(value: unknown): value is StoreOrder {
  return (
    isRecord(value)
    && typeof value.id === 'string'
    && typeof value.placedAt === 'string'
    && Array.isArray(value.items)
    && value.items.every((item) =>
      isRecord(item)
      && typeof item.productId === 'string'
      && typeof item.name === 'string'
      && typeof item.unitPrice === 'number'
      && typeof item.quantity === 'number'
    )
    && typeof value.total === 'number'
    && isOrderStatus(value.status)
    && value.paymentMethod === 'cash_on_delivery'
    && (value.paymentStatus === 'unpaid' || value.paymentStatus === 'paid')
    && typeof value.customerName === 'string'
    && typeof value.customerEmail === 'string'
    && typeof value.phone === 'string'
    && typeof value.deliveryAddress === 'string'
    && typeof value.city === 'string'
    && typeof value.postalCode === 'string'
  )
}

function isAdminCustomer(value: unknown): value is AdminCustomer {
  return (
    isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.email === 'string'
    && typeof value.phone === 'string'
    && (value.status === 'active' || value.status === 'disabled')
    && typeof value.createdAt === 'string'
  )
}

function readOrders(payload: unknown): StoreOrder[] {
  if (
    !isRecord(payload)
    || !Array.isArray(payload.orders)
    || !payload.orders.every(isStoreOrder)
  ) {
    throw new Error('The API returned invalid order data.')
  }
  return payload.orders
}

function readCustomerAuth(payload: unknown): { token: string; customer: CustomerProfile } {
  if (
    !isRecord(payload)
    || typeof payload.token !== 'string'
    || !isCustomerProfile(payload.customer)
  ) {
    throw new Error('The API returned an invalid sign-in response.')
  }
  return { token: payload.token, customer: payload.customer }
}

export async function getProducts(): Promise<HomeProduct[]> {
  const payload = await request('/api/products')
  if (
    typeof payload !== 'object'
    || payload === null
    || !('products' in payload)
    || !Array.isArray(payload.products)
    || !payload.products.every(isHomeProduct)
  ) {
    throw new Error('The API returned an invalid product catalog.')
  }
  return payload.products
}

export async function createProduct(
  product: Omit<HomeProduct, 'id'>,
  token: string | null,
): Promise<HomeProduct> {
  return readProduct(await request('/api/products', {
    method: 'POST',
    token,
    body: product,
  }))
}

export async function updateProduct(
  product: HomeProduct,
  token: string | null,
): Promise<HomeProduct> {
  return readProduct(await request(`/api/products/${encodeURIComponent(product.id)}`, {
    method: 'PUT',
    token,
    body: product,
  }))
}

export async function deleteProduct(productId: string, token: string | null): Promise<void> {
  await request(`/api/products/${encodeURIComponent(productId)}`, {
    method: 'DELETE',
    token,
  })
}

export async function loginAdmin(email: string, password: string): Promise<string> {
  const payload = await request('/api/admin/auth/login', {
    method: 'POST',
    body: { email, password },
  })
  if (
    typeof payload !== 'object'
    || payload === null
    || !('token' in payload)
    || typeof payload.token !== 'string'
  ) {
    throw new Error('The API returned an invalid login response.')
  }
  return payload.token
}

export async function registerCustomer(
  name: string,
  email: string,
  password: string,
): Promise<{ token: string; customer: CustomerProfile }> {
  return readCustomerAuth(await request('/api/auth/register', {
    method: 'POST',
    body: { name, email, password },
  }))
}

export async function loginCustomer(
  email: string,
  password: string,
): Promise<{ token: string; customer: CustomerProfile }> {
  return readCustomerAuth(await request('/api/auth/login', {
    method: 'POST',
    body: { email, password },
  }))
}

export async function getAccount(token: string): Promise<{
  customer: CustomerProfile
  cartItems: CartLine[]
  wishlistIds: string[]
}> {
  const payload = await request('/api/account', { token })
  if (
    !isRecord(payload)
    || !isCustomerProfile(payload.customer)
    || !Array.isArray(payload.cartItems)
    || !payload.cartItems.every(isCartLine)
    || !Array.isArray(payload.wishlistIds)
    || !payload.wishlistIds.every((id) => typeof id === 'string')
  ) {
    throw new Error('The API returned invalid account data.')
  }
  return {
    customer: payload.customer,
    cartItems: payload.cartItems,
    wishlistIds: payload.wishlistIds,
  }
}

export async function saveAccount(
  token: string,
  profile: Omit<CustomerProfile, 'id' | 'email'>,
): Promise<CustomerProfile> {
  const payload = await request('/api/account', {
    method: 'PATCH',
    token,
    body: profile,
  })
  if (!isRecord(payload) || !isCustomerProfile(payload.customer)) {
    throw new Error('The API returned invalid profile data.')
  }
  return payload.customer
}

export async function saveCart(token: string, items: CartLine[]): Promise<CartLine[]> {
  const payload = await request('/api/account/cart', {
    method: 'PUT',
    token,
    body: { items },
  })
  if (!isRecord(payload) || !Array.isArray(payload.cartItems) || !payload.cartItems.every(isCartLine)) {
    throw new Error('The API returned invalid cart data.')
  }
  return payload.cartItems
}

export async function saveWishlist(token: string, productIds: string[]): Promise<string[]> {
  const payload = await request('/api/account/wishlist', {
    method: 'PUT',
    token,
    body: { productIds },
  })
  if (
    !isRecord(payload)
    || !Array.isArray(payload.wishlistIds)
    || !payload.wishlistIds.every((id) => typeof id === 'string')
  ) {
    throw new Error('The API returned invalid wishlist data.')
  }
  return payload.wishlistIds
}

export async function getOrders(token: string): Promise<StoreOrder[]> {
  return readOrders(await request('/api/orders', { token }))
}

export async function getOrder(token: string, id: string): Promise<StoreOrder> {
  const payload = await request(`/api/orders/${encodeURIComponent(id)}`, { token })
  if (!isRecord(payload) || !isStoreOrder(payload.order)) {
    throw new Error('The API returned invalid order data.')
  }
  return payload.order
}

export async function placeOrder(
  token: string,
  deliveryAddress: Pick<CustomerProfile, 'phone' | 'deliveryAddress' | 'city' | 'postalCode'>,
): Promise<StoreOrder> {
  const payload = await request('/api/orders', {
    method: 'POST',
    token,
    body: { deliveryAddress },
  })
  if (!isRecord(payload) || !isStoreOrder(payload.order)) {
    throw new Error('The API returned invalid order data.')
  }
  return payload.order
}

export async function getAdminOrders(token: string): Promise<StoreOrder[]> {
  return readOrders(await request('/api/admin/orders', { token }))
}

export async function updateAdminOrderStatus(
  token: string,
  orderId: string,
  status: OrderStatus,
): Promise<StoreOrder> {
  const payload = await request(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
    method: 'PATCH',
    token,
    body: { status },
  })
  if (!isRecord(payload) || !isStoreOrder(payload.order)) {
    throw new Error('The API returned invalid order data.')
  }
  return payload.order
}

export async function getAdminUsers(token: string): Promise<AdminCustomer[]> {
  const payload = await request('/api/admin/users', { token })
  if (
    !isRecord(payload)
    || !Array.isArray(payload.users)
    || !payload.users.every(isAdminCustomer)
  ) {
    throw new Error('The API returned invalid customer data.')
  }
  return payload.users
}

export async function updateAdminUserStatus(
  token: string,
  userId: string,
  status: AdminCustomer['status'],
): Promise<AdminCustomer> {
  const payload = await request(`/api/admin/users/${encodeURIComponent(userId)}/status`, {
    method: 'PATCH',
    token,
    body: { status },
  })
  if (
    !isRecord(payload)
    || !isAdminCustomer(payload.user)
  ) {
    throw new Error('The API returned invalid customer data.')
  }
  return payload.user
}
