import { useState, useEffect, useCallback } from 'react'
import { Phone, MessageSquare, Heart, Wind, AlertTriangle } from 'lucide-react'
import Pax from '../components/Pax'

/* ── Crisis resources ── */
const RESOURCES = [
  {
    id: 'call988',
    title: 'Call or text 988',
    sub: 'Suicide & Crisis Lifeline · 24/7 · Free',
    href: 'tel:988',
    icon: Phone,
    primary: true,
    rgb: '123,167,188',
  },
  {
    id: 'text741',
    title: 'Text HOME to 741741',
    sub: 'Crisis Text Line · Real humans · 24/7',
    href: 'sms:741741?body=HOME',
    icon: MessageSquare,
    primary: false,
  },
  {
    id: 'trevor',
    title: 'The Trevor Project',
    sub: 'Call 1-866-488-7386 · Text START to 678-678',
    href: 'tel:18664887386',
    icon: Heart,
    primary: false,
  },
  {
    id: 'boystown',
    title: 'Boys Town Hotline',
    sub: '1-800-448-3000 · Teens & bullying · 24/7',
    href: 'tel:18004483000',
    icon: Phone,
    primary: false,
  },
]

/* ── Breathing phases ── */
const BREATH_PHASES = [
  { label: 'Breathe in…',  sub: 'slowly through your nose', duration: 4000, cls: 'breathe-in'  },
  { label: 'Hold…',        sub: 'gently',                   duration: 2000, cls: ''             },
  { label: 'Breathe out…', sub: 'let it all go',            duration: 4000, cls: 'breathe-out' },
]

/* ── SVG Heart ── */
function PaxHeart({ color, rgb }) {
  return (
    <div className="heartbeat" style={{ filter: `drop-shadow(0 4px 12px rgba(${rgb},0.55))` }}>
      <svg viewBox="0 0 100 88" width="64" height="56">
        <defs>
          <radialGradient id="hg" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </radialGradient>
        </defs>
        <path
          d="M50 78 C50 78 8 52 8 28 C8 14 18 7 28 7 C37 7 45 12 50 20 C55 12 63 7 72 7 C82 7 92 14 92 28 C92 52 50 78 50 78Z"
          fill="url(#hg)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />
        <ellipse cx="35" cy="28" rx="8" ry="5" fill="rgba(255,255,255,0.25)" transform="rotate(-30 35 28)" />
      </svg>
    </div>
  )
}

/* ── Breathing Guide ── */
function BreathingGuide({ color, rgb }) {
  const [phase, setPhase] = useState(0)
  const [key, setKey]     = useState(0)

  useEffect(() => {
    const dur = BREATH_PHASES[phase].duration
    const t = setTimeout(() => {
      setPhase(p => (p + 1) % BREATH_PHASES.length)
      setKey(k => k + 1)
    }, dur)
    return () => clearTimeout(t)
  }, [phase])

  const bp = BREATH_PHASES[phase]

  return (
    <div style={bs.wrap}>
      <div style={bs.ringWrap}>
        <div
          key={key}
          className={bp.cls}
          style={{ ...bs.ring, boxShadow: `0 0 40px 10px rgba(${rgb},0.3)`, borderColor: `rgba(${rgb},0.5)` }}
        />
        <div style={{ ...bs.ringInner, background: `rgba(${rgb},0.12)` }}>
          <Wind size={22} color={color} />
        </div>
      </div>
      <div key={`t-${key}`} className="text-fade" style={bs.textWrap}>
        <p style={{ ...bs.phaseLabel, color }}>{bp.label}</p>
        <p style={bs.phaseSub}>{bp.sub}</p>
      </div>
    </div>
  )
}

