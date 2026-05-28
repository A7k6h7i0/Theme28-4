import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { ProductPhone } from '../components/three/ProductPhone'
import { ParticleField } from '../components/three/ParticleField'
import { FloatingCrystal } from '../components/three/FloatingCrystal'

const COLORS = [
  { id: 'midnight',  name: 'Midnight Black', hex: '#1c1c1e', glow: '#2997ff' },
  { id: 'starlight', name: 'Starlight',       hex: '#f5f0e8', glow: '#ffd60a' },
  { id: 'titanium',  name: 'Natural Titanium',hex: '#8a8a8e', glow: '#aeaeb2' },
  { id: 'deep',      name: 'Deep Purple',     hex: '#3a1d5e', glow: '#bf5af2' },
]

const SPECS = [
  { label: 'Display',      value: '6.7" Super Retina XDR, 2796×1290px' },
  { label: 'Processor',    value: 'LUMIS Quantum M3, 3nm' },
  { label: 'GPU',          value: '6-core GPU, 18 trillion ops/sec' },
  { label: 'RAM',          value: '8 GB LPDDR5X' },
  { label: 'Storage',      value: '256 GB – 4 TB' },
  { label: 'Rear Camera',  value: '48 MP f/1.78 + 12 MP ultra-wide' },
  { label: 'Front Camera', value: '12 MP TrueDepth, Face ID 3' },
  { label: 'Battery',      value: '4,685 mAh – 29 hr video' },
  { label: 'Charging',     value: '30W MagSafe Pro · 15W Qi2' },
  { label: 'Material',     value: 'Grade 5 Titanium · Ceramic Shield' },
  { label: 'Dimensions',   value: '159.9 × 76.7 × 8.25 mm, 187 g' },
  { label: 'Connectivity', value: 'Wi-Fi 7, Bluetooth 5.4, UWB, 5G mmWave' },
]

const PRICING = [
  { tier: 'LUMIS One', storage: '256 GB', price: '$999', desc: 'The perfect starting point.' },
  { tier: 'LUMIS One Pro', storage: '512 GB', price: '$1,199', desc: 'For those who push limits.', featured: true },
  { tier: 'LUMIS One Pro Max', storage: '1 TB', price: '$1,499', desc: 'No compromises whatsoever.' },
]

