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
