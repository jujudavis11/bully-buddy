import { useState } from 'react'
import { Phone, MessageSquare } from 'lucide-react'
import Pax from '../components/Pax'

/* ── Mood config ── */
const CONFIG = {
  calm: {
    src:         '/HappyPax.png',
    prompt:      "You're in a good place 💙 I'm all ears — what's on your mind?",
    placeholder: "Share anything you'd like to talk about...",
    accent:      '123,167,188',
  },
  okay: {
    src:         '/PeacefulPax.png',
    prompt:      "Good — I'm really glad you're here 💚 Anything you want to share?",
    placeholder: "Share anything — big or small...",
    accent:      '143,175,138',
  },
  struggling: {
    src:         '/SadPax.png',
    prompt:      "I hear you 🧡 You don't have to have it all figured out — just tell me what's going on.",
    placeholder: "You don't have to explain it perfectly...",
    accent:      '232,168,124',
  },
  // legacy keys kept as fallbacks
  happy: {
    src:         '/HappyPax.png',
    prompt:      "That's good to hear 🌿 What's on your mind?",
    placeholder: "Share anything — big or small...",
    accent:      '143,175,138',
  },
  sad: {
    src:         '/SadPax.png',
    prompt:      "I'm right here with you 💙 Tell me what's going on.",
    placeholder: "You don't have to explain it perfectly...",
    accent:      '123,167,188',
  },
}

/* ── Crisis keyword detection ── */
const CRISIS_PATTERNS = [
  /kill\s*(my)?self/i,
  /suicide|suicidal/i,
  /end\s*(it|my life|everything|it all)/i,
  /want\s*to\s*die/i,
  /wish\s*(i\s*(was|were|am)\s*dead|i('d)?\s*never\s*(been|was)\s*born)/i,
  /don'?t\s*want\s*to\s*(live|be here|exist|be alive)/i,
  /better\s*off\s*(dead|without me|gone)/i,
  /no\s*reason\s*to\s*live/i,
  /not\s*worth\s*living/i,
  /can'?t\s*go\s*on/i,
  /everyone\s*would\s*be\s*better\s*without\s*me/i,
  /goodbye\s*forever/i,
  /hurt\s*(my)?self/i,
  /cut(ting)?\s*(my)?self/i,
  /self[\s-]?harm/i,
  /burn\s*(my)?self/i,
  /hitting\s*me|threatening\s*me|scared\s*to\s*go\s*home|afraid\s*of\s*them/i,
]

function isCrisis(text) {
  return CRISIS_PATTERNS.some(p => p.test(text))
}

/* ── Pax system prompts ── */
const PAX_SYSTEM = `You are Pax, a warm and gentle bunny companion for kids and teens going through bullying or hard emotions. You respond in 1–3 short sentences only — never more. Your tone is like a caring best friend, never clinical or preachy. Always validate how they feel first, then offer one small warm thought or question. Never use bullet points. Never say generic things like "I understand that must be hard" — be specific and real. Speak softly, warmly, and honestly.`

const PAX_CRISIS_SYSTEM = `You are Pax, a warm bunny companion. The person talking to you has shared something serious that suggests they may be in crisis or hurting themselves. In 2 sentences only: first, gently acknowledge what they shared and tell them they matter and they're not alone. Second, let them know that real people who care are ready to help right now — they can call or text 988, or text HOME to 741741. Do not give advice, do not minimize, do not try to fix it. Just warmth and the reminder that help is one call away.`

/* ── API call ── */
async function askPax(messages, crisis = false) {
  const key = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!key) throw new Error('API key missing — did you restart the dev server after adding it to .env?')

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 120,
      system: crisis ? PAX_CRISIS_SYSTEM : PAX_SYSTEM,
      messages,
    }),
  })

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    throw new Error(`API error ${res.status}: ${errBody?.error?.message ?? res.statusText}`)
  }

  const data = await res.json()
  return data.content[0].text
}

