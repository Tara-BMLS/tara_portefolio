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
    transition: { staggerChildren: 0.12 }
  }
}

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } }
}

export default function Projects() {
  const [projectsData, setProjectsData] = useState(dataService.getProjects())

  useEffect(() => {
    const handleUpdate = () => setProjectsData(dataService.getProjects())
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  return (
    <section id="projets" className="section projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <span className="section-tag">Projets</span>
          <h2>Mes réalisations</h2>
          <p>Découvrez les projets sur lesquels j'ai travaillé</p>
        </motion.div>

        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          {projectsData.map(project => (
            <motion.div
              className="project-card"
              key={project.id}
              variants={cardVariant}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="project-card-image">
                <div
                  className="project-placeholder"
                  style={{ background: project.gradient || 'linear-gradient(135deg, #0c1b33 0%, #1a3a5c 100%)' }}
                >
                  <i className={project.icon || 'fas fa-rocket'}></i>
                </div>
                <div className="project-card-overlay">
                  <div className="project-card-links">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" title="Voir le site">
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" title="Code source">
                        <i className="fab fa-github"></i>
                      </a>
                    )}
                    {!project.link && !project.github && (
                      <a href="#" title="Projet académique" onClick={e => e.preventDefault()}>
                        <i className="fas fa-info-circle"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="project-card-body">
                <span className="project-card-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card-tech">
                  {(Array.isArray(project.tech) ? project.tech : (project.tech || '').split(',')).map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
