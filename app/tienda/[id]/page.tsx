"use client"

import { notFound } from "next/navigation"
import { use } from "react"
import { useStore } from "@/lib/store"
import { ProductDetail } from "@/components/tienda/product-detail"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { products } = useStore()
  const product = products.find((p) => p.id === id)
  if (!product) notFound()

  return <ProductDetail product={product} />
}
