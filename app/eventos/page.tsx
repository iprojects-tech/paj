import { SiteLayout } from "@/components/site-layout"
import { PageHeader } from "@/components/page-header"
import { EventsList } from "@/components/eventos/events-list"

export const metadata = {
  title: "Eventos | PAJ Toluca",
  description: "Proximos eventos, retiros y encuentros de la Pastoral de Adolescentes y Jovenes de Toluca.",
}

export default function EventosPage() {
  return (
    <SiteLayout>
      <PageHeader
        title="Eventos"
        subtitle="Retiros, encuentros, formaciones y celebraciones para la juventud de nuestra arquidiocesis."
        number="01"
        image="/images/event-2.jpg"
      />
      <EventsList />
    </SiteLayout>
  )
}
