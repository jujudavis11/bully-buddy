import { useState, useEffect } from 'react'

const EMOTION_CONFIG = {
  happy: {
    headTilt: 'rotate(6, 100, 92)',
    earLeft:  { cx: 50,  cy: 58, rx: 24, ry: 34, rotate: -18 },
    earRight: { cx: 150, cy: 58, rx: 24, ry: 34, rotate:  18 },
    earInnerLeft:  { cx: 50,  cy: 62, rx: 14, ry: 22, rotate: -18 },
    earInnerRight: { cx: 150, cy: 62, rx: 14, ry: 22, rotate:  18 },
    eyeY: 86, eyeR: 13,
    pupilL: { cx: 84, cy: 83 }, pupilR: { cx: 124, cy: 83 },
    mouth: 'M 82,118 Q 100,134 118,118',
    showTongue: true,
    lids: null,
    brows: null,
  },
  proud: {
    headTilt: 'rotate(0, 100, 92)',
    earLeft:  { cx: 52,  cy: 52, rx: 24, ry: 30, rotate: -10 },
    earRight: { cx: 148, cy: 52, rx: 24, ry: 30, rotate:  10 },
    earInnerLeft:  { cx: 52,  cy: 55, rx: 14, ry: 19, rotate: -10 },
    earInnerRight: { cx: 148, cy: 55, rx: 14, ry: 19, rotate:  10 },
    eyeY: 87, eyeR: 13,
    pupilL: { cx: 84, cy: 85 }, pupilR: { cx: 124, cy: 85 },
    mouth: 'M 78,116 Q 100,136 122,116',
    showTongue: true,
    lids: 'squint',
    brows: 'confident',
  },
  calm: {
    headTilt: 'rotate(-4, 100, 92)',
    earLeft:  { cx: 50,  cy: 60, rx: 22, ry: 34, rotate: -22 },
    earRight: { cx: 150, cy: 60, rx: 22, ry: 34, rotate:  22 },
    earInnerLeft:  { cx: 50,  cy: 64, rx: 13, ry: 22, rotate: -22 },
    earInnerRight: { cx: 150, cy: 64, rx: 13, ry: 22, rotate:  22 },
    eyeY: 88, eyeR: 12,
    pupilL: { cx: 83, cy: 87 }, pupilR: { cx: 123, cy: 87 },
    mouth: 'M 89,119 Q 100,126 111,119',
    showTongue: false,
    lids: 'half',
    brows: null,
  },
  anxious: {
    headTilt: 'rotate(-10, 100, 92)',
    earLeft:  { cx: 46,  cy: 68, rx: 20, ry: 36, rotate: -32 },
    earRight: { cx: 154, cy: 68, rx: 20, ry: 36, rotate:  32 },
    earInnerLeft:  { cx: 46,  cy: 72, rx: 11, ry: 24, rotate: -32 },
    earInnerRight: { cx: 154, cy: 72, rx: 11, ry: 24, rotate:  32 },
    eyeY: 84, eyeR: 15,
    pupilL: { cx: 82, cy: 80 }, pupilR: { cx: 122, cy: 80 },
    mouth: 'M 86,124 Q 100,115 114,124',
    showTongue: false,
    lids: null,
    brows: 'worried',
  },
}

