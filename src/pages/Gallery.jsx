import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Viewer from '../components/three/Viewer'
import { FloatingCrystal } from '../components/three/FloatingCrystal'
import { ProductPhone } from '../components/three/ProductPhone'
import { ParticleField } from '../components/three/ParticleField'
import { HeroSphere } from '../components/three/HeroSphere'

const ITEMS = [
  { id: 1, label: 'Midnight',   sub: 'Form Study', span: 'a', color: '#1c1c1e', glow: '#2997ff',  type: 'phone',   variant: 'diamond' },
  { id: 2, label: 'Structure',  sub: 'Detail View', span: 'b', color: '#2997ff', glow: '#2997ff',  type: 'crystal', variant: 'diamond' },
  { id: 3, label: 'Starlight',  sub: 'Color Study', span: 'c', color: '#f5f0e8', glow: '#ffd60a',  type: 'phone',   variant: 'torus'   },
  { id: 4, label: 'Deep Space', sub: 'Atmosphere',  span: 'd', color: '#bf5af2', glow: '#bf5af2',  type: 'crystal', variant: 'crystal' },
  { id: 5, label: 'Titanium',   sub: 'Surface',     span: 'e', color: '#8a8a8e', glow: '#aeaeb2',  type: 'sphere',  variant: 'torus'   },
  { id: 6, label: 'Horizon',    sub: 'Ambient',     span: 'f', color: '#ff375f', glow: '#ff375f',  type: 'crystal', variant: 'torus'   },
]

function GalleryScene({ item }) {
  if (item.type === 'phone') {
    return (
      <>
        <ProductPhone color={item.color} autoRotate />
        <ParticleField count={50} spread={5} color={item.glow} />
      </>
    )
  }
  if (item.type === 'sphere') {
    return (
      <>
        <HeroSphere />
        <ParticleField count={80} spread={8} color={item.glow} />
      </>
    )
  }
  return (
    <>
      <FloatingCrystal color={item.glow} variant={item.variant} />
      <ParticleField count={60} spread={5} color={item.glow} />
    </>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <PageTransition>

      {/* ── Header ───────────────────────────────── */}
      <section
        className="section"
        style={{
          paddingTop: 'calc(var(--nav-h) + clamp(40px,6vw,80px))',
          textAlign: 'center',
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(191,90,242,0.12) 0%, transparent 55%)',
        }}
      >
        <div className="wrap--narrow">
          <Reveal dir="up">
            <span className="section-tag">Gallery</span>
            <h1 className="t-display" style={{ marginBottom: 16 }}>
              Every angle,
              <br />
              <span className="grad-text--warm">a masterpiece.</span>
            </h1>
            <p className="t-body" style={{ maxWidth: '44ch', margin: '0 auto' }}>
              Explore LUMIS One Pro from every perspective — crafted to be as beautiful
              from behind as it is to use.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Mosaic ───────────────────────────────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap--wide">
          <Reveal dir="up" delay={0.1}>
            <div className="mosaic">
              {ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  className={`mosaic__item mosaic__item--${item.span}`}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.07, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                  whileHover={{ scale: 0.98 }}
                  onClick={() => setActive(item)}
                  style={{
                    background: `radial-gradient(ellipse at 50% 30%, ${item.glow}14 0%, var(--c-bg-2) 70%)`,
                    border: `1px solid ${item.glow}22`,
                  }}
                >
                  <Viewer cam={[0, 0, 5.5]} fov={48} style={{ position: 'absolute', inset: 0 }}>
                    <GalleryScene item={item} />
                  </Viewer>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '20px 22px',
                    opacity: 0,
                    transition: 'opacity 0.4s',
                  }}
                  className="mosaic-overlay"
                  >
                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>{item.label}</span>
                    <span className="t-caption">{item.sub}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="lightbox__box"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              onClick={e => e.stopPropagation()}
              style={{ border: `1px solid ${active.glow}44` }}
            >
              <div style={{ height: 'min(520px, 70dvh)', background: `radial-gradient(ellipse at 50% 30%, ${active.glow}16 0%, var(--c-bg-2) 70%)` }}>
                <Viewer cam={[0, 0, 5.5]} fov={46} controls>
                  <GalleryScene item={active} />
                </Viewer>
              </div>
              <div style={{ padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: 4 }}>{active.label}</p>
                  <p className="t-caption">{active.sub}</p>
                </div>
                <button className="lightbox__close" onClick={() => setActive(null)}>✕</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .mosaic__item:hover .mosaic-overlay { opacity: 1 !important; }
      `}</style>
    </PageTransition>
  )
}
