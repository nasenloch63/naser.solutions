"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "@/components/site-link"
import {
  Aperture,
  ArrowLeft,
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  Clapperboard,
  Film,
  Flame,
  Instagram,
  Mail,
  MessageCircle,
  Mic,
  Play,
  Sliders,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Wind,
  Zap,
} from "lucide-react"
import { GenZCameraHero3D } from "@/components/gen-z-camera-hero-3d"
import { BUSINESS_EMAIL } from "@/lib/seo"

const MARQUEE_ITEMS = [
  "HIGH QUALITY CINEMATIC REELS",
  "VIDEOGRAFIE",
  "UGC CONTENT",
  "EDITORIAL FOTOGRAFIE",
  "PERFORMANCE MARKETING",
  "SONY ALPHA 7 III",
  "DJI OSMO POCKET 3",
  "DJI DROHNE & 4× DJI MIKROS",
]

const SERVICES = [
  {
    id: "reels",
    eyebrow: "FLAGSHIP · 9:16",
    title: "High Quality Cinematic Reels",
    description:
      "Kino-Ästhetik im Hochformat. Wir verbinden Vollformat-Optik (Sony Alpha 7 III), flüssige Gimbal-Bewegungen, Film-Color-Grading und druckvolles Sound Design mit starken 3-Sekunden-Hooks.",
    highlights: ["4K Cinema Look", "Custom Sound Design & SFX", "Color Grading im Kinolook", "Scroll-Stopper Hook-Struktur"],
    icon: Film,
    featured: true,
  },
  {
    id: "videografie",
    eyebrow: "PRODUCTION",
    title: "Videografie",
    description:
      "Commercials, Gewinnspiel-Reels, Event-Aftermovies, Sport- & Vereinsproduktionen (u. a. Kassel United) sowie Markenfilme – komplett inhouse mit eigenem Kamera-, Audio- und Drohnen-Setup.",
    highlights: ["Brand Films & Gewinnspiel-Reels", "Sport- & Event-Videografie", "Luftaufnahmen per DJI Drohne"],
    icon: Video,
    featured: false,
  },
  {
    id: "ugc",
    eyebrow: "CREATOR ENGINE",
    title: "UGC Content",
    description:
      "Authentischer User Generated Content mit echtem Gen-Z-Vibe. Skripting, Dreh mit DJI Osmo Pocket 3 & 4× DJI Wireless-Mikros sowie Hook-Variationen für TikTok, Instagram Reels & Ads.",
    highlights: ["Authentische Skripte & Hooks", "Mehrpersonen-Audio (4× DJI)", "Organic & Paid Ad Ready"],
    icon: Users,
    featured: false,
  },
  {
    id: "fotografie",
    eyebrow: "VISUAL IDENTITY",
    title: "Fotografie",
    description:
      "Editorial-Kampagnen, Gastro-, Lifestyle-, Event- und Produktfotografie mit Vollformat-Schärfe, markanter Lichtführung und professioneller Mediengestaltungs-Retusche.",
    highlights: ["Editorial & Campaign Shoots", "Produkt, Gastro & Lifestyle", "High-End Retusche"],
    icon: Camera,
    featured: false,
  },
  {
    id: "marketing",
    eyebrow: "GROWTH & REACH",
    title: "Marketing",
    description:
      "Content allein reicht nicht – wir verbinden kreative Produktion mit Social-Media-Strategie, Gewinnspiel-Kampagnen, Creative Testing und Performance-Marketing.",
    highlights: ["Social Media & Reichweite", "Gewinnspiel- & Launch-Kampagnen", "Paid Reels & Growth"],
    icon: TrendingUp,
    featured: false,
  },
]

const GEAR_ITEMS = [
  {
    category: "MAIN CAMERA",
    name: "Sony Alpha 7 III",
    subtitle: "Vollformat-Hybrid-Kamera",
    desc: "Scharfer Vollformat-Kinolook bei Low-Light, starke Dynamik für High Quality Cinematic Reels, Videografie & Editorial Fotografie.",
    icon: Aperture,
  },
  {
    category: "GIMBAL & UGC",
    name: "DJI Osmo Pocket 3",
    subtitle: "4K 3-Achsen-Gimbal-Kamera",
    desc: "Butterweiche Kamerafahrten, schnelle Run-and-Gun-Übergänge, vertikale 9:16-Aufnahmen und spontane Behind-the-Scenes & UGC-Drehs.",
    icon: Video,
  },
  {
    category: "AUDIO SYSTEM",
    name: "4× DJI Mikrofone",
    subtitle: "Wireless Multi-Channel Audio",
    desc: "Glasklarer Ton für bis zu vier Personen gleichzeitig – ideal für Interviews, Gewinnspiel-Moderationen, Creator-Talks und Outdoor-Drehs.",
    icon: Mic,
  },
  {
    category: "AERIAL CINEMA",
    name: "DJI Drohne",
    subtitle: "Cinematic Aerial Footage",
    desc: "Spektakuläre Luftaufnahmen, Location-Reveals und dynamische Establishing Shots für Events, Vereine, Gastronomie und Brand Films.",
    icon: Wind,
  },
]

const REFERENCES = [
  {
    badge: "INSTAGRAM REEL · REFERENZ",
    client: "Coco Bar Kassel",
    title: "iPhone 14 Gewinnspiel-Reel",
    description:
      "Konzeption, Videografie, Ton und dynamischer Reel-Schnitt für das Gewinnspiel-Video der COCO Bar & Lounge Kassel auf Instagram – direkt gedreht an der Location mit klarem Hook, Untertiteln und Social-First-Pacing.",
    tags: ["Cinematic Reel", "Videografie", "Gewinnspiel-Kampagne", "Instagram"],
    ctaLabel: "Reel auf Instagram ansehen",
    url: "https://www.instagram.com/cocobar.kassel/reel/DfhWwegMg3O/",
    handle: "@cocobar.kassel",
    icon: Instagram,
  },
  {
    badge: "EIGENPROJEKT · LAUFENDE PRODUKTION",
    client: "Kassel United",
    title: "Videografie, Spieltags-Reels & Markenauftritt",
    description:
      "Yasin und Zein führen Kassel United gemeinsam und produzieren dort regelmäßig die komplette Videografie – von Spieltags-Highlights über Community-Content bis zu Social-Media-Clips.",
    tags: ["Gemeinsame Leitung", "Videografie", "Social Content", "Branding"],
    ctaLabel: "Kassel United Website ansehen",
    url: "https://www.kassel-united.de/",
    handle: "kassel-united.de",
    icon: Award,
  },
]

const FORMAT_SHOWCASE = [
  {
    ratio: "9:16",
    badge: "VIRAL REELS",
    title: "Cinematic Reel Pack",
    subtitle: "High-Retention Reels für Instagram & TikTok",
    specs: ["Sony Alpha 7 III + Osmo Pocket 3", "Film-LUT Grading", "Sound-FX & Captions"],
    accent: "from-purple-500/35 via-fuchsia-500/20 to-transparent",
  },
  {
    ratio: "9:16",
    badge: "UGC & GEWINNSPIEL",
    title: "UGC & Promo Sprint",
    subtitle: "Authentische Videos & Gewinnspiel-Kampagnen",
    specs: ["4× DJI Wireless-Mikros", "Hook-Skripte & Moderation", "Meta & TikTok Ready"],
    accent: "from-fuchsia-500/35 via-violet-500/20 to-transparent",
  },
  {
    ratio: "16:9",
    badge: "BRAND & AERIAL",
    title: "Cinema & Drohnen-Film",
    subtitle: "Hero-Video inkl. Social Cutdowns",
    specs: ["DJI Drohnen-Aufnahmen", "Konzept & Mediengestaltung", "Master + 9:16 Cutdowns"],
    accent: "from-indigo-500/35 via-purple-500/20 to-transparent",
  },
  {
    ratio: "4:5",
    badge: "PHOTO DROP",
    title: "Editorial Photo Set",
    subtitle: "Retuschierte Kampagnen- & Eventbilder",
    specs: ["Vollformat-Fotografie", "Feed & Webshop Crops", "Schnelle Auslieferung"],
    accent: "from-violet-500/35 via-fuchsia-500/20 to-transparent",
  },
]

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Creative Hook & Strategie",
    desc: "Wir analysieren Zielgruppe, Brand-Vibe und aktuelle Trends und entwickeln skriptfertige Hooks, Shotlists und Moodboards.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Set-Produktion & Dreh",
    desc: "Effizienter Dreh on location mit Sony Alpha 7 III, Osmo Pocket 3, 4× DJI Mikros und DJI Drohne – direkt aus einer Hand.",
    icon: Clapperboard,
  },
  {
    step: "03",
    title: "Cinema Cut, Grading & SFX",
    desc: "Präziser Rhythmus-Schnitt, Mediengestaltung, Motion-Captions, kinoreifes Color Grading und druckvolles Sound Design.",
    icon: Sliders,
  },
  {
    step: "04",
    title: "Launch & Reichweite",
    desc: "Ausspielung als organischer Feed-Drop, Gewinnspiel-Push oder Performance-Ad inkl. Auswertung und Weiterentwicklung.",
    icon: Flame,
  },
]

