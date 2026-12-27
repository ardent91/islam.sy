import logo from '@/assets/islam-sy-logo.png'
import { cn } from '@/lib/utils'

type BrandMarkProps = {
  className?: string
  size?: 'sm' | 'lg'
}

export function BrandMark({ className, size = 'sm' }: BrandMarkProps) {
  const isLarge = size === 'lg'

  return (
    <img
      src={logo}
      alt="لا إله إلا الله، محمد رسول الله"
      width={960}
      height={376}
      className={cn(
        'block h-auto max-w-full object-contain',
        isLarge ? 'w-72 sm:w-96' : 'w-32 sm:w-40',
        className,
      )}
    />
  )
}
