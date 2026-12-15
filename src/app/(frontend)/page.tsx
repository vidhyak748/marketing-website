import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { notFound } from "next/navigation"

import { LivePreviewListener } from "@/components/LivePreviewListener"
import { RenderBlocks } from "@/blocks/RenderBlocks"
import { RenderHero } from "@/heros/RenderHero"
import { getPage } from "@/utilities/getPage"

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home")
  return {
    title: page?.meta?.title ?? undefined,
    description: page?.meta?.description ?? undefined,
  }
}

export default async function Home() {
  const { isEnabled: draft } = await draftMode()
  const page = await getPage("home")
  if (!page) notFound()

  return (
    <main className="flex-1">
      {draft && <LivePreviewListener />}
      <RenderHero {...page.hero} />
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
