import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DEFAULT_CITY_ID, SYRIAN_CITIES } from '@/data/cities'
import {
  fetchPrayerTimes,
  getNextPrayer,
  PRAYER_LABELS,
  PRAYER_ORDER,
  type PrayerDay,
  type PrayerKey,
} from '@/lib/prayer'

export function PrayerTimes() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID)
  const [reloadToken, setReloadToken] = useState(0)
  const [day, setDay] = useState<PrayerDay | null>(null)
  const [nextPrayer, setNextPrayer] = useState<PrayerKey>('Fajr')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const city = SYRIAN_CITIES.find((item) => item.id === cityId) ?? SYRIAN_CITIES[0]

  const retry = useCallback(() => {
    setReloadToken((token) => token + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchPrayerTimes(city.apiCity)
        if (cancelled) return
        setDay(result)
        setNextPrayer(getNextPrayer(result.timings))
      } catch {
        if (cancelled) return
        setDay(null)
        setError('تعذر تحميل المواقيت. تحقق من الاتصال ثم أعد المحاولة.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [city.apiCity, reloadToken])

  useEffect(() => {
    if (!day) return

    const tick = () => setNextPrayer(getNextPrayer(day.timings))
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [day])

  return (
    <section
      id="prayer-times"
      className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--panel)] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5">
        <div className="reveal max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-wide text-[var(--brand-green)]">
            مواقيت اليوم
          </p>
          <h2 className="font-heading text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            أوقات الصلاة في سوريا
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            اختر مدينتك لعرض مواقيت الفرائض لليوم حسب توقيت سوريا، مباشرة من المتصفح
            دون خادم خاص.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <label className="flex w-full max-w-sm flex-col gap-2 text-sm text-[var(--ink-soft)]">
            <span>المدينة</span>
            <Select
              value={cityId}
              onValueChange={(value) => {
                if (value) setCityId(value)
              }}
            >
              <SelectTrigger
                size="default"
                className="h-11 w-full min-w-[12rem] border-[var(--line)] bg-[var(--surface)] text-base text-[var(--ink)]"
              >
                <SelectValue>{city.nameAr}</SelectValue>
              </SelectTrigger>
              <SelectContent align="start" className="max-h-72">
                {SYRIAN_CITIES.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>

          {day && !loading && !error && (
            <p className="text-sm text-[var(--ink-soft)]">
              {day.hijriWeekdayAr} · {day.hijriDate.replace(/-/g, '/')} هـ ·{' '}
              {day.hijriMonthAr} {day.hijriYear}
            </p>
          )}
        </div>

        <div className="mt-8">
          {loading && (
            <div
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
              aria-busy="true"
              aria-live="polite"
            >
              {PRAYER_ORDER.map((key) => (
                <div
                  key={key}
                  className="h-28 animate-pulse rounded-2xl bg-[var(--surface-muted)]"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div
              className="rounded-2xl border border-red-200 bg-red-50 px-5 py-6 text-[var(--ink)]"
              role="alert"
            >
              <p className="font-medium">{error}</p>
              <Button className="mt-4" variant="outline" onClick={retry}>
                إعادة المحاولة
              </Button>
            </div>
          )}

          {!loading && day && !error && (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PRAYER_ORDER.map((key, index) => {
                const isNext = key === nextPrayer
                return (
                  <li
                    key={key}
                    className={[
                      'reveal prayer-tile rounded-2xl border px-4 py-5 transition duration-500',
                      isNext
                        ? 'border-[var(--brand-gold)] bg-[var(--brand-gold-soft)] shadow-[0_12px_30px_rgba(31,61,43,0.12)]'
                        : 'border-[var(--line)] bg-[var(--surface)]',
                    ].join(' ')}
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <p className="text-sm text-[var(--ink-soft)]">
                      {PRAYER_LABELS[key]}
                      {isNext && (
                        <span className="ms-2 inline-block rounded-md bg-[var(--brand-green)] px-2 py-0.5 text-[11px] font-medium text-[var(--surface)]">
                          التالي
                        </span>
                      )}
                    </p>
                    <p className="mt-3 font-heading text-3xl font-bold tabular-nums tracking-tight text-[var(--ink)]">
                      {day.timings[key]}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
