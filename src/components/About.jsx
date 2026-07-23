import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { dataService } from '../services/dataService'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const startTime = performance.now()

          function update(currentTime) {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(update)
          }

          requestAnimationFrame(update)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, hasAnimated])

  return <span ref={ref} className="stat-number">{count}{suffix}</span>
}

export default function About() {
  const [profile, setProfile] = useState(dataService.getProfile())
  const [projectsCount, setProjectsCount] = useState(dataService.getProjects().length)
  const [skillsCount, setSkillsCount] = useState(dataService.getSkills().length * 3)

  useEffect(() => {
    const handleUpdate = () => {
      setProfile(dataService.getProfile())
      setProjectsCount(dataService.getProjects().length)
      setSkillsCount(dataService.getSkills().length * 3)
    }
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  const stats = [
    { count: projectsCount, suffix: '+', label: 'Projets réalisés', icon: 'fas fa-project-diagram' },
    { count: skillsCount, suffix: '+', label: 'Technologies', icon: 'fas fa-code' },
    { count: 5, suffix: '', label: "Ans d'études", icon: 'fas fa-graduation-cap' },
    { count: 3, suffix: '', label: 'Formations', icon: 'fas fa-certificate' }
  ]

  return (
    <section id="apropos" className="section about">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <span className="section-tag">À propos</span>
          <h2>Qui suis-je ?</h2>
          <p>Découvrez mon parcours et ma passion pour le développement</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Un développeur <span className="gradient-text">passionné</span></h3>
            {(profile.aboutTexts || []).map((text, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: text }} />
            ))}
            <div className="about-highlights">
              {(profile.highlights || []).map((item, i) => (
                <div className="about-highlight-item" key={i}>
                  <i className="fas fa-check-circle"></i>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                className="stat-card"
                key={i}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <span className="stat-icon"><i className={stat.icon}></i></span>
                <AnimatedCounter target={stat.count} suffix={stat.suffix} />
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
