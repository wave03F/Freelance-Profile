"use client"

import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero"
import { useLang } from "@/components/language-provider"

/**
 * Thin client wrapper that feeds the mascot hero the right copy for the
 * active language. The hero itself stays presentation-only; only the words
 * swap when the EN/TH toggle changes. Technical terms (REST APIs, AWS, AI)
 * stay in English in both languages on purpose.
 */
export function SiteHero() {
  const { lang } = useLang()
  const th = lang === "th"

  return (
    <MascotPortfolioHero
      discipline={th ? "เว็บ & คลาวด์" : "Backend & Cloud"}
      tagline={th ? "รับงานฟรีแลนซ์" : "Freelance for hire"}
      collection={th ? ["ผลงาน", "ที่เลือก"] : ["Selected", "Works"]}
      reel={
        th
          ? ["รับงาน @ 2026", "เว็บ & คลาวด์"]
          : ["Open for work @ 2026", "Backend & Cloud"]
      }
      initials="BE"
      badge={th ? "จ้างเลย" : "Hire me"}
      line2={th ? "Freelance" : "Backend"}
      line3={th ? "Web" : "Cloud"}
      word="Dev"
      accent="#e5484d"
      verticalTag={th ? "รับจ้าง" : "Freelance"}
      seekingLabel={th ? "รับงาน*" : "Seeking*"}
      seeking={th ? "จ้างผมเลย" : "Hire me"}
      href="#contact"
      services={
        th
          ? ["REST APIs", "เว็บแอป", "AWS cloud", "AI"]
          : ["REST APIs", "Web apps", "AWS cloud", "AI"]
      }
      greetings={
        th
          ? [
              "สวัสดีครับ!",
              "มีโปรเจกต์อยากทำไหม?",
              "รับงานฟรีแลนซ์อยู่นะ",
              "เลื่อนลงไปดูบริการได้เลย",
            ]
          : [
              "Hi there!",
              "Got a project in mind?",
              "I'm open for freelance work.",
              "Scroll down to see what I do.",
            ]
      }
    />
  )
}
