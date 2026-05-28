import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { HeroSphere } from '../components/three/HeroSphere'
import { FloatingCrystal } from '../components/three/FloatingCrystal'
import { ParticleField } from '../components/three/ParticleField'
import { WaveGrid } from '../components/three/WaveGrid'
import { ProductPhone } from '../components/three/ProductPhone'

const CHAPTERS = [
  {
    num: '01',
    title: 'Awakening',
    body: 'In the year when everything changed, we asked a question no one thought to ask: what if a device could learn the language of light itself?',
    color: '#2997ff',
    variant: 'diamond',
  },
  {
    num: '02',
    title: 'Discovery',
    body: 'Two years in a material science lab. Hundreds of titanium alloys tested. One chosen — not for compromise, but for its absolute refusal of it.',
    color: '#bf5af2',
    variant: 'crystal',
  },
  {
    num: '03',
    title: 'Precision',
    body: 'Every internal component placed within ±0.01mm. Every surface angle considered from every viewing position. Nothing arbitrary. Nothing accidental.',
    color: '#ffd60a',
    variant: 'torus',
  },
  {
    num: '04',
    title: 'Transcendence',
    body: 'When you hold it, you understand. Technology disappears. What remains is something rarer: an object that makes you feel something. That is LUMIS.',
    color: '#32d74b',
    variant: 'diamond',
  },
]

const AWARDS = [
  { org: 'RED DOT',  award: 'Best of the Best', year: '2026' },
  { org: 'IF DESIGN',award: 'Gold Award',        year: '2026' },
  { org: 'FAST CO.',  award: 'Innovation Award', year: '2026' },
  { org: 'WIRED',    award: 'Gadget of the Year',year: '2026' },
]

