import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { dataService } from '../services/dataService'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Education() {
  const [educationData, setEducationData] = useState(dataService.getEducation())

  useEffect(() => {
    const handleUpdate = () => setEducationData(dataService.getEducation())
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  return (
    <section id="formation" className="section education">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <span className="section-tag">Formation</span>
          <h2>Mon parcours académique</h2>
          <p>Les formations qui ont forgé mon expertise</p>
        </motion.div>

        <div className="timeline">
          {educationData.map((edu, index) => (
            <motion.div
              className="timeline-item"
              key={edu.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="timeline-dot"></div>
              <span className="timeline-date">{edu.period}</span>
              <motion.div
                className="timeline-content"
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
              >
                <h3>{edu.title}</h3>
                <h4><i className={edu.icon || 'fas fa-graduation-cap'}></i> {edu.institution}</h4>
                <ul>
                  {(Array.isArray(edu.items) ? edu.items : (edu.items || '').split('\n')).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
