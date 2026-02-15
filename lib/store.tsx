"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import {
  EVENTS as DEFAULT_EVENTS,
  BLOG_POSTS as DEFAULT_BLOG_POSTS,
  RESOURCES as DEFAULT_RESOURCES,
  DECANATOS as DEFAULT_DECANATOS,
  PRODUCTS as DEFAULT_PRODUCTS,
} from "./data"

// ─── Types ───────────────────────────────────────────────
export type Event = (typeof DEFAULT_EVENTS)[number]
export type BlogPost = (typeof DEFAULT_BLOG_POSTS)[number]
export type Resource = (typeof DEFAULT_RESOURCES)[number]
export type Decanato = (typeof DEFAULT_DECANATOS)[number]
export type Product = (typeof DEFAULT_PRODUCTS)[number]

interface StoreState {
  events: Event[]
  blogPosts: BlogPost[]
  resources: Resource[]
  decanatos: Decanato[]
  products: Product[]
}

interface StoreActions {
  // Events
  setEvents: (events: Event[]) => void
  addEvent: (event: Event) => void
  updateEvent: (id: string, event: Partial<Event>) => void
  deleteEvent: (id: string) => void
  // Blog
  setBlogPosts: (posts: BlogPost[]) => void
  addBlogPost: (post: BlogPost) => void
  updateBlogPost: (id: string, post: Partial<BlogPost>) => void
  deleteBlogPost: (id: string) => void
  // Resources
  setResources: (resources: Resource[]) => void
  addResource: (resource: Resource) => void
  updateResource: (id: string, resource: Partial<Resource>) => void
  deleteResource: (id: string) => void
  // Decanatos
  setDecanatos: (decanatos: Decanato[]) => void
  addDecanato: (decanato: Decanato) => void
  updateDecanato: (index: number, decanato: Partial<Decanato>) => void
  deleteDecanato: (index: number) => void
  // Products
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
}

type Store = StoreState & StoreActions

const StoreContext = createContext<Store | null>(null)

const STORAGE_KEY = "paj-toluca-store"
// Bump this version whenever default data changes to invalidate stale localStorage
const STORE_VERSION = 2
const VERSION_KEY = "paj-toluca-store-version"

function loadFromStorage(): StoreState | null {
  if (typeof window === "undefined") return null
  try {
    const ver = localStorage.getItem(VERSION_KEY)
    if (Number(ver) !== STORE_VERSION) {
      // Stale data -- clear and use defaults
      localStorage.removeItem(STORAGE_KEY)
      localStorage.setItem(VERSION_KEY, String(STORE_VERSION))
      return null
    }
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as StoreState
  } catch {}
  return null
}

function saveToStorage(state: StoreState) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    localStorage.setItem(VERSION_KEY, String(STORE_VERSION))
  } catch {}
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>(DEFAULT_EVENTS)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(DEFAULT_BLOG_POSTS)
  const [resources, setResources] = useState<Resource[]>(DEFAULT_RESOURCES)
  const [decanatos, setDecanatos] = useState<Decanato[]>(DEFAULT_DECANATOS)
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = loadFromStorage()
    if (saved) {
      setEvents(saved.events ?? DEFAULT_EVENTS)
      setBlogPosts(saved.blogPosts ?? DEFAULT_BLOG_POSTS)
      setResources(saved.resources ?? DEFAULT_RESOURCES)
      setDecanatos(saved.decanatos ?? DEFAULT_DECANATOS)
      setProducts(saved.products ?? DEFAULT_PRODUCTS)
    }
    setHydrated(true)
  }, [])

  // Persist on every change after hydration
  useEffect(() => {
    if (!hydrated) return
    saveToStorage({ events, blogPosts, resources, decanatos, products })
  }, [events, blogPosts, resources, decanatos, products, hydrated])

  // ─── CRUD helpers ──────────────────────────────────────
  const addEvent = useCallback((e: Event) => setEvents((p) => [...p, e]), [])
  const updateEvent = useCallback(
    (id: string, patch: Partial<Event>) =>
      setEvents((p) => p.map((e) => (e.id === id ? { ...e, ...patch } : e))),
    []
  )
  const deleteEvent = useCallback(
    (id: string) => setEvents((p) => p.filter((e) => e.id !== id)),
    []
  )

  const addBlogPost = useCallback((b: BlogPost) => setBlogPosts((p) => [...p, b]), [])
  const updateBlogPost = useCallback(
    (id: string, patch: Partial<BlogPost>) =>
      setBlogPosts((p) => p.map((b) => (b.id === id ? { ...b, ...patch } : b))),
    []
  )
  const deleteBlogPost = useCallback(
    (id: string) => setBlogPosts((p) => p.filter((b) => b.id !== id)),
    []
  )

  const addResource = useCallback((r: Resource) => setResources((p) => [...p, r]), [])
  const updateResource = useCallback(
    (id: string, patch: Partial<Resource>) =>
      setResources((p) => p.map((r) => (r.id === id ? { ...r, ...patch } : r))),
    []
  )
  const deleteResource = useCallback(
    (id: string) => setResources((p) => p.filter((r) => r.id !== id)),
    []
  )

  const addDecanato = useCallback((d: Decanato) => setDecanatos((p) => [...p, d]), [])
  const updateDecanato = useCallback(
    (index: number, patch: Partial<Decanato>) =>
      setDecanatos((p) => p.map((d, i) => (i === index ? { ...d, ...patch } : d))),
    []
  )
  const deleteDecanato = useCallback(
    (index: number) => setDecanatos((p) => p.filter((_, i) => i !== index)),
    []
  )

  const addProduct = useCallback((pr: Product) => setProducts((p) => [...p, pr]), [])
  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) =>
      setProducts((p) => p.map((pr) => (pr.id === id ? { ...pr, ...patch } : pr))),
    []
  )
  const deleteProduct = useCallback(
    (id: string) => setProducts((p) => p.filter((pr) => pr.id !== id)),
    []
  )

  return (
    <StoreContext.Provider
      value={{
        events, setEvents, addEvent, updateEvent, deleteEvent,
        blogPosts, setBlogPosts, addBlogPost, updateBlogPost, deleteBlogPost,
        resources, setResources, addResource, updateResource, deleteResource,
        decanatos, setDecanatos, addDecanato, updateDecanato, deleteDecanato,
        products, setProducts, addProduct, updateProduct, deleteProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used within StoreProvider")
  return ctx
}
