import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '../hooks/useScrolled'

const LINKS = [
  { to: '/',           label: 'Home'       },
  { to: '/product',    label: 'Product'    },
  { to: '/features',   label: 'Features'   },
  { to: '/design',     label: 'Design'     },
  { to: '/gallery',    label: 'Gallery'    },
  { to: '/experience', label: 'Experience' },
]

export default function Nav() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <Link to="/" className="nav__logo" onClick={() => setOpen(false)}>
          LUMIS
        </Link>

        <nav className="nav__links">
          {LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav__link ${pathname === to ? 'nav__link--active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="nav__cta">
          <Link to="/product" className="btn btn--blue btn--sm">Order Now</Link>
        </div>

        <button
          className="nav__burger"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav__mobile nav__mobile--open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {LINKS.map(({ to, label }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
              >
                <Link
                  to={to}
                  className={`nav__link ${pathname === to ? 'nav__link--active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <Link to="/product" className="btn btn--blue" onClick={() => setOpen(false)}>
                Order Now
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