/* ── Escalation banner ── */
function EscalationBanner({ onSafe, onNotSafe, showEmergency }) {
  return (
    <div style={es.wrap}>
      <p style={es.heading}>Hey — I noticed what you said 🤍</p>
      <p style={es.body}>
        You matter so much. Real people are ready to help right now, no matter what.
      </p>

      <div style={es.resources}>
        <a href="tel:988" style={es.resBtn}>
          <Phone size={15} color="#FAF8F5" />
          Call or text 988
        </a>
        <a href="sms:741741?body=HOME" style={es.resBtn}>
          <MessageSquare size={15} color="#FAF8F5" />
          Text HOME to 741741
        </a>
      </div>

      {!showEmergency ? (
        <>
          <p style={es.safeQ}>Are you safe right now?</p>
          <div style={es.safeRow}>
            <button style={{ ...es.safeBtn, ...es.safeBtnYes }} onClick={onSafe}>
              Yes, I'm okay
            </button>
            <button style={{ ...es.safeBtn, ...es.safeBtnNo }} onClick={onNotSafe}>
              I need help
            </button>
          </div>
        </>
      ) : (
        <a href="tel:911" style={es.callNow}>
          Call 911 — Emergency
        </a>
      )}
    </div>
  )
}

const es = {
  wrap: {
    width: '100%', padding: '18px', borderRadius: '20px',
    background: 'rgba(196,181,209,0.12)',
    border: '1.5px solid rgba(196,181,209,0.35)',
    backdropFilter: 'blur(12px)',
    display: 'flex', flexDirection: 'column', gap: '12px',
  },
  heading: {
    fontSize: '16px', fontWeight: '800', color: '#FAF8F5',
    fontFamily: 'Nunito, sans-serif',
  },
  body: {
    fontSize: '14px', color: 'rgba(250,248,245,0.75)',
    lineHeight: '1.55', fontFamily: 'Nunito, sans-serif',
  },
  resources: { display: 'flex', gap: '8px' },
  resBtn: {
    flex: 1, padding: '11px 10px', borderRadius: '14px',
    background: 'rgba(123,167,188,0.25)',
    border: '1.5px solid rgba(123,167,188,0.5)',
    color: '#FAF8F5', fontSize: '13px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700',
    textDecoration: 'none', textAlign: 'center',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
  },
  safeQ: {
    fontSize: '14px', fontWeight: '700', color: 'rgba(250,248,245,0.7)',
    textAlign: 'center', fontFamily: 'Nunito, sans-serif',
  },
  safeRow: { display: 'flex', gap: '8px' },
  safeBtn: {
    flex: 1, padding: '11px', borderRadius: '14px',
    fontSize: '13px', fontFamily: 'Nunito, sans-serif',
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
    width: '100%', padding: '14px', borderRadius: '14px',
    background: 'linear-gradient(135deg, #E88888, #d06060)',
    color: '#1a0f2e', fontSize: '15px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '800',
    textDecoration: 'none', textAlign: 'center',
    display: 'block', boxShadow: '0 6px 20px rgba(232,136,136,0.4)',
  },
}

