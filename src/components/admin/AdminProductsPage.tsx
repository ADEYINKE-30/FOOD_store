import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useStore } from '../../context/useStore'
import { homeCategories } from '../../data/homeData'
import type { HomeProduct } from '../../data/homeData'

interface ProductFormState {
  name: string
  category: string
  price: string
  stock: string
  description: string
  image: string
}

const emptyForm: ProductFormState = {
  name: '',
  category: homeCategories[0].name,
  price: '',
  stock: '0',
  description: '',
  image: '/images/product-thumb-1.png',
}

const productImages = Array.from({ length: 19 }, (_, index) => `/images/product-thumb-${index + 1}.png`)

function createSlug(name: string, products: HomeProduct[], currentId?: string) {
  const baseSlug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product'
  let slug = baseSlug
  let suffix = 2
  while (products.some((product) => product.id !== currentId && product.slug === slug)) {
    slug = `${baseSlug}-${suffix}`
    suffix += 1
  }
  return slug
}

function toFormState(product: HomeProduct): ProductFormState {
  return {
    name: product.name,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock),
    description: product.description,
    image: product.image,
  }
}

export function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct, setAdminToken } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState<ProductFormState>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const [noticeIsError, setNoticeIsError] = useState(false)
  const [saving, setSaving] = useState(false)
  const lowStockCount = products.filter((product) => product.stock <= 3).length
  const outOfStockCount = products.filter((product) => product.stock === 0).length

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  async function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    setNoticeIsError(false)
    setSaving(true)
    const productDetails = {
      name: form.name.trim(),
      slug: createSlug(form.name, products, editingId ?? undefined),
      category: form.category,
      image: form.image,
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description.trim(),
    }

    try {
      if (editingId) {
        const currentProduct = products.find((product) => product.id === editingId)
        if (!currentProduct) {
          setNotice('This product is no longer available to edit.')
          setNoticeIsError(true)
          resetForm()
          return
        }
        await updateProduct({ ...currentProduct, ...productDetails })
        setNotice(`${productDetails.name} was saved to the live catalog.`)
      } else {
        await addProduct(productDetails)
        setNotice(`${productDetails.name} was added to the live catalog.`)
      }
      resetForm()
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Unable to save this product.')
      setNoticeIsError(true)
    } finally {
      setSaving(false)
    }
  }

  async function confirmDelete(product: HomeProduct) {
    if (pendingDeleteId !== product.id) {
      setPendingDeleteId(product.id)
      return
    }
    setSaving(true)
    setNotice('')
    setNoticeIsError(false)
    try {
      await deleteProduct(product.id)
      if (editingId === product.id) resetForm()
      setPendingDeleteId(null)
      setNotice(`${product.name} was removed from the live catalog.`)
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Unable to delete this product.')
      setNoticeIsError(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/account">My account</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Admin products</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Products & inventory</h1>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/users">
              Demo users →
            </Link>
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/orders">
              Demo orders →
            </Link>
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/products">
              Customer catalog →
            </Link>
            <button
              className="text-sm font-semibold text-primary transition hover:text-primary-dark"
              onClick={() => {
                setAdminToken(null)
                navigate('/admin/login', { replace: true })
              }}
              type="button"
            >
              Sign out
            </button>
          </div>
        </div>

        <p className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
          Product changes are saved to the connected database. Orders and user management are still local demo features.
        </p>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Catalog products</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Low stock (3 or less)</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{lowStockCount}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Out of stock</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{outOfStockCount}</p>
          </div>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
          <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-heading">
              {editingId ? 'Edit product' : 'Add a product'}
            </h2>
            <form className="mt-5 space-y-4" onSubmit={submitProduct}>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-name">Name</label>
                <input
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="admin-product-name"
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  required
                  value={form.name}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-category">Category</label>
                <select
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="admin-product-category"
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                  value={form.category}
                >
                  {homeCategories.map((category) => (
                    <option key={category.slug} value={category.name}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-price">Price</label>
                  <input
                    className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                    id="admin-product-price"
                    min="0"
                    onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                    required
                    step="0.01"
                    type="number"
                    value={form.price}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-stock">Stock</label>
                  <input
                    className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                    id="admin-product-stock"
                    min="0"
                    onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
                    required
                    step="1"
                    type="number"
                    value={form.stock}
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-image">Product image</label>
                <select
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="admin-product-image"
                  onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))}
                  value={form.image}
                >
                  {productImages.map((image, index) => (
                    <option key={image} value={image}>Catalog image {index + 1}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-product-description">Description</label>
                <textarea
                  className="min-h-24 w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="admin-product-description"
                  onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                  required
                  value={form.description}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
                  disabled={saving}
                  type="submit"
                >
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add product'}
                </button>
                {editingId && (
                  <button
                    className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
                    onClick={resetForm}
                    type="button"
                  >
                    Cancel edit
                  </button>
                )}
              </div>
              {notice && (
                <p
                  aria-live="polite"
                  className={`text-sm ${noticeIsError ? 'text-red-700' : 'text-primary'}`}
                  role={noticeIsError ? 'alert' : 'status'}
                >
                  {notice}
                </p>
              )}
            </form>
          </section>

          <section aria-label="Product inventory">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-semibold text-heading">Catalog inventory</h2>
              <span className="text-sm text-body">{products.length} items</span>
            </div>
            <div className="space-y-3">
              {products.map((product) => (
                <article
                  className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[76px_minmax(0,1fr)_auto] sm:items-center"
                  key={product.id}
                >
                  <img
                    alt=""
                    className="h-16 w-16 rounded-xl bg-cream object-contain p-2 sm:h-[76px] sm:w-[76px]"
                    src={product.image}
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-heading font-semibold text-heading">{product.name}</h3>
                    <p className="mt-1 text-xs text-body">{product.category} · ${product.price.toFixed(2)}</p>
                    <p className={`mt-1 text-xs font-semibold ${product.stock === 0 ? 'text-red-700' : product.stock <= 3 ? 'text-amber-700' : 'text-primary'}`}>
                      Stock: {product.stock}{product.stock === 0 ? ' · Out of stock' : product.stock <= 3 ? ' · Low stock' : ''}
                    </p>
                  </div>
                  <div className="col-span-2 flex gap-2 border-t border-border pt-3 sm:col-span-1 sm:border-0 sm:pt-0">
                    <button
                      className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                      onClick={() => {
                        setForm(toFormState(product))
                        setEditingId(product.id)
                        setPendingDeleteId(null)
                        setNotice('')
                      }}
                      type="button"
                    >
                      Edit
                    </button>
                    {pendingDeleteId === product.id ? (
                      <>
                        <button
                          className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
                          onClick={() => confirmDelete(product)}
                          disabled={saving}
                          type="button"
                        >
                          Confirm
                        </button>
                        <button
                          className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-body"
                          onClick={() => setPendingDeleteId(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-body transition hover:border-red-300 hover:text-red-700"
                        onClick={() => confirmDelete(product)}
                        type="button"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              ))}
              {products.length === 0 && (
                <div className="rounded-2xl border border-border bg-white p-10 text-center text-sm text-body">
                  No products are in the catalog. Add one using the form.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
