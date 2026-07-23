import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { dataService } from '../services/dataService'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Contact() {
  const [profile, setProfile] = useState(dataService.getProfile())
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleUpdate = () => setProfile(dataService.getProfile())
    window.addEventListener('portfolio_data_updated', handleUpdate)
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject')
    const message = formData.get('message')

    const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(subject || 'Contact depuis Portfolio')}&body=${encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`)}`
    window.open(mailtoLink, '_blank')

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      e.target.reset()
    }, 3000)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <span className="section-tag">Contact</span>
          <h2>Travaillons ensemble</h2>
          <p>Vous avez un projet en tête ? N'hésitez pas à me contacter !</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Restons en <span className="gradient-text">contact</span></h3>
            <p>
              Je suis toujours ouvert à de nouvelles opportunités, collaborations et discussions
              autour du développement web et mobile. N'hésitez pas à me contacter !
            </p>

            <motion.a
              href={`mailto:${profile.email}`}
              className="contact-item"
              whileHover={{ x: 8, transition: { duration: 0.2 } }}
            >
              <div className="contact-item-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Email</span>
                <span className="contact-item-value">{profile.email}</span>
              </div>
            </motion.a>

            <motion.a
              href={profile.whatsapp || `https://wa.me/${profile.phone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
              whileHover={{ x: 8, transition: { duration: 0.2 } }}
            >
              <div className="contact-item-icon">
                <i className="fab fa-whatsapp"></i>
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">Téléphone / WhatsApp</span>
                <span className="contact-item-value">{profile.phone}</span>
              </div>
            </motion.a>

            <motion.a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
              whileHover={{ x: 8, transition: { duration: 0.2 } }}
            >
              <div className="contact-item-icon">
                <i className="fab fa-linkedin-in"></i>
              </div>
              <div className="contact-item-text">
                <span className="contact-item-label">LinkedIn</span>
                <span className="contact-item-value">ibrahima-tara-barry</span>
              </div>
            </motion.a>

            <div className="contact-social">
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              )}
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="github" aria-label="GitHub">
                  <i className="fab fa-github"></i>
                </a>
              )}
              {profile.whatsapp && (
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp" aria-label="WhatsApp">
                  <i className="fab fa-whatsapp"></i>
                </a>
              )}
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-group">
              <label htmlFor="name">Nom complet</label>
              <input type="text" id="name" name="name" placeholder="Votre nom complet" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="votre@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Sujet</label>
              <input type="text" id="subject" name="subject" placeholder="Le sujet de votre message" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Votre message..." required></textarea>
            </div>
            <button
              type="submit"
              className="form-submit"
              style={submitted ? { background: '#10b981' } : {}}
            >
              {submitted ? (
                <><i className="fas fa-check"></i> Message envoyé !</>
              ) : (
                <><i className="fas fa-paper-plane"></i> Envoyer le message</>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
