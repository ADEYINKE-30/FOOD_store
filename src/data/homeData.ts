export interface HomeCategory {
  name: string
  slug: string
  image: string
}

export interface HomeProduct {
  id: string
  name: string
  slug: string
  category: string
  image: string
  price: number
  description: string
  stock: number
}

export interface SampleTestimonial {
  image: string
  quote: string
}

export const homeCategories: HomeCategory[] = [
  { name: 'Fruits & Vegetables', slug: 'fruits-vegetables', image: '/images/category-thumb-1.jpg' },
  { name: 'Sweets & Pastries', slug: 'sweets-pastries', image: '/images/category-thumb-2.jpg' },
  { name: 'Herbs & Greens', slug: 'herbs-greens', image: '/images/category-thumb-3.jpg' },
  { name: 'Beverages', slug: 'beverages', image: '/images/category-thumb-4.jpg' },
  { name: 'Meat & Poultry', slug: 'meat-products', image: '/images/category-thumb-5.jpg' },
  { name: 'Breads & Bakery', slug: 'breads', image: '/images/category-thumb-6.jpg' },
  { name: 'Dairy & Eggs', slug: 'dairy-eggs', image: '/images/category-thumb-7.jpg' },
  { name: 'Rice, Oil & Spices', slug: 'pantry', image: '/images/category-thumb-8.jpg' },
]

export const catalogProducts: HomeProduct[] = [
  {
    id: '1',
    name: 'Whole Wheat Sandwich Bread',
    slug: 'whole-wheat-sandwich-bread',
    category: 'Breads & Bakery',
    image: '/images/product-thumb-1.png',
    price: 18,
    description: 'Whole wheat sandwich bread from the sample catalog.',
    stock: 3,
  },
  {
    id: '2',
    name: 'Whole Grain Oatmeal',
    slug: 'whole-grain-oatmeal',
    category: 'Rice, Oil & Spices',
    image: '/images/product-thumb-2.png',
    price: 50,
    description: 'Whole grain oatmeal from the sample catalog.',
    stock: 12,
  },
  {
    id: '3',
    name: 'Sharp Cheddar Cheese Block',
    slug: 'sharp-cheddar-cheese-block',
    category: 'Dairy & Eggs',
    image: '/images/product-thumb-3.png',
    price: 12,
    description: 'A cheddar cheese block from the sample catalog.',
    stock: 45,
  },
  {
    id: '4',
    name: 'Organic Baby Spinach',
    slug: 'organic-baby-spinach',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-4.png',
    price: 18,
    description: 'Organic baby spinach from the sample catalog.',
    stock: 8,
  },
  {
    id: '5',
    name: 'Organic Spinach Leaves',
    slug: 'organic-spinach-leaves',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-5.png',
    price: 18,
    description: 'Organic spinach leaves from the sample catalog.',
    stock: 0,
  },
  {
    id: '6',
    name: 'Fresh Salmon',
    slug: 'fresh-salmon',
    category: 'Meat & Poultry',
    image: '/images/product-thumb-6.png',
    price: 18,
    description: 'Fresh salmon from the sample catalog.',
    stock: 28,
  },
  {
    id: '7',
    name: 'Imported Italian Spaghetti Pasta',
    slug: 'imported-italian-spaghetti-pasta',
    category: 'Rice, Oil & Spices',
    image: '/images/product-thumb-7.png',
    price: 18,
    description: 'Italian spaghetti pasta from the sample catalog.',
    stock: 15,
  },
  {
    id: '8',
    name: 'Granny Smith Apples',
    slug: 'granny-smith-apples',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-8.png',
    price: 18,
    description: 'Granny Smith apples from the sample catalog.',
    stock: 6,
  },
  {
    id: '9',
    name: 'Organic 2% Reduced Fat Milk',
    slug: 'organic-2-reduced-fat-milk',
    category: 'Dairy & Eggs',
    image: '/images/product-thumb-9.png',
    price: 18,
    description: 'Organic 2% reduced fat milk from the sample catalog.',
    stock: 3,
  },
  {
    id: '10',
    name: 'Greek Style Plain Yogurt',
    slug: 'greek-style-plain-yogurt',
    category: 'Dairy & Eggs',
    image: '/images/product-thumb-10.png',
    price: 18,
    description: 'Greek style plain yogurt from the sample catalog.',
    stock: 12,
  },
  {
    id: '11',
    name: 'Pure Squeezed Orange Juice',
    slug: 'pure-squeezed-orange-juice',
    category: 'Beverages',
    image: '/images/product-thumb-11.png',
    price: 18,
    description: 'Pure squeezed orange juice from the sample catalog.',
    stock: 45,
  },
  {
    id: '12',
    name: 'Fresh Oranges',
    slug: 'fresh-oranges',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-12.png',
    price: 18,
    description: 'Fresh oranges from the sample catalog.',
    stock: 8,
  },
  {
    id: '13',
    name: 'Gourmet Dark Chocolate Bars',
    slug: 'gourmet-dark-chocolate-bars',
    category: 'Sweets & Pastries',
    image: '/images/product-thumb-13.png',
    price: 18,
    description: 'Gourmet dark chocolate bars from the sample catalog.',
    stock: 0,
  },
  {
    id: '14',
    name: 'Fresh Green Celery',
    slug: 'fresh-green-celery',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-14.png',
    price: 18,
    description: 'Fresh green celery from the sample catalog.',
    stock: 28,
  },
  {
    id: '15',
    name: 'Sandwich Bread',
    slug: 'sandwich-bread',
    category: 'Breads & Bakery',
    image: '/images/product-thumb-15.png',
    price: 18,
    description: 'Sandwich bread from the sample catalog.',
    stock: 15,
  },
  {
    id: '16',
    name: 'Honeycrisp Apples',
    slug: 'honeycrisp-apples',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-16.png',
    price: 18,
    description: 'Honeycrisp apples from the sample catalog.',
    stock: 6,
  },
  {
    id: '17',
    name: 'Whole Wheat Sandwich Bread',
    slug: 'whole-wheat-sandwich-bread-17',
    category: 'Breads & Bakery',
    image: '/images/product-thumb-17.png',
    price: 18,
    description: 'Whole wheat sandwich bread from the sample catalog.',
    stock: 3,
  },
  {
    id: '18',
    name: 'Honeycrisp Apples',
    slug: 'honeycrisp-apples-18',
    category: 'Fruits & Vegetables',
    image: '/images/product-thumb-18.png',
    price: 18,
    description: 'Honeycrisp apples from the sample catalog.',
    stock: 12,
  },
  {
    id: '19',
    name: 'Sunstar Fresh Melon Juice',
    slug: 'sunstar-fresh-melon-juice',
    category: 'Beverages',
    image: '/images/product-thumb-19.png',
    price: 18,
    description: 'Sunstar fresh melon juice from the sample catalog.',
    stock: 45,
  },
]

const featuredProductIds = new Set(['1', '4', '8', '9', '10', '11', '12', '14'])

export const featuredProducts = catalogProducts.filter((product) =>
  featuredProductIds.has(product.id),
)

export const sampleTestimonials: SampleTestimonial[] = [
  {
    image: '/images/reviewer-1.jpg',
    quote: 'I enjoy finding fresh produce and everyday favorites together in one place.',
  },
  {
    image: '/images/reviewer-2.jpg',
    quote: 'The variety makes it easy to plan meals and try something new each week.',
  },
  {
    image: '/images/reviewer-3.jpg',
    quote: 'A simple way to discover wholesome ingredients for the whole family.',
  },
]
