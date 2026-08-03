import { useState } from 'react'

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok && data.success) {
        onLogin()
      } else if (res.status === 429) {
        setError(data.error || 'Trop de tentatives. Réessayez plus tard.')
      } else {
        setError(data.error || 'Mot de passe incorrect.')
      }
    } catch (err) {
      setError('Impossible de contacter le serveur. Réessayez.')
    } finally {
      setLoading(false)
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
              placeholder="Entrez le mot de passe"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              required
              autoFocus
              disabled={loading}
            />
          </div>

          {error && <div className="admin-error-badge"><i className="fas fa-exclamation-circle"></i> {error}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? (
              <><i className="fas fa-spinner fa-spin"></i> Vérification...</>
            ) : (
              <><i className="fas fa-lock-open"></i> Accéder au panneau d'administration</>
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <a href="/"><i className="fas fa-arrow-left"></i> Retour au portfolio public</a>
        </div>
      </div>
    </div>
  )
}
