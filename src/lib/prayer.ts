export type PrayerKey = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha'

export type PrayerTimings = Record<PrayerKey, string>

export type PrayerDay = {
  timings: PrayerTimings
  gregorianDate: string
  hijriDate: string
  hijriWeekdayAr: string
  hijriMonthAr: string
  hijriYear: string
}

export const PRAYER_LABELS: Record<PrayerKey, string> = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
}

export const PRAYER_ORDER: PrayerKey[] = [
  'Fajr',
  'Dhuhr',
  'Asr',
  'Maghrib',
  'Isha',
]

type AladhanResponse = {
  code: number
  data?: {
    timings: Record<string, string>
    date: {
      readable: string
      hijri: {
        date: string
        weekday: { ar: string }
        month: { ar: string }
        year: string
      }
      gregorian: {
        date: string
      }
    }
  }
}

function pickTime(value: string | undefined): string {
  if (!value) return '--:--'
  return value.split(' ')[0] ?? value
}

export async function fetchPrayerTimes(apiCity: string): Promise<PrayerDay> {
  const params = new URLSearchParams({
    city: apiCity,
    country: 'Syria',
    method: '5',
  })

  const response = await fetch(
    `https://api.aladhan.com/v1/timingsByCity?${params.toString()}`,
  )

  if (!response.ok) {
    throw new Error('تعذر جلب مواقيت الصلاة')
  }

  const json = (await response.json()) as AladhanResponse

  if (json.code !== 200 || !json.data) {
    throw new Error('استجابة غير صالحة من خدمة المواقيت')
  }

  const { timings, date } = json.data

  return {
    timings: {
      Fajr: pickTime(timings.Fajr),
      Dhuhr: pickTime(timings.Dhuhr),
      Asr: pickTime(timings.Asr),
      Maghrib: pickTime(timings.Maghrib),
      Isha: pickTime(timings.Isha),
    },
    gregorianDate: date.gregorian.date,
    hijriDate: date.hijri.date,
    hijriWeekdayAr: date.hijri.weekday.ar,
    hijriMonthAr: date.hijri.month.ar,
    hijriYear: date.hijri.year,
  }
}

/** يحوّل وقت HH:mm إلى دقائق من منتصف الليل حسب توقيت الجهاز */
function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

export function getNextPrayer(
  timings: PrayerTimings,
  now: Date = new Date(),
): PrayerKey {
  const current = now.getHours() * 60 + now.getMinutes()

  for (const key of PRAYER_ORDER) {
    const mins = toMinutes(timings[key])
    if (mins >= 0 && mins > current) {
      return key
    }
  }

  return 'Fajr'
}
