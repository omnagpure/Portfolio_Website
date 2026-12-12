import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { profile } from '../data/profile'

export function socialLinks() {
  return [
    profile.github && {
      href: profile.github,
      label: 'GitHub',
      Icon: GithubIcon,
      brand: 'bg-gradient-to-br from-slate-700 to-slate-950 text-white hover:shadow-lg hover:shadow-slate-400/40 ring-1 ring-white/10',
    },
    profile.linkedin && {
      href: profile.linkedin,
      label: 'LinkedIn',
      Icon: LinkedinIcon,
      brand: 'bg-gradient-to-br from-[#0a66c2] to-[#004182] text-white hover:shadow-lg hover:shadow-[#0a66c2]/50',
    },
    profile.email && {
      href: `mailto:${profile.email}`,
      label: 'Email',
      Icon: Mail,
      brand: 'bg-gradient-to-br from-rose-500 to-orange-500 text-white hover:shadow-lg hover:shadow-rose-500/50',
    },
  ].filter(Boolean)
}
