import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', to: '/product' },
      { label: 'Features', to: '/features' },
      { label: 'Design',   to: '/design' },
      { label: 'Gallery',  to: '/gallery' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',       to: '/' },
      { label: 'Experience',  to: '/experience' },
      { label: 'Newsroom',    to: '/' },
      { label: 'Careers',     to: '/' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Get Started',  to: '/' },
      { label: 'Contact',      to: '/' },
      { label: 'Warranty',     to: '/' },
      { label: 'Accessibility',to: '/' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p className="footer__brand-name">LUMIS</p>
            <p className="footer__brand-desc">
              The future of personal technology, crafted with obsessive precision
              for those who refuse to settle.
            </p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <p className="footer__col-title">{col.title}</p>
              <ul className="footer__links">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <span>© 2026 LUMIS Technologies. All rights reserved.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  )
}
