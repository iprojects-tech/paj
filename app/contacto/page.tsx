import { SiteLayout } from "@/components/site-layout"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contacto/contact-form"

export const metadata = {
  title: "Contacto | PAJ Toluca",
  description: "Comunicate con la Pastoral de Adolescentes y Jovenes de Toluca.",
}

export default function ContactoPage() {
  return (
    <SiteLayout>
      <PageHeader
        title="Contacto"
        subtitle="Estamos para servirte. Escribenos y nos pondremos en contacto contigo."
        number="05"
        image="/images/event-3.jpg"
      />
      <ContactForm />
    </SiteLayout>
  )
}
