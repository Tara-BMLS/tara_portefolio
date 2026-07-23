import profile from '../data/profile.json'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#accueil" className="footer-logo">ITB<span>.</span></a>
        <p className="footer-text">
          © {currentYear} {profile.name}. Conçu avec <span style={{ color: 'var(--accent)' }}>♥</span>
        </p>
        <div className="footer-links">
          <a href="#apropos">À propos</a>
          <a href="#projets">Projets</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
