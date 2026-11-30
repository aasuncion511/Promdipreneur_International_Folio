/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. The values come from src/content.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'
import { site } from '@/content/site'
import { homeHero } from '@/content/home'
import { workCount } from '@/content/work'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: site.name,
  firstName: 'Allan',
  handle: site.brand,
  role: site.role,
  avatarSrc: site.avatar.medium,
  /** No verification badge is claimed: leave empty and the rail shows no tick. */
  verifiedLabel: '',
  email: site.email,
  location: site.location,
  stats: [
    { value: '20+ yrs', label: 'Business operations', Icon: Briefcase },
    { value: `${workCount}`, label: 'Systems shipped', Icon: SealCheck },
    { value: 'GMT+8', label: 'Philippines', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  displayName: { line1: homeHero.headlineThin, line2: homeHero.headlineBold },
  hero: {
    body: homeHero.subhead,
    portraitSrc: site.avatar.large,
    portraitAlt: site.avatar.alt,
  },
  socials: [
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/allan-asuncion-39878434/', iconPath: '/icons/linkedin.svg' },
    { label: 'GitHub profile', href: 'https://github.com/aasuncion511', iconPath: '/icons/ai/github.svg' },
  ],
}
