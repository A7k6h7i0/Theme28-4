import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { FloatingCrystal } from '../components/three/FloatingCrystal'
import { ParticleField } from '../components/three/ParticleField'
import { WaveGrid } from '../components/three/WaveGrid'

const FEATURE_SECTIONS = [
  {
    tag: 'Intelligence',
    title: 'Quantum Neural Engine',
    body: [
      'Designed from the ground up for on-device machine intelligence, the LUMIS Quantum M3 chip executes 18 trillion operations per second — without ever sending your data to the cloud.',
      'Real-time computational photography. Instantaneous language processing. Predictive UX that learns how you live.',
    ],
    stats: [{ v: '18T', l: 'ops / sec' }, { v: '40%', l: 'faster than M2' }, { v: '0ms', l: 'cloud latency' }],
    color: '#2997ff',
    variant: 'diamond',
    reverse: false,
  },
  {
    tag: 'Display',
    title: 'ProMotion XDR',
    body: [
      '2,000 nits of outdoor brightness. A contrast ratio of 2,000,000:1. Colors calibrated to within ΔE < 1 of absolute accuracy.',
      'The adaptive 1–120Hz ProMotion system is intelligent — spending battery only when the content demands it.',
    ],
    stats: [{ v: '2000', l: 'nits peak' }, { v: '120Hz', l: 'ProMotion' }, { v: 'P3', l: 'Wide color' }],
    color: '#bf5af2',
    variant: 'crystal',
    reverse: true,
  },
  {
    tag: 'Camera',
    title: '48MP Fusion System',
    body: [
      'A 48-megapixel main sensor with a f/1.78 aperture and sensor-shift optical image stabilisation captures images of extraordinary detail in any light.',
      'ProRes video at 4K 120fps. Cinematic depth control. Log video for professional post-production workflows.',
    ],
    stats: [{ v: '48MP', l: 'main sensor' }, { v: '4K', l: 'ProRes 120fps' }, { v: '7×', l: 'optical zoom' }],
    color: '#ff9f0a',
    variant: 'torus',
    reverse: false,
  },
  {
    tag: 'Battery',
    title: '29-Hour Battery Life',
    body: [
      'The most efficient chip we have ever designed, combined with a larger cell, delivers an unprecedented 29 hours of continuous video playback.',
      'MagSafe Pro charges at 30W. Wireless Qi2 at 15W. And reverse wireless charging for your accessories.',
    ],
    stats: [{ v: '29hr', l: 'video playback' }, { v: '30W', l: 'MagSafe Pro' }, { v: '5 min', l: '3hr charge boost' }],
    color: '#32d74b',
    variant: 'crystal',
    reverse: true,
  },
]

const COMPARE_ROWS = [
  { label: 'Processing Speed',  lumis: 98, other: 68 },
  { label: 'Camera Quality',    lumis: 96, other: 74 },
  { label: 'Battery Life',      lumis: 94, other: 65 },
  { label: 'Display Fidelity',  lumis: 99, other: 72 },
  { label: 'Build Quality',     lumis: 100, other: 70 },
]

export default function Features() {
  return (
    <PageTransition>

      {/* ── Page Hero ─────────────────────────────── */}
      <section
        className="hero"
        style={{
          minHeight: '70dvh',
          background: 'radial-gradient(ellipse 100% 80% at 50% -5%, rgba(41,151,255,0.15) 0%, transparent 60%)',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <Viewer cam={[0, 0, 8]} fov={50}>
            <ParticleField count={180} spread={14} color="#2997ff" />
            <WaveGrid size={24} gap={0.6} color="#2997ff" />
          </Viewer>
        </div>
        <div className="hero__content" style={{ zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
          >
            <span className="pill pill--blue">Engineered Excellence</span>
          </motion.div>
          <motion.h1
            className="t-display"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1 }}
          >
            Every feature,
            <br />
            <span className="grad-text">every detail.</span>
          </motion.h1>
          <motion.p
            className="t-body"
            style={{ maxWidth: '44ch', textAlign: 'center' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            Four pillars of innovation — each one a breakthrough on its own.
            Together, they form the most complete device ever created.
          </motion.p>
        </div>
      </section>

      {/* ── Feature deep-dives ───────────────────── */}
      {FEATURE_SECTIONS.map((feat, i) => (
        <FeatureDeepDive key={feat.tag} feat={feat} index={i} />
      ))}

      {/* ── Comparison ───────────────────────────── */}
      <section className="section" style={{ background: 'var(--c-bg-1)' }}>
        <div className="wrap--narrow">
          <Reveal dir="up">
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-tag">Comparison</span>
              <h2 className="t-title">LUMIS vs the competition.</h2>
            </div>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {COMPARE_ROWS.map((row, i) => (
              <Reveal key={row.label} dir="up" delay={i * 0.08}>
                <CompareRow row={row} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  )
}

function FeatureDeepDive({ feat, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0])

  return (
    <section
      ref={ref}
      className="section"
      style={{ borderTop: '1px solid var(--c-border)', position: 'relative', overflow: 'hidden' }}
    >
      <motion.div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 60% 60% at ${feat.reverse ? '80%' : '20%'} 50%, ${feat.color}0e 0%, transparent 70%)`,
          opacity: bgOpacity,
        }}
      />
      <div className="wrap">
        <div className={`feature-row ${feat.reverse ? 'feature-row--reverse' : ''}`}>
          <Reveal dir={feat.reverse ? 'right' : 'left'}>
            <div
              style={{
                height: 'clamp(340px,50vh,520px)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                border: `1px solid ${feat.color}33`,
                background: `radial-gradient(ellipse at 50% 40%, ${feat.color}14 0%, var(--c-bg-2) 70%)`,
                boxShadow: `0 32px 100px ${feat.color}18`,
              }}
            >
              <Viewer cam={[0, 0, 5]} fov={46}>
                <FloatingCrystal color={feat.color} variant={feat.variant} />
                <ParticleField count={60} spread={6} color={feat.color} />
              </Viewer>
            </div>
          </Reveal>

          <Reveal dir={feat.reverse ? 'left' : 'right'}>
            <div className="feature-row__text">
              <span className="section-tag" style={{ color: feat.color }}>
                {feat.tag}
              </span>
              <h2 className="t-title">{feat.title}</h2>
              {feat.body.map((p, i) => (
                <p key={i} className="t-body">{p}</p>
              ))}
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 8 }}>
                {feat.stats.map(s => (
                  <div key={s.l} className="stat-block">
                    <span className="stat-block__value" style={{ color: feat.color }}>{s.v}</span>
                    <span className="stat-block__label">{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CompareRow({ row }) {
  return (
    <div className="compare-row">
      <div className="compare-row__head">
        <span>{row.label}</span>
        <div style={{ display: 'flex', gap: 20 }}>
          <span style={{ color: 'var(--c-blue)' }}>LUMIS {row.lumis}%</span>
          <span>Others {row.other}%</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="compare-row__track">
          <motion.div
            className="compare-row__fill"
            initial={{ width: 0 }}
            whileInView={{ width: `${row.lumis}%` }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          />
        </div>
        <div className="compare-row__track" style={{ height: 4 }}>
          <motion.div
            className="compare-row__fill"
            style={{ background: 'var(--c-bg-3)', border: '1px solid var(--c-border)' }}
            initial={{ width: 0 }}
            whileInView={{ width: `${row.other}%` }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
          />
        </div>
      </div>
    </div>
  )
}
