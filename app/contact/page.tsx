import type { Metadata } from 'next'
import { TalkSection } from '@/components/contact/talk-section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  '/contact',
  'Contact the Warsaw studio',
  'Tell Peyote Labs what you need — website, SEO, audit, creatives, ads, or a product partnership. We usually reply within one business day from the studio inbox.',
)

export default function ContactPage() {
  return <TalkSection as="h1" />
}
