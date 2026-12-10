import Image from "next/image"
import Link from "next/link"

import { ArrowPillLink } from "@/components/arrow-pill-link"
import { Container } from "@/components/container"
import { Reveal } from "@/components/motion/reveal"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { MobileNav, type MobileNavLink } from "@/Header/MobileNav"
import type { Header as HeaderGlobal, PlainLinkField } from "@/payload-types"
import { getGlobal } from "@/utilities/getGlobal"
import { getLinkHref } from "@/utilities/getLinkHref"

function toNavLink(link: PlainLinkField): MobileNavLink | null {
  const href = getLinkHref(link)
  return href ? { label: link.label, href, newTab: link.newTab } : null
}

/** `upload` fields are an id until populated; only render when the doc is present. */
function resolveLogo(logo: HeaderGlobal["logo"]) {
  return logo && typeof logo === "object" && logo.url ? logo : null
}

export async function Header() {
  const header = await getGlobal("header")

  const items = (header.navItems ?? []).flatMap(({ link }) => toNavLink(link) ?? [])
  const cta = toNavLink(header.cta)
  const logo = resolveLogo(header.logo)

  return (
    // Soft fade-down once on load. Settles to `transform: none`, so sticky and the backdrop blur behave as before.
    <Reveal as="header" on="mount" y={-8} duration={0.9} className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-2 md:grid lg:gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="flex items-center gap-2 md:gap-1.5 lg:gap-2.5 justify-self-start rounded-lg whitespace-nowrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {logo ? (
            <Image
              src={logo.url!}
              alt=""
              width={logo.width ?? 401}
              height={logo.height ?? 401}
              sizes="44px"
              priority
              className="size-10 shrink-0 object-contain md:size-9 lg:size-11"
            />
          ) : null}
          <span className="flex flex-col gap-0.5">
            <span className="font-heading text-lg leading-none font-bold tracking-tight text-foreground md:text-base lg:text-xl">{header.brand}</span>
            {header.byline ? (
              <span className="font-sans text-xs leading-none text-muted-foreground">{header.byline}</span>
            ) : null}
          </span>
        </Link>

        <NavigationMenu aria-label="Main" className="hidden justify-self-center md:flex">
          <NavigationMenuList className="gap-0 lg:gap-1">
            {items.map((item) => (
              <NavigationMenuItem key={item.href + item.label}>
                <NavigationMenuLink
                  href={item.href}
                  className="h-9 rounded-4xl px-2 py-2 font-medium md:px-1 lg:px-4"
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
          <MobileNav brand={header.brand} logo={logo} items={items} cta={cta} />
        </div>
      </Container>
    </Reveal>
  )
}
