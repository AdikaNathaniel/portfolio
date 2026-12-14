'use client'

import Image from 'next/image'
import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import {
  TbArrowUpRight,
  TbCpu,
  TbLibraryPhoto,
  TbPlayerPlayFilled,
  TbX,
} from 'react-icons/tb'
import { hardware } from '@/data'

const { album, photos, videos } = hardware
const slideInterval = 6000

function WorkbenchPhotos() {
  const gallery = useRef<HTMLElement>(null)
  const inView = useInView(gallery)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!inView) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % photos.length)
    }, slideInterval)

    return () => window.clearInterval(timer)
  }, [inView])

  return (
    <figure ref={gallery} aria-label="Hardware photo slideshow" className="relative mx-auto w-full max-w-lg">
      <div aria-hidden="true" className="absolute inset-1 -rotate-6 rounded-3xl border border-purple/30 bg-[#241a4e]" />
      <div aria-hidden="true" className="absolute inset-1 rotate-3 rounded-3xl border border-white/20 bg-[#24264c]" />
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/25 bg-black-100 shadow-2xl">
        {photos.map(({ src, alt, objectPosition }, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            unoptimized
            aria-hidden={i !== index}
            style={{ objectPosition, transitionDuration: '1.5s' }}
            className={`object-cover transition-none motion-safe:transition-opacity motion-safe:ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black-100 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-3 text-sm font-medium text-white sm:p-5 sm:text-base">
          <span className="sr-only">Photo {index + 1} of {photos.length}. </span>
          <span aria-hidden="true" className="mb-2 flex gap-1">
            {photos.map(({ src }, i) => (
              <span key={src} className={`h-1 w-5 rounded-full motion-safe:transition-colors motion-safe:duration-700 ${i === index ? 'bg-purple' : 'bg-white/40'}`} />
            ))}
          </span>
          {photos[index].caption}
        </div>
      </div>
    </figure>
  )
}

function HardwareVideo({ title, src }: (typeof videos)[number]) {
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)

  function openVideo() {
    dialog.current?.showModal()
    // The native controls remain available if the browser requires another tap.
    player.current?.play().catch(() => player.current?.focus())
  }

  function resetVideo() {
    const video = player.current
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openVideo}
        className="group flex w-full items-center gap-3 rounded py-3 text-left text-sm font-medium text-white transition-colors hover:text-purple focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-purple sm:text-base"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-purple/10 text-purple transition-colors group-hover:bg-purple group-hover:text-black-100">
          <TbPlayerPlayFilled aria-hidden size={16} />
        </span>
        <span className="sr-only">Play video</span>
        {title}
      </button>

      <dialog
        ref={dialog}
        aria-label={title}
        onClose={resetVideo}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto w-[92vw] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e29] p-0 text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-3 py-2 pl-5 pr-2">
          <h3 className="text-base font-semibold sm:text-lg">{title}</h3>
          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white-100 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple"
          >
            <TbX aria-hidden size={22} />
          </button>
        </div>
        <video
          ref={player}
          src={src}
          aria-label={title}
          controls
          playsInline
          preload="none"
          className="aspect-video max-h-[calc(90dvh-4rem)] w-full bg-black object-contain"
        />
      </dialog>
    </>
  )
}

export default function HardwareProjects() {
  return (
    <section
      id="hardware"
      aria-labelledby="hardware-title"
      className="relative isolate scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0b0e29] px-5 py-10 sm:p-12 lg:px-16 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_60%,#482486_0%,transparent_57%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dot-white/[0.18] [mask-image:linear-gradient(110deg,transparent_30%,black)]" />

      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
        <div className="w-full max-w-lg lg:flex-1">
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-purple">
            <TbCpu aria-hidden size={20} /> Hardware projects
          </p>
          <h2 id="hardware-title" className="mt-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            From code to <span className="text-purple">circuits</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white-100">
            Explore my sensor prototypes and the hardware behind BirdGuard, then watch a live test of a wearable device in a clinic.
          </p>
          <a
            href={album}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-purple px-5 py-3.5 text-sm font-semibold text-black-100 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple"
          >
            <TbLibraryPhoto aria-hidden size={20} /> View photo album
            <TbArrowUpRight aria-hidden size={18} />
            <span className="sr-only"> on Google Photos (opens in a new tab)</span>
          </a>

          <ul aria-label="Hardware videos" className="mt-6 max-w-md divide-y divide-white/10">
            {videos.map((video) => (
              <li key={video.src}>
                <HardwareVideo {...video} />
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full min-w-0 lg:flex-1">
          <WorkbenchPhotos />
        </div>
      </div>
    </section>
  )
}
