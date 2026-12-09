import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Leaf01Icon } from "@hugeicons/core-free-icons"

import { ArrowPillLink } from "@/components/arrow-pill-link"
import { Container } from "@/components/container"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { MobileNav, type MobileNavLink } from "@/Header/MobileNav"
import type { PlainLinkField } from "@/payload-types"
import { getGlobal } from "@/utilities/getGlobal"
import { getLinkHref } from "@/utilities/getLinkHref"

function toNavLink(link: PlainLinkField): MobileNavLink | null {
  const href = getLinkHref(link)
  return href ? { label: link.label, href, newTab: link.newTab } : null
}

export async function Header() {
  const header = await getGlobal("header")

  const items = (header.navItems ?? []).flatMap(({ link }) => toNavLink(link) ?? [])
  const cta = toNavLink(header.cta)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-2 md:grid lg:gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <HugeiconsIcon icon={Leaf01Icon} size={22} strokeWidth={1.75} className="text-terracotta" aria-hidden="true" />
          <span className="font-serif text-2xl leading-none whitespace-nowrap md:text-xl lg:text-2xl">{header.brand}</span>
        </Link>

        <NavigationMenu aria-label="Main" className="hidden justify-self-center md:flex">
          <NavigationMenuList className="gap-0 lg:gap-1">
            {items.map((item) => (
              <NavigationMenuItem key={item.href + item.label}>
                <NavigationMenuLink
                  href={item.href}
                  className="h-9 rounded-4xl px-2 py-2 font-medium lg:px-4"
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2 justify-self-end">
          {cta ? (
            <ArrowPillLink href={cta.href} newTab={cta.newTab} className="hidden sm:inline-flex">
              {cta.label}
            </ArrowPillLink>
          ) : null}
          <MobileNav brand={header.brand} items={items} cta={cta} />
        </div>
      </Container>
    </header>
  )
}
