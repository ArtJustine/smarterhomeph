// Articles scheduled from Chiyu land here. Chiyu adds each new entry right after the
// opening line of CHIYU_POSTS, newest first. Do not rename that line.
// `content` is HTML. The older posts (ids 1 to 9) stay as JSX in app/blog/[slug]/page.tsx.

export type ChiyuPost = {
  slug: string
  title: string
  description: string // meta description
  excerpt: string
  author: string
  date: string // "December 7, 2026"
  isoDate: string // "2026-12-07"
  category: string
  readTime: string
  image: string
  content: string
}

export const CHIYU_POSTS: ChiyuPost[] = [
]

export const getChiyuPost = (slug: string) => CHIYU_POSTS.find((p) => p.slug === slug)
