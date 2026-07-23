import { useState } from 'react'

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simple secure access code (default: tara2026 or admin)
    if (password === 'tara2026' || password === 'admin' || password === '1234') {
      sessionStorage.setItem('tara_admin_auth', 'true')
      onLogin()
    } else {
      setError('Mot de passe incorrect. Essayez "tara2026"')
    }
  }

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-icon">
            <i className="fas fa-user-shield"></i>
          </div>
          <h2>Espace Administration</h2>
          <p>Connectez-vous pour gérer le contenu de votre portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="admin-pass">Mot de passe de gestion</label>
            <input
              type="password"
              id="admin-pass"
              placeholder="Entrez le mot de passe (défaut: tara2026)"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              required
              autoFocus
            />
          </div>

          {error && <div className="admin-error-badge"><i className="fas fa-exclamation-circle"></i> {error}</div>}

          <button type="submit" className="btn btn-primary btn-block">
            <i className="fas fa-lock-open"></i> Accéder au panneau d'administration
          </button>
        </form>

        <div className="admin-login-footer">
          <a href="/"><i className="fas fa-arrow-left"></i> Retour au portfolio public</a>
        </div>
      </div>
    </div>
  )
}
