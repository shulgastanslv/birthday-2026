// app/page.tsx
"use client";

import Link from "next/link";
import { SilkAurora } from "@/components/ui/silk-aurora";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-black">
      {/* Фон строго на заднем плане */}
      <div className="absolute inset-0 z-0">
      <SilkAurora baseColor="#050507" midColor="#14151d" />
      </div>

      {/* Контент поверх фона */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6">
        <Link href="/gallery">
          <Button className="relative overflow-hidden group px-8 py-6 h-auto rounded-full text-lg cursor-pointer border border-white/30 bg-transparent text-white hover:bg-transparent transition-all">
            {/* Анимированный круг для заливки */}
            <span className="absolute left-1/2 -translate-x-1/2 top-full -translate-y-1/2 w-8 h-8 bg-white rounded-full scale-0 transition-transform duration-700 ease-in-out group-hover:scale-[20]" />
            {/* Текст кнопки */}
            <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
              презентация
            </span>
          </Button>
        </Link>

        <Link href="/loveyou">
          <Button className="relative overflow-hidden group px-8 py-6 h-auto rounded-full text-lg font-medium cursor-pointer border border-white/30 bg-transparent text-white hover:bg-transparent transition-all">
            {/* Анимированный круг для заливки */}
            <span className="absolute left-1/2 -translate-x-1/2 top-full -translate-y-1/2 w-8 h-8 bg-white rounded-full scale-0 transition-transform duration-700 ease-in-out group-hover:scale-[20]" />
            {/* Текст кнопки */}
            <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
              жмакай
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}