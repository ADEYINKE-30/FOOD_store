export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  image: string
  readingTime: string
  paragraphs: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'keep-leafy-greens-fresh',
    title: 'A few simple ways to keep leafy greens fresh',
    excerpt: 'A little preparation can make greens easier to reach for during the week.',
    category: 'Kitchen tips',
    image: '/images/post-thumbnail-3.jpg',
    readingTime: '3 min read',
    paragraphs: [
      'Start by removing any leaves that are damaged, then make sure the rest are dry before storing them. Excess moisture can make tender greens wilt more quickly.',
      'Keep greens in a clean container with a paper towel to absorb moisture, and store them in the refrigerator. Wash just before you use them if that works better for your routine.',
      'For a quick meal, add a handful to a sandwich, pasta, soup, or grain bowl. Keeping washed greens visible can make them an easy addition to everyday cooking.',
    ],
  },
  {
    slug: 'everyday-pantry-staples',
    title: 'Build an everyday pantry that works for you',
    excerpt: 'A small set of versatile ingredients can help make weeknight meals simpler.',
    category: 'Pantry ideas',
    image: '/images/post-thumbnail-1.jpg',
    readingTime: '4 min read',
    paragraphs: [
      'Choose staples that fit the meals you already enjoy. Grains, pasta, beans, cooking oil, and a few favorite spices can form a flexible starting point without filling every shelf.',
      'Store dry goods in clean, sealed containers and label them with the date opened. Keep the ingredients you use most often where they are easy to reach.',
      'Before shopping, take a quick look at what you have. A short list based on a few planned meals can help you use existing ingredients and avoid buying duplicates.',
    ],
  },
  {
    slug: 'colorful-market-bowl',
    title: 'Put together a colorful market bowl',
    excerpt: 'Use what is in season to make a flexible lunch or dinner bowl.',
    category: 'Recipes',
    image: '/images/post-thumbnail-2.jpg',
    readingTime: '3 min read',
    paragraphs: [
      'Start with a base such as rice, grains, or leafy greens. Add a mix of vegetables you enjoy, using cooked and fresh ingredients for different textures.',
      'Add a source of protein, then finish with a simple dressing made from ingredients already in your kitchen. Lemon, oil, herbs, and a little seasoning are an easy place to start.',
      'There is no fixed ingredient list for a market bowl. Swap components based on what you have and serve each part separately so everyone can build their own.',
    ],
  },
]