export default function Experience() {
  const filmRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: filmRef, offset: ['start start', 'end end'] })
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const [chapterIndex, setChapterIndex] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setChapterIndex(Math.min(CHAPTERS.length - 1, Math.floor(v * CHAPTERS.length)))
  })

  const [scrollY, setScrollY] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', setScrollY)

  return (
    <PageTransition>

      {/* ── Cinematic hero ─────────────────────── */}
      <section
        className="hero"
        style={{
          background: 'radial-gradient(ellipse 100% 80% at 50% 0%, rgba(41,151,255,0.14) 0%, transparent 55%)',
        }}
      >
        <div className="hero__canvas">
          <Viewer cam={[0, 0, 8]} fov={44}>
            <ParticleField count={220} spread={18} />
            <HeroSphere scrollY={0} />
            <WaveGrid size={28} gap={0.55} />
          </Viewer>
        </div>

        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            <span className="pill pill--blue">The LUMIS Film</span>
          </motion.div>

          <motion.h1
            className="t-hero"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          >
            The Story
            <br />
            <span className="grad-text">of LUMIS.</span>
          </motion.h1>

          <motion.p
            className="t-body"
            style={{ maxWidth: '46ch', textAlign: 'center' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
          >
            Four chapters. One obsession. The story of how we built
            the most extraordinary device ever conceived — and why
            nothing less would do.
          </motion.p>

          <motion.p
            className="t-caption"
            style={{ marginTop: 8 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Scroll to begin the journey ↓
          </motion.p>
        </div>

        <div className="scroll-cue">
          <span>Begin</span>
          <div className="scroll-cue__line" />
        </div>
      </section>

      {/* ── Scroll film ────────────────────────── */}
      <section ref={filmRef} style={{ height: `${CHAPTERS.length * 120}vh`, position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100dvh', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: '0 clamp(24px,5vw,80px)', maxWidth: 1300, margin: '0 auto' }}>

          {/* 3D Visual */}
          <div style={{ height: 'clamp(320px,55vh,520px)', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={chapterIndex}
                style={{
                  position: 'absolute', inset: 0,
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: `1px solid ${CHAPTERS[chapterIndex].color}33`,
                  background: `radial-gradient(ellipse at 50% 40%, ${CHAPTERS[chapterIndex].color}12 0%, var(--c-bg-2) 70%)`,
                }}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              >
                <Viewer cam={[0, 0, 5.5]} fov={44}>
                  <FloatingCrystal color={CHAPTERS[chapterIndex].color} variant={CHAPTERS[chapterIndex].variant} />
                  <ParticleField count={70} spread={6} color={CHAPTERS[chapterIndex].color} />
                </Viewer>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text */}
          <div style={{ paddingLeft: 'clamp(24px,4vw,60px)' }}>
            <div style={{ marginBottom: 32 }}>
              {CHAPTERS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    height: 2,
                    marginBottom: 6,
                    background: i === chapterIndex ? CHAPTERS[i].color : 'var(--c-border)',
                    borderRadius: 2,
                    transition: 'all 0.4s var(--ease-expo)',
                    transform: i === chapterIndex ? 'scaleX(1)' : 'scaleX(0.3)',
                    transformOrigin: 'left',
                  }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={chapterIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
              >
                <span
                  className="t-caption"
                  style={{ color: CHAPTERS[chapterIndex].color, marginBottom: 12, display: 'block' }}
                >
                  Chapter {CHAPTERS[chapterIndex].num}
                </span>
                <h2 className="t-display" style={{ marginBottom: 24 }}>
                  {CHAPTERS[chapterIndex].title}
                </h2>
                <p className="t-body" style={{ maxWidth: '40ch' }}>
                  {CHAPTERS[chapterIndex].body}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots */}
            <div style={{ display: 'flex', gap: 10, marginTop: 40 }}>
              {CHAPTERS.map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: i === chapterIndex ? 28 : 8,
                    height: 8,
                    borderRadius: 8,
                    background: i === chapterIndex ? c.color : 'var(--c-border)',
                    transition: 'all 0.4s var(--ease-expo)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom progress */}
          <div style={{ position: 'absolute', bottom: 32, left: 'clamp(24px,5vw,80px)', right: 'clamp(24px,5vw,80px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="t-caption">The Story</span>
              <span className="t-caption">{chapterIndex + 1} / {CHAPTERS.length}</span>
            </div>
            <div className="progress-bar">
              <motion.div className="progress-bar__fill" style={{ width: progressWidth }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Awards ───────────────────────────────── */}
      <section className="section" style={{ background: 'var(--c-bg-1)' }}>
        <div className="wrap">
          <Reveal dir="up">
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="section-tag">Recognition</span>
              <h2 className="t-title">The world agrees.</h2>
            </div>
          </Reveal>
          <div className="grid-4">
            {AWARDS.map((a, i) => (
              <Reveal key={a.org} dir="up" delay={i * 0.1}>
                <div className="glass-card" style={{ padding: '32px 28px', textAlign: 'center' }}>
                  <p className="t-caption" style={{ marginBottom: 12 }}>{a.year}</p>
                  <p style={{ fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.8rem', marginBottom: 8 }}>{a.org}</p>
                  <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--c-text-2)' }}>{a.award}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────── */}
      <section
        className="section"
        style={{
          textAlign: 'center',
          background: 'linear-gradient(180deg, var(--c-bg) 0%, #050514 60%, var(--c-bg) 100%)',
          paddingBlock: 'clamp(120px,18vw,220px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }}>
          <Viewer cam={[0, 0, 9]} fov={50}>
            <ParticleField count={150} spread={14} />
            <HeroSphere scrollY={0.5} />
          </Viewer>
        </div>

        <div style={{ position: 'relative', zIndex: 2 }} className="wrap--narrow">
          <Reveal dir="up">
            <h2
              className="t-display"
              style={{ marginBottom: 24, fontSize: 'clamp(2.2rem,5.5vw,5rem)' }}
            >
              Ready when
              <br />
              <span className="grad-text">you are.</span>
            </h2>
            <p className="t-body" style={{ maxWidth: '44ch', margin: '0 auto 40px' }}>
              Pre-orders open now. Every LUMIS One Pro ships with a
              two-year warranty and dedicated setup support.
            </p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <Link to="/product" className="btn btn--primary btn--lg">Order LUMIS One Pro</Link>
              <Link to="/features" className="btn btn--glass btn--lg">Explore Features</Link>
            </div>
          </Reveal>
        </div>
      </section>

    </PageTransition>
  )
}
