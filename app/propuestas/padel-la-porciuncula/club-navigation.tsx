"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps } from "react"

const base = "/propuestas/padel-la-porciuncula"

export function clubHref(path: string) {
  return path === "/" ? base : `${base}${path}`
}

export function useClubPathname() {
  const pathname = usePathname()
  return pathname.slice(base.length) || "/"
}

export function ClubLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link {...props} href={href.startsWith("/") && !href.startsWith("//") ? clubHref(href) : href} />
}
