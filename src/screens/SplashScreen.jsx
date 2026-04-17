import Pax from '../components/Pax'

export default function SplashScreen({ navigate }) {
  return (
    <div style={s.screen}>

      {/* Warm ambient bloom — larger and brighter than other screens */}
      <div className="bg-breathe" style={s.bloom} />
      <div style={s.bloomLow} />

      <div style={s.body}>

        {/* Headline block */}
        <div style={s.textBlock}>
          <h1 style={s.headline}>Getting bullied?{'\n'}You don't have to handle it alone.</h1>
          <p style={s.sub}>
            Meet Pax — your free, private, judgment-free support buddy. Available 24/7.
          </p>
        </div>

        {/* Pax with layered pulse rings */}
        <div style={s.paxWrap}>
          {/* Outermost soft glow blob */}
          <div className="glow-pulse" style={s.ring1} />
          {/* Inner ring — offset phase */}
          <div className="glow-pulse" style={s.ring2} />
          {/* Crisp border ring */}
          <div className="glow-pulse" style={s.ring3} />
          <div style={s.paxInner}>
            <Pax src="/HappyPax.png" />
          </div>
        </div>

        {/* CTA button */}
        <button style={s.cta} onClick={() => navigate('home')}>
          Talk to Pax Now
        </button>

        {/* Fine print */}
        <p style={s.fine}>Free. Anonymous. No account needed.</p>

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

  // Top bloom — warm lavender centered high
  bloom: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse 360px 320px at 50% 30%, rgba(196,168,212,0.22) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  // Lower bloom — anchors the CTA area
  bloomLow: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse 280px 200px at 50% 88%, rgba(123,79,166,0.18) 0%, transparent 65%)',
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
    padding: '52px 28px 40px',
    gap: '0px',
  },

  // ── Text ──────────────────────────────────────────────────────────────
  textBlock: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '8px',
  },
  headline: {
    fontSize: '28px',
    fontWeight: '800',
    fontFamily: 'Nunito, sans-serif',
    color: '#FAF8F5',
    lineHeight: '1.3',
    whiteSpace: 'pre-line',
    letterSpacing: '-0.3px',
    // Subtle text glow for warmth
    textShadow: '0 2px 24px rgba(196,168,212,0.35)',
  },
  sub: {
    fontSize: '15px',
    fontWeight: '600',
    fontFamily: 'Nunito, sans-serif',
    color: 'rgba(196,181,209,0.8)',
    lineHeight: '1.55',
  },

  // ── Pax stage ─────────────────────────────────────────────────────────
  paxWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: '-8px',
    marginBottom: '-8px',
  },
  // Soft glow blob behind Pax
  ring1: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(196,168,212,0.28) 0%, transparent 68%)',
    animationDuration: '3s',
    zIndex: 0,
  },
  // Mid ring — slightly offset phase
  ring2: {
    position: 'absolute',
    width: '230px',
    height: '230px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(160,120,200,0.22) 0%, transparent 70%)',
    animationDuration: '3s',
    animationDelay: '1s',
    zIndex: 0,
  },
  // Crisp glowing border ring
  ring3: {
    position: 'absolute',
    width: '210px',
    height: '210px',
    borderRadius: '50%',
    border: '1.5px solid rgba(196,168,212,0.3)',
    background: 'transparent',
    animationDuration: '3s',
    animationDelay: '0.5s',
    zIndex: 0,
  },
  paxInner: {
    position: 'relative',
    zIndex: 2,
  },

  // ── CTA ───────────────────────────────────────────────────────────────
  cta: {
    width: '100%',
    padding: '20px 24px',
    borderRadius: '26px',
    fontSize: '18px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '800',
    color: '#FAF8F5',
    cursor: 'pointer',
    border: 'none',
    background: 'linear-gradient(135deg, #7B4FA6 0%, #9B6EC4 50%, #C4A8D4 100%)',
    boxShadow: '0 12px 36px rgba(155,110,196,0.45), 0 4px 12px rgba(0,0,0,0.3)',
    letterSpacing: '0.2px',
    marginTop: '4px',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  },

  // ── Fine print ────────────────────────────────────────────────────────
  fine: {
    fontSize: '12px',
    fontFamily: 'Nunito, sans-serif',
    color: 'rgba(255,255,255,0.35)',
    letterSpacing: '0.4px',
    marginTop: '14px',
  },
}
