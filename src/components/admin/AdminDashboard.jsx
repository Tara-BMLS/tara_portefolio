import { useState } from 'react'
import { dataService } from '../../services/dataService'
import { usePortfolioData } from '../../context/PortfolioDataContext'

export default function AdminDashboard({ onLogout, theme, toggleTheme }) {
  const {
    profile: initialProfile,
    projects: initialProjects,
    education: initialEducation,
    skills: initialSkills,
    refresh
  } = usePortfolioData()

  const [activeTab, setActiveTab] = useState('projects') // 'profile', 'projects', 'education', 'skills'
  const [notification, setNotification] = useState('')

  // State
  const [profile, setProfile] = useState(initialProfile)
  const [projects, setProjects] = useState(initialProjects)
  const [education, setEducation] = useState(initialEducation)
  const [skills, setSkills] = useState(initialSkills)

  // Modal / Editing states
  const [editingProject, setEditingProject] = useState(null)
  const [editingEdu, setEditingEdu] = useState(null)
  const [editingSkill, setEditingSkill] = useState(null)

  const showSuccess = (msg) => {
    setNotification(msg)
    setTimeout(() => setNotification(''), 3500)
  }

  const showError = (msg) => {
    setNotification(`Erreur : ${msg}`)
    setTimeout(() => setNotification(''), 4500)
  }

  // Save Profile
  const handleSaveProfile = async (e) => {
    e.preventDefault()
    try {
      await dataService.saveProfile(profile)
      showSuccess('Profil et photo mis à jour avec succès !')
      refresh()
    } catch (err) {
      showError(err.message)
    }
  }

  // Image Upload handler for Profile Photo
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('L\'image est trop grande. Veuillez choisir une image de moins de 2 Mo.')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, image: reader.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  // Project Actions
  const handleSaveProject = async (e) => {
    e.preventDefault()
    try {
      const updated = editingProject.id
        ? await dataService.updateProject(editingProject.id, editingProject, projects)
        : await dataService.addProject(editingProject, projects)
      setProjects(updated)
      showSuccess(editingProject.id ? 'Projet modifié avec succès !' : 'Nouveau projet ajouté avec succès !')
      setEditingProject(null)
      refresh()
    } catch (err) {
      showError(err.message)
    }
  }

  const handleDeleteProject = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce projet ?')) {
      try {
        const updated = await dataService.deleteProject(id, projects)
        setProjects(updated)
        showSuccess('Projet supprimé !')
        refresh()
      } catch (err) {
        showError(err.message)
      }
    }
  }

  // Education Actions
  const handleSaveEducation = async (e) => {
    e.preventDefault()
    try {
      const updated = editingEdu.id
        ? await dataService.updateEducation(editingEdu.id, editingEdu, education)
        : await dataService.addEducation(editingEdu, education)
      setEducation(updated)
      showSuccess(editingEdu.id ? 'Formation modifiée avec succès !' : 'Nouvelle formation ajoutée avec succès !')
      setEditingEdu(null)
      refresh()
    } catch (err) {
      showError(err.message)
    }
  }

  const handleDeleteEducation = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette formation ?')) {
      try {
        const updated = await dataService.deleteEducation(id, education)
        setEducation(updated)
        showSuccess('Formation supprimée !')
        refresh()
      } catch (err) {
        showError(err.message)
      }
    }
  }

  // Skills Actions
  const handleSaveSkill = async (e) => {
    e.preventDefault()
    try {
      const updated = editingSkill.id
        ? await dataService.updateSkillCategory(editingSkill.id, editingSkill, skills)
        : await dataService.addSkillCategory(editingSkill, skills)
      setSkills(updated)
      showSuccess(editingSkill.id ? 'Catégorie de compétences modifiée !' : 'Nouvelle catégorie de compétences ajoutée !')
      setEditingSkill(null)
      refresh()
    } catch (err) {
      showError(err.message)
    }
  }

  const handleDeleteSkill = async (id) => {
    if (window.confirm('Supprimer cette catégorie ?')) {
      try {
        const updated = await dataService.deleteSkillCategory(id, skills)
        setSkills(updated)
        showSuccess('Catégorie supprimée !')
        refresh()
      } catch (err) {
        showError(err.message)
      }
    }
  }

  const handleResetData = async () => {
    if (window.confirm('Réinitialiser toutes les données à leurs valeurs d\'origine du CV ?')) {
      try {
        const data = await dataService.resetAll()
        setProfile(data.profile)
        setProjects(data.projects)
        setEducation(data.education)
        setSkills(data.skills)
        showSuccess('Portfolio réinitialisé avec succès !')
        refresh()
      } catch (err) {
        showError(err.message)
      }
    }
  }

  return (
    <div className="admin-dashboard-container">
      {/* Header Bar */}
      <header className="admin-header">
        <div className="admin-header-brand">
          <i className="fas fa-user-circle"></i> {profile.firstName} {profile.lastName} — Administration
        </div>
        <div className="admin-header-actions">
          {/* Mode sombre / clair toggle in header */}
          {toggleTheme && (
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title="Changer le thème"
            >
              <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
            </button>
          )}

          <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <i className="fas fa-external-link-alt"></i> Voir le site public
          </a>
          <button onClick={handleResetData} className="btn btn-warning btn-sm" title="Réinitialiser données">
            <i className="fas fa-undo"></i> Réinitialiser
          </button>
          <button onClick={onLogout} className="btn btn-danger btn-sm">
            <i className="fas fa-sign-out-alt"></i> Déconnexion
          </button>
        </div>
      </header>

      {/* Notification toast */}
      {notification && (
        <div className="admin-toast">
          <i className="fas fa-check-circle"></i> {notification}
        </div>
      )}

      <div className="admin-body">
        {/* Sidebar Nav */}
        <aside className="admin-sidebar">
          <button
            className={`admin-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <i className="fas fa-user-edit"></i> Photo, Profil & Contact
          </button>
          <button
            className={`admin-nav-item ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            <i className="fas fa-rocket"></i> Projets ({projects.length})
          </button>
          <button
            className={`admin-nav-item ${activeTab === 'education' ? 'active' : ''}`}
            onClick={() => setActiveTab('education')}
          >
            <i className="fas fa-graduation-cap"></i> Formations ({education.length})
          </button>
          <button
            className={`admin-nav-item ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            <i className="fas fa-code"></i> Compétences ({skills.length})
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="admin-content">
          {/* TAB: PROFIL & PHOTO */}
          {activeTab === 'profile' && (
            <div className="admin-section">
              <div className="admin-section-header">
                <div>
                  <h3>Modifier votre Photo, Profil & Coordonnées</h3>
                  <p>Changez votre photo de profil, vos coordonnées WhatsApp, Email et votre bio</p>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="admin-form">
                {/* PHOTO DE PROFIL EDITING */}
                <div className="admin-photo-edit-card">
                  <div className="admin-photo-preview">
                    <img src={profile.image || '/img/profile.png'} alt="Aperçu photo" />
                  </div>
                  <div className="admin-photo-controls">
                    <label className="admin-photo-label">Photo de profil actuelle</label>
                    <p className="admin-photo-help">Téléchargez une nouvelle photo depuis votre ordinateur ou collez un lien URL :</p>
                    
                    <div className="admin-photo-buttons">
                      <label htmlFor="photo-file-input" className="btn btn-outline btn-sm">
                        <i className="fas fa-upload"></i> Choisir une nouvelle photo...
                      </label>
                      <input
                        type="file"
                        id="photo-file-input"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        style={{ display: 'none' }}
                      />
                    </div>

                    <div className="form-group" style={{ marginTop: '0.8rem' }}>
                      <label style={{ fontSize: '0.8rem' }}>Ou lien URL direct de l'image</label>
                      <input
                        type="text"
                        value={profile.image || ''}
                        onChange={e => setProfile({ ...profile, image: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Prénom</label>
                    <input
                      type="text"
                      value={profile.firstName || ''}
                      onChange={e => setProfile({ ...profile, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Nom</label>
                    <input
                      type="text"
                      value={profile.lastName || ''}
                      onChange={e => setProfile({ ...profile, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Titre Professionnel</label>
                    <input
                      type="text"
                      value={profile.title || ''}
                      onChange={e => setProfile({ ...profile, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Sous-titre / Spécialités</label>
                    <input
                      type="text"
                      value={profile.subtitle || ''}
                      onChange={e => setProfile({ ...profile, subtitle: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email de Contact</label>
                    <input
                      type="email"
                      value={profile.email || ''}
                      onChange={e => setProfile({ ...profile, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Numéro WhatsApp</label>
                    <input
                      type="text"
                      value={profile.phone || ''}
                      onChange={e => setProfile({ ...profile, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Lien LinkedIn</label>
                  <input
                    type="url"
                    value={profile.linkedin || ''}
                    onChange={e => setProfile({ ...profile, linkedin: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Lien WhatsApp (format https://wa.me/...)</label>
                  <input
                    type="url"
                    value={profile.whatsapp || ''}
                    onChange={e => setProfile({ ...profile, whatsapp: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Description Hero (Page d'accueil)</label>
                  <textarea
                    rows={3}
                    value={profile.heroDescription || ''}
                    onChange={e => setProfile({ ...profile, heroDescription: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-save"></i> Enregistrer les modifications du profil & photo
                </button>
              </form>
            </div>
          )}

          {/* TAB: PROJETS */}
          {activeTab === 'projects' && (
            <div className="admin-section">
              <div className="admin-section-header">
                <div>
                  <h3>Gestion des Projets</h3>
                  <p>Ajoutez, éditez ou masquez des projets de votre portfolio</p>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => setEditingProject({
                    title: '',
                    category: 'Application Web',
                    description: '',
                    tech: '',
                    link: '',
                    github: '',
                    icon: 'fas fa-laptop-code',
                    gradient: 'linear-gradient(135deg, #0c1b33 0%, #1a3a5c 50%, #0d4e6f 100%)'
                  })}
                >
                  <i className="fas fa-plus"></i> Ajouter un projet
                </button>
              </div>

              <div className="admin-items-grid">
                {projects.map(proj => (
                  <div className="admin-card" key={proj.id}>
                    <div className="admin-card-header">
                      <span className="admin-badge">{proj.category}</span>
                      <div className="admin-card-actions">
                        <button
                          className="btn-icon"
                          onClick={() => setEditingProject({
                            ...proj,
                            tech: Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech
                          })}
                          title="Modifier"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          className="btn-icon btn-icon-danger"
                          onClick={() => handleDeleteProject(proj.id)}
                          title="Supprimer"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    <h4>{proj.title}</h4>
                    <p>{proj.description}</p>
                    <div className="admin-tags">
                      {(Array.isArray(proj.tech) ? proj.tech : (proj.tech || '').split(',')).map((t, idx) => (
                        <span key={idx} className="admin-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: FORMATIONS */}
          {activeTab === 'education' && (
            <div className="admin-section">
              <div className="admin-section-header">
                <div>
                  <h3>Gestion des Formations & Certifications</h3>
                  <p>Conservez votre parcours d'études à jour</p>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => setEditingEdu({
                    period: '2026',
                    title: '',
                    institution: '',
                    icon: 'fas fa-university',
                    items: ''
                  })}
                >
                  <i className="fas fa-plus"></i> Ajouter une formation
                </button>
              </div>

              <div className="admin-items-list">
                {education.map(edu => (
                  <div className="admin-list-item" key={edu.id}>
                    <div className="admin-list-info">
                      <span className="admin-badge">{edu.period}</span>
                      <h4>{edu.title}</h4>
                      <p className="admin-sub"><i className={edu.icon}></i> {edu.institution}</p>
                    </div>
                    <div className="admin-card-actions">
                      <button
                        className="btn-icon"
                        onClick={() => setEditingEdu({
                          ...edu,
                          items: Array.isArray(edu.items) ? edu.items.join('\n') : edu.items
                        })}
                        title="Modifier"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button
                        className="btn-icon btn-icon-danger"
                        onClick={() => handleDeleteEducation(edu.id)}
                        title="Supprimer"
                      >
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: COMPÉTENCES */}
          {activeTab === 'skills' && (
            <div className="admin-section">
              <div className="admin-section-header">
                <div>
                  <h3>Gestion des Compétences</h3>
                  <p>Organisez vos langages, frameworks et outils par catégorie</p>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => setEditingSkill({
                    title: '',
                    icon: 'fas fa-layer-group',
                    skills: ''
                  })}
                >
                  <i className="fas fa-plus"></i> Ajouter une catégorie
                </button>
              </div>

              <div className="admin-items-grid">
                {skills.map(sk => (
                  <div className="admin-card" key={sk.id}>
                    <div className="admin-card-header">
                      <h4><i className={sk.icon}></i> {sk.title}</h4>
                      <div className="admin-card-actions">
                        <button
                          className="btn-icon"
                          onClick={() => setEditingSkill({
                            ...sk,
                            skills: Array.isArray(sk.skills) ? sk.skills.join(', ') : sk.skills
                          })}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          className="btn-icon btn-icon-danger"
                          onClick={() => handleDeleteSkill(sk.id)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    <div className="admin-tags">
                      {(Array.isArray(sk.skills) ? sk.skills : (sk.skills || '').split(',')).map((s, idx) => (
                        <span key={idx} className="admin-tag">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: EDIT PROJET */}
      {editingProject && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingProject.id ? 'Modifier le projet' : 'Ajouter un nouveau projet'}</h4>
              <button className="btn-icon" onClick={() => setEditingProject(null)}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleSaveProject} className="admin-form">
              <div className="form-group">
                <label>Titre du projet</label>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={e => setEditingProject({ ...editingProject, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Catégorie</label>
                  <input
                    type="text"
                    value={editingProject.category}
                    onChange={e => setEditingProject({ ...editingProject, category: e.target.value })}
                    placeholder="Application Web, Mobile, Backend, etc."
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Icône FontAwesome (ex: fas fa-rocket)</label>
                  <input
                    type="text"
                    value={editingProject.icon}
                    onChange={e => setEditingProject({ ...editingProject, icon: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows={3}
                  value={editingProject.description}
                  onChange={e => setEditingProject({ ...editingProject, description: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Technologies utilisées (séparées par des virgules)</label>
                <input
                  type="text"
                  value={editingProject.tech}
                  onChange={e => setEditingProject({ ...editingProject, tech: e.target.value })}
                  placeholder="React, Node.js, Express, MongoDB"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Lien Démonstration / Site Web (optionnel)</label>
                  <input
                    type="url"
                    value={editingProject.link}
                    onChange={e => setEditingProject({ ...editingProject, link: e.target.value })}
                    placeholder="https://taka-taka-voyage.vercel.app"
                  />
                </div>
                <div className="form-group">
                  <label>Lien GitHub (optionnel)</label>
                  <input
                    type="url"
                    value={editingProject.github}
                    onChange={e => setEditingProject({ ...editingProject, github: e.target.value })}
                    placeholder="https://github.com/Tara-BMLS/..."
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingProject(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary"><i className="fas fa-check"></i> Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT FORMATION */}
      {editingEdu && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingEdu.id ? 'Modifier la formation' : 'Ajouter une formation'}</h4>
              <button className="btn-icon" onClick={() => setEditingEdu(null)}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleSaveEducation} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Période / Année</label>
                  <input
                    type="text"
                    value={editingEdu.period}
                    onChange={e => setEditingEdu({ ...editingEdu, period: e.target.value })}
                    placeholder="2022 — 2027"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Titre de la formation</label>
                  <input
                    type="text"
                    value={editingEdu.title}
                    onChange={e => setEditingEdu({ ...editingEdu, title: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Établissement / Entreprise</label>
                <input
                  type="text"
                  value={editingEdu.institution}
                  onChange={e => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                  placeholder="Institut Supérieur de Technologie de Mamou"
                  required
                />
              </div>

              <div className="form-group">
                <label>Points clés appris (1 point par ligne)</label>
                <textarea
                  rows={4}
                  value={editingEdu.items}
                  onChange={e => setEditingEdu({ ...editingEdu, items: e.target.value })}
                  placeholder="Développement web et mobile&#10;Bases de données&#10;Génie logiciel"
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingEdu(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary"><i className="fas fa-check"></i> Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT COMPETENCE */}
      {editingSkill && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingSkill.id ? 'Modifier la catégorie' : 'Ajouter une catégorie'}</h4>
              <button className="btn-icon" onClick={() => setEditingSkill(null)}><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleSaveSkill} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nom de la catégorie</label>
                  <input
                    type="text"
                    value={editingSkill.title}
                    onChange={e => setEditingSkill({ ...editingSkill, title: e.target.value })}
                    placeholder="Frontend, Backend, Mobile, etc."
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Icône FontAwesome</label>
                  <input
                    type="text"
                    value={editingSkill.icon}
                    onChange={e => setEditingSkill({ ...editingSkill, icon: e.target.value })}
                    placeholder="fas fa-palette"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Liste des compétences (séparées par des virgules)</label>
                <input
                  type="text"
                  value={editingSkill.skills}
                  onChange={e => setEditingSkill({ ...editingSkill, skills: e.target.value })}
                  placeholder="HTML5, CSS3, JavaScript, React.js"
                  required
                />
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingSkill(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary"><i className="fas fa-check"></i> Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
