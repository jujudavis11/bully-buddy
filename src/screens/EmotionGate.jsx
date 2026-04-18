import { useEffect, useState } from 'react'

const affirmations = [
  "You are not alone in this.",
  "You found the right place.",
  "This is your safe space.",
  "We've got you.",
]

export default function EmotionGate({ navigate }) {
  const [visible, setVisible] = useState(false)
  const [text] = useState(() => affirmations[Math.floor(Math.random() * affirmations.length)])

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={s.screen}>

      {/* Back button */}
      <button style={s.back} onClick={() => navigate('home')}>← Back</button>

      {/* Background glow orbs */}
      <div style={s.orb1} />
      <div style={s.orb2} />
      <div style={s.orb3} />

      {/* Content */}
      <div style={{ ...s.content, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease' }}>

        {/* Hero visual */}
        <div style={s.heroWrap}>
          <div style={s.heroGlow} />
          <div style={s.heroOrb}>
            <div style={s.innerOrb}>
              <span style={s.heart}>🤍</span>
            </div>
          </div>
          <p style={s.tagline}>{text}</p>
        </div>

        {/* Heading */}
        <div style={s.headingWrap}>
          <p style={s.eyebrow}>Hey. Before anything else...</p>
          <h1 style={s.heading}>How are you doing right now?</h1>
        </div>

        {/* Buttons */}
        <div style={s.btnGroup}>
          <button style={{ ...s.btn, ...s.btnOkay }} onClick={() => navigate('home')}>
            <span style={s.btnDot('rgba(250,248,245,0.4)')} />
            I'm okay
          </button>
          <button style={{ ...s.btn, ...s.btnStruggling }} onClick={() => navigate('home')}>
            <span style={s.btnDot('rgba(250,248,245,0.5)')} />
            I'm struggling
          </button>
          <button style={{ ...s.btn, ...s.btnCrisis }} onClick={() => navigate('crisis')}>
            <span style={s.btnDot('rgba(45,27,78,0.4)')} />
            I need help right now
          </button>
        </div>

        <p style={s.disclaimer}>Safe. Anonymous. Judgment-free.</p>
      </div>
    </div>
  )
}

const s = {
  screen: {
    minHeight: '844px',
    background: 'linear-gradient(145deg, #1e0d3e 0%, #2D1B4E 40%, #1a1040 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 28px',
    position: 'relative',
    overflow: 'hidden',
  },
  orb1: {
    position: 'absolute', top: '-100px', right: '-80px',
    width: '320px', height: '320px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(123,167,188,0.25) 0%, transparent 65%)',
    pointerEvents: 'none',
    animation: 'pulse 4s ease-in-out infinite',
  },
  orb2: {
    position: 'absolute', bottom: '-60px', left: '-100px',
    width: '350px', height: '350px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,181,209,0.2) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  orb3: {
    position: 'absolute', top: '40%', left: '-60px',
    width: '180px', height: '180px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(143,175,138,0.12) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  content: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '28px',
    width: '100%', position: 'relative', zIndex: 1,
  },
  heroWrap: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '16px',
  },
  heroGlow: {
    position: 'absolute',
    width: '160px', height: '160px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(123,167,188,0.4) 0%, transparent 70%)',
    filter: 'blur(20px)',
    pointerEvents: 'none',
  },
  heroOrb: {
    width: '120px', height: '120px', borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(123,167,188,0.3), rgba(196,181,209,0.3))',
    border: '1px solid rgba(250,248,245,0.15)',
    backdropFilter: 'blur(20px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 0 60px rgba(123,167,188,0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
  },
  innerOrb: {
    width: '80px', height: '80px', borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(123,167,188,0.4), rgba(196,181,209,0.4))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2)',
  },
  heart: { fontSize: '32px' },
  tagline: {
    fontSize: '14px', color: 'rgba(250,248,245,0.55)',
    fontStyle: 'italic', letterSpacing: '0.3px',
  },
  headingWrap: {
    textAlign: 'center', display: 'flex',
    flexDirection: 'column', gap: '10px',
  },
  eyebrow: {
    fontSize: '14px', color: 'rgba(250,248,245,0.5)',
    letterSpacing: '0.5px', fontWeight: '400',
  },
  heading: {
    fontSize: '32px', fontWeight: '800', color: '#FAF8F5',
    lineHeight: '1.25', letterSpacing: '-0.5px',
  },
  btnGroup: {
    display: 'flex', flexDirection: 'column',
    gap: '12px', width: '100%',
  },
  btn: {
    padding: '18px 20px', borderRadius: '18px',
    fontSize: '17px', fontFamily: 'Nunito, sans-serif',
    fontWeight: '700', cursor: 'pointer',
    display: 'flex', alignItems: 'center', gap: '12px',
    transition: 'transform 0.15s, box-shadow 0.15s',
    letterSpacing: '0.1px',
  },
  btnOkay: {
    background: 'rgba(250,248,245,0.07)',
    border: '1px solid rgba(250,248,245,0.2)',
    color: '#FAF8F5',
    backdropFilter: 'blur(10px)',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
  },
  btnStruggling: {
    background: 'linear-gradient(135deg, #7BA7BC, #6b97ac)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: '#FAF8F5',
    boxShadow: '0 8px 24px rgba(123,167,188,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
  },
  btnCrisis: {
    background: 'linear-gradient(135deg, #C4B5D1, #b5a4c4)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: '#2D1B4E',
    boxShadow: '0 8px 24px rgba(196,181,209,0.4), inset 0 1px 0 rgba(255,255,255,0.25)',
  },
  btnDot: (color) => ({
    width: '8px', height: '8px', borderRadius: '50%',
    background: color, flexShrink: 0,
  }),
  disclaimer: {
    fontSize: '12px', color: 'rgba(255,255,255,0.85)',
    letterSpacing: '0.5px', marginTop: '-8px',
  },
  back: {
    position: 'absolute', top: '18px', left: '20px', zIndex: 2,
    background: 'none', border: 'none', padding: 0,
    color: 'rgba(250,248,245,0.35)', fontSize: '14px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700',
    cursor: 'pointer', letterSpacing: '0.3px',
  },
}
