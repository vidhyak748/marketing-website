import { notFound } from "next/navigation"

import { RenderBlocks } from "@/blocks/RenderBlocks"
import { RenderHero } from "@/heros/RenderHero"
import { getPage } from "@/utilities/getPage"

export default async function Home() {
  const page = await getPage("home")
  if (!page) notFound()

  return (
    <main className="flex-1">
      <RenderHero {...page.hero} />
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
