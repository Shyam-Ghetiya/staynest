import { Icon, IC } from './Icon'

/** Thin wrappers over the real Airbnb SVG icons (see Icon.tsx), keeping a stable API. */
type P = { className?: string; size?: number }

/** The full "airbnb" wordmark (bélo + text). Colored via the parent's text color. */
export const Logo = ({ className = '', size = 32 }: P) => <Icon id={IC.logo} fit="auto" size={size} className={className} />

export const IconSearch = ({ className = '', size = 16 }: P) => <Icon id={IC.search} size={size} className={className} />
export const IconGlobe = ({ className = '', size = 18 }: P) => <Icon id={IC.globe} size={size} className={className} />
export const IconMenu = ({ className = '', size = 16 }: P) => <Icon id={IC.menu} size={size} className={className} />
export const IconHeart = ({ className = '', size = 16 }: P) => <Icon id={IC.heart} size={size} className={className} />
export const IconShare = ({ className = '', size = 16 }: P) => <Icon id={IC.share} size={size} className={className} />
export const IconGrid = ({ className = '', size = 14 }: P) => <Icon id={IC.grid} size={size} className={className} />
export const IconStar = ({ className = '', size = 12 }: P) => <Icon id={IC.star} size={size} className={className} />
export const IconClose = ({ className = '', size = 18 }: P) => <Icon id={IC.close} size={size} className={className} />

/** Left-pointing chevron; callers rotate-180 for the right variant. */
export const IconChevron = ({ className = '', size = 16 }: P) => <Icon id={IC.chevronLeft} size={size} className={className} />

/** Bold stroke-based down chevron (dropdown affordance). */
export const IconChevronDown = ({ className = '', size = 20 }: P) => <Icon id={IC.chevronDown} size={size} className={className} />