export default function Product() {
  const [color, setColor] = useState(COLORS[0])
  const [scrollY, setScrollY] = useState(0)

  const revealRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: revealRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', setScrollY)

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.45],
    ['inset(0 0 100% 0 round 24px)', 'inset(0 0 0% 0 round 0px)']
  )
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -60])

  return (
    <PageTransition>

      {/* ── Hero ─────────────────────────────────────── */}
      <section style={{ minHeight: '100dvh', paddingTop: 'var(--nav-h)', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 'clamp(32px,5vw,80px)', padding: 'calc(var(--nav-h) + clamp(40px,6vw,80px)) clamp(20px,5vw,80px) clamp(60px,8vw,100px)', maxWidth: 1400, margin: '0 auto' }}>
        <Reveal dir="left">
          <span className="section-tag">LUMIS One Pro</span>
          <h1 className="t-display" style={{ marginBottom: 20 }}>
            The Pro.
            <br />
            <span className="grad-text">Redefined.</span>
          </h1>
          <p className="t-body" style={{ maxWidth: '40ch', marginBottom: 32 }}>
            Titanium frame. Quantum processor. ProMotion XDR display.
            Every element obsessively refined for those who demand the absolute best.
          </p>

          {/* Color picker */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
            {COLORS.map(c => (
              <button
                key={c.id}
                onClick={() => setColor(c)}
                title={c.name}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: c.hex,
                  border: color.id === c.id ? `3px solid ${c.glow}` : '3px solid transparent',
                  outline: color.id === c.id ? `2px solid rgba(255,255,255,0.25)` : 'none',
                  outlineOffset: 2,
                  cursor: 'pointer',
                  transition: 'all 0.3s var(--ease-expo)',
                  boxShadow: color.id === c.id ? `0 0 20px ${c.glow}66` : 'none',
                  transform: color.id === c.id ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={color.id}
              className="t-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{ marginBottom: 32 }}
            >
              {color.name}
            </motion.p>
          </AnimatePresence>

          <div className="btn-row">
            <Link to="/experience" className="btn btn--primary btn--lg">Order Now — $1,199</Link>
            <Link to="/features" className="btn btn--ghost btn--lg">All Features</Link>
          </div>
        </Reveal>

        <Reveal dir="right">
          <AnimatePresence mode="wait">
            <motion.div
              key={color.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              style={{
                height: 'clamp(400px, 60vh, 640px)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                border: `1px solid ${color.glow}33`,
                background: `radial-gradient(ellipse at 50% 30%, ${color.glow}12 0%, transparent 65%)`,
                boxShadow: `0 40px 120px ${color.glow}20`,
              }}
            >
              <Viewer cam={[0, 0, 6]} fov={42} controls>
                <ProductPhone color={color.hex} scrollY={scrollY} />
                <ParticleField count={60} spread={6} color={color.glow} />
              </Viewer>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </section>

      {/* ── Scroll reveal ────────────────────────────── */}
      <section ref={revealRef} style={{ height: '250vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100dvh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div style={{ clipPath, width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
            <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 40%, rgba(41,151,255,0.15) 0%, var(--c-bg-1) 60%)' }}>
              <Viewer cam={[0, 0, 6.5]} fov={44}>
                <ProductPhone color={color.hex} scrollY={scrollY} />
                <ParticleField count={120} spread={10} color={color.glow} />
              </Viewer>
            </div>
          </motion.div>
          <motion.div style={{ opacity: titleOpacity, y: titleY, position: 'relative', zIndex: 2, textAlign: 'center', pointerEvents: 'none' }}>
            <h2 className="t-display" style={{ color: 'var(--c-text-3)' }}>Scroll to reveal</h2>
          </motion.div>
        </div>
      </section>

      {/* ── Specs ────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--c-bg-1)' }}>
        <div className="wrap">
          <Reveal dir="up">
            <span className="section-tag">Specifications</span>
            <h2 className="t-title" style={{ marginBottom: 48 }}>The details, precisely.</h2>
          </Reveal>
          <div className="grid-2" style={{ gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }}>
            <Reveal dir="left">
              <table className="spec-table">
                <tbody>
                  {SPECS.slice(0, 6).map(s => (
                    <tr key={s.label}>
                      <td>{s.label}</td>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal dir="right">
              <table className="spec-table">
                <tbody>
                  {SPECS.slice(6).map(s => (
                    <tr key={s.label}>
                      <td>{s.label}</td>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal dir="up" className="">
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-tag">Pricing</span>
              <h2 className="t-title">Choose your LUMIS.</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {PRICING.map((p, i) => (
              <Reveal key={p.tier} dir="up" delay={i * 0.1}>
                <div
                  className="glass-card"
                  style={{
                    padding: 'clamp(28px,4vw,44px)',
                    position: 'relative',
                    border: p.featured ? '1px solid rgba(41,151,255,0.4)' : undefined,
                    boxShadow: p.featured ? '0 0 60px rgba(41,151,255,0.12), 0 24px 80px rgba(0,0,0,0.4)' : undefined,
                  }}
                >
                  {p.featured && (
                    <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)' }}>
                      <span className="pill pill--blue">Most Popular</span>
                    </div>
                  )}
                  <p className="t-caption" style={{ marginBottom: 8 }}>{p.storage}</p>
                  <h3 className="t-subtitle" style={{ marginBottom: 8 }}>{p.tier}</h3>
                  <p className="t-body" style={{ marginBottom: 24 }}>{p.desc}</p>
                  <p style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, letterSpacing: '-0.04em', marginBottom: 28 }}>
                    {p.price}
                  </p>
                  <Link
                    to="/experience"
                    className={`btn ${p.featured ? 'btn--blue' : 'btn--glass'}`}
                    style={{ width: '100%' }}
                  >
                    Buy Now
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  )
}
