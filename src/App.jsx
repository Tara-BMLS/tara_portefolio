import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

// L'espace admin est chargé à la demande : il ne doit pas alourdir
// le bundle du portfolio public visité par la majorité des visiteurs.
const AdminLogin = lazy(() => import('./components/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'))

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <BrowserRouter>
      {loading && (
        <div className="loader">
          <div className="loader-content">
            <div className="loader-spinner"></div>
            <p className="loader-text">Chargement...</p>
          </div>
        </div>
      )}

      <Routes>
        {/* Route Publique */}
        <Route path="/" element={
          <PublicPortfolio theme={theme} toggleTheme={toggleTheme} />
        } />

        {/* Route Admin */}
        <Route path="/admin" element={
          <AdminPage theme={theme} toggleTheme={toggleTheme} />
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

function PublicPortfolio({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/224623267813"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      <BackToTop />
    </>
  )
}

function AdminPage({ theme, toggleTheme }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch('/api/session')
      .then(res => res.json())
      .then(data => {
        if (!cancelled) setIsAuthenticated(Boolean(data.authenticated))
      })
      .catch(() => {
        if (!cancelled) setIsAuthenticated(false)
      })
      .finally(() => {
        if (!cancelled) setCheckingSession(false)
      })
    return () => { cancelled = true }
  }, [])

  const handleLogout = () => {
    fetch('/api/logout', { method: 'POST' }).finally(() => setIsAuthenticated(false))
  }

  if (checkingSession) {
    return (
      <div className="loader">
        <div className="loader-content">
          <div className="loader-spinner"></div>
          <p className="loader-text">Vérification de la session...</p>
        </div>
      </div>
    )
  }

  return (
    <Suspense fallback={
      <div className="loader">
        <div className="loader-content">
          <div className="loader-spinner"></div>
          <p className="loader-text">Chargement...</p>
        </div>
      </div>
    }>
      {!isAuthenticated ? (
        <AdminLogin onLogin={() => setIsAuthenticated(true)} />
      ) : (
        <AdminDashboard onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
      )}
    </Suspense>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.pageYOffset > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Retour en haut"
    >
      <i className="fas fa-chevron-up"></i>
    </button>
  )
}
