import { useState, useEffect, useCallback } from 'react'
import Pax from '../components/Pax'

const EMOTIONS = [
  {
    key: 'happy',
    label: 'Here for you',
    subtext: "Ready to listen, cheer, and remind you exactly how strong you are.",
    glow: '#7BA7BC',
    glowRgb: '123,167,188',
    particle: '#A8D4E8',
    pill: 'Feeling good',
  },
  {
    key: 'proud',
    label: 'So proud of you',
    subtext: "You did something hard today. That deserves to be celebrated.",
    glow: '#8FAF8A',
    glowRgb: '143,175,138',
    particle: '#B8D8B4',
    pill: 'Feeling proud',
  },
  {
    key: 'calm',
    label: 'Peace is here',
    subtext: "Not every moment needs to be fought. You can just rest here.",
    glow: '#C4B5D1',
    glowRgb: '196,181,209',
    particle: '#D4C5E8',
    pill: 'Need calm',
  },
  {
    key: 'anxious',
    label: 'I see you',
    subtext: "Hard days are real. You don't have to pretend everything is fine.",
    glow: '#E8A87C',
    glowRgb: '232,168,124',
    particle: '#F0C8A0',
    pill: 'Struggling',
  },
]

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: 20 + Math.random() * 60,
  size: 3 + Math.random() * 4,
  delay: Math.random() * 3,
  duration: 2.5 + Math.random() * 2,
}))

export default function MascotPreview({ navigate }) {
  const [selected, setSelected] = useState(0)
  const [bouncing, setBouncing] = useState(false)
  const [textKey, setTextKey] = useState(0)
  const e = EMOTIONS[selected]

  const pick = useCallback((i) => {
    if (i === selected) return
    setBouncing(true)
    setTimeout(() => setBouncing(false), 400)
    setSelected(i)
    setTextKey(k => k + 1)
  }, [selected])

  return (
    <div style={{ ...s.screen, '--glow': e.glow, '--glow-rgb': e.glowRgb }}>

      {/* Animated bg bloom */}
      <div className="bg-breathe" style={{ ...s.bloom, background: `radial-gradient(ellipse 220px 200px at 50% 42%, rgba(${e.glowRgb},0.28) 0%, transparent 70%)`, transition: 'background 0.8s ease' }} />
      <div style={{ ...s.bloom2, background: `radial-gradient(ellipse 340px 240px at 50% 45%, rgba(${e.glowRgb},0.10) 0%, transparent 65%)`, transition: 'background 0.8s ease' }} />

      {/* Particles */}
      <div style={s.particleWrap}>
        {PARTICLES.map(p => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.left}%`,
              bottom: '30%',
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: e.particle,
              animationName: 'particle-rise',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              animationTimingFunction: 'ease-out',
              animationIterationCount: 'infinite',
              opacity: 0,
              transition: 'background 0.8s ease',
            }}
          />
        ))}
      </div>

      <div style={s.content}>

        {/* Header */}
        <div style={s.header}>
          <p style={s.eyebrow}>Meet Pax</p>
        </div>

        {/* Pax stage */}
        <div style={s.stage}>
          <div
            className={`mascot-float ${bouncing ? 'card-bounce' : ''}`}
            style={{ cursor: 'pointer', position: 'relative', zIndex: 2 }}
            onClick={() => { setBouncing(true); setTimeout(() => setBouncing(false), 400) }}
          >
            <Pax emotion={e.key} />
          </div>
        </div>

        {/* Emotion text */}
        <div key={textKey} className="text-fade" style={s.textBlock}>
          <h2 style={{ ...s.emotionLabel, color: e.glow, transition: 'color 0.6s ease' }}>{e.label}</h2>
          <p style={s.emotionSub}>{e.subtext}</p>
        </div>

        {/* Emotion pills */}
        <div style={s.pills}>
          {EMOTIONS.map((em, i) => (
            <button
              key={em.key}
              onClick={() => pick(i)}
              style={{
                ...s.pill,
                background: i === selected
                  ? `rgba(${em.glowRgb},0.25)`
                  : 'rgba(255,255,255,0.06)',
                border: i === selected
                  ? `1.5px solid rgba(${em.glowRgb},0.7)`
                  : '1.5px solid rgba(255,255,255,0.1)',
                color: i === selected ? em.glow : 'rgba(250,248,245,0.45)',
                transform: i === selected ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                boxShadow: i === selected ? `0 4px 16px rgba(${em.glowRgb},0.3)` : 'none',
              }}
            >
              {em.pill}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          style={{ ...s.cta, background: `linear-gradient(135deg, ${e.glow}, rgba(${e.glowRgb},0.7))`, transition: 'background 0.8s ease' }}
          onClick={() => navigate('home')}
        >
          Meet Pax →
        </button>

        <p style={s.disclaimer}>Safe. Anonymous. Judgment-free.</p>
      </div>
    </div>
  )
}

const s = {
  screen: {
    minHeight: '844px', position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(165deg, #1e0d3e 0%, #2D1B4E 55%, #1a1040 100%)',
    display: 'flex', flexDirection: 'column',
  },
  bloom: {
    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
  },
  bloom2: {
    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
  },
  particleWrap: {
    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
  },
  content: {
    position: 'relative', zIndex: 2, flex: 1,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', padding: '52px 24px 36px', gap: '18px',
  },
  header: { textAlign: 'center' },
  eyebrow: {
    fontSize: '12px', color: 'rgba(250,248,245,0.4)',
    letterSpacing: '2px', textTransform: 'uppercase',
    fontWeight: '700', marginBottom: '6px',
  },
  stage: {
    position: 'relative', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    width: '100%',
  },
  textBlock: {
    textAlign: 'center', display: 'flex',
    flexDirection: 'column', gap: '8px', minHeight: '72px',
  },
  emotionLabel: {
    fontSize: '22px', fontWeight: '800', lineHeight: '1.2',
  },
  emotionSub: {
    fontSize: '14px', color: 'rgba(250,248,245,0.55)',
    lineHeight: '1.65', maxWidth: '290px',
  },
  pills: {
    display: 'flex', flexWrap: 'wrap',
    gap: '8px', justifyContent: 'center',
  },
  pill: {
    padding: '9px 16px', borderRadius: '40px',
    fontSize: '13px', fontFamily: 'Nunito, sans-serif',
    fontWeight: '700', cursor: 'pointer',
  },
  cta: {
    width: '100%', padding: '20px', borderRadius: '20px',
    fontSize: '17px', fontFamily: 'Nunito, sans-serif',
    fontWeight: '800', color: '#FAF8F5', border: 'none',
    cursor: 'pointer',
    boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
  },
  disclaimer: {
    fontSize: '11px', color: 'rgba(255,255,255,0.85)',
    letterSpacing: '0.5px', marginTop: '-6px',
  },
}
