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
      discipline={th ? "นักพัฒนา Backend" : "Backend Developer"}
      tagline={th ? "ระบบหลังบ้านที่ใช้งานได้จริง" : "Backend that works in practice"}
      collection={th ? ["ผลงาน", "ที่เลือก"] : ["Selected", "Works"]}
      reel={
        th
          ? ["รับงาน @ 2026", "NestJS · TypeScript · PostgreSQL"]
          : ["Open for work @ 2026", "NestJS · TypeScript · PostgreSQL"]
      }
      initials="BE"
      badge={th ? "จ้างเลย" : "Hire me"}
      line2={th ? "Backend" : "Backend"}
      line3={th ? "REST" : "REST"}
      word="APIs"
      accent="#e5484d"
      verticalTag={th ? "หลังบ้าน" : "Backend"}
      seekingLabel={th ? "รับงาน*" : "Seeking*"}
      seeking={th ? "ดูบริการ" : "Explore services"}
      href="#services"
      services={
        th
          ? ["API fixes", "Custom REST APIs", "Backend architecture", "NestJS"]
          : ["API fixes", "Custom REST APIs", "Backend architecture", "NestJS"]
      }
      greetings={
        th
          ? [
              "สวัสดีครับ!",
              "มีปัญหา API หรือ backend อยู่ไหม?",
              "รับแก้ API และพัฒนา REST API",
              "เลื่อนลงไปดูบริการได้เลย",
            ]
          : [
              "Hi there!",
              "Got an API or backend problem?",
              "I fix APIs and build REST backends.",
              "Scroll down to explore services.",
            ]
      }
    />
  )
}
