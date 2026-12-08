// app/loveyou/page.tsx
import { KineticTextReveal } from "@/components/ui/kinetic-text-reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoveYouPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-6 text-white overflow-hidden">
      <div className="flex max-w-4xl flex-col items-center text-center space-y-12">

        {/* 🖼️ Картинка перед текстом */}
        <div className="relative">
          {/* мягкое свечение позади картинки */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 scale-110 rounded-full bg-white/10 blur-3xl"
          />
          <img
            src="/images/iloveyou.jpg"
            alt="I love you"
            className="h-auto w-48 sm:w-64 md:w-80 rounded-2xl object-cover shadow-[0_0_60px_rgba(255,255,255,0.15)] ring-1 ring-white/10"
            loading="eager"
            draggable={false}
          />
        </div>

        {/* Главный заголовок - по буквам */}
        <h1 className="text-6xl font-bold tracking-tighter sm:text-8xl md:text-9xl">
          <KineticTextReveal
            text="я люблю тебя"
            splitBy="characters"
            direction="up"
            stagger={0.1}
            blur={true}
            autoPlay={true}
            delay={0.2}
            className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          />
        </h1>

        {/* Основной текст - по словам, чтобы анимация была быстрее */}
        <div className="space-y-8 max-w-3xl">
          <p className="text-xl font-light leading-relaxed tracking-wide text-gray-300 sm:text-3xl">
            <KineticTextReveal
              text="ты — самое дорогое, что у меня есть. каждый день с тобой — это подарок."
              splitBy="words"
              direction="up"
              stagger={0.04}
              blur={true}
              autoPlay={true}
              delay={1.2}
            />
          </p>

          <p className="text-xl font-light leading-relaxed tracking-wide text-gray-300 sm:text-3xl">
            <KineticTextReveal
              text="желаю тебе бесконечного счастья, нежности и тепла."
              splitBy="words"
              direction="up"
              stagger={0.04}
              blur={true}
              autoPlay={true}
              delay={2.0}
            />
          </p>

          {/* Финальный акцент */}
          <div className="pt-8">
            <h2 className="text-2xl font-medium uppercase tracking-widest text-white sm:text-4xl">
              <KineticTextReveal
                text="я люблю тебя больше всего на свете"
                splitBy="words"
                direction="up"
                stagger={0.08}
                blur={true}
                autoPlay={true}
                delay={3.0}
              />
            </h2>
          </div>
        </div>

        <Link href="/">
          <Button className="relative overflow-hidden group px-8 py-6 h-auto rounded-full text-lg cursor-pointer border border-white/30 bg-transparent text-white hover:bg-transparent transition-all">
            <span className="absolute left-1/2 -translate-x-1/2 top-full -translate-y-1/2 w-8 h-8 bg-white dark:bg-gray-950 rounded-full scale-0 transition-transform duration-700 ease-in-out group-hover:scale-[18]" />
            <span className="relative z-10 transition-colors duration-500 group-hover:text-gray-950 dark:group-hover:text-white">
              назад
            </span>
          </Button>
        </Link>

      </div>
    </main>
  );
}