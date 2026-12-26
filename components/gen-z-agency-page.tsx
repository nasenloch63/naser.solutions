"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Expand, Mail,
  Instagram, Menu, MessageCircle, Pause, Play, Plus, Volume2, VolumeX, X, ZoomIn, ZoomOut,
} from "lucide-react"
import Link from "@/components/site-link"
import { BUSINESS_EMAIL, BUSINESS_PHONE } from "@/lib/seo"
import s from "./gen-z-agency.module.css"

const Studio = dynamic(() => import("./gen-z-camera-hero-3d").then(m => m.GenZCameraHero3D), {
  ssr: false,
  loading: () => <p role="status">Das 3D-Studio wird geladen …</p>,
})

type Film = { title: string; poster: string; src: string; duration: string; captions?: string }
type Artwork = { title: string; image: string; alt: string }
type Viewer = Film | Artwork | "studio"

const staff: Film = {
  title: "Haze & Chill Café · Arbeiten Sie hier?", poster: "/gen-z/mitarbeiter.webp",
  src: "/gen-z/mitarbeiter.mp4", duration: "0:15",
}
const advent: Film = {
  title: "Haze & Chill Café · Adventskalender", poster: "/gen-z/advent.webp",
  src: "/gen-z/advent.mp4", duration: "0:14", captions: "/gen-z/advent.vtt",
}
const run: Film = {
  title: "Kassel United · Start an der Orangerie", poster: "/gen-z/zein-ensar.webp",
  src: "/gen-z/kassel-united.mp4", duration: "0:19",
}
const park: Film = {
  title: "Kassel United · Durch die Karlsaue", poster: "/gen-z/karlsaue.webp",
  src: "/gen-z/karlsaue.mp4", duration: "0:08",
}
const sample: Film = {
  title: "Orchidee · Der Dufttest", poster: "/gen-z/orchidee-1.webp",
  src: "/gen-z/orchidee-1.mp4", duration: "0:17",
}
const perfume: Film = {
  title: "Orchidee · Wie lange hält das Parfum?", poster: "/gen-z/orchidee-2.webp",
  src: "/gen-z/orchidee-2.mp4", duration: "0:29",
}
const features = [
  { film: staff, title: "Haze & Chill Café", label: "Arbeiten Sie hier?", cover: "/gen-z/cafe.webp" },
  { film: run, title: "Kassel United", label: "Sonntagslauf", cover: run.poster },
  { film: sample, title: "Orchidee", label: "Der Dufttest", cover: sample.poster },
]

const designs: Artwork[] = [
  { title: "Speisekarte · Außenseite", image: "/gen-z/karte-2.webp", alt: "Café-Logo, gezeichnete Getränke und Menüs auf schwarzem Grund" },
  { title: "Speisekarte · Innenseite", image: "/gen-z/karte-1.webp", alt: "Getränke und Snacks in gelber und weißer Schrift mit farbigen Illustrationen" },
  { title: "Produktfotografie", image: "/gen-z/desserts.webp", alt: "Drei Dessertgläser mit Pistazien, Schokolade und Keksbröseln auf dem Cafétisch" },
]

const services = [
  ["Reels & UGC", "Wir schreiben kurze Szenen, drehen vor Ort und schneiden vertikale Videos für Instagram und TikTok. Du kannst selbst vor die Kamera oder die Moderation uns überlassen."],
  ["Videografie", "Wir begleiten Veranstaltungen, drehen Interviews und produzieren Markenfilme. Aus dem Dreh entstehen auf Wunsch auch kurze Clips für deine Kanäle."],
  ["Fotografie", "Wir fotografieren Produkte, Räume und Menschen. Du bekommst eine bearbeitete Auswahl für Website, Social Media oder Druck."],
  ["Grafik & Speisekarten", "Wir gestalten Speisekarten für den Tisch und fürs Smartphone. Dazu passen Plakate, Reel-Cover und Story-Vorlagen im selben Stil."],
  ["Marketing", "Wir planen Themen und Veröffentlichungen, setzen Kampagnen auf und schauen mit dir, welche Beiträge Anfragen oder Besuche bringen."],
]
const navigation = [["Arbeiten", "#referenzen"], ["Team", "#team"], ["Equipment", "#equipment"], ["Leistungen", "#leistungen"]]

