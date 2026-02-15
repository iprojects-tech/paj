import { SiteLayout } from "@/components/site-layout"
import { PageHeader } from "@/components/page-header"
import { ResourcesList } from "@/components/recursos/resources-list"

export const metadata = {
  title: "Recursos | PAJ Toluca",
  description: "Material de formacion, guias, cantos y dinamicas para la pastoral juvenil.",
}

export default function RecursosPage() {
  return (
    <SiteLayout>
      <PageHeader
        title="Recursos"
        subtitle="Material de formacion, guias pastorales, cantos liturgicos y dinamicas para la animacion juvenil."
        number="02"
        image="/images/blog-1.jpg"
      />
      <ResourcesList />
    </SiteLayout>
  )
}
