import initialProfile from '../data/profile.json'
import initialProjects from '../data/projects.json'
import initialEducation from '../data/education.json'
import initialSkills from '../data/skills.json'
import initialExperience from '../data/experience.json'

const KEYS = {
  PROFILE: 'tara_portfolio_profile',
  PROJECTS: 'tara_portfolio_projects',
  EDUCATION: 'tara_portfolio_education',
  SKILLS: 'tara_portfolio_skills',
  EXPERIENCE: 'tara_portfolio_experience'
}

// Helpers to get & save
const getStorageItem = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch (e) {
    console.error('Error reading localStorage', e)
    return fallback
  }
}

const setStorageItem = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    window.dispatchEvent(new Event('portfolio_data_updated'))
  } catch (e) {
    console.error('Error writing localStorage', e)
  }
}

export const dataService = {
  // PROFILE
  getProfile: () => getStorageItem(KEYS.PROFILE, initialProfile),
  saveProfile: (data) => setStorageItem(KEYS.PROFILE, data),

  // PROJECTS
  getProjects: () => getStorageItem(KEYS.PROJECTS, initialProjects),
  saveProjects: (projects) => setStorageItem(KEYS.PROJECTS, projects),
  addProject: (project) => {
    const current = getStorageItem(KEYS.PROJECTS, initialProjects)
    const newProject = {
      ...project,
      id: Date.now(),
      tech: typeof project.tech === 'string' ? project.tech.split(',').map(t => t.trim()) : project.tech
    }
    const updated = [newProject, ...current]
    setStorageItem(KEYS.PROJECTS, updated)
    return updated
  },
  updateProject: (id, updatedData) => {
    const current = getStorageItem(KEYS.PROJECTS, initialProjects)
    const updated = current.map(p => {
      if (p.id === id) {
        return {
          ...p,
          ...updatedData,
          tech: typeof updatedData.tech === 'string' ? updatedData.tech.split(',').map(t => t.trim()) : updatedData.tech
        }
      }
      return p
    })
    setStorageItem(KEYS.PROJECTS, updated)
    return updated
  },
  deleteProject: (id) => {
    const current = getStorageItem(KEYS.PROJECTS, initialProjects)
    const updated = current.filter(p => p.id !== id)
    setStorageItem(KEYS.PROJECTS, updated)
    return updated
  },

  // EDUCATION
  getEducation: () => getStorageItem(KEYS.EDUCATION, initialEducation),
  saveEducation: (list) => setStorageItem(KEYS.EDUCATION, list),
  addEducation: (item) => {
    const current = getStorageItem(KEYS.EDUCATION, initialEducation)
    const newItem = {
      ...item,
      id: Date.now(),
      items: typeof item.items === 'string' ? item.items.split('\n').filter(Boolean) : item.items
    }
    const updated = [newItem, ...current]
    setStorageItem(KEYS.EDUCATION, updated)
    return updated
  },
  updateEducation: (id, updatedData) => {
    const current = getStorageItem(KEYS.EDUCATION, initialEducation)
    const updated = current.map(e => {
      if (e.id === id) {
        return {
          ...e,
          ...updatedData,
          items: typeof updatedData.items === 'string' ? updatedData.items.split('\n').filter(Boolean) : updatedData.items
        }
      }
      return e
    })
    setStorageItem(KEYS.EDUCATION, updated)
    return updated
  },
  deleteEducation: (id) => {
    const current = getStorageItem(KEYS.EDUCATION, initialEducation)
    const updated = current.filter(e => e.id !== id)
    setStorageItem(KEYS.EDUCATION, updated)
    return updated
  },

  // SKILLS
  getSkills: () => getStorageItem(KEYS.SKILLS, initialSkills),
  saveSkills: (skills) => setStorageItem(KEYS.SKILLS, skills),
  addSkillCategory: (category) => {
    const current = getStorageItem(KEYS.SKILLS, initialSkills)
    const newCategory = {
      ...category,
      id: Date.now(),
      skills: typeof category.skills === 'string' ? category.skills.split(',').map(s => s.trim()) : category.skills
    }
    const updated = [...current, newCategory]
    setStorageItem(KEYS.SKILLS, updated)
    return updated
  },
  updateSkillCategory: (id, updatedData) => {
    const current = getStorageItem(KEYS.SKILLS, initialSkills)
    const updated = current.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ...updatedData,
          skills: typeof updatedData.skills === 'string' ? updatedData.skills.split(',').map(sk => sk.trim()) : updatedData.skills
        }
      }
      return s
    })
    setStorageItem(KEYS.SKILLS, updated)
    return updated
  },
  deleteSkillCategory: (id) => {
    const current = getStorageItem(KEYS.SKILLS, initialSkills)
    const updated = current.filter(s => s.id !== id)
    setStorageItem(KEYS.SKILLS, updated)
    return updated
  },

  // RESET
  resetAll: () => {
    localStorage.removeItem(KEYS.PROFILE)
    localStorage.removeItem(KEYS.PROJECTS)
    localStorage.removeItem(KEYS.EDUCATION)
    localStorage.removeItem(KEYS.SKILLS)
    localStorage.removeItem(KEYS.EXPERIENCE)
    window.dispatchEvent(new Event('portfolio_data_updated'))
  }
}