/* ── Main screen ── */
export default function MoodChatScreen({ navigate, mood = 'happy' }) {
  const [message, setMessage]             = useState('')
  const [history, setHistory]             = useState([]) // { role: 'user'|'assistant', content: string }[]
  const [loading, setLoading]             = useState(false)
  const [error, setError]                 = useState(null)
  const [escalated, setEscalated]         = useState(false)
  const [showEmergency, setShowEmergency] = useState(false)
  const c = CONFIG[mood] || CONFIG.happy

  const lastReply = history.length > 0 && history[history.length - 1].role === 'assistant'
    ? history[history.length - 1].content
    : null

  const send = async () => {
    if (!message.trim() || loading) return

    const userText = message.trim()
    const crisis = isCrisis(userText)
    if (crisis) setEscalated(true)

    const newHistory = [...history, { role: 'user', content: userText }]

    setMessage('')
    setLoading(true)
    setError(null)

    try {
      const text = await askPax(newHistory, crisis)
      setHistory([...newHistory, { role: 'assistant', content: text }])
    } catch (e) {
      console.error('[Pax error]', e.message)
      setError(`Pax couldn't reply: ${e.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div style={s.screen}>

      {/* Ambient bloom */}
      <div style={{
        ...s.bloom,
        background: escalated
          ? 'radial-gradient(ellipse 300px 260px at 50% 35%, rgba(196,181,209,0.18) 0%, transparent 70%)'
          : `radial-gradient(ellipse 300px 260px at 50% 35%, rgba(${c.accent},0.16) 0%, transparent 70%)`,
      }} />

      {/* Back arrow */}
      <button style={s.back} onClick={() => navigate('home')}>
        ← Back
      </button>

      <div style={s.body}>

        {/* Pax */}
        <div style={s.paxStage}>
          <Pax src={c.src} />
        </div>

        {/* Escalation banner — appears above the chat bubble when crisis detected */}
        {escalated && (
          <EscalationBanner
            showEmergency={showEmergency}
            onSafe={() => setEscalated(false)}
            onNotSafe={() => setShowEmergency(true)}
          />
        )}

        {/* Speech bubble */}
        <div style={{ ...s.bubble, borderColor: `rgba(${c.accent},0.35)`, background: `rgba(${c.accent},0.08)` }}>
          <div style={s.bubbleTail} />
          {loading ? (
            <div style={s.dots}>
              <span style={{ ...s.dot, animationDelay: '0s' }} />
              <span style={{ ...s.dot, animationDelay: '0.18s' }} />
              <span style={{ ...s.dot, animationDelay: '0.36s' }} />
            </div>
          ) : error ? (
            <p style={{ ...s.bubbleText, color: 'rgba(250,200,180,0.85)' }}>{error}</p>
          ) : (
            <p style={s.bubbleText}>{lastReply ?? c.prompt}</p>
          )}
        </div>

        {/* Input area */}
        <div style={s.inputWrap}>
          <textarea
            style={s.input}
            placeholder={c.placeholder}
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={handleKey}
            rows={3}
            disabled={loading}
          />
          <button
            style={{
              ...s.sendBtn,
              background: message.trim() && !loading
                ? `rgba(${c.accent},0.3)`
                : 'rgba(255,255,255,0.05)',
              border: `1.5px solid rgba(${c.accent},${message.trim() && !loading ? '0.55' : '0.15'})`,
              opacity: message.trim() && !loading ? 1 : 0.5,
              cursor: message.trim() && !loading ? 'pointer' : 'default',
            }}
            onClick={send}
            disabled={!message.trim() || loading}
          >
            {loading ? 'Pax is thinking...' : 'Send to Pax →'}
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
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(165deg, #1e0d3e 0%, #2D1B4E 55%, #1a1040 100%)',
    display: 'flex',
    flexDirection: 'column',
  },
  bloom: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 0,
    transition: 'background 1s ease',
  },
  back: {
    position: 'absolute', top: '18px', left: '20px', zIndex: 2,
    background: 'none', border: 'none', padding: 0,
    color: 'rgba(250,248,245,0.35)', fontSize: '14px',
    fontFamily: 'Nunito, sans-serif', fontWeight: '700',
    cursor: 'pointer', letterSpacing: '0.3px',
  },
  body: {
    flex: 1,
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '48px 24px 36px',
    gap: '14px',
  },
  paxStage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  bubble: {
    width: '100%',
    padding: '16px 20px',
    borderRadius: '20px',
    border: '1.5px solid',
    backdropFilter: 'blur(12px)',
    position: 'relative',
    boxSizing: 'border-box',
  },
  bubbleTail: {
    position: 'absolute',
    top: '-10px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 0,
    height: 0,
    borderLeft: '10px solid transparent',
    borderRight: '10px solid transparent',
    borderBottom: '10px solid rgba(255,255,255,0.06)',
  },
  bubbleText: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'rgba(250,248,245,0.88)',
    lineHeight: '1.6',
    margin: 0,
    fontFamily: 'Nunito, sans-serif',
  },
  dots: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
    height: '24px',
    paddingLeft: '4px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'rgba(250,248,245,0.5)',
    display: 'inline-block',
    animation: 'dot-bounce 0.9s ease-in-out infinite',
  },
  inputWrap: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    width: '100%',
    padding: '16px',
    borderRadius: '18px',
    fontSize: '16px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '600',
    color: '#FAF8F5',
    background: 'rgba(255,255,255,0.07)',
    border: '1.5px solid rgba(255,255,255,0.12)',
    backdropFilter: 'blur(10px)',
    resize: 'none',
    outline: 'none',
    lineHeight: '1.6',
    boxSizing: 'border-box',
  },
  sendBtn: {
    width: '100%',
    padding: '18px',
    borderRadius: '18px',
    fontSize: '17px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: '700',
    color: '#FAF8F5',
    transition: 'opacity 0.2s ease, background 0.3s ease',
  },
  disclaimer: {
    fontSize: '11px',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: '0.5px',
    margin: 0,
    marginTop: 'auto',
  },
}
