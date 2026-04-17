import { useState, useEffect } from 'react'
import Pax from '../components/Pax'

export default function HomeScreen({ navigate }) {
  const [paxSrc, setPaxSrc] = useState('/GreetingTapPax.png')

  // Show greeting image on load, fade to peaceful after 2 seconds
  useEffect(() => {
    const t = setTimeout(() => setPaxSrc('/PeacefulPax.png'), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={s.screen}>

      {/* Soft ambient bloom behind Pax */}
      <div style={s.bloom} />

      <div style={s.body}>

        {/* 1 — Tagline at top */}
        <p style={s.eyebrow}>Meet Pax... She's All Ears</p>

        {/* 2 — Pax, large and centered */}
        <div style={s.paxStage}>
          <Pax src={paxSrc} />
        </div>

        {/* 3 — Question */}
        <p style={s.question}>How are you feeling right now?</p>
        <p style={s.questionSub}>Pick the one that fits best.</p>

        {/* 4 — Four mood buttons */}
        <div style={s.buttons}>

          <button
            style={s.btnCalm}
            onClick={() => navigate('moodchat', { mood: 'calm' })}
          >
            Calm 💙
          </button>

          <button
            style={s.btnOkay}
            onClick={() => navigate('moodchat', { mood: 'okay' })}
          >
            Okay 💚
          </button>

          <button
            style={s.btnStruggling}
            onClick={() => navigate('moodchat', { mood: 'struggling' })}
          >
            Struggling 🧡
          </button>

          <button
            style={s.btnCrisis}
            onClick={() => navigate('crisis')}
          >
            In Crisis ❤️
          </button>

        </div>

        {/* 5 — Disclaimer */}
        <p style={s.disclaimer}>Safe. Anonymous. Judgment-free.</p>

      </div>
    </div>
  )
}

const s = {
  screen: {
    minHeight: '844px',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(165deg, #1e0d3e 0%, #2D1B4E 55%, #1a1040 100%)',
    display: 'flex',
    flexDirection: 'column',
  },
  bloom: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse 320px 280px at 50% 38%, rgba(196,181,209,0.14) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  body: {
    flex: 1,
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '48px 24px 36px',
    gap: '20px',
  },

  // 1 — Eyebrow
  eyebrow: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#C4A8D4',
    textAlign: 'center',
    margin: 0,
  },

  // 2 — Pax stage
  paxStage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  // 3 — Question
  question: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'rgba(250,248,245,0.88)',
    textAlign: 'center',
    lineHeight: '1.4',
    margin: 0,
  },
  questionSub: {
    fontSize: '13px',
    color: 'rgba(250,248,245,0.4)',
    textAlign: 'center',
    margin: 0,
    marginTop: '-8px',
  },

  // 4 — Button group
  buttons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
  },

  // Shared button base — each mood gets its own color
  btnCalm: {
    width: '100%',
    padding: '18px 20px',
    borderRadius: '18px',
    fontSize: '17px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '700',
    color: '#FAF8F5',
    cursor: 'pointer',
    border: '1.5px solid rgba(123,167,188,0.45)',
    background: 'rgba(123,167,188,0.12)',
    backdropFilter: 'blur(10px)',
    textAlign: 'left',
    transition: 'background 0.2s ease, transform 0.15s ease',
  },

  btnOkay: {
    width: '100%',
    padding: '18px 20px',
    borderRadius: '18px',
    fontSize: '17px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '700',
    color: '#FAF8F5',
    cursor: 'pointer',
    border: '1.5px solid rgba(143,175,138,0.45)',
    background: 'rgba(143,175,138,0.12)',
    backdropFilter: 'blur(10px)',
    textAlign: 'left',
    transition: 'background 0.2s ease, transform 0.15s ease',
  },

  btnStruggling: {
    width: '100%',
    padding: '18px 20px',
    borderRadius: '18px',
    fontSize: '17px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '700',
    color: '#FAF8F5',
    cursor: 'pointer',
    border: '1.5px solid rgba(232,168,124,0.45)',
    background: 'rgba(232,168,124,0.12)',
    backdropFilter: 'blur(10px)',
    textAlign: 'left',
    transition: 'background 0.2s ease, transform 0.15s ease',
  },

  // Coral/soft-red — signals urgency without alarm
  btnCrisis: {
    width: '100%',
    padding: '18px 20px',
    borderRadius: '18px',
    fontSize: '17px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '700',
    color: '#FAF8F5',
    cursor: 'pointer',
    border: '1.5px solid rgba(232,136,136,0.55)',
    background: 'rgba(232,136,136,0.18)',
    backdropFilter: 'blur(10px)',
    textAlign: 'left',
    transition: 'background 0.2s ease, transform 0.15s ease',
  },

  // 5 — Disclaimer
  disclaimer: {
    fontSize: '11px',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: '0.5px',
    margin: 0,
    marginTop: 'auto',
  },
}
