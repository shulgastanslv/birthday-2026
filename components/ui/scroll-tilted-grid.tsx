"use client";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import ReactLenis from "lenis/react";
import {
  type CSSProperties,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface ScrollTiltedGridImage {
  src: string;
  alt: string;
  link?: boolean;
  linkref?: string;
}

export interface ScrollTiltedGridProps {
  images: readonly ScrollTiltedGridImage[];
  loop?: boolean;
  initialCycles?: number;
  maxCycles?: number;
  smoothScroll?: boolean;
  aspectRatio?: string;
  mobileAspectRatio?: string;
  perspective?: number;
  maxTilt?: number;
  maxBlur?: number;
  rounded?: string;
  sectionPadding?: string;
  className?: string;
}

type TileVariables = CSSProperties & {
  "--tile-blur": string;
  "--tile-brightness": number;
  "--tile-saturation": number;
  "--tile-transform": string;
  "--tile-image-scale": number;
  "--aspect-mobile": string;
  "--aspect-desktop": string;
};

function clamp(value: number, minimum = 0, maximum = 1) {
  return Math.min(maximum, Math.max(minimum, value));
}

function getEffectStrength() {
  if (typeof window === "undefined") return 1;
  return clamp(window.innerWidth / 900, 0.35, 1);
}

function GalleryTile({
  image,
  index,
  aspectRatio,
  mobileAspectRatio,
  perspective,
  maxTilt,
  maxBlur,
  rounded,
  reduceMotion,
}: {
  image: ScrollTiltedGridImage;
  index: number;
  aspectRatio: string;
  mobileAspectRatio: string;
  perspective: number;
  maxTilt: number;
  maxBlur: number;
  rounded: string;
  reduceMotion: boolean;
}) {
  const tileRef = useRef<HTMLElement>(null);
  const side = index % 2 === 0 ? -1 : 1;

  useEffect(() => {
    const tile = tileRef.current;
    if (!tile || reduceMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = tile.getBoundingClientRect();
      const travel = window.innerHeight + rect.height;
      const position = clamp((window.innerHeight - rect.top) / travel);
      const distance = Math.abs(position - 0.5) * 2;
      const signed = (position - 0.5) * 2;
      const eased = distance * distance * (3 - 2 * distance);

      const strength = getEffectStrength();

      // 📱 На мобилке — одна колонка, поэтому горизонтальные «парные»
      // сдвиги (translateX / skew / roll) отключаем. Оставляем мягкое
      // вертикальное покачивание + лёгкий наклон, чтобы не было ряби.
      const isMobile = window.innerWidth < 640;

      const x = isMobile ? 0 : side * eased * 18 * strength;
      const y = -signed * eased * 24 * strength;
      const z = eased * 180 * strength;
      const tilt = -signed * maxTilt * strength * (isMobile ? 0.4 : 1);
      const roll = isMobile ? 0 : side * signed * 3 * strength;
      const skew = isMobile ? 0 : -side * signed * 7 * strength;

      tile.style.setProperty("--tile-blur", `${eased * maxBlur * strength}px`);
      tile.style.setProperty(
        "--tile-brightness",
        String(1 - eased * 0.5 * strength),
      );
      tile.style.setProperty(
        "--tile-saturation",
        String(1 - eased * 0.5 * strength),
      );
      tile.style.setProperty(
        "--tile-image-scale",
        String(1.03 + eased * 0.15 * strength),
      );
      tile.style.setProperty(
        "--tile-transform",
        `translate3d(${x}%, ${y}%, ${z}px) rotateX(${tilt}deg) rotateZ(${roll}deg) skewX(${skew}deg)`,
      );
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(tile);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [maxBlur, maxTilt, reduceMotion, side]);

  const variables: TileVariables = {
    perspective,
    borderRadius: rounded,
    "--tile-blur": "0px",
    "--tile-brightness": 1,
    "--tile-saturation": 1,
    "--tile-transform": "translate3d(0, 0, 0)",
    "--tile-image-scale": 1.03,
    "--aspect-mobile": mobileAspectRatio,
    "--aspect-desktop": aspectRatio,
  };

  const hasLink = Boolean(image.link && image.linkref);
  const isExternal = hasLink && /^https?:\/\//i.test(image.linkref as string);

  return (
    <figure
      ref={tileRef}
      // ⬇️ отступ «наискосок» для правой колонки — только с sm и выше
      className={cn("m-0", side > 0 && "sm:pt-24")}
      style={variables}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden border border-black/10 bg-neutral-200 shadow-[0_24px_80px_rgba(20,18,14,0.16)] dark:border-white/10 dark:bg-neutral-900 dark:shadow-[0_24px_90px_rgba(0,0,0,0.45)]",
          "aspect-[var(--aspect-mobile)] sm:aspect-[var(--aspect-desktop)]",
          !reduceMotion &&
            "[filter:blur(var(--tile-blur))_brightness(var(--tile-brightness))_saturate(var(--tile-saturation))] [transform:var(--tile-transform)] [transform-style:preserve-3d]",
        )}
        style={{ borderRadius: rounded }}
      >
        <img
          src={image.src}
          alt={image.alt}
          className={cn(
            "h-full w-full object-cover",
            !reduceMotion && "[transform:scale(var(--tile-image-scale))]",
          )}
          loading={index < 4 ? "eager" : "lazy"}
          draggable={false}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/10" />

        {hasLink && (
          <a
            href={image.linkref}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={image.alt}
            title={image.alt}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            style={{ borderRadius: rounded }}
          />
        )}
      </div>
    </figure>
  );
}

export function ScrollTiltedGrid({
  images,
  loop = false,
  initialCycles = 2,
  maxCycles = 4,
  smoothScroll = true,
  aspectRatio = "16 / 9",
  mobileAspectRatio = "4 / 3",
  perspective = 800,
  maxTilt = 62,
  maxBlur = 4,
  rounded = "0.25rem",
  sectionPadding = "clamp(72px, 16vh, 200px)",
  className,
}: ScrollTiltedGridProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const cycleLimit = Math.max(1, maxCycles);
  const [cycleCount, setCycleCount] = useState(() =>
    clamp(initialCycles, 1, cycleLimit),
  );
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marker = loadMoreRef.current;
    if (!loop || !marker) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setCycleCount((count) => Math.min(cycleLimit, count + 1));
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, [cycleLimit, loop]);

  const tiles = useMemo(
    () =>
      Array.from({ length: loop ? cycleCount : 1 }, (_, cycle) =>
        images.map((image, index) => ({ cycle, image, index })),
      ).flat(),
    [cycleCount, images, loop],
  );

  const gallery = (
    <section
      className={cn("relative w-full overflow-hidden", className)}
      aria-label="Scroll-reactive image gallery"
    >
      <div
        // ⬇️ 1 колонка по умолчанию, 2 — с sm
        className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-x-4 gap-y-12 px-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-28 sm:px-10 lg:gap-x-16"
        style={{ paddingBlock: sectionPadding }}
      >
        {tiles.map(({ cycle, image, index }) => (
          <GalleryTile
            key={`${cycle}-${index}-${image.src}`}
            image={image}
            index={index}
            aspectRatio={aspectRatio}
            mobileAspectRatio={mobileAspectRatio}
            perspective={perspective}
            maxTilt={maxTilt}
            maxBlur={maxBlur}
            rounded={rounded}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
      {loop && cycleCount < cycleLimit ? (
        <div ref={loadMoreRef} className="h-px" aria-hidden />
      ) : null}
    </section>
  );

  return smoothScroll && !reduceMotion ? (
    <ReactLenis
      root
      options={{ autoRaf: true, lerp: 0.075, wheelMultiplier: 0.85 }}
    >
      {gallery}
    </ReactLenis>
  ) : (
    gallery
  );
}