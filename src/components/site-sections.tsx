"use client"

import {
  pitch,
  processSteps,
  profile,
  projects,
  saleHeadings,
  services,
  ui,
  valuePoints,
} from "@/lib/portfolio-data"
import { useLang } from "@/components/language-provider"
import { Reveal, TiltCard, MagneticButton } from "@/components/interactions"

/* ------------------------------------------------------------------------
   Client-facing sales sections, bilingual (EN / TH via useLang). Same
   brutalist/editorial language as the hero (mascot-portfolio-hero): oversized
   Archivo Black display type, a flat paper sheet (#ebebea) ruled in ink
   (#111), one red accent (#e5484d), and hard offset shadows. Copy speaks to
   the CLIENT ("what you get"). These are Client Components so they re-render
   when the language toggles.
------------------------------------------------------------------------- */

/* Resolved once at module load (build time) so it stays static and does not
   trip Next.js 16's blocking-prerender guard on `new Date()`. */
const YEAR = new Date().getFullYear()

const display =
  'var(--font-display),"Archivo Black","Arial Black",system-ui,sans-serif'
const mono = 'var(--font-geist-mono),ui-monospace,monospace'

/* Per-letter hover for the giant section headings: each glyph lifts and turns
   red on hover. Injected once; scoped to the .sh-title class. */
const HEAD_CSS = `
.sh-title{display:inline-block;}
.sh-ch{display:inline-block;transition:transform .3s cubic-bezier(.3,1.6,.5,1),color .2s ease;will-change:transform;}
.sh-ch:hover{transform:translateY(-.09em) rotate(-4deg);color:#e5484d;}
@media (prefers-reduced-motion: reduce){.sh-ch{transition:none;}.sh-ch:hover{transform:none;}}
`

/** Splits a heading into hoverable per-letter spans (spaces kept unbreakable). */
function splitChars(text: string) {
  return Array.from(text).map((c, i) => (
    <span key={i} className="sh-ch">
      {c === " " ? "\u00A0" : c}
    </span>
  ))
}

/* -------------------------------------------------------- section heading */

function SectionHead({
  index,
  kicker,
  title,
  dark = false,
}: {
  index: string
  kicker: string
  title: string
  dark?: boolean
}) {
  const ink = dark ? "#ebebea" : "#111"
  return (
    <Reveal className="mb-14">
      <style>{HEAD_CSS}</style>
      <div className="flex items-center gap-3">
        <span
          className="inline-flex items-center justify-center rounded-full border-2 bg-[#e5484d] px-3 py-1 text-xs font-black uppercase tracking-widest text-[#111]"
          style={{ fontFamily: mono, borderColor: ink }}
        >
          {index}
        </span>
        <span
          className="text-xs font-bold uppercase tracking-[0.3em]"
          style={{ fontFamily: mono, color: `${ink}8c` }}
        >
          {kicker}
        </span>
        <span className="h-0.5 flex-1" style={{ backgroundColor: ink }} />
      </div>
      <h2
        className="sh-title mt-4 text-[clamp(2.75rem,11vw,8rem)] uppercase leading-[0.86] tracking-[-0.04em]"
        style={{ fontFamily: display, color: ink }}
        aria-label={title}
      >
        <span aria-hidden="true">{splitChars(title)}</span>
      </h2>
    </Reveal>
  )
}

/* --------------------------------------------------------------- Services */