function External({ href, children }: { href: string; children: ReactNode }) {
  return <a className={s.textLink} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <header className={s.header} onKeyDown={e => {
      if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus() }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <div className={s.wrap}>
        <a className={s.brand} href="#top" onClick={() => setOpen(false)}>
          <svg width="37" height="32" viewBox="0 0 42 36" fill="currentColor" aria-hidden="true">
            <path d="M7 2H42L18 26H37L34 34H0L24 10H4Z" />
            <path d="M2.5 14H14L0 28Z M39.5 22H28L42 8Z" />
          </svg>
          Gen Z Agency
        </a>
        <a href="#kontakt" className={s.contactLink} onClick={() => setOpen(false)}>Projekt anfragen <ArrowUpRight size={18}/></a>
        <button ref={toggle} type="button" className={s.menu} aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open} aria-controls="agency-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="agency-nav" aria-label="Gen Z Agency" className={open ? s.open : undefined}>
          {navigation.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
          <Link href="/#projekte" className={s.back}><ArrowLeft size={16}/> Naser Solutions</Link>
        </nav>
      </div>
    </header>
  )
}

function PlayIcon() {
  return <span className={s.play}><Play fill="currentColor" size={20} /></span>
}

function Feature({ show }: { show: (item: Film) => void }) {
  const [index, setIndex] = useState(0)
  const { film, title, label, cover } = features[index]
  return (
    <div className={s.feature} role="group" aria-label="Ausgewählte Filme">
      <button type="button" aria-label={film.title + " abspielen"} className={s.featureFilm} onClick={() => show(film)}>
        <Image key={cover} src={cover} alt="" fill loading="eager" fetchPriority="high" className={s.photo} />
        <span className={s.featureText} aria-live="polite" aria-atomic="true">
          <PlayIcon />
          <span><strong>{title}</strong><span>{label} · {film.duration}</span></span>
        </span>
      </button>
      <div className={s.controls}>
        <button type="button" aria-label="Vorheriger Film" onClick={() => setIndex((index + features.length - 1) % features.length)}><ArrowLeft size={20}/></button>
        <button type="button" aria-label="Nächster Film" onClick={() => setIndex((index + 1) % features.length)}><ArrowRight size={20}/></button>
      </div>
    </div>
  )
}


const films = [
  staff,
  { title: "Kassel United · Join the family", poster: "/gen-z/familie.webp", src: "/gen-z/familie.mp4", duration: "0:12" },
  sample,
  { title: "Kassel United · Die Challenge", poster: "/gen-z/challenge.webp", src: "/gen-z/challenge.mp4", duration: "0:16" },
  advent,
  { title: "Kassel United · Treffpunkt", poster: "/gen-z/treffpunkt.webp", src: "/gen-z/treffpunkt.mp4", duration: "0:19" },
  perfume,
  { title: "Kassel United · Warm-up", poster: "/gen-z/warmup.webp", src: "/gen-z/warmup.mp4", duration: "0:06" },
  run, park,
]
const reels = [
  ["COCO Bar · Magic Tower", "afsal_si", "DfhWwegMg3O"],
  ["Zein · Boxtraining", "zein.alss2", "DhDQ-QWvrW5"],
  ["Kassel United · Hyrox", "kassel.united", "Dg3Sujio9k1"],
  ["Zein · Zurück auf Social Media", "zein.alss2", "DhIqXofvj_4"],
  ["Kassel United · Unser Team", "zein.alss2", "DhL--nFPZUb"],
  ["Kassel United · Novemberlauf", "kassel.united", "DgV6EIsocku"],
]