export default function Mascot({ emotion = 'happy', size = 180, animate = true }) {
  const [isBlinking, setIsBlinking] = useState(false)
  const cfg = EMOTION_CONFIG[emotion] || EMOTION_CONFIG.happy
  const scale = size / 200

  useEffect(() => {
    if (!animate) return
    let timeout
    const scheduleBlink = () => {
      timeout = setTimeout(() => {
        setIsBlinking(true)
        setTimeout(() => setIsBlinking(false), 140)
        scheduleBlink()
      }, 2800 + Math.random() * 2200)
    }
    timeout = setTimeout(scheduleBlink, 1500)
    return () => clearTimeout(timeout)
  }, [animate, emotion])

  const ea = (ear) => `rotate(${ear.rotate} ${ear.cx} ${ear.cy})`

  return (
    <svg
      viewBox="0 0 200 232"
      width={size}
      height={size * 1.16}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={`bodyG-${emotion}`} cx="42%" cy="32%" r="62%">
          <stop offset="0%" stopColor="#FFF9F2" />
          <stop offset="100%" stopColor="#EAD8C8" />
        </radialGradient>
        <radialGradient id={`earG-${emotion}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#DEC8EE" />
          <stop offset="100%" stopColor="#BFA4D4" />
        </radialGradient>
        <radialGradient id={`eyeG-${emotion}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#4e3580" />
          <stop offset="100%" stopColor="#2D1B4E" />
        </radialGradient>
        <filter id={`shadow-${emotion}`}>
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(45,27,78,0.25)" />
        </filter>
      </defs>

      {/* ── EARS (behind head) ── */}
      <ellipse cx={cfg.earLeft.cx}  cy={cfg.earLeft.cy}  rx={cfg.earLeft.rx}  ry={cfg.earLeft.ry}  transform={ea(cfg.earLeft)}  fill="#EAD8C8" />
      <ellipse cx={cfg.earRight.cx} cy={cfg.earRight.cy} rx={cfg.earRight.rx} ry={cfg.earRight.ry} transform={ea(cfg.earRight)} fill="#EAD8C8" />
      <ellipse cx={cfg.earInnerLeft.cx}  cy={cfg.earInnerLeft.cy}  rx={cfg.earInnerLeft.rx}  ry={cfg.earInnerLeft.ry}  transform={ea(cfg.earInnerLeft)}  fill={`url(#earG-${emotion})`} />
      <ellipse cx={cfg.earInnerRight.cx} cy={cfg.earInnerRight.cy} rx={cfg.earInnerRight.rx} ry={cfg.earInnerRight.ry} transform={ea(cfg.earInnerRight)} fill={`url(#earG-${emotion})`} />

      {/* ── BODY ── */}
      <ellipse cx="100" cy="190" rx="44" ry="36" fill={`url(#bodyG-${emotion})`} filter={`url(#shadow-${emotion})`} />

      {/* ── PAWS ── */}
      <ellipse cx="70"  cy="216" rx="19" ry="11" fill="#EAD8C8" />
      <ellipse cx="130" cy="216" rx="19" ry="11" fill="#EAD8C8" />
      <ellipse cx="62"  cy="219" rx="5.5" ry="4" fill="#DFC8B4" />
      <ellipse cx="70"  cy="222" rx="5.5" ry="4" fill="#DFC8B4" />
      <ellipse cx="78"  cy="219" rx="5.5" ry="4" fill="#DFC8B4" />
      <ellipse cx="122" cy="219" rx="5.5" ry="4" fill="#DFC8B4" />
      <ellipse cx="130" cy="222" rx="5.5" ry="4" fill="#DFC8B4" />
      <ellipse cx="138" cy="219" rx="5.5" ry="4" fill="#DFC8B4" />

      {/* ── TAIL ── */}
      <ellipse cx="144" cy="174" rx="10" ry="15" transform="rotate(28 144 174)" fill="#EAD8C8" />

      {/* ── HEAD (tilted per emotion) ── */}
      <g transform={cfg.headTilt}>
        <circle cx="100" cy="92" r="64" fill={`url(#bodyG-${emotion})`} filter={`url(#shadow-${emotion})`} />

        {/* Forehead patch */}
        <ellipse cx="100" cy="56" rx="17" ry="13" transform="rotate(-5 100 56)" fill="rgba(196,181,209,0.3)" />

        {/* Cheeks */}
        <ellipse cx="63"  cy="110" rx="14" ry="9" fill="rgba(255,150,130,0.25)" />
        <ellipse cx="137" cy="110" rx="14" ry="9" fill="rgba(255,150,130,0.25)" />

        {/* ── BROWS ── */}
        {cfg.brows === 'confident' && (
          <>
            <path d="M 70,72 Q 81,67 90,71" stroke="#BBA4CC" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 110,71 Q 119,67 130,72" stroke="#BBA4CC" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )}
        {cfg.brows === 'worried' && (
          <>
            <path d="M 70,73 Q 80,68 88,74" stroke="#BBA4CC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <path d="M 112,74 Q 120,68 130,73" stroke="#BBA4CC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* ── EYES ── */}
        {/* Left eye */}
        <circle cx="81"  cy={cfg.eyeY} r={cfg.eyeR} fill="white" />
        <circle cx={cfg.pupilL.cx} cy={cfg.pupilL.cy} r="8.5" fill={`url(#eyeG-${emotion})`} />
        <circle cx={cfg.pupilL.cx + 3} cy={cfg.pupilL.cy - 3} r="2.8" fill="white" />
        <circle cx={cfg.pupilL.cx - 2} cy={cfg.pupilL.cy + 3} r="1.3" fill="rgba(255,255,255,0.55)" />

        {/* Right eye */}
        <circle cx="119" cy={cfg.eyeY} r={cfg.eyeR} fill="white" />
        <circle cx={cfg.pupilR.cx} cy={cfg.pupilR.cy} r="8.5" fill={`url(#eyeG-${emotion})`} />
        <circle cx={cfg.pupilR.cx + 3} cy={cfg.pupilR.cy - 3} r="2.8" fill="white" />
        <circle cx={cfg.pupilR.cx - 2} cy={cfg.pupilR.cy + 3} r="1.3" fill="rgba(255,255,255,0.55)" />

        {/* ── BLINK LIDS ── */}
        {isBlinking && (
          <>
            <ellipse cx="81"  cy={cfg.eyeY} rx={cfg.eyeR} ry={cfg.eyeR * 0.55} fill={`url(#bodyG-${emotion})`} />
            <ellipse cx="119" cy={cfg.eyeY} rx={cfg.eyeR} ry={cfg.eyeR * 0.55} fill={`url(#bodyG-${emotion})`} />
          </>
        )}

        {/* ── EXPRESSION LIDS ── */}
        {!isBlinking && cfg.lids === 'half' && (
          <>
            <ellipse cx="81"  cy={cfg.eyeY - cfg.eyeR * 0.5} rx={cfg.eyeR} ry={cfg.eyeR * 0.58} fill={`url(#bodyG-${emotion})`} />
            <ellipse cx="119" cy={cfg.eyeY - cfg.eyeR * 0.5} rx={cfg.eyeR} ry={cfg.eyeR * 0.58} fill={`url(#bodyG-${emotion})`} />
          </>
        )}
        {!isBlinking && cfg.lids === 'squint' && (
          <>
            <ellipse cx="81"  cy={cfg.eyeY - cfg.eyeR * 0.7} rx={cfg.eyeR} ry={cfg.eyeR * 0.38} fill={`url(#bodyG-${emotion})`} />
            <ellipse cx="119" cy={cfg.eyeY - cfg.eyeR * 0.7} rx={cfg.eyeR} ry={cfg.eyeR * 0.38} fill={`url(#bodyG-${emotion})`} />
          </>
        )}

        {/* ── NOSE ── */}
        <ellipse cx="100" cy="107" rx="9" ry="6.5" fill="#9B8BB5" />
        <ellipse cx="103" cy="105" rx="3"   ry="2"   fill="rgba(255,255,255,0.3)" />

        {/* ── MOUTH ── */}
        <path d={cfg.mouth} stroke="#9B8BB5" strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* ── TONGUE ── */}
        {cfg.showTongue && (
          <g>
            <ellipse cx="100" cy="129" rx="7.5" ry="6.5" fill="#F4A0A0" />
            <line x1="100" y1="123" x2="100" y2="135" stroke="#E88888" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        )}
      </g>
    </svg>
  )
}
