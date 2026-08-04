async function apiSave(resource, data) {
  const res = await fetch('/api/admin/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resource, data })
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.error || 'Échec de la sauvegarde')
  return json.data
}

function splitList(value) {
  return typeof value === 'string' ? value.split(',').map(v => v.trim()).filter(Boolean) : value
}

function splitLines(value) {
  return typeof value === 'string' ? value.split('\n').filter(Boolean) : value
}

export const dataService = {
  async fetchAll() {
    const res = await fetch('/api/data')
    if (!res.ok) throw new Error('Échec du chargement des données')
    return res.json()
  },

  // PROFILE
  saveProfile: (data) => apiSave('profile', data),

  // PROJECTS
  saveProjects: (list) => apiSave('projects', list),
  addProject: (project, current) => {
    const newProject = { ...project, id: Date.now(), tech: splitList(project.tech) }
    return apiSave('projects', [newProject, ...current])
  },
  updateProject: (id, updatedData, current) => {
    const updated = current.map(p => p.id === id ? { ...p, ...updatedData, tech: splitList(updatedData.tech) } : p)
    return apiSave('projects', updated)
  },
  deleteProject: (id, current) => apiSave('projects', current.filter(p => p.id !== id)),

  // EDUCATION
  saveEducation: (list) => apiSave('education', list),
  addEducation: (item, current) => {
    const newItem = { ...item, id: Date.now(), items: splitLines(item.items) }
    return apiSave('education', [newItem, ...current])
  },
  updateEducation: (id, updatedData, current) => {
    const updated = current.map(e => e.id === id ? { ...e, ...updatedData, items: splitLines(updatedData.items) } : e)
    return apiSave('education', updated)
  },
  deleteEducation: (id, current) => apiSave('education', current.filter(e => e.id !== id)),

  // SKILLS
  saveSkills: (list) => apiSave('skills', list),
  addSkillCategory: (category, current) => {
    const newCategory = { ...category, id: Date.now(), skills: splitList(category.skills) }
    return apiSave('skills', [...current, newCategory])
  },
  updateSkillCategory: (id, updatedData, current) => {
    const updated = current.map(s => s.id === id ? { ...s, ...updatedData, skills: splitList(updatedData.skills) } : s)
    return apiSave('skills', updated)
  },
  deleteSkillCategory: (id, current) => apiSave('skills', current.filter(s => s.id !== id)),

  // RESET
  async resetAll() {
    const res = await fetch('/api/admin/reset', { method: 'POST' })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(json.error || 'Échec de la réinitialisation')
    return json.data
  }
}
