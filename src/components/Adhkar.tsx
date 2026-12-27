import { AUTHENTIC_ADHKAR } from '@/data/adhkar'

export function Adhkar() {
  return (
    <section
      id="adhkar"
      className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--surface)] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5">
        <div className="reveal max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-wide text-[var(--brand-green)]">
            من الأذكار النبوية
          </p>
          <h2 className="font-heading text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            الأذكار الصحيحة
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            مجموعة مختارة من الأذكار الصحيحة بالعربية، من الكتاب والسنة، للقراءة
            والعمل.
          </p>
        </div>

        <ol className="mt-10 space-y-6">
          {AUTHENTIC_ADHKAR.map((dhikr, index) => (
            <li
              key={dhikr.id}
              className="reveal adhkar-item border-s-4 border-[var(--brand-gold)] ps-5 sm:ps-6"
              style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            >
              <p className="text-sm font-medium text-[var(--brand-green)]">
                {dhikr.title}
              </p>
              <p className="mt-2 font-display text-lg leading-loose text-[var(--ink)] sm:text-xl">
                {dhikr.text}
              </p>
              <p className="mt-3 text-sm text-[var(--ink-soft)]">{dhikr.source}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
