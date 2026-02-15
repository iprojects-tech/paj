import { SiteLayout } from "@/components/site-layout"
import { PageHeader } from "@/components/page-header"
import { BlogList } from "@/components/blog/blog-list"

export const metadata = {
  title: "Actualidad | PAJ Toluca",
  description: "Reflexiones, noticias y testimonios de la Pastoral de Adolescentes y Jovenes de Toluca.",
}

export default function BlogPage() {
  return (
    <SiteLayout>
      <PageHeader
        title="Actualidad"
        subtitle="Reflexiones, noticias pastorales y testimonios de la comunidad juvenil."
        number="03"
        image="/images/blog-3.jpg"
      />
      <BlogList />
    </SiteLayout>
  )
}