function Clip({ film, onExpand, activate }: {
  film: Film; onExpand: () => void; activate: (player: HTMLVideoElement) => void
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [error, setError] = useState(false)
  const hovering = useRef(false)
  const [client, name] = film.title.split(" · ")

  function play() {
    const player = ref.current!
    activate(player)
    setError(false)
    player.play().catch(reason => {
      if (reason.name !== "AbortError") setError(true)
    })
  }
  function toggle() {
    const player = ref.current!
    hovering.current = false
    if (player.paused) play()
    else player.pause()
  }
  useEffect(() => {
    const player = ref.current!
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .45) player.pause()
    }, { threshold: .45 })
    observer.observe(player)
    return () => { observer.disconnect(); player.pause() }
  }, [])

  return (
    <li className={s.clip}>
      <div className={s.frame}
        onPointerEnter={e => {
          if (e.pointerType === "mouse" && matchMedia("(hover: hover)").matches && ref.current?.paused && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            hovering.current = true
            play()
          }
        }}
        onPointerLeave={() => { if (hovering.current) ref.current?.pause() }}>
        <video ref={ref} src={film.src} playsInline muted={muted} preload="none" poster={film.poster}
          aria-label={film.title} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          {film.captions && <track kind="captions" src={film.captions} srcLang="de" label="Deutsch" default />}
        </video>
        <button className={s.transport} type="button" aria-label={film.title + (playing ? " pausieren" : " abspielen")} onClick={toggle}>
          <span>{playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}</span>
        </button>
        <button type="button" className={s.sound} aria-label={(muted ? "Ton einschalten · " : "Ton ausschalten · ") + name}
          onClick={() => {
            const player = ref.current!
            player.muted = !muted
            setMuted(!muted)
            if (player.paused && muted) play()
          }}>
          {muted ? <VolumeX size={19}/> : <Volume2 size={19}/>}
        </button>
        <button type="button" className={s.enlarge} aria-label={film.title + " groß ansehen"} onClick={onExpand}><Expand size={18}/></button>
        {error && <span className={s.notice} role="status">Bitte zum Starten tippen</span>}
      </div>
      <div className={s.clipLabel}><div><strong>{name}</strong><span>{client}</span></div><small>{film.duration}</small></div>
    </li>
  )
}

