import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { FloatingCrystal } from '../components/three/FloatingCrystal'
import { ParticleField } from '../components/three/ParticleField'
import { ProductPhone } from '../components/three/ProductPhone'
import { WaveGrid } from '../components/three/WaveGrid'

const PRINCIPLES = [
  {
    num: '01',
    title: 'Proportion',
    body: 'We begin with the golden ratio — not as a rule but as a conversation. Every dimension is felt before it is measured. The result is a device that rests in the hand as if it were always meant to be there.',
    color: '#2997ff',
    variant: 'diamond',
  },
  {
    num: '02',
    title: 'Material Truth',
    body: 'Grade 5 aerospace titanium. Ceramic Shield. Ion-exchange glass. We use the finest materials on Earth, then push their limits beyond what has been done before.',
    color: '#ffd60a',
    variant: 'torus',
  },
  {
    num: '03',
    title: 'Light & Shadow',
    body: 'Color is not applied — it emerges from the material itself. Our physical vapour deposition process creates hues that shift with ambient light, never fading, always present.',
    color: '#bf5af2',
    variant: 'crystal',
  },
]

const MATERIALS = [
  { name: 'Grade 5 Titanium', desc: 'Lighter than steel. Stronger than aluminium. Every edge machined to ±0.005mm.', color: '#aeaeb2' },
  { name: 'Ceramic Shield',   desc: 'Nano-ceramic crystals grown within the glass matrix deliver 4× drop protection.', color: '#2997ff' },
  { name: 'Corning Ceramic',  desc: 'Scratch-resistant back glass, polished to optical clarity and precision-rounded.', color: '#bf5af2' },
  { name: 'Sapphire Lens',    desc: 'Camera lenses protected by lab-grown sapphire crystal — the second hardest material known.', color: '#ffd60a' },
]

export default function Design() {
  const introRef = useRef(null)
  const { scrollYProgress: introP } = useScroll({ target: introRef, offset: ['start start', 'end end'] })
  const phoneRotate = useTransform(introP, [0, 1], [0, 1])

  return (
    <PageTransition>

      {/* ── Hero ─────────────────────────────────────── */}
      <section ref={introRef} style={{ height: '250vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <Viewer cam={[0, 0, 8]} fov={44}>
              <ParticleField count={160} spread={14} color="#bf5af2" />
              <WaveGrid size={24} gap={0.55} color="#bf5af2" />
            </Viewer>
          </div>
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px' }}>
            <motion.span
              className="section-tag"
              style={{ justifyContent: 'center' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Design Language
            </motion.span>
            <motion.h1
              className="t-display"
              style={{ maxWidth: '14ch', margin: '16px auto' }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 1 }}
            >
              Sculpted by
              <br />
              <span className="grad-text--warm">intention.</span>
            </motion.h1>
            <motion.p
              className="t-body"
              style={{ maxWidth: '44ch', margin: '0 auto' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              Where engineering ends and art begins — there is no line.
              Only an object of such completeness it defies analysis.
            </motion.p>
          </div>
          <motion.div
            style={{
              position: 'absolute',
              bottom: 80,
              left: '50%',
              translate: '-50% 0',
              width: 'min(400px, 80vw)',
              height: 'min(500px, 70vh)',
              opacity: useTransform(introP, [0.3, 0.8], [0, 0.7]),
            }}
          >
            <Viewer cam={[0, 0, 6]} fov={42}>
              <ProductPhone color="#1c1c1e" scrollY={phoneRotate.get()} />
            </Viewer>
          </motion.div>
        </div>
      </section>

      {/* ── Design principles — sticky scroll ─────── */}
      {PRINCIPLES.map((p, i) => (
        <StickyPrinciple key={p.num} principle={p} index={i} />
      ))}

      {/* ── Materials grid ────────────────────────── */}
      <section className="section" style={{ background: 'var(--c-bg-1)' }}>
        <div className="wrap">
          <Reveal dir="up">
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-tag">Materials</span>
              <h2 className="t-title">Earth's finest, refined.</h2>
            </div>
          </Reveal>
          <div className="grid-2">
            {MATERIALS.map((mat, i) => (
              <Reveal key={mat.name} dir="up" delay={i * 0.1}>
                <motion.div
                  className="glass-card"
                  style={{ padding: 'clamp(28px,4vw,44px)', borderColor: `${mat.color}33` }}
                  whileHover={{ y: -6, borderColor: `${mat.color}66`, boxShadow: `0 32px 80px ${mat.color}14` }}
                  transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                >
                  <div
                    style={{
                      width: 48, height: 48, borderRadius: '50%',
                      background: `radial-gradient(circle, ${mat.color}44 0%, ${mat.color}11 100%)`,
                      border: `1px solid ${mat.color}44`,
                      marginBottom: 20,
                    }}
                  />
                  <h3 className="t-subtitle" style={{ marginBottom: 12 }}>{mat.name}</h3>
                  <p className="t-body">{mat.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process — 3 columns ───────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal dir="up">
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="section-tag">Process</span>
              <h2 className="t-title">How LUMIS comes to life.</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {[
              { step: '1', title: 'Ideation', body: '2 years of sketches, models, and debates. Hundreds of concepts. One selected for its absolute rightness.' },
              { step: '2', title: 'Engineering', body: 'Tolerances measured in microns. Every component, every material, every assembly choreographed in advance.' },
              { step: '3', title: 'Refinement', body: '18 months of real-world testing. 50 prototype iterations. Nothing ships until it is beyond reproach.' },
            ].map((step, i) => (
              <Reveal key={step.step} dir="up" delay={i * 0.12}>
                <div style={{ padding: 'clamp(24px,3vw,36px)', borderTop: '2px solid var(--c-border)', paddingTop: 28 }}>
                  <span style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--c-text-4)', letterSpacing: '-0.04em', lineHeight: 1, display: 'block', marginBottom: 20 }}>0{step.step}</span>
                  <h3 className="t-subtitle" style={{ marginBottom: 12 }}>{step.title}</h3>
                  <p className="t-body">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  )
}

function StickyPrinciple({ principle, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.25], [60, 0])
  const crystalScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.9])

  return (
    <section ref={ref} style={{ height: '220vh', position: 'relative' }}>
      <div
        className="sticky-scene"
        style={{
          gap: 'clamp(32px,5vw,80px)',
          padding: '0 clamp(24px,5vw,80px)',
          maxWidth: 1300,
          margin: '0 auto',
        }}
      >
        {/* Visual side */}
        <motion.div
          style={{
            height: 'clamp(320px,50vh,500px)',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            border: `1px solid ${principle.color}33`,
            background: `radial-gradient(ellipse at 50% 40%, ${principle.color}12 0%, var(--c-bg-2) 70%)`,
            scale: crystalScale,
          }}
        >
          <Viewer cam={[0, 0, 5]} fov={46}>
            <FloatingCrystal color={principle.color} variant={principle.variant} />
            <ParticleField count={60} spread={5} color={principle.color} />
          </Viewer>
        </motion.div>

        {/* Text side */}
        <motion.div style={{ opacity, y, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span
            className="t-number"
            style={{ color: 'var(--c-text-4)', fontSize: '5rem' }}
          >
            {principle.num}
          </span>
          <h2 className="t-title">{principle.title}</h2>
          <p className="t-body" style={{ maxWidth: '40ch' }}>{principle.body}</p>
        </motion.div>
      </div>
    </section>
  )
}
