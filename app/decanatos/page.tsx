import { SiteLayout } from "@/components/site-layout"
import { PageHeader } from "@/components/page-header"
import { DecanatosDirectory } from "@/components/decanatos/directory"

export const metadata = {
  title: "Decanatos | PAJ Toluca",
  description: "Directorio de decanatos y coordinadores de la Pastoral Juvenil en la Arquidiocesis de Toluca.",
}

export default function DecanatosPage() {
  return (
    <SiteLayout>
      <PageHeader
        title="Decanatos"
        subtitle="Directorio de los decanatos de la Arquidiocesis de Toluca y sus coordinadores de pastoral juvenil."
        number="04"
        image="/images/event-1.jpg"
      />
      <DecanatosDirectory />
    </SiteLayout>
  )
}
