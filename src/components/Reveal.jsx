import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const VARIANTS = {
  up:    { hidden: { opacity: 0, y: 48 },       visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -32 },      visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -48 },      visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 48 },       visible: { opacity: 1, x: 0 } },
  fade:  { hidden: { opacity: 0 },              visible: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1 } },
}

export default function Reveal({
  children,
  dir = 'up',
  delay = 0,
  duration = 0.8,
  once = true,
  margin = '-80px',
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin })

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={VARIANTS[dir]}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ duration, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </motion.div>
  )
}
