// Accent colours used to give each section and card its own identity.
// Class names are written out in full so Tailwind includes them in the build.
export const tones = {
  blue: {
    text: 'text-blue-600 dark:text-blue-400',
    tile: 'bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-sm',
    soft: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
    chip: 'border-blue-500/25 bg-blue-500/[0.07] text-blue-800 dark:text-blue-200',
    bar: 'from-blue-500 to-cyan-400',
    hover: '[--hover-border:rgba(59,130,246,0.6)] [--hover-glow:rgba(59,130,246,0.35)]',
    glow: 'bg-blue-500',
    dot: 'bg-blue-500',
  },
  violet: {
    text: 'text-violet-600 dark:text-violet-400',
    tile: 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-sm',
    soft: 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
    chip: 'border-violet-500/25 bg-violet-500/[0.07] text-violet-800 dark:text-violet-200',
    bar: 'from-violet-500 to-fuchsia-500',
    hover: '[--hover-border:rgba(139,92,246,0.6)] [--hover-glow:rgba(139,92,246,0.35)]',
    glow: 'bg-violet-500',
    dot: 'bg-violet-500',
  },
  emerald: {
    text: 'text-emerald-600 dark:text-emerald-400',
    tile: 'bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-sm',
    soft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    chip: 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-800 dark:text-emerald-200',
    bar: 'from-emerald-500 to-teal-400',
    hover: '[--hover-border:rgba(16,185,129,0.6)] [--hover-glow:rgba(16,185,129,0.35)]',
    glow: 'bg-emerald-500',
    dot: 'bg-emerald-500',
  },
  amber: {
    text: 'text-amber-600 dark:text-amber-400',
    tile: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm',
    soft: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    chip: 'border-amber-500/30 bg-amber-500/[0.08] text-amber-900 dark:text-amber-200',
    bar: 'from-amber-500 to-orange-500',
    hover: '[--hover-border:rgba(245,158,11,0.6)] [--hover-glow:rgba(245,158,11,0.35)]',
    glow: 'bg-amber-500',
    dot: 'bg-amber-500',
  },
  pink: {
    text: 'text-pink-600 dark:text-pink-400',
    tile: 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-sm',
    soft: 'bg-pink-500/10 text-pink-700 dark:text-pink-300',
    chip: 'border-pink-500/25 bg-pink-500/[0.07] text-pink-800 dark:text-pink-200',
    bar: 'from-pink-500 to-rose-500',
    hover: '[--hover-border:rgba(236,72,153,0.6)] [--hover-glow:rgba(236,72,153,0.35)]',
    glow: 'bg-pink-500',
    dot: 'bg-pink-500',
  },
  cyan: {
    text: 'text-cyan-600 dark:text-cyan-400',
    tile: 'bg-gradient-to-br from-cyan-500 to-sky-500 text-white shadow-sm',
    soft: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    chip: 'border-cyan-500/25 bg-cyan-500/[0.07] text-cyan-800 dark:text-cyan-200',
    bar: 'from-cyan-500 to-sky-500',
    hover: '[--hover-border:rgba(6,182,212,0.6)] [--hover-glow:rgba(6,182,212,0.35)]',
    glow: 'bg-cyan-500',
    dot: 'bg-cyan-500',
  },
}

export const toneOrder = ['blue', 'violet', 'emerald', 'amber', 'pink', 'cyan']
// Day mode uses the same blue and slate accents throughout the portfolio.
export function toneAt(i) {
  const tone = tones[toneOrder[i % toneOrder.length]]
  return {
    ...tone,
    tile: `tone-tile ${tone.tile}`,
    chip: `tone-chip ${tone.chip}`,
    text: `tone-text ${tone.text}`,
    dot: `tone-dot ${tone.dot}`,
  }
}
