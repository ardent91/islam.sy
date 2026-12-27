export type SyrianCity = {
  id: string
  nameAr: string
  apiCity: string
}

export const SYRIAN_CITIES: SyrianCity[] = [
  { id: 'damascus', nameAr: 'دمشق', apiCity: 'Damascus' },
  { id: 'aleppo', nameAr: 'حلب', apiCity: 'Aleppo' },
  { id: 'homs', nameAr: 'حمص', apiCity: 'Homs' },
  { id: 'hama', nameAr: 'حماة', apiCity: 'Hama' },
  { id: 'latakia', nameAr: 'اللاذقية', apiCity: 'Latakia' },
  { id: 'tartus', nameAr: 'طرطوس', apiCity: 'Tartus' },
  { id: 'deir-ez-zor', nameAr: 'دير الزور', apiCity: 'Deir ez-Zor' },
  { id: 'idlib', nameAr: 'إدلب', apiCity: 'Idlib' },
  { id: 'hasakah', nameAr: 'الحسكة', apiCity: 'Al-Hasakah' },
  { id: 'raqqa', nameAr: 'الرقة', apiCity: 'Raqqa' },
  { id: 'suwayda', nameAr: 'السويداء', apiCity: 'As-Suwayda' },
  { id: 'daraa', nameAr: 'درعا', apiCity: 'Daraa' },
  { id: 'quneitra', nameAr: 'القنيطرة', apiCity: 'Quneitra' },
]

export const DEFAULT_CITY_ID = 'damascus'
