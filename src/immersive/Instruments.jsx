const black = '#101622'
const blue = '#2965dc'
const paper = '#fff'
const shade = '#cadbf9'

// Each tool has its own silhouette so it stays recognizable during a close-up.
const instruments = {
  about: (
    <>
      <path fill={black} d="M12 28 70 16 89 30 87 74 29 86 10 72Z" />
      <path fill={paper} d="M12 28 70 16 89 30 31 43Z" />
      <path fill={blue} d="M30 42 89 30 87 74 29 86Z" />
      <path fill={shade} d="M18 24V14L41 9 51 16V26L30 31Z" />
      <path d="m19 15 11 6 21-5M30 21v10" />
      <path fill={black} d="m68 39 12-2v5l-12 2Z" />
      <g transform="rotate(19 57 62)">
        <ellipse fill={shade} cx="54" cy="60" rx="20" ry="22" />
        <ellipse fill={paper} cx="59" cy="64" rx="20" ry="22" />
        <ellipse fill={black} cx="59" cy="64" rx="15" ry="17" />
        <ellipse fill={blue} cx="59" cy="64" rx="9" ry="11" />
        <circle fill={paper} cx="54" cy="59" r="4" />
      </g>
    </>
  ),
  projects: (
    <>
      <path fill={black} d="M13 19 72 9 80 61 96 73 94 78 39 91 10 72Z" />
      <path fill={paper} d="M13 19 72 9 77 59 18 71Z" />
      <path fill={blue} d="M18 23 68 14 72 55 22 65Z" />
      <path fill={shade} d="M18 71 77 59 96 73 39 86Z" />
      <path d="m28 72 47-9 9 7-46 9Zm10-2 9 7m1-9 9 7m1-9 9 7m1-9 9 7" />
      <path stroke={paper} strokeWidth="3.8" d="m35 34-8 9 9 6m14-20-8 23m14-21 9 6-8 9" />
    </>
  ),
  experience: (
    <>
      <path fill={black} d="M49 14h8a35 35 0 1 1-8 70Z" />
      <circle fill={paper} cx="46" cy="49" r="36" />
      <circle fill={shade} cx="46" cy="49" r="30" />
      <circle fill={paper} cx="46" cy="49" r="25" />
      <path fill={blue} d="M46 24a25 25 0 0 1 24 32l-24-7Z" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30} 46 49)`} d="M46 20v4" />
      ))}
      <path d="m29 40 17 9 12-15" strokeWidth="3" />
      <circle cx="46" cy="49" r="4" fill={black} />
      <path fill={shade} d="M83 44h9v11h-9zM39 7h15v6H39z" />
    </>
  ),
  skills: (
    <>
      <g transform="translate(50 50) rotate(-30) scale(1 .82)">
        {[0, 90, 180, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            {[-20, -10, 0, 10, 20].map((n) => (
              <rect key={n} x={n - 2.5} y="-45" width="5" height="17" fill={shade} />
            ))}
          </g>
        ))}
        <rect x="-33" y="-28" width="66" height="66" fill={black} rx="4" />
        <rect x="-33" y="-34" width="66" height="66" fill={paper} rx="4" />
        <rect x="-24" y="-25" width="48" height="48" fill={blue} rx="3" />
        <path stroke={paper} d="m-16 13 8-27 7 27m-11-9h8M6-14h11M6 13h11M11-14v27" strokeWidth="3" />
        <circle cx="-28" cy="-29" r="1.4" fill={black} />
      </g>
    </>
  ),
  education: (
    <>
      {[0, -15, -30].map((offset, i) => (
        <g key={offset} transform={`translate(${i === 1 ? -6 : 0} ${offset})`}>
          <path fill={black} d="m13 63 49-14 30 15v11L42 91 13 75Z" />
          <path fill={paper} d="m42 80 48-15v8L42 88Z" />
          <path fill={i === 1 ? shade : blue} d="m13 63 49-15 30 15-50 17Z" />
          <path fill={paper} d="m29 62 27-8 8 4-27 9Z" />
          <path stroke={paper} d="m19 70 14 8" />
        </g>
      ))}
    </>
  ),
  resume: (
    <>
      <path fill={black} d="M22 12h51l11 15v65H22Z" />
      <path fill={shade} d="M18 9h51l11 15v65H18Z" />
      <path fill={paper} d="M14 6h50l12 14v65H14Z" />
      <path fill={blue} d="M64 6v14h12M23 18h28v8H23Z" />
      <path d="M23 34h43M23 40h35M23 46h41M23 55h31M23 61h40M23 67h28" />
      <circle fill={blue} cx="70" cy="72" r="16" />
      <path stroke={paper} d="M70 63v17m-7-7 7 7 7-7" strokeWidth="3" />
    </>
  ),
  contact: (
    <>
      <path fill={paper} d="M5 39 94 12 67 86 42 62 26 78 24 51Z" />
      <path fill={blue} d="M24 51 94 12 33 58 26 78Z" />
      <path fill={shade} d="m26 78 7-20 61-46-52 50Z" />
      <path d="m33 58 9 4m15 5 7 6m-4-9 6 5m-3-8 5 4M8 80l10-10M14 85l5-5" />
    </>
  ),
}

export default function Instrument({ id }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke={black} strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {instruments[id]}
    </svg>
  )
}
