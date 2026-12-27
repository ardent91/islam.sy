import { Adhkar } from '@/components/Adhkar'
import { BrandMark } from '@/components/BrandMark'
import { PrayerTimes } from '@/components/PrayerTimes'
import { Button } from '@/components/ui/button'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  return (
    <div className="min-h-svh bg-[var(--bg)] text-[var(--ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--line)]/70 bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full sm:h-20 max-w-5xl items-center justify-between px-5">
          <a href="#top" className="block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#007A3D]">
            <BrandMark />
          </a>
          <nav className="flex items-center gap-1 sm:gap-2" aria-label="أقسام الصفحة">
            <Button variant="ghost" className="text-[var(--ink)]" onClick={() => scrollToId('prayer-times')}>
              المواقيت
            </Button>
            <Button variant="ghost" className="text-[var(--ink)]" onClick={() => scrollToId('adhkar')}>
              الأذكار
            </Button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] overflow-hidden">
          <div className="hero-sky absolute inset-0 -z-20" aria-hidden="true" />
          <div className="hero-pattern absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
          <div className="hero-glow absolute inset-x-0 top-0 -z-10 h-72" aria-hidden="true" />

          <div className="mx-auto flex min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] w-full max-w-5xl flex-col justify-center px-5 py-16 sm:py-20">
            <div className="reveal max-w-3xl">
              <BrandMark size="lg" className="mb-8" />
              <h1 className="font-heading text-balance text-3xl font-bold leading-tight text-[var(--ink)] sm:text-5xl">
                أوقات الصلاة في سوريا والأذكار الصحيحة
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
                اعرف وقت الصلاة في مدينتك، واقرأ أذكاراً صحيحة مختارة بالعربية.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="h-11 bg-[var(--brand-green)] px-5 text-base text-[var(--surface)] hover:bg-[var(--brand-green)]/90"
                  onClick={() => scrollToId('prayer-times')}
                >
                  عرض مواقيت الصلاة
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 border-[var(--line)] bg-[var(--surface)]/70 px-5 text-base text-[var(--ink)] backdrop-blur"
                  onClick={() => scrollToId('adhkar')}
                >
                  قراءة الأذكار
                </Button>
              </div>
            </div>
          </div>
        </section>

        <PrayerTimes />
        <Adhkar />
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--panel)] py-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
          <BrandMark className="w-40 sm:w-44" />
          <p className="text-sm text-[var(--ink-soft)]">
            مواقيت عبر واجهة Aladhan · الأذكار من مصادر صحيحة مشهورة
          </p>
        </div>
      </footer>
    </div>
  )
}