function FilmStrip({ show }: { show: (film: Film) => void }) {
  const track = useRef<HTMLUListElement>(null)
  const active = useRef<HTMLVideoElement | null>(null)
  const dragging = useRef<{start:number; left:number; moved:boolean} | null>(null)
  const [instagram, setInstagram] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })
  function update() {
    const el = track.current
    if (!el) return
    const start = el.scrollLeft < 2
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
    setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end })
  }
  useEffect(() => {
    const observer = new ResizeObserver(update)
    observer.observe(track.current!)
    const pause = () => active.current?.pause()
    document.addEventListener("visibilitychange", pause)
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", pause) }
  }, [instagram])
  function move(direction: number) {
    const list = track.current!
    const step = (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft
    list.scrollBy({ left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
  }
  return (
    <div className={s.filmStrip}>
      <div className={s.tools}>
        <div className={s.switcher}>
          <button type="button" aria-pressed={!instagram} onClick={() => setInstagram(false)}>Produktionen</button>
          <button type="button" aria-pressed={instagram} onClick={() => setInstagram(true)}><Instagram size={17}/>{instagram ? "Instagram" : "Instagram laden"}</button>
        </div>
        <div className={s.step}>
          <button type="button" disabled={edges.start} aria-label="Videos zurück" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
          <button type="button" disabled={edges.end} aria-label="Weitere Videos" onClick={() => move(1)}><ArrowRight size={20}/></button>
        </div>
      </div>
      <ul className={s.track} ref={track} key={String(instagram)} onScroll={update}
        onPointerDown={e => {
          dragging.current = e.pointerType === "mouse" && e.button === 0 ? {start:e.clientX, left:e.currentTarget.scrollLeft, moved:false} : null
        }}
        onPointerMove={e => {
          const drag = dragging.current
          if (!drag || !e.buttons) return
          const delta = e.clientX - drag.start
          if (!drag.moved && Math.abs(delta) < 7) return
          if (!drag.moved) {
            drag.moved = true
            active.current?.pause()
            e.currentTarget.setPointerCapture(e.pointerId)
            e.currentTarget.style.scrollSnapType = "none"
          }
          e.currentTarget.scrollLeft = drag.left - delta
        }}
        onLostPointerCapture={e => { e.currentTarget.style.removeProperty("scroll-snap-type"); dragging.current = null }}
        aria-label={instagram ? "Instagram-Reels" : "Produktionen"}>
        {instagram ? reels.map(([name, user, id]) =>
          <li key={id} className={s.embed}>
            <div className={s.embedPanel}><span>Instagram · {name}</span>
            <iframe loading="lazy" src={"https://www.instagram.com/reel/" + id + "/embed/"} title={name} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
            <External href={"https://www.instagram.com/" + user + "/reel/" + id + "/"}>{name}</External>
          </li>
        ) : films.map(film =>
          <Clip key={film.src} film={film} onExpand={() => { active.current?.pause(); show(film) }}
            activate={player => {
              if (active.current !== player) active.current?.pause()
              active.current = player
            }} />
        )}
      </ul>
    </div>
  )
}

function Work({ show }: { show: (item: Film | Artwork) => void }) {
  return (
    <section className={s.section} id="referenzen" aria-labelledby="work-heading">
      <h2 id="work-heading">Unsere Videos</h2>
      <FilmStrip show={show}/>
      <article id="haze-chill" className={s.cafe}>
        <div className={s.intro}>
          <h3>Haze &amp; Chill Café</h3>
          <div>
            <p>Vom Sketch an der Theke bis zur Speisekarte auf dem Tisch hat Yasin den gesamten Content für das Café in Kassel produziert. Zum Dreh kamen die Produktfotos und das Design für Druck und Smartphone.</p>
            <div className={s.links}>
              <External href="https://www.haze-chill.com/">Café-Website</External>
              <External href="https://www.haze-chill.com/speisekarte">Digitale Karte</External>
              <External href="https://www.haze-chill.com/speisekarte.pdf">Karte als PDF</External>
            </div>
          </div>
        </div>
        <div className={s.designs}>
          {designs.map(item =>
            <button type="button" className={s.art} key={item.image} aria-label={item.title + " vergrößern"} onClick={() => show(item)}>
              <Image src={item.image} alt={item.alt} fill className={s.photo} />
              <span><Expand size={18} /></span>
            </button>
          )}
        </div>
      </article>
      <article className={s.credit} id="kassel-united">
        <h3>Kassel United</h3>
        <div>
          <p>Sonntags treffen wir uns zum Laufen an der Orangerie. Kassel United ist unser gemeinsames Projekt. Yasin und Zein organisieren die Runs, laufen mit und filmen unterwegs. Zein schneidet daraus die Reels.</p>
          <div className={s.links}>
            <External href="https://www.kassel-united.de/">Zur Community</External>
            <External href="https://www.instagram.com/zein.alss2/reel/DhL--nFPZUb/">Zeins Reel</External>
          </div>
        </div>
      </article>
      <article className={s.credit} id="orchidee">
        <h3>Orchidee</h3>
        <div>
          <p>Ein Dufttest am Verkaufsfenster und die Frage, wie lange ein Parfum hält. Zwei kurze Szenen für die Parfümerie Orchidee in Aschaffenburg, mit Yasin und Marius.</p>
          <div className={s.links}><External href="https://orchidee.naser-solutions.de/#top">Zur Boutique</External></div>
        </div>
      </article>
      <article className={s.credit} id="coco-bar">
        <h3>COCO Bar Kassel</h3>
        <div>
          <p>Wer knackt den Highscore am Spieltisch? Für die COCO Bar haben wir das Gewinnspiel rund um den Magic Tower vor Ort gefilmt und als Instagram-Reel geschnitten.</p>
          <div className={s.links}><External href="https://www.instagram.com/afsal_si/reel/DfhWwegMg3O/">Original-Reel auf Instagram</External></div>
        </div>
      </article>
    </section>
  )
}

function Team() {
  return (
    <section id="team" className={s.section}>
      <h2>Wer wir sind</h2>
      <div className={s.people}>
        <article>
          <h3>Yasin Adam Aissani</h3>
          <p>Yasin übernimmt die Regie und die Organisationsleitung am Set. Als Korrespondent steht er selbst vor der Kamera, führt Interviews und berichtet vor Ort. Er filmt, schneidet und gestaltet auch den Webauftritt über seine Agentur Naser Solutions.</p>
          <div className={s.links}>
            <Link href="/ueber-uns" className={s.textLink}>Über Yasin <ArrowRight size={17}/></Link>
            <External href="https://instagram.com/naser.solutions">Instagram</External>
          </div>
        </article>
        <article>
          <h3>Zein Alshaar</h3>
          <p>Zein ist gelernter Mediengestalter. Er übernimmt Kamera, Schnitt, Farbkorrektur und Sounddesign. Seine Videos zeigen, wie unterschiedlich er ein Boxtraining, einen Vlog und einen Lauf mit der Community erzählt.</p>
          <div className={s.links}>
            <External href="https://www.instagram.com/zein.alss2/reel/DhDQ-QWvrW5/">Boxtraining</External>
            <External href="https://www.instagram.com/zein.alss2/reel/DhIqXofvj_4/">Vlog</External>
            <External href="https://www.instagram.com/zein.alss2/">Instagram</External>
            <External href="https://www.tiktok.com/@alss_bxof">TikTok</External>
          </div>
        </article>
      </div>
    </section>
  )
}


const gear = [
  ["DJI Osmo Pocket 3", "Wenn die Laufgruppe anzieht, laufen wir mit. Der Gimbal stabilisiert die Kamera auf drei Achsen. Mit dem drehbaren Display wechseln wir direkt ins Hochformat."],
  ["Sony Alpha 7 III", "Für Porträts, Interviews und Produktaufnahmen drehen wir mit der Vollformatkamera. In der Lounge fangen wir das Licht der Bar ein und setzen die Details in den Fokus."],
  ["Vier DJI-Mikrofone", "Beim Interview am Tresen oder vor der Orangerie nehmen wir die Stimmen direkt an der Person auf. So bleiben die Gespräche auch in einer belebten Umgebung verständlich."],
]
function Equipment({ openStudio }: { openStudio: () => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const viewer = useRef<ReturnType<typeof import("./gen-z-gear").gearViewer> | null>(null)
  const [device, choose] = useState(0)
  const [angle, turn] = useState(-.48)
  const [vertical, flip] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const drag = useRef<number | null>(null)
  useEffect(() => {
    const host = stage.current!
    let disposed = false
    if (!("IntersectionObserver" in window)) { setFailed(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import("./gen-z-gear").then(({gearViewer}) => {
        if (!disposed) viewer.current = gearViewer(host, () => setLoaded(true))
      }).catch(() => { if (!disposed) setFailed(true) })
    }, { rootMargin: "360px" })
    observer.observe(host)
    return () => { disposed = true; observer.disconnect(); viewer.current?.dispose(); viewer.current = null }
  }, [])
  useEffect(() => { viewer.current?.set(device,angle,vertical) },[device,angle,vertical,loaded])
  return (
    <section className={s.section} id="equipment">
      <h2>Unser Equipment</h2>
      <div className={s.gear}>
        <div className={s.model}>
          <div className={s.stage} ref={stage} role="img" aria-label={"Vereinfachtes 3D-Modell · " + gear[device][0]}
            onPointerDown={e => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
            onPointerMove={e => {
              if (drag.current === null) return
              const offset = (e.clientX - drag.current) * .014
              turn(value => value + offset)
              drag.current = e.clientX
            }}
            onLostPointerCapture={() => { drag.current = null }}/>
          {failed && <Image src={"/gen-z/gear-" + device + ".webp"} alt={gear[device][0]} fill className={s.fallback}/>}
          {loaded && <div className={s.rotator}>
            <button type="button" aria-label="Nach links drehen" onClick={()=>turn(angle - .42)}><ArrowLeft size={18}/></button>
            {device === 0 && <button type="button" aria-pressed={vertical} onClick={()=>flip(!vertical)}>Display drehen</button>}
            <button type="button" aria-label="Nach rechts drehen" onClick={()=>turn(angle + .42)}><ArrowRight size={18}/></button>
          </div>}
        </div>
        <div>
          {gear.map(([name,copy],i)=>
            <div className={s.gearItem} key={name}>
              <button type="button" aria-pressed={i===device} onClick={()=>{choose(i);turn(i === 1 ? .44 : -.48);flip(false)}}>
                {name}<ArrowUpRight size={22}/>
              </button>
              {i === device && <p>{copy}</p>}
            </div>
          )}
          <p>Für Luftaufnahmen kommt unsere DJI-Drohne zum Einsatz.</p>
          <button type="button" className={s.textLink} onClick={openStudio}>3D-Studio öffnen <Expand size={16}/></button>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="leistungen" className={s.section}>
      <div className={s.intro}>
        <h2>Leistungen</h2>
        <div className={s.details}>
          {services.map(([title, copy]) =>
            <details key={title}>
              <summary>{title}<Plus size={23}/></summary><p>{copy}</p>
            </details>
          )}
        </div>
      </div>
      <div className={s.studio}>
        <div id="workflow">
          <h3>Ablauf</h3>
          <p>Wir klären mit dir Ziel und Budget, planen die Szenen und drehen vor Ort. Nach der ersten Schnittfassung besprechen wir dein Feedback und liefern die fertigen Dateien.</p>
        </div>
        <div id="formate">
          <h3>Formate</h3>
          <p>9:16 für Reels und TikTok, 4:5 für den Feed und 16:9 für deine Website. Speisekarten bekommst du als Druckdatei und in einer digitalen Version.</p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [topics, setTopics] = useState<string[]>([])
  const [brief, setBrief] = useState("")
  const subject = "Gen Z Agency – " + (topics.join(", ") || "Projektanfrage")
  const message = encodeURIComponent("Hallo Yasin und Zein, ich interessiere mich für " + (topics.join(", ") || "eine Zusammenarbeit") + "." + (brief.trim() ? "\n\n" + brief.trim() : ""))
  const phone = BUSINESS_PHONE.replace(/\D/g, "")
  return (
    <section id="kontakt" className={s.section + " " + s.contact}>
      <div><h2>Was hast <br/>du vor?</h2><p>Erzähl uns von deiner Idee. Wir planen mit dir, was du für den Dreh oder dein Design brauchst.</p></div>
      <div>
      <fieldset className={s.topics}>
        <legend>Welche Leistungen brauchst du?</legend>
        {services.map(([title]) => {
          const selected = topics.includes(title)
          return <button key={title} type="button" aria-pressed={selected} onClick={() => setTopics(selected ? topics.filter(t => t !== title) : [...topics, title])}>
            {selected ? <Check size={16}/> : <Plus size={16}/>} {title}
          </button>
        })}
      </fieldset>
      <label className={s.brief}>Deine Idee
        <textarea value={brief} onChange={event => setBrief(event.target.value)} maxLength={420} rows={3} placeholder="Was möchtest du wann und wo umsetzen?" />
      </label>
      <div className={s.actions}>
        <a className={s.primary} href={"https://api.whatsapp.com/send/?phone=" + phone + "&text=" + message + "&type=phone_number&app_absent=0"} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/> WhatsApp <ArrowUpRight size={17}/></a>
        <a className={s.secondary} href={"mailto:" + BUSINESS_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + message}><Mail size={19}/> E-Mail <ArrowUpRight size={17}/></a>
        </div>
        <Link className={s.textLink} href="/#anfrage">Zum Kontaktformular <ArrowUpRight size={17}/></Link>
      </div>
    </section>
  )
}

export function GenZAgencyPage() {
  const [view, setView] = useState<Viewer | null>(null)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = page.current!
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.remove(s.pending)
          observer.unobserve(target)
        }
      }
    }, { rootMargin: "0px 0px -3% 0px" })
    if (!media.matches) {
      root.querySelectorAll("main > section:not(:first-child) > *, #haze-chill > *, #team article, #leistungen details").forEach(el => {
        if (el.getBoundingClientRect().top > innerHeight) {
          el.classList.add(s.pending)
          observer.observe(el)
        }
      })
    }
    function scroll() {
      const progress = String(Math.min(1, scrollY / innerHeight))
      if (root.style.getPropertyValue("--drift") !== progress) root.style.setProperty("--drift", progress)
    }
    scroll()
    addEventListener("scroll", scroll, { passive: true })
    return () => { observer.disconnect(); removeEventListener("scroll", scroll) }
  }, [])
  function show(item: Viewer) {
    page.current?.querySelectorAll("video").forEach(video => video.pause())
    setZoom(false)
    setView(item)
    dialog.current?.showModal()
  }
  return (
    <div id="top" ref={page} className={s.page} lang="de" dir="ltr">
      <Header />
      <main className={s.wrap}>
        <section className={s.hero}>
          <div className={s.light} aria-hidden="true" />
          <div>
            <h1>Gen Z <span>Agency</span></h1>
            <p>Wir sind Yasin und Zein aus Kassel. Wir drehen Reels, filmen Events und gestalten Speisekarten und Kampagnen.</p>
            <div className={s.actions}>
              <a className={s.primary} href="#referenzen">Videos ansehen <ArrowDown size={19} /></a>
              <a className={s.textLink} href="#team">Über uns <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <Feature show={show} />
        </section>
        <Work show={show} />
        <Team />
        <Equipment openStudio={() => show("studio")} />
        <Services />
        <Contact />
      </main>
      <footer className={s.wrap}>
        <Link href="/#projekte"><ArrowLeft size={17}/> Naser Solutions</Link>
        <Link href="/impressum">Impressum</Link>
        <Link href="/datenschutz">Datenschutz</Link>
      </footer>
      <dialog ref={dialog} className={s.dialog} aria-labelledby="viewer-title" onClose={() => setView(null)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <div className={s.viewer}>
          <div className={s.viewerHead}>
            <h2 id="viewer-title">{view === "studio" ? "3D-Studio" : view?.title}</h2>
            {view && view !== "studio" && "image" in view && (
              <button type="button" aria-label={zoom ? "Ansicht verkleinern" : "Details vergrößern"} onClick={() => setZoom(!zoom)}>
                {zoom ? <ZoomOut size={21} /> : <ZoomIn size={21} />}
              </button>
            )}
            <button type="button" aria-label="Schließen" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          {view === "studio" ? <div className={s.scene}><Studio /></div> : view && (
            "src" in view ? (
              <video controls playsInline autoPlay src={view.src} aria-label={view.title}>
                {view.captions && <track kind="captions" src={view.captions} srcLang="de" label="Deutsch" default />}
              </video>
            ) : (
              <div className={zoom ? s.zoom : undefined} tabIndex={zoom ? 0 : undefined}>
                <Image src={view.image} alt={view.alt} width={1660} height={1174} className={s.artwork}/>
              </div>
            )
          )}
        </div>
      </dialog>
    </div>
  )
}
