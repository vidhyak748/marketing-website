import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { notFound } from "next/navigation"

import { LivePreviewListener } from "@/components/LivePreviewListener"
import { RenderBlocks } from "@/blocks/RenderBlocks"
import { RenderHero } from "@/heros/RenderHero"
import { generateMeta } from "@/utilities/generateMeta"
import { getGlobal } from "@/utilities/getGlobal"
import { getPage } from "@/utilities/getPage"
import { buildHomeStructuredData, serializeJsonLd } from "@/utilities/structuredData"

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta(await getPage("home"))
}

export default async function Home() {
  const { isEnabled: draft } = await draftMode()
  const page = await getPage("home")
  if (!page) notFound()

  const [settings, header] = await Promise.all([getGlobal("siteSettings"), getGlobal("header")])
  const structuredData = buildHomeStructuredData({ page, settings, header })

  return (
    <main className="flex-1">
      {/* Structured data: tells Google who the practice is, where it serves, its languages and hours. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      {draft && <LivePreviewListener />}
      <RenderHero {...page.hero} />
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
