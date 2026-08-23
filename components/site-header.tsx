"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/career", label: "Experience" },
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",")

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileDialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const dialog = mobileDialogRef.current
    const firstFocusable = dialog?.querySelector<HTMLElement>(focusableSelector)
    firstFocusable?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setMobileOpen(false)
        requestAnimationFrame(() => menuButtonRef.current?.focus())
        return
      }

      if (event.key !== "Tab" || !dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1)

      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileOpen])

  const closeMobileMenu = (restoreFocus = false) => {
    setMobileOpen(false)
    if (restoreFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }

  const isActiveRoute = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`))

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="text-body-sm font-semibold font-heading tracking-tight text-foreground hover:text-brand-primary transition-colors shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Bryan Cash
        </Link>

        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary navigation"
        >
          {navLinks.map(({ href, label }) => {
            const isActive = isActiveRoute(href)

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-2.5 py-1.5 text-body-sm font-medium whitespace-nowrap rounded-md transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "text-brand-primary font-medium bg-brand-soft"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]"
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-haspopup="dialog"
          aria-controls="mobile-site-menu"
          onClick={() =>
            mobileOpen ? closeMobileMenu(true) : setMobileOpen(true)
          }
          className={cn(
            "lg:hidden inline-flex items-center justify-center rounded-md border border-border/60 bg-card/50 text-foreground",
            "h-11 w-11 transition-colors",
            "hover:border-brand-primary/40 hover:text-brand-primary hover:bg-brand-soft",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
        >
          {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {mobileOpen ? (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => closeMobileMenu(true)}
            aria-hidden="true"
          />

          <div
            id="mobile-site-menu"
            ref={mobileDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="lg:hidden fixed top-16 left-0 right-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-xl shadow-lg"
          >
            <button
              type="button"
              onClick={() => closeMobileMenu(true)}
              className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-3 focus:z-10 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-body-sm focus:font-medium focus:text-foreground focus:outline-none focus:ring-2 focus:ring-border-focus/70 focus:ring-offset-2 focus:ring-offset-background"
            >
              Close navigation menu
            </button>

            <nav aria-label="Mobile navigation">
              <ul className="px-4 py-3 space-y-1">
                {navLinks.map(({ href, label }) => {
                  const isActive = isActiveRoute(href)

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => closeMobileMenu(false)}
                        className={cn(
                          "flex items-center rounded-md px-3 min-h-11 text-body transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                          isActive
                            ? "text-brand-primary font-medium bg-brand-soft"
                            : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]"
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  )
}
