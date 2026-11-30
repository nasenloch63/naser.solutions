'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ExternalLink, FileText, Maximize2, ShieldCheck, X } from 'lucide-react'
import { hexagonCertificate as certificate } from '@/lib/certificates'

export function CertificatesSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    if (!lightboxOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen])

  return (
    <section lang="de" dir="ltr" className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Zertifikate</h1>

      <article className="glass-surface grid items-center gap-8 rounded-3xl border border-border bg-card/65 p-6 text-card-foreground shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-8 lg:grid-cols-[360px_1fr] lg:gap-12 lg:p-10">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Certificate of Cybersecurity Excellence vergrößern"
          className="group relative mx-auto block w-full max-w-[360px] cursor-pointer overflow-hidden rounded-2xl border border-border/80 bg-background/80 p-2 shadow-lg transition-[border-color,transform,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/40 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div className="relative aspect-[1600/2263] w-full overflow-hidden rounded-xl bg-white">
            <Image
              src="/zertifikate/hexagon-cyber-security.png"
              alt={`${certificate.title} — ${certificate.issuer}`}
              fill
              sizes="(min-width: 1024px) 360px, 85vw"
              className="object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute end-3 top-3 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105"
            >
              <Maximize2 className="size-4" />
            </span>
          </div>
        </button>

        <div className="min-w-0">
          <h2 lang="en" className="font-display text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-3xl">
            {certificate.title}
          </h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-pretty text-foreground/90">
            {certificate.description}
          </p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
            In der Übung erkannte er eine riskante Änderung bei einer Codeprüfung und lehnte deren Übernahme ab.
            Die Bescheinigung bezieht sich auf diese einzelne Übung.
          </p>

          <dl className="mt-6 divide-y divide-border/80 border-y border-border/80 text-sm">
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-muted-foreground">Prüfstelle</dt>
              <dd className="font-medium text-foreground">{certificate.issuer} · Damian Proksch</dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-muted-foreground">Geprüftes Ziel</dt>
              <dd className="font-medium text-foreground">www.naser-solutions.de · GitHub Commit 0b08b3f</dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-muted-foreground">Ergebnis</dt>
              <dd className="inline-flex items-center gap-2 font-medium text-foreground">
                <ShieldCheck className="size-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>PASSED — Vulnerable PR Identified &amp; Not Merged</span>
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-muted-foreground">Referenz &amp; Datum</dt>
              <dd className="font-medium tabular-nums text-foreground">
                HCS-ASA-2026-001 · <time dateTime={certificate.date}>21. November 2026</time>
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="glossy-pill inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Maximize2 className="size-4" aria-hidden="true" />
              <span>Zertifikat ansehen</span>
            </button>
            <a
              href={certificate.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border/80 bg-background/70 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-foreground/40 hover:bg-secondary/70 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <FileText className="size-4" aria-hidden="true" />
              <span>Originalzertifikat öffnen (PDF)</span>
              <ExternalLink className="size-3.5 opacity-70" aria-hidden="true" />
              <span className="sr-only">, öffnet in einem neuen Tab</span>
            </a>
          </div>
        </div>
      </article>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl animate-in fade-in duration-200 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950/90 p-2 shadow-2xl"
          >
            <div className="absolute end-4 top-4 z-10 flex items-center gap-2">
              <a
                href={certificate.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
              >
                <FileText className="size-3.5" aria-hidden="true" />
                <span>PDF</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Schließen"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition-transform duration-200 hover:bg-white hover:text-black active:scale-90"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[1600/2263] max-h-[86dvh] w-full overflow-hidden rounded-2xl">
              <Image
                src="/zertifikate/hexagon-cyber-security.png"
                alt={`${certificate.title} — ${certificate.issuer}`}
                fill
                sizes="(min-width: 768px) 768px, 95vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