const bs = {
  wrap:      { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' },
  ringWrap:  { position: 'relative', width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  ring:      { position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid', transformOrigin: 'center' },
  ringInner: { width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 },
  textWrap:  { textAlign: 'center' },
  phaseLabel:{ fontSize: '18px', fontWeight: '800' },
  phaseSub:  { fontSize: '13px', color: 'rgba(250,248,245,0.45)', marginTop: '3px' },
}

/* ── Main Screen ── */
export default function CrisisScreen({ navigate }) {
  const [hugging, setHugging] = useState(false)
  const [breathe, setBreathe] = useState(false)
  const [safe, setSafe]       = useState(null) // null | true | false

  const tapPax = useCallback(() => {
    setHugging(true)
    setTimeout(() => setHugging(false), 520)
  }, [])

  return (
    <div style={s.screen}>

      {/* Back button */}
      <button style={s.back} onClick={() => navigate('home')}>← Back</button>

      <div className="bg-breathe" style={{
        ...s.bloom,
        background: 'radial-gradient(ellipse 300px 260px at 50% 38%, rgba(196,181,209,0.18) 0%, transparent 70%)',
      }} />

      <div style={s.body}>

        {/* Top message */}
        <div style={s.topMsg}>
          <p style={s.primary}>Hey… I'm right here with you 🤍</p>
          <p style={s.secondary}>Let's take this one step at a time.</p>
        </div>

        {/* Pax */}
        <div style={s.stage}>
          <div
            className={`mascot-float ${hugging ? 'pax-hug' : ''}`}
            onClick={tapPax}
            style={{ position: 'relative', zIndex: 2, cursor: 'pointer' }}
          >
            <Pax src="/PeacefulPax.png" />
          </div>
        </div>

        {/* Are you safe check */}
        {safe === null && (
          <div style={s.safeCheck}>
            <p style={s.safeQ}>Are you safe right now?</p>
            <div style={s.safeRow}>
              <button style={{ ...s.safeBtn, ...s.safeBtnYes }} onClick={() => setSafe(true)}>
                Yes, I'm safe
              </button>
              <button style={{ ...s.safeBtn, ...s.safeBtnNo }} onClick={() => setSafe(false)}>
                No, I'm not
              </button>
            </div>
          </div>
        )}

        {safe === false && (
          <a href="tel:911" style={s.callNow}>
            <AlertTriangle size={18} color="#1a0f2e" />
            Call 911 — Emergency
          </a>
        )}

        {/* Calming exercise */}
        {breathe
          ? <BreathingGuide color="#C4B5D1" rgb="196,181,209" />
          : (
            <button
              onClick={() => setBreathe(true)}
              style={{ ...s.breatheBtn, borderColor: 'rgba(196,181,209,0.4)', color: '#C4B5D1', transition: 'all 0.6s ease' }}
            >
              <Wind size={16} color="#C4B5D1" />
              Calm me down 🫧
            </button>
          )
        }
        {breathe && (
          <button onClick={() => setBreathe(false)} style={s.stopBreathe}>
            Stop calming exercise
          </button>
        )}

        {/* Crisis resources */}
        <div style={s.actions}>
          {RESOURCES.map((r) => {
            const Icon = r.icon
            const btnStyle = r.primary
              ? { ...s.actionBtn, background: `linear-gradient(135deg, rgba(${r.rgb},0.85), rgba(${r.rgb},0.55))`, transition: 'background 1.2s ease' }
              : s.actionBtnSoft
            return (
              <a key={r.id} href={r.href} style={btnStyle}>
                <div style={s.actionIcon}><Icon size={20} color="#FAF8F5" /></div>
                <div style={s.actionText}>
                  <span style={s.actionTitle}>{r.title}</span>
                  <span style={s.actionSub}>{r.sub}</span>
                </div>
              </a>
            )
          })}
        </div>

        <p style={s.legalNote}>
          Pax is not a substitute for professional help. These resources connect you to real, trained humans.
        </p>

        {/* Safe exit */}
        <button onClick={() => navigate('home')} style={s.safeExit}>
          I'm safe — take me to Pax
        </button>

      </div>
    </div>
  )
}

const s = {
  screen: {
    minHeight: '844px', position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(170deg, #160930 0%, #1e1040 45%, #150828 100%)',
    display: 'flex', flexDirection: 'column',
  },
  bloom: { position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 },
  body: {
    flex: 1, position: 'relative', zIndex: 1,
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', padding: '52px 22px 28px', gap: '16px',
  },
  topMsg:    { textAlign: 'center' },
  primary:   { fontSize: '22px', fontWeight: '800', color: '#FAF8F5', lineHeight: '1.3' },
  secondary: { fontSize: '14px', color: 'rgba(250,248,245,0.5)', marginTop: '6px', fontStyle: 'italic' },

  stage: {
    position: 'relative', display: 'flex',
    alignItems: 'center', justifyContent: 'center', width: '100%',
  },
  heartWrap: {
    position: 'absolute', bottom: '6px', left: '50%',
    transform: 'translateX(-50%)', zIndex: 3,
  },

  safeCheck: {
    width: '100%', padding: '16px 18px', borderRadius: '18px',
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
    display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center',
  },
  safeQ: { fontSize: '16px', fontWeight: '700', color: '#FAF8F5', textAlign: 'center' },
  safeRow: { display: 'flex', gap: '10px', width: '100%' },
  safeBtn: {
    flex: 1, padding: '12px', borderRadius: '14px',
    fontSize: '14px', fontFamily: 'Nunito, sans-serif',
    fontWeight: '700', cursor: 'pointer',
  },
  safeBtnYes: {
    background: 'rgba(143,175,138,0.2)',
    border: '1.5px solid rgba(143,175,138,0.5)',
    color: '#8FAF8A',
  },
  safeBtnNo: {
    background: 'rgba(232,136,136,0.2)',
    border: '1.5px solid rgba(232,136,136,0.5)',
    color: '#E88888',
  },
  callNow: {
    width: '100%', padding: '16px 18px', borderRadius: '18px',
    background: 'linear-gradient(135deg, #E88888, #d06060)',
    color: '#1a0f2e', fontSize: '16px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '800',
    textDecoration: 'none', textAlign: 'center',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
    boxShadow: '0 8px 24px rgba(232,136,136,0.45)',
  },

  breatheBtn: {
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '12px 22px', borderRadius: '40px', fontSize: '14px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700',
    background: 'transparent', border: '1.5px solid', cursor: 'pointer',
  },
  stopBreathe: {
    fontSize: '12px', color: 'rgba(250,248,245,0.3)',
    background: 'none', border: 'none', cursor: 'pointer',
    fontFamily: 'Nunito, sans-serif', marginTop: '-10px',
  },

  actions: { display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' },
  actionBtn: {
    display: 'flex', alignItems: 'center', gap: '14px',
    padding: '16px 18px', borderRadius: '18px',
    border: 'none', cursor: 'pointer', textDecoration: 'none',
    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
  },
  actionBtnSoft: {
    display: 'flex', alignItems: 'center', gap: '14px',
    padding: '16px 18px', borderRadius: '18px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.1)',
    cursor: 'pointer', textDecoration: 'none',
    backdropFilter: 'blur(10px)',
  },
  actionIcon: {
    width: '42px', height: '42px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.15)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  actionText:  { display: 'flex', flexDirection: 'column', gap: '2px' },
  actionTitle: { fontSize: '15px', fontWeight: '800', color: '#FAF8F5' },
  actionSub:   { fontSize: '12px', color: 'rgba(250,248,245,0.55)' },

  legalNote: {
    fontSize: '11px', color: 'rgba(255,255,255,0.3)',
    textAlign: 'center', lineHeight: '1.5', maxWidth: '300px',
  },
  safeExit: {
    width: '100%', padding: '16px', borderRadius: '18px',
    background: 'rgba(143,175,138,0.15)',
    border: '1.5px solid rgba(143,175,138,0.35)',
    color: '#8FAF8A', fontSize: '15px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700', cursor: 'pointer',
  },
  back: {
    position: 'absolute', top: '18px', left: '20px', zIndex: 2,
    background: 'none', border: 'none', padding: 0,
    color: 'rgba(250,248,245,0.35)', fontSize: '14px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700',
    cursor: 'pointer', letterSpacing: '0.3px',
  },
}
