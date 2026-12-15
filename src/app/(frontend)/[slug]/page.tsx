import type { Metadata } from 'next'
import config from '@payload-config'
import { draftMode } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { getPayload } from 'payload'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { getPage } from '@/utilities/getPage'

type Args = {
  params: Promise<{ slug: string }>
}

// Prerender every published page except `home` (served at `/`). Pages published later render on demand.
export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const pages = await payload.find({
    collection: 'pages',
    where: { slug: { not_equals: 'home' } },
    select: { slug: true },
    limit: 1000,
    pagination: false,
    overrideAccess: false,
  })
  return pages.docs.flatMap(({ slug }) => (slug ? [{ slug }] : []))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(decodeURIComponent(slug))
  return {
    title: page?.meta?.title ?? page?.title ?? undefined,
    description: page?.meta?.description ?? undefined,
  }
}

export default async function Page({ params }: Args) {
  const { slug: rawSlug } = await params
  const slug = decodeURIComponent(rawSlug)

  // The home page lives at `/`; never serve a second copy at `/home`.
  if (slug === 'home') redirect('/')

  const { isEnabled: draft } = await draftMode()
  const page = await getPage(slug)
  if (!page) notFound()

  return (
    <main className="flex-1">
      {draft && <LivePreviewListener />}
      <RenderHero {...page.hero} />
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