export function ServicesSection() {
  const { tr } = useLang()
  return (
    <section id="services" className="border-t-2 border-[#111] bg-[#ebebea]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHead
          index="01"
          kicker={tr(saleHeadings.services.kicker)}
          title={saleHeadings.services.title}
        />
        <p className="-mt-8 mb-12 max-w-2xl text-lg leading-relaxed text-[#111]/75">
          {tr(pitch.servicesIntro)}
        </p>

        <div className="grid gap-7 lg:grid-cols-2">
          {services.map((svc, i) => (
            <Reveal key={svc.title} delay={(i % 2) * 90}>
            <TiltCard className="h-full">
            <article
              className="group relative flex h-full flex-col border-2 border-[#111] bg-white transition-shadow duration-200 hover:shadow-[10px_10px_0_#e5484d]"
            >
              {svc.badge && (
                <span className="absolute -top-3 right-5 z-10 border-2 border-[#111] bg-[#e5484d] px-3 py-0.5 text-xs font-black uppercase tracking-wide text-[#111]">
                  {tr(svc.badge)}
                </span>
              )}

              <div className="flex items-center justify-between border-b-2 border-[#111] px-5 py-2">
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-[#111]/50"
                  style={{ fontFamily: mono }}
                >
                  Service / {String(i + 1).padStart(2, "0")}
                </span>
                <span className="size-2.5 rounded-full bg-[#e5484d] ring-1 ring-[#111]" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3
                  className="text-2xl uppercase leading-none tracking-tight text-[#111] transition-colors group-hover:text-[#c2282d] sm:text-3xl"
                  style={{ fontFamily: display }}
                >
                  {svc.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111]/70">
                  {tr(svc.description)}
                </p>

                <ul className="mt-5 flex-1 space-y-2">
                  {svc.includes.map((item, b) => (
                    <li
                      key={b}
                      className="flex gap-2.5 text-sm leading-snug text-[#111]/80"
                    >
                      <span
                        className="shrink-0 text-[#e5484d]"
                        style={{ fontFamily: mono }}
                      >
                        ✓
                      </span>
                      {tr(item)}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t-2 border-[#111] pt-5">
                  <span
                    className="text-lg font-black uppercase text-[#111]"
                    style={{ fontFamily: display }}
                  >
                    {tr(svc.price)}
                  </span>
                  <MagneticButton
                    href="#contact"
                    className="border-2 border-[#111] bg-[#111] px-4 py-1.5 text-xs font-black uppercase tracking-wide text-[#ebebea] transition-colors hover:bg-[#e5484d] hover:text-[#111]"
                  >
                    {tr(ui.interested)} →
                  </MagneticButton>
                </div>
              </div>
            </article>
            </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Why me / value */

export function ValueSection() {
  const { tr } = useLang()
  return (
    <section id="why" className="border-t-2 border-[#111] bg-[#111]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHead
          index="02"
          kicker={tr(saleHeadings.value.kicker)}
          title={saleHeadings.value.title}
          dark
        />
        <p className="-mt-8 mb-12 max-w-2xl text-lg leading-relaxed text-[#ebebea]/75">
          {tr(pitch.valueIntro)}
        </p>

        <div className="grid gap-0 border-2 border-[#ebebea] sm:grid-cols-2">
          {valuePoints.map((point, i) => (
            <div
              key={i}
              className={`p-7 ${i % 2 === 0 ? "sm:border-r-2" : ""} ${
                i < valuePoints.length - 1 ? "border-b-2 sm:border-b-0" : ""
              } ${i < valuePoints.length - 2 ? "sm:border-b-2" : ""}`}
              style={{ borderColor: "#ebebea" }}
            >
              <div className="flex items-baseline gap-3">
                <span
                  className="text-3xl leading-none text-[#e5484d]"
                  style={{ fontFamily: display }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="text-xl uppercase tracking-tight text-[#ebebea]"
                  style={{ fontFamily: display }}
                >
                  {tr(point.title)}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#ebebea]/70">
                {tr(point.body)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Process */

export function ProcessSection() {
  const { tr } = useLang()
  return (
    <section id="process" className="border-t-2 border-[#111] bg-[#ebebea]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHead
          index="03"
          kicker={tr(saleHeadings.process.kicker)}
          title={saleHeadings.process.title}
        />

        <div className="grid gap-0 border-2 border-[#111] md:grid-cols-4">
          {processSteps.map((step, i) => (
            <div
              key={step.step}
              className={`p-6 ${
                i < processSteps.length - 1
                  ? "border-b-2 md:border-b-0 md:border-r-2"
                  : ""
              } border-[#111]`}
            >
              <span
                className="block text-5xl leading-none text-[#111]/15"
                style={{ fontFamily: display }}
              >
                {step.step}
              </span>
              <h3
                className="mt-4 text-lg uppercase tracking-tight text-[#111]"
                style={{ fontFamily: display }}
              >
                {tr(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#111]/70">
                {tr(step.body)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------- Work */

/** A placeholder "#" means there is no real link yet, so the button is hidden. */
function hasLink(url?: string) {
  return typeof url === "string" && url.length > 0 && url !== "#"
}

export function WorkSection() {
  const { tr } = useLang()
  return (
    <section id="work" className="border-t-2 border-[#111] bg-[#ebebea]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHead
          index="04"
          kicker={tr(saleHeadings.work.kicker)}
          title={saleHeadings.work.title}
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 90}>
            <TiltCard className="h-full" max={5}>
            <article
              className="group flex h-full flex-col border-2 border-[#111] bg-white transition-shadow duration-200 hover:shadow-[10px_10px_0_#e5484d]"
            >
              <div className="flex items-center justify-between border-b-2 border-[#111] px-5 py-2">
                <span
                  className="text-xs font-black uppercase tracking-[0.25em] text-[#111]/50"
                  style={{ fontFamily: mono }}
                >
                  Work / {String(i + 1).padStart(2, "0")}
                </span>
                <span className="size-2.5 rounded-full bg-[#e5484d] ring-1 ring-[#111]" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3
                  className="text-2xl uppercase leading-none tracking-tight text-[#111] transition-colors group-hover:text-[#c2282d] sm:text-3xl"
                  style={{ fontFamily: display }}
                >
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#111]/70">
                  {project.tagline}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#111] px-2 py-0.5 text-[0.7rem] font-bold text-[#111]"
                      style={{ fontFamily: mono }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(hasLink(project.demo) || hasLink(project.source)) && (
                  <div className="mt-6 flex gap-3 border-t-2 border-[#111] pt-5">
                    {hasLink(project.demo) && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-2 border-[#111] bg-[#111] px-4 py-1.5 text-xs font-black uppercase tracking-wide text-[#ebebea] transition-colors hover:bg-[#e5484d] hover:text-[#111]"
                      >
                        {tr(ui.viewDemo)} →
                      </a>
                    )}
                    {hasLink(project.source) && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-2 border-[#111] px-4 py-1.5 text-xs font-black uppercase tracking-wide text-[#111] transition-colors hover:bg-[#111] hover:text-[#ebebea]"
                      >
                        {tr(ui.sourceCode)}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
            </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Contact */

export function ContactSection() {
  const { tr } = useLang()
  const contacts: { label: string; value: string; href: string }[] = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^0-9+]/g, "")}`,
    },
    { label: "GitHub", value: profile.githubLabel, href: profile.github },
  ]

  return (
    <section id="contact" className="border-t-2 border-[#111] bg-[#e5484d]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <div className="mb-10 flex items-center gap-3">
          <span
            className="inline-flex items-center justify-center rounded-full border-2 border-[#111] bg-[#ebebea] px-3 py-1 text-xs font-black uppercase tracking-widest text-[#111]"
            style={{ fontFamily: mono }}
          >
            05
          </span>
          <span
            className="text-xs font-bold uppercase tracking-[0.3em] text-[#111]/70"
            style={{ fontFamily: mono }}
          >
            {tr(saleHeadings.contact.kicker)}
          </span>
          <span className="h-0.5 flex-1 bg-[#111]" />
        </div>

        <h2
          className="text-[clamp(3rem,13vw,10rem)] uppercase leading-[0.82] tracking-[-0.05em] text-[#111]"
          style={{ fontFamily: display }}
        >
          {saleHeadings.contact.title}*
        </h2>

        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-[#111]">
          {tr(pitch.contactIntro)}
        </p>

        <div className="mt-12 grid gap-0 border-2 border-[#111] bg-[#111] sm:grid-cols-3">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.label === "GitHub" ? "_blank" : undefined}
              rel={c.label === "GitHub" ? "noopener noreferrer" : undefined}
              className="group bg-[#111] p-6 transition-colors hover:bg-[#e5484d] [&:not(:last-child)]:border-b-2 [&:not(:last-child)]:border-[#e5484d] sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-r-2"
            >
              <p
                className="text-xs font-black uppercase tracking-[0.3em] text-[#e5484d] group-hover:text-[#111]"
                style={{ fontFamily: mono }}
              >
                {c.label}
              </p>
              <p className="mt-2 break-all text-lg font-black text-[#ebebea] group-hover:text-[#111]">
                {c.value}
              </p>
              <span
                className="mt-3 inline-block text-sm text-[#ebebea]/60 group-hover:text-[#111]"
                style={{ fontFamily: mono }}
              >
                →
              </span>
            </a>
          ))}
        </div>

        <p
          className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#111]/70"
          style={{ fontFamily: mono }}
        >
          * {tr(ui.remoteOrOnsite)} · {profile.location}
        </p>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- Footer */

export function SiteFooter() {
  const { tr } = useLang()
  return (
    <footer className="border-t-2 border-[#111] bg-[#111]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center">
        <p
          className="text-2xl uppercase leading-none tracking-tight text-[#ebebea]"
          style={{ fontFamily: display }}
        >
          {profile.name}
        </p>
        <div
          className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-[#ebebea]/70"
          style={{ fontFamily: mono }}
        >
          <a href={`mailto:${profile.email}`} className="hover:text-[#e5484d]">
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#e5484d]"
          >
            GitHub
          </a>
          <a href="#top" className="hover:text-[#e5484d]">
            ↑ {tr(ui.backToTop)}
          </a>
        </div>
        <p className="text-xs text-[#ebebea]/45" style={{ fontFamily: mono }}>
          © {YEAR} — {tr(ui.availableForHire)}
        </p>
      </div>
    </footer>
  )
}
