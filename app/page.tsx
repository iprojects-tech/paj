import { SiteLayout } from "@/components/site-layout"
import { Hero } from "@/components/home/hero"
import { MissionStrip } from "@/components/home/mission-strip"
import { EventsPreview } from "@/components/home/events-preview"
import { BlogPreview } from "@/components/home/blog-preview"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <MissionStrip />
      <EventsPreview />
      <BlogPreview />
      <CtaSection />
    </SiteLayout>
  )
}
