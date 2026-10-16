"use client"

import * as React from "react"

const mono = 'var(--font-geist-mono),ui-monospace,monospace'

/* Shared hook: true when the user asked for reduced motion, so every effect
   here can degrade to a static, non-animated version. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

/* ----------------------------------------------------------------- Reveal */

/**
 * Fades + lifts its children into place the first time they scroll into view.
 * Uses IntersectionObserver (cheap, no scroll listener). Honors reduced motion
 * by rendering fully visible from the start.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  as?: React.ElementType
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    if (reduced) {
      setShown(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        transform: shown ? "none" : "translateY(28px)",
        opacity: shown ? 1 : 0,
        transition:
          "transform .7s cubic-bezier(.2,.7,.2,1), opacity .7s ease",
        transitionDelay: shown ? `${delay}ms` : "0ms",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </Tag>
  )
}

/* --------------------------------------------------------------- TiltCard */

/**
 * Tilts toward the pointer in 3D and lifts slightly, then springs back on
 * leave. The transform is written straight to the node (no React state per
 * frame). Disabled under reduced motion and on touch (no hover). Children
 * keep whatever border/shadow classes they already have.
 */
export function TiltCard({
  children,
  className = "",
  max = 7,
}: {
  children: React.ReactNode
  className?: string
  max?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    const rx = (-py * max).toFixed(2)
    const ry = (px * max).toFixed(2)
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`
  }
  const reset = () => {
    const el = ref.current
    if (el) el.style.transform = ""
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={className}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform .4s cubic-bezier(.2,.7,.2,1)",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  )
}

/* --------------------------------------------------------------- GrainOverlay */

/* A fractal-noise tile baked into an SVG data-URI, so the grain needs no
   image asset and no network request. Tiled small and repeated. */
const GRAIN_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

/**
 * A faint print-style grain laid over the whole viewport. Fixed, non-
 * interactive, and above the page content but below any modal. Pure CSS once
 * mounted — no per-frame work.
 */
export function GrainOverlay({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-multiply"
      style={{
        backgroundImage: `url("${GRAIN_URI}")`,
        backgroundSize: "120px 120px",
        opacity,
      }}
    />
  )
}

/* ----------------------------------------------------------- ScrollProgress */

/**
 * A thin accent bar pinned to the very top that fills left-to-right with how
 * far the page is scrolled. The width is written straight to the node inside
 * a rAF (coalesced, passive scroll listener) so it never re-renders React.
 */
export function ScrollProgress() {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0
      el.style.width = pct.toFixed(2) + "%"
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-1"
      aria-hidden="true"
    >
      <div ref={ref} className="h-full w-0 bg-[#e5484d]" />
    </div>
  )
}

/* --------------------------------------------------------- MagneticButton */

/**
 * A link styled as a button that drifts toward the pointer while it hovers,
 * then springs back on leave. The pull is a fraction of the cursor's offset
 * from the button's centre, capped so it never detaches from its text.
 * Written straight to the node; disabled under reduced motion (and harmless
 * on touch, where there is no hover to track).
 */
export function MagneticButton({
  href,
  children,
  className = "",
  strength = 0.35,
  max = 12,
  ...rest
}: {
  href: string
  children: React.ReactNode
  className?: string
  strength?: number
  max?: number
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const ref = React.useRef<HTMLAnchorElement>(null)
  const reduced = usePrefersReducedMotion()

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    const clamp = (v: number) => Math.max(-max, Math.min(max, v * strength))
    el.style.transform = `translate(${clamp(dx).toFixed(1)}px, ${clamp(dy).toFixed(1)}px)`
  }
  const reset = () => {
    const el = ref.current
    if (el) el.style.transform = ""
  }

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={className}
      style={{
        display: "inline-block",
        transition:
          "transform .35s cubic-bezier(.2,.7,.2,1), background-color .25s ease, color .25s ease, box-shadow .25s ease",
        willChange: "transform",
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

/* ---------------------------------------------------------------- Marquee */

/**
 * An infinite horizontal band of text. The track holds two identical copies
 * and slides left by exactly half its width, so the loop is seamless. Pauses
 * on hover; frozen (static) under reduced motion.
 */
export function Marquee({
  items,
  dark = false,
  speed = 30,
}: {
  items: string[]
  dark?: boolean
  speed?: number
}) {
  const reduced = usePrefersReducedMotion()
  const bg = dark ? "#111" : "#e5484d"
  const fg = dark ? "#ebebea" : "#111"
  const seq = [...items, ...items]

  return (
    <div
      className="group relative overflow-hidden border-y-2 border-[#111] py-3"
      style={{ background: bg }}
      aria-hidden="true"
    >
      <div
        className="mph-marquee flex w-max items-center whitespace-nowrap"
        style={{
          animation: reduced ? "none" : `mph-marquee ${speed}s linear infinite`,
        }}
      >
        {seq.map((item, i) => (
          <span
            key={i}
            className="mx-6 text-sm font-black uppercase tracking-[0.2em]"
            style={{ fontFamily: mono, color: fg }}
          >
            {item}
            <span className="ml-6 text-base" style={{ color: fg }}>
              ★
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes mph-marquee { to { transform: translateX(-50%); } }
        .group:hover .mph-marquee { animation-play-state: paused; }
      `}</style>
    </div>
  )
}
