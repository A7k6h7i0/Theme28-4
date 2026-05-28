import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { HeroSphere } from '../components/three/HeroSphere'
import { ParticleField } from '../components/three/ParticleField'
import { FloatingCrystal } from '../components/three/FloatingCrystal'
import { WaveGrid } from '../components/three/WaveGrid'
import { ProductPhone } from '../components/three/ProductPhone'

const FEATURES = [
  { num: '01', title: 'Quantum Neural Engine', body: 'Our most intelligent chip ever — 18 trillion operations per second with zero thermal compromise.', color: '#2997ff', variant: 'diamond' },
  { num: '02', title: 'ProMotion XDR Display', body: 'A 6.7-inch canvas of pure light. 2000 nits of peak brightness. 1–120Hz adaptive refresh.', color: '#bf5af2', variant: 'crystal' },
  { num: '03', title: 'Titanium Architecture', body: 'Grade 5 aerospace titanium frame — lighter than aluminum, stronger than steel. Machined to ±0.01mm.', color: '#ffd60a', variant: 'torus' },
]

const STATS = [
  { value: '29hr', label: 'Video playback' },
  { value: '48MP', label: 'Main camera' },
  { value: '4K', label: 'ProRes video' },
  { value: '5G', label: 'Ultra Wideband' },
]

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOpacity = useTransform(heroScroll, [0, 0.6], [1, 0])
  const heroY = useTransform(heroScroll, [0, 0.7], [0, 140])
  const heroScale = useTransform(heroScroll, [0, 0.7], [1, 1.18])

  const [scrollY, setScrollY] = useState(0)
  useMotionValueEvent(heroScroll, 'change', setScrollY)

  return (
    <PageTransition>

      {/* ── Hero ─────────────────────────────────────── */}
      <section ref={heroRef} className="hero" style={{ minHeight: '100dvh' }}>
        <motion.div className="hero__canvas" style={{ scale: heroScale }}>
          <Viewer cam={[0, 0, 7]} fov={42}>
            <ParticleField count={200} spread={16} />
            <HeroSphere scrollY={scrollY} />
            <WaveGrid size={28} gap={0.55} color="#2997ff" />
          </Viewer>
        </motion.div>

        <motion.div className="hero__content" style={{ opacity: heroOpacity, y: heroY }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="pill pill--blue">New — LUMIS One Pro</span>
          </motion.div>

          <motion.h1
            className="t-hero"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.19, 1, 0.22, 1] }}
          >
            Beyond
            <br />
            <span className="grad-text">Imagination.</span>
          </motion.h1>

          <motion.p
            className="t-body"
            style={{ maxWidth: '44ch', textAlign: 'center' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
          >
            The most advanced personal device ever created.
            Forged from titanium. Powered by intelligence.
            Designed to be extraordinary.
          </motion.p>

          <motion.div
            className="btn-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            <Link to="/product" className="btn btn--primary btn--lg">Discover LUMIS One</Link>
            <Link to="/experience" className="btn btn--glass btn--lg">Watch the Film</Link>
          </motion.div>
        </motion.div>

        <div className="scroll-cue">
          <span>Scroll</span>
          <div className="scroll-cue__line" />
        </div>
      </section>

      {/* ── Intro tagline ─────────────────────────────── */}
      <section className="section" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <div className="wrap--narrow">
          <Reveal dir="up">
            <span className="section-tag">The Standard</span>
          </Reveal>
          <Reveal dir="up" delay={0.1}>
            <h2 className="t-display" style={{ marginBottom: '24px' }}>
              Not just a device.
              <br />
              <span className="grad-text--warm">A new category.</span>
            </h2>
          </Reveal>
          <Reveal dir="up" delay={0.2}>
            <p className="t-body" style={{ maxWidth: '52ch', margin: '0 auto' }}>
              LUMIS One Pro redefines what a personal device can be — a seamless
              convergence of materials science, computational intelligence,
              and cinematic visual design.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Stats row ─────────────────────────────────── */}
      <section style={{ paddingBlock: '0 clamp(80px,10vw,120px)' }}>
        <div className="wrap">
          <div className="grid-4" style={{ gap: '1px', background: 'var(--c-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            {STATS.map((s, i) => (
              <Reveal key={s.label} dir="up" delay={i * 0.08}>
                <div style={{ padding: 'clamp(28px,4vw,48px)', background: 'var(--c-bg-1)', textAlign: 'center' }}>
                  <div className="stat-block__value grad-text">{s.value}</div>
                  <div className="stat-block__label" style={{ marginTop: 8 }}>{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3D Feature rows ───────────────────────────── */}
      {FEATURES.map((feat, i) => (
        <FeatureRow key={feat.num} feat={feat} reverse={i % 2 === 1} />
      ))}

      {/* ── Product teaser ────────────────────────────── */}
      <section className="section" style={{ background: 'var(--c-bg-1)' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <Reveal dir="up">
            <span className="section-tag">The Device</span>
            <h2 className="t-display" style={{ marginBottom: '16px' }}>
              Meet <span className="grad-text">LUMIS One Pro</span>
            </h2>
            <p className="t-body" style={{ maxWidth: '44ch', margin: '0 auto 40px' }}>
              Every surface considered. Every detail deliberate.
              This is precision at the molecular level.
            </p>
          </Reveal>

          <Reveal dir="scale" delay={0.15}>
            <div style={{ height: 'clamp(360px, 55vh, 560px)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--c-border)', position: 'relative', background: 'radial-gradient(ellipse at 50% 40%, rgba(41,151,255,0.10) 0%, transparent 60%)' }}>
              <Viewer cam={[0, 0, 6]} fov={44} controls>
                <ProductPhone color="#1c1c1e" autoRotate />
                <ParticleField count={80} spread={8} color="#2997ff" />
              </Viewer>
            </div>
          </Reveal>

          <Reveal dir="up" delay={0.1}>
            <div className="btn-row" style={{ justifyContent: 'center', marginTop: 40 }}>
              <Link to="/product" className="btn btn--blue btn--lg">View Product</Link>
              <Link to="/features" className="btn btn--ghost btn--lg">Explore Features</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────────────── */}
      <section
        className="section"
        style={{
          textAlign: 'center',
          background: 'linear-gradient(180deg, var(--c-bg) 0%, #050514 50%, var(--c-bg) 100%)',
          paddingBlock: 'clamp(100px, 18vw, 200px)',
        }}
      >
        <div className="wrap--narrow">
          <Reveal dir="up">
            <blockquote
              className="t-display"
              style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--c-text-2)', lineHeight: 1.25 }}
            >
              "It doesn't just work.
              <br />
              <span className="grad-text">It&nbsp;feels&nbsp;inevitable."</span>
            </blockquote>
            <p className="t-caption" style={{ marginTop: 28 }}>— The Verge, March 2026</p>
          </Reveal>
        </div>
      </section>

    </PageTransition>
  )
}

function FeatureRow({ feat, reverse }) {
  return (
    <section className="section" style={{ borderTop: '1px solid var(--c-border)' }}>
      <div className="wrap">
        <div className={`feature-row ${reverse ? 'feature-row--reverse' : ''}`}>
          <Reveal dir={reverse ? 'right' : 'left'} className="feature-row__visual">
            <div style={{
              height: '100%',
              minHeight: 340,
              background: `radial-gradient(ellipse at 50% 40%, ${feat.color}18 0%, transparent 70%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}>
              <Viewer cam={[0, 0, 5]} fov={46} style={{ position: 'absolute', inset: 0 }}>
                <ParticleField count={80} spread={7} color={feat.color} />
                <FloatingCrystal color={feat.color} variant={feat.variant} />
              </Viewer>
            </div>
          </Reveal>

          <Reveal dir={reverse ? 'left' : 'right'} className="feature-row__text">
            <span className="t-caption" style={{ color: feat.color }}>{feat.num}</span>
            <h2 className="t-title">{feat.title}</h2>
            <p className="t-body">{feat.body}</p>
            <Link to="/features" className="btn btn--ghost" style={{ alignSelf: 'flex-start' }}>
              Learn more →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
