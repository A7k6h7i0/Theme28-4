import { motion } from 'framer-motion'

export default function PageTransition({ children }) {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, filter: 'blur(8px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } }}
      exit={{ opacity: 0, filter: 'blur(4px)', transition: { duration: 0.3 } }}
    >
      {children}
    </motion.div>
  )
}