const INQUIRY_TOPICS = [
  "Cinematic Reels",
  "Videografie",
  "UGC Content",
  "Fotografie",
  "Marketing",
] as const

export function GenZAgencyPage() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["Cinematic Reels", "UGC Content"])

  function toggleTopic(topic: string) {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic],
    )
  }

  const whatsappText = encodeURIComponent(
    `Hi Yasin & Zein (Gen Z Agency / Naser Solutions)! Ich interessiere mich für: ${
      selectedTopics.length ? selectedTopics.join(", ") : "Content & Marketing"
    }.`,
  )
  const mailtoHref = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
    `Gen Z Agency Anfrage: ${selectedTopics.join(", ") || "Produktion"}`,
  )}`

  return (
    <div className="genz-theme relative min-h-screen overflow-x-clip bg-[#05020c] text-[#f5f0ff] selection:bg-fuchsia-500/40 selection:text-white">
      {/* Ambient Neon Violet Background Orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute right-[-10rem] top-[12%] h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/18 blur-[150px]" />
        <div className="absolute bottom-[-12rem] left-[30%] h-[30rem] w-[42rem] rounded-full bg-violet-700/15 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(192,132,252,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,132,252,0.45) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* Bespoke Neon-Dark Agency Navbar */}
      <header className="sticky top-0 z-50 border-b border-purple-500/20 bg-[#060310]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/projekte"
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/25 bg-purple-950/40 px-3 py-1.5 text-xs font-medium text-purple-200 transition-colors hover:border-fuchsia-400/60 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              <span className="hidden sm:inline">Projekte</span>
              <span className="sm:hidden">Zurück</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <div className="relative flex size-9 items-center justify-center rounded-xl border border-fuchsia-400/50 bg-gradient-to-br from-purple-600/40 via-fuchsia-600/30 to-[#0d061f] shadow-[0_0_24px_rgba(192,132,252,0.45)]">
                <Clapperboard className="size-4 text-fuchsia-200" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                    GEN Z{" "}
                    <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-300 bg-clip-text text-transparent">
                      AGENCY
                    </span>
                  </span>
                  <span className="rounded-full border border-fuchsia-400/50 bg-fuchsia-500/20 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                    DEMO
                  </span>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-purple-300/75">
                  YASIN × ZEIN · BY NASER SOLUTIONS
                </span>
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-purple-200/80 lg:flex">
            <a href="#leistungen" className="transition-colors hover:text-white">
              Leistungen
            </a>
            <a href="#team" className="transition-colors hover:text-white">
              Team
            </a>
            <a href="#equipment" className="transition-colors hover:text-white">
              Equipment
            </a>
            <a href="#referenzen" className="transition-colors hover:text-white">
              Referenzen
            </a>
            <a href="#kontakt" className="transition-colors hover:text-white">
              Kontakt
            </a>
          </nav>

          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/60 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_28px_rgba(192,38,211,0.5)] transition-all hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(217,70,239,0.7)] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>Shoot anfragen</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-purple-950/60 px-3.5 py-1.5 text-xs font-medium text-fuchsia-200 shadow-[0_0_25px_rgba(168,85,247,0.3)] backdrop-blur-md">
                <Zap className="size-3.5 text-fuchsia-400" />
                <span className="font-mono uppercase tracking-[0.16em]">Demo-Site · Naser Solutions × Zein</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl xl:text-6xl">
                Cinematic Content für die{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-200 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(217,70,239,0.45)]">
                  Gen-Z-Ära.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-purple-100/75 sm:text-lg">
                <strong className="font-semibold text-white">Gen Z Agency</strong> ist unsere gemeinsame
                Creative-Produktion von <strong className="font-semibold text-white">Yasin (Naser Solutions) &amp; Zein</strong>{" "}
                für{" "}
                <span className="text-fuchsia-300">
                  High Quality Cinematic Reels, Videografie, UGC, Fotografie &amp; Marketing
                </span>{" "}
                – direkt aus Kassel mit eigenem Vollformat-, Gimbal-, Audio- und Drohnen-Setup.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#kontakt"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(192,38,211,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(217,70,239,0.75)]"
                >
                  <Play className="size-4 fill-current" />
                  <span>Produktion starten</span>
                </a>
                <a
                  href="#referenzen"
                  className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-950/45 px-6 py-3.5 text-sm font-medium text-purple-100 backdrop-blur-md transition-all hover:border-fuchsia-400/60 hover:bg-purple-900/50 hover:text-white"
                >
                  <span>Referenzen ansehen</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>

              {/* Studio Key Specs */}
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-purple-500/20 pt-7">
                <div className="rounded-2xl border border-purple-500/20 bg-[#0b0618]/80 p-3.5">
                  <p className="font-display text-lg font-bold text-white sm:text-xl">Sony A7 III</p>
                  <p className="mt-0.5 text-[11px] text-purple-300/75">Vollformat Hybrid</p>
                </div>
                <div className="rounded-2xl border border-purple-500/20 bg-[#0b0618]/80 p-3.5">
                  <p className="font-display text-lg font-bold text-fuchsia-300 sm:text-xl">DJI Rig</p>
                  <p className="mt-0.5 text-[11px] text-purple-300/75">Pocket 3 · Drohne</p>
                </div>
                <div className="rounded-2xl border border-purple-500/20 bg-[#0b0618]/80 p-3.5">
                  <p className="font-display text-lg font-bold text-purple-300 sm:text-xl">4× DJI Mic</p>
                  <p className="mt-0.5 text-[11px] text-purple-300/75">Studio-Ton am Set</p>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Cinema Camera & Avatars Stage */}
            <div className="lg:col-span-7">
              <GenZCameraHero3D />
              <p className="mt-3 text-center font-mono text-[11px] tracking-[0.14em] text-purple-300/65">
                INTERAKTIVE 3D-STUDIO-SZENE · MAUS BEWEGEN FÜR PARALLAX · AVATAR ANKLICKEN FÜR KAMERASCHWENK
              </p>
            </div>
          </div>
        </section>

        {/* NEON MARQUEE TICKER */}
        <div className="relative overflow-hidden border-y border-purple-500/25 bg-[#090417]/90 py-4">
          <div className="genz-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 font-mono text-xs font-semibold tracking-[0.24em] text-purple-200/85"
              >
                <span>{item}</span>
                <span className="size-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
              </span>
            ))}
          </div>
        </div>

        {/* SERVICES BENTO GRID */}
        <section id="leistungen" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
              01 · UNSERE DISZIPLINEN
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Fünf Disziplinen.{" "}
              <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                Ein unverwechselbarer Look.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-purple-200/75 sm:text-lg">
              Von kinoreifen Vertical Reels bis zu authentischen UGC- und Gewinnspiel-Kampagnen: Alles
              inhouse konzipiert, gedreht, geschnitten und vermarktet.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <article
                  key={service.id}
                  className={`group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 ${
                    service.featured
                      ? "border-fuchsia-400/50 bg-gradient-to-br from-purple-950/80 via-[#0f0624] to-[#080314] shadow-[0_0_55px_-18px_rgba(217,70,239,0.55)] md:col-span-2 lg:col-span-2"
                      : "border-purple-500/25 bg-[#0a0518]/90 hover:border-fuchsia-400/50 hover:shadow-[0_0_40px_-15px_rgba(168,85,247,0.45)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-fuchsia-500/10 blur-3xl transition-opacity duration-300 group-hover:bg-fuchsia-500/20"
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-purple-400/35 bg-purple-950/70 text-fuchsia-300 shadow-[0_0_24px_rgba(168,85,247,0.3)]">
                          <Icon className="size-5" />
                        </span>
                        <span className="rounded-full border border-purple-400/25 bg-purple-950/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200">
                          {service.eyebrow}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-purple-100/75 sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-6 grid gap-2 border-t border-purple-500/20 pt-5 sm:grid-cols-2">
                      {service.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2 text-xs text-purple-200/90 sm:text-sm">
                          <CheckCircle2 className="size-3.5 shrink-0 text-fuchsia-400" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* TEAM SECTION: YASIN & ZAYN */}
        <section id="team" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="rounded-[2.25rem] border border-purple-500/30 bg-gradient-to-br from-[#0f0624]/95 via-[#090416]/95 to-[#060210] p-7 sm:p-12">
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
                  02 · DAS DUO HINTER GEN Z AGENCY
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Geführt von{" "}
                  <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-200 bg-clip-text text-transparent">
                    Yasin &amp; Zein.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-purple-200/75 sm:text-base">
                Wir arbeiten schon lange eingespielt zusammen – unter anderem führen wir gemeinsam{" "}
                <a
                  href="https://www.kassel-united.de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-fuchsia-300 underline decoration-fuchsia-400/50 underline-offset-4 hover:text-white"
                >
                  Kassel United
                </a>{" "}
                und produzieren dort die gesamte Videografie.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-3xl border border-purple-500/25 bg-[#0b051a]/90 p-7 transition-colors hover:border-fuchsia-400/50">
                <div className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-fuchsia-400/40 bg-purple-950/60">
                    <Image
                      src="/images/yasin-adam-aissani-2026.jpg"
                      alt="Yasin Adam Aissani"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-300">
                      CO-FOUNDER · NASER SOLUTIONS &amp; KASSEL UNITED
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">Yasin Adam Aissani</h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-purple-100/75 sm:text-base">
                  Gründer von Naser Solutions und Mitgründer von Kassel United. Zuständig für Strategie,
                  Digital Marketing, Web- &amp; Kampagnen-Integration sowie Videografie und Schnitt.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Marketing & Strategie", "Videografie", "Web & Funnel", "Kassel United"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-purple-500/25 bg-purple-950/50 px-3 py-1 text-xs text-purple-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              <article className="rounded-3xl border border-purple-500/25 bg-[#0b051a]/90 p-7 transition-colors hover:border-fuchsia-400/50">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-400/45 bg-gradient-to-br from-purple-600/45 via-fuchsia-600/35 to-[#0d061f] font-display text-2xl font-bold text-white shadow-[0_0_28px_rgba(217,70,239,0.35)]">
                    Z
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-300">
                      CO-FOUNDER · MEDIENGESTALTER &amp; KASSEL UNITED
                    </span>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-bold text-white">Zein</h3>
                      <a
                        href="https://www.instagram.com/zein.alss2/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-3 py-1 text-xs font-medium text-fuchsia-200 transition-colors hover:border-fuchsia-300 hover:bg-fuchsia-500/25 hover:text-white"
                      >
                        <Instagram className="size-3.5" />
                        <span>@zein.alss2</span>
                        <ArrowUpRight className="size-3" />
                      </a>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-purple-100/75 sm:text-base">
                  Gelernter <strong className="text-white">Mediengestalter</strong> und gelernter{" "}
                  <strong className="text-white">Altenpfleger</strong> – vereint geschultes Auge für Bild,
                  Kamera und Postproduktion mit echter Ruhe, Empathie und Menschenkenntnis vor und hinter der
                  Kamera. Führt gemeinsam mit Yasin Kassel United und verantwortet dort die Videografie mit.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Gelernter Mediengestalter", "Gelernter Altenpfleger", "Kamera & Schnitt", "Kassel United"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-purple-500/25 bg-purple-950/50 px-3 py-1 text-xs text-purple-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* INHOUSE EQUIPMENT SECTION */}
        <section id="equipment" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
                03 · INHOUSE EQUIPMENT
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Eigenes Kamera-, Audio- &amp; Drohnen-Setup.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-purple-200/75 sm:text-base">
              Kein Verleih-Verzug, keine halben Lösungen – wir drehen direkt mit unserem eingespielten
              Vollformat- und DJI-Equipment.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GEAR_ITEMS.map((gear) => {
              const Icon = gear.icon
              return (
                <article
                  key={gear.name}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-500/25 bg-[#090416] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/55 hover:shadow-[0_0_40px_-14px_rgba(192,38,211,0.5)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-purple-400/35 bg-purple-950/70 text-fuchsia-300">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-purple-300/75">
                        {gear.category}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-white">{gear.name}</h3>
                    <p className="mt-1 font-mono text-xs text-fuchsia-300/90">{gear.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-purple-200/75">{gear.desc}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* REAL REFERENCES SECTION */}
        <section id="referenzen" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
              04 · REFERENZEN &amp; PRODUKTIONEN
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Schon gedreht.{" "}
              <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                Direkt im Feed sichtbar.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-purple-200/75 sm:text-lg">
              Erste echte Videografie- und Reel-Referenzen aus Kassel – vom Instagram-Gewinnspiel für die
              Coco Bar bis zu unseren laufenden Produktionen für Kassel United.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {REFERENCES.map((ref) => {
              const Icon = ref.icon
              return (
                <a
                  key={ref.title}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-fuchsia-400/35 bg-gradient-to-br from-purple-950/70 via-[#0e0522] to-[#070312] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/70 hover:shadow-[0_0_55px_-16px_rgba(217,70,239,0.55)] sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-fuchsia-500/15 blur-3xl transition-opacity group-hover:bg-fuchsia-500/25"
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                        <Icon className="size-3.5" />
                        <span>{ref.badge}</span>
                      </span>
                      <span className="font-mono text-xs text-purple-300/80">{ref.handle}</span>
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
                      {ref.client}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {ref.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-purple-100/80 sm:text-base">
                      {ref.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-purple-500/25 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {ref.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-purple-500/25 bg-purple-950/60 px-3 py-1 text-xs text-purple-200/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-fuchsia-300 transition-colors group-hover:text-white">
                      <span>{ref.ctaLabel}</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </section>

        {/* PRODUCTION FORMATS SHOWCASE */}
        <section id="formate" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
                05 · PRODUCTION FORMATS
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Gebaut für jeden Feed.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-purple-200/75 sm:text-base">
              Ob 9:16 Vertical Drop, Gewinnspiel-Reel, UGC-Bundle oder 16:9 Cinema Brand Film – jedes
              Format wird nativ für maximale Watchtime produziert.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FORMAT_SHOWCASE.map((card) => (
              <div
                key={card.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-500/25 bg-[#090416] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/55 hover:shadow-[0_0_45px_-12px_rgba(217,70,239,0.5)]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${card.accent}`}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg border border-fuchsia-400/40 bg-fuchsia-500/15 px-2.5 py-1 font-mono text-xs font-bold text-fuchsia-200">
                      {card.ratio}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-purple-300/80">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-1.5 text-sm text-purple-200/80">{card.subtitle}</p>
                </div>

                <ul className="relative z-10 mt-6 space-y-2 border-t border-purple-500/20 pt-4">
                  {card.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 font-mono text-xs text-purple-200/80">
                      <span className="size-1.5 rounded-full bg-purple-400" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* WORKFLOW SECTION */}
        <section id="workflow" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="rounded-[2rem] border border-purple-500/25 bg-gradient-to-b from-[#0d061f]/90 to-[#06030f]/95 p-7 sm:p-12">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
                06 · STUDIO WORKFLOW
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Von der ersten Hook-Idee bis zum fertigen Viral-Cut.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-purple-500/20 bg-[#080415]/90 p-6 transition-colors hover:border-purple-400/45"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-bold text-fuchsia-400/90">{item.step}</span>
                      <Icon className="size-5 text-purple-300" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-purple-200/75">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* DIRECT BRIEFING / CTA SECTION */}
        <section id="kontakt" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 pt-8 sm:px-6 sm:pb-28 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-fuchsia-400/40 bg-gradient-to-br from-purple-950/85 via-[#110627] to-[#070312] p-8 shadow-[0_0_90px_-20px_rgba(192,38,211,0.5)] sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-fuchsia-500/25 blur-[100px]"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
                  07 · READY TO SHOOT?
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Lass uns deinen nächsten{" "}
                  <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-white bg-clip-text text-transparent">
                    Signature-Drop
                  </span>{" "}
                  drehen.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-purple-100/80">
                  Wähle aus, was du brauchst – Yasin &amp; Zein melden sich mit einem konkreten Produktions-
                  und Creative-Konzept für deine Marke.
                </p>

                {/* Interactive Service Pills */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopics.includes(topic)
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          active
                            ? "border-fuchsia-300 bg-fuchsia-500/30 text-white shadow-[0_0_24px_rgba(217,70,239,0.45)]"
                            : "border-purple-400/30 bg-purple-950/50 text-purple-200/80 hover:border-purple-300/60 hover:text-white"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {topic}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-5">
                <a
                  href={`https://api.whatsapp.com/send/?phone=4915560729886&text=${whatsappText}&type=phone_number&app_absent=0`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_36px_rgba(217,70,239,0.5)] transition-all hover:scale-[1.01] hover:shadow-[0_0_48px_rgba(217,70,239,0.75)]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="size-5" />
                    <span>Direkt per WhatsApp anfragen</span>
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-between rounded-2xl border border-purple-400/35 bg-[#090416]/85 px-6 py-4 text-sm font-medium text-purple-100 transition-colors hover:border-fuchsia-400/60 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="size-5 text-fuchsia-300" />
                    <span>{BUSINESS_EMAIL}</span>
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>

                <Link
                  href="/#anfrage"
                  className="inline-flex items-center justify-between rounded-2xl border border-purple-500/25 bg-purple-950/35 px-6 py-4 text-sm font-medium text-purple-200 transition-colors hover:border-purple-400/50 hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <Sparkles className="size-5 text-purple-300" />
                    <span>Projektformular auf Naser Solutions</span>
                  </span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SUB-BRAND FOOTER BRIDGE */}
      <footer className="border-t border-purple-500/20 bg-[#04020a] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-sm text-purple-300/70 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative size-8 shrink-0">
              <Image
                src="/images/logo-invertable.png"
                alt="Naser Solutions Logo"
                fill
                sizes="32px"
                className="object-contain invert"
              />
            </div>
            <div>
              <p className="font-semibold text-white">Gen Z Agency (Demo) · Yasin &amp; Zein · by Naser Solutions</p>
              <p className="text-xs text-purple-300/65">
                Videografie · UGC · Fotografie · Marketing · High Quality Cinematic Reels
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <a
              href="https://instagram.com/naser.solutions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-purple-200/80 transition-colors hover:text-white"
            >
              <Instagram className="size-4" />
              <span>@naser.solutions</span>
            </a>
            <a
              href="https://www.instagram.com/zein.alss2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-purple-200/80 transition-colors hover:text-white"
            >
              <Instagram className="size-4" />
              <span>@zein.alss2</span>
            </a>
            <Link href="/projekte" className="transition-colors hover:text-white">
              Projekte
            </Link>
            <Link href="/" className="transition-colors hover:text-white">
              Startseite
            </Link>
            <Link href="/impressum" className="transition-colors hover:text-white">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition-colors hover:text-white">
              Datenschutz
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
