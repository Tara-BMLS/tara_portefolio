import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { dataService } from '../services/dataService'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
}

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } }
}

export default function Skills() {
  const [skillsData, setSkillsData] = useState(dataService.getSkills())

  useEffect(() => {
    const handleUpdate = () => setSkillsData(dataService.getSkills())
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  return (
    <section id="competences" className="section skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <span className="section-tag">Compétences</span>
          <h2>Mon expertise technique</h2>
          <p>Les technologies et outils que je maîtrise au quotidien</p>
        </motion.div>

        <motion.div
          className="skills-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          {skillsData.map(category => (
            <motion.div
              className="skill-card"
              key={category.id}
              variants={cardVariant}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="skill-card-header">
                <div className="skill-card-icon">
                  <i className={category.icon || 'fas fa-code'}></i>
                </div>
                <h3 className="skill-card-title">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {(Array.isArray(category.skills) ? category.skills : (category.skills || '').split(',')).map((skill, i) => (
                  <span className="skill-tag" key={i}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
