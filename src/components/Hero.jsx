import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { dataService } from '../services/dataService'

export default function Hero() {
  const [profile, setProfile] = useState(dataService.getProfile())
  const [typedText, setTypedText] = useState('')
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const handleUpdate = () => setProfile(dataService.getProfile())
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  useEffect(() => {
    const titles = profile.typingTitles || ['Développeur Full Stack', 'Ingénieur Informatique']
    const currentTitle = titles[titleIndex % titles.length]
    let timeout

    if (!isDeleting && charIndex < currentTitle.length) {
      timeout = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, 80)
    } else if (!isDeleting && charIndex === currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2500)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentTitle.substring(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, 40)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setTitleIndex((titleIndex + 1) % titles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, titleIndex, profile.typingTitles])

  return (
    <section id="accueil" className="hero">
      <div className="hero-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div
          className="hero-image"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 200 }}
        >
          <img src={profile.image || '/img/profile.png'} alt={profile.name} />
        </motion.div>

        <motion.p className="hero-greeting" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Bonjour, je suis
        </motion.p>

        <motion.h1 className="hero-name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {profile.firstName} <span>{profile.lastName}</span>
        </motion.h1>

        <motion.p className="hero-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {typedText}<span className="typed-cursor">|</span>
        </motion.p>

        <motion.p className="hero-description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {profile.heroDescription}
        </motion.p>

        <motion.div className="hero-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <a href="#projets" className="btn btn-primary" onClick={(e) => {
            e.preventDefault()
            document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            <i className="fas fa-rocket"></i> Voir mes projets
          </a>
          <a href="#contact" className="btn btn-outline" onClick={(e) => {
            e.preventDefault()
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            <i className="fas fa-paper-plane"></i> Me contacter
          </a>
        </motion.div>

        <motion.div className="hero-social" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
          )}
          {profile.whatsapp && (
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          )}
        </motion.div>
      </motion.div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
