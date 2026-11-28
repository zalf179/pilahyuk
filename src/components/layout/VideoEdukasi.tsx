import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'

const VIDEO_ID = '37Yj84NjCGU'
const JUDUL = 'Yuk, Memilah Sampah — Video Edukasi PHINLA'
const CHANNEL = 'Divers Clean Action Indonesia'
const THUMBNAIL = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`
const TAUTAN = `https://www.youtube.com/watch?v=${VIDEO_ID}`

export function VideoEdukasi() {
  const [sedangPutar, setSedangPutar] = useState(false)

  return (
    <section aria-labelledby="judul-multimedia" className="mt-12 md:mt-16">
      <div className="mb-5 max-w-2xl">
        <span className="inline-block -rotate-1 rounded-md border-2 border-[var(--color-text)] bg-[var(--color-surface-2)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em]">
          Multimedia
        </span>
        <h2 id="judul-multimedia" className="mt-3 font-heading text-2xl font-extrabold tracking-tight md:text-4xl">
          Belajar <span className="marker-bg">memilah</span> lewat video
        </h2>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Butuh gambaran sebelum menjawab? Tonton video edukasi singkat ini, lalu uji lagi instingmu di atas.
        </p>
      </div>

      <div className="grid gap-5 rounded-2xl border-2 border-[var(--color-text)] bg-[var(--color-surface)] p-4 shadow-[6px_6px_0_0_var(--color-text)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:p-5">
        <div className="relative aspect-video overflow-hidden rounded-xl border-2 border-[var(--color-text)] bg-[var(--color-text)]">
          {sedangPutar ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title={JUDUL}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={() => setSedangPutar(true)}
              aria-label={`Putar video ${JUDUL}`}
              className="group absolute inset-0 h-full w-full cursor-pointer"
            >
              <img
                src={THUMBNAIL}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover opacity-85 transition-opacity duration-200 group-hover:opacity-100"
              />
              <span className="absolute inset-0 grid place-items-center bg-[var(--color-text)]/15 transition-colors duration-200 group-hover:bg-[var(--color-text)]/25">
                <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-[var(--color-text)] bg-[var(--color-accent)] shadow-[3px_3px_0_0_var(--color-text)] transition-transform duration-200 group-hover:scale-110">
                  <Play size={26} fill="currentColor" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-2 right-2 rounded bg-[var(--color-text)]/85 px-2 py-0.5 font-heading text-xs font-bold text-[var(--color-bg)]">
                5:22
              </span>
            </button>
          )}
        </div>

        <div className="flex flex-col items-start gap-3">
          <span className="rounded-full border-2 border-[var(--color-text)]/20 bg-[var(--color-surface-2)] px-3 py-1 text-xs font-bold text-[var(--color-text-muted)]">
            Video edukasi · Bahasa Indonesia
          </span>
          <h3 className="font-heading text-xl font-extrabold leading-tight md:text-2xl">{JUDUL}</h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {CHANNEL} — video animasi edukasi PHINLA tentang cara memilah sampah di rumah. Cocok ditonton sebelum
            atau sesudah mengerjakan kuis.
          </p>
          <a
            href={TAUTAN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-heading text-sm font-bold underline decoration-2 underline-offset-4 hover:text-[var(--color-secondary)]"
          >
            Tonton di YouTube <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
