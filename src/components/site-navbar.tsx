"use client"

import * as React from "react"
import { navItemsI18n, profile, ui } from "@/lib/portfolio-data"
import { useLang } from "@/components/language-provider"
import { MagneticButton } from "@/components/interactions"

const mono = 'var(--font-geist-mono),ui-monospace,monospace'

/** EN / TH pill. The active language is filled green; click the other half. */
function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div
      className={
        "inline-flex overflow-hidden border-2 border-[#111] text-xs font-black uppercase " +
        className
      }
      style={{ fontFamily: mono }}
      role="group"
      aria-label="Language"
    >
      {(["en", "th"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={
            "px-2.5 py-1 transition-colors " +
            (lang === code
              ? "bg-[#e5484d] text-[#111]"
              : "bg-[#ebebea] text-[#111]/50 hover:text-[#111]")
          }
        >
          {code}
        </button>
      ))}
    </div>
  )
}

/**
 * Sticky top navigation. Hidden over the full-height hero, then slides in
 * once the user scrolls past it. Matches the hero: paper sheet, hard ink
 * rule, mono labels, green underline wipe. Includes the EN/TH toggle.
 */
export function SiteNavbar() {
  const { tr } = useLang()
  const [shown, setShown] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      data-shown={shown}
      className="fixed inset-x-0 top-0 z-50 translate-y-[-110%] border-b-2 border-[#111] bg-[#ebebea]/90 backdrop-blur-md transition-transform duration-300 data-[shown=true]:translate-y-0"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a
          href="#top"
          className="flex items-center gap-2 text-sm font-black uppercase tracking-tight text-[#111]"
        >
          <span className="inline-block size-3 rounded-full bg-[#e5484d] ring-1 ring-[#111]" />
          {profile.name}
        </a>

        <ul
          className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.15em] text-[#111] md:flex"
          style={{ fontFamily: mono }}
        >
          {navItemsI18n.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="group relative py-1">
                {tr(item.label)}
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#e5484d] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LangToggle />
          <MagneticButton
            href="#contact"
            className="border-2 border-[#111] bg-[#e5484d] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#111] transition-[background,box-shadow] hover:shadow-[3px_3px_0_#111]"
            style={{ fontFamily: mono }}
          >
            {tr(ui.hireMe)} →
          </MagneticButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 flex-col items-center justify-center gap-1.5"
          >
            <span className="h-0.5 w-6 bg-[#111]" />
            <span className="h-0.5 w-6 bg-[#111]" />
            <span className="h-0.5 w-6 bg-[#111]" />
          </button>
        </div>
      </nav>

      {open && (
        <ul
          className="flex flex-col gap-1 border-t-2 border-[#111] px-5 py-3 text-sm font-bold uppercase tracking-wide text-[#111] md:hidden"
          style={{ fontFamily: mono }}
        >
          {navItemsI18n.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2"
              >
                {tr(item.label)}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 block border-2 border-[#111] bg-[#e5484d] px-4 py-2 text-center font-black"
            >
              {tr(ui.hireMe)} →
            </a>
          </li>
        </ul>
      )}
    </header>
  )
}
