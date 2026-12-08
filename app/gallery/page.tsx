"use client"
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"

const images = [
  {
    src: "./images/1.png",
    alt: "Curved concrete facade in soft daylight",
  },
  {
    src: "./images/2.png",
    alt: "Sunlit modern interior with warm timber details",
  },
  {
    src: "./images/3.png",
    alt: "Minimal white house framed by a clear sky",
    link: true,
    linkref: "https://i.pinimg.com/736x/54/7a/d6/547ad6061cca1f1c1d0d41e93259e20f.jpg",
  },
  {
    src: "./images/4.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/5.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/6.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/7.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/8.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/9.png",
    alt: "Quiet residential facade surrounded by trees",
  },
  {
    src: "./images/10.png",
    alt: "Quiet residential facade surrounded by trees",
  },
]

export default function Gallery() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.15 // тихая громкость

    // Автовоспроизведение запрещено браузерами — запускаем после первого действия пользователя
    const start = () => {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
      cleanup()
    }

    const cleanup = () => {
      window.removeEventListener("pointerdown", start)
      window.removeEventListener("keydown", start)
      window.removeEventListener("touchstart", start)
    }

    window.addEventListener("pointerdown", start)
    window.addEventListener("keydown", start)
    window.addEventListener("touchstart", start)

    return () => {
      cleanup()
      audio.pause()
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.error("Не удалось воспроизвести трек:", err))
    }
  }
  return (
    <main className="relative min-h-screen ">
      <audio ref={(el) => {
        audioRef.current = el
        if (el) el.volume = 0.15
      }}
       src="/audio/music.mp3" loop />
      <Link href="/" className="absolute top-6 left-6 z-50">
        <Button className="relative overflow-hidden group px-8 py-4 h-auto rounded-full text-base cursor-pointer border border-primary transition-all">
          <span className="absolute left-1/2 -translate-x-1/2 top-full -translate-y-1/2 w-8 h-8 bg-white dark:bg-gray-950 rounded-full scale-0 transition-transform duration-700 ease-in-out group-hover:scale-[18]" />
          <span className="relative z-10 transition-colors duration-500 group-hover:text-gray-950 dark:group-hover:text-white">
            назад
          </span>
        </Button>
      </Link>
      <ScrollTiltedGrid images={images} />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Выключить музыку" : "Включить музыку"}
        aria-pressed={isPlaying}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-background/70 backdrop-blur-md text-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:bg-background cursor-pointer"
      >
        {isPlaying ? (
          // Иконка паузы
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          // Иконка воспроизведения
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
          </svg>
        )}
      </button>
    </main>
  )
}