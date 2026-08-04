import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { dataService } from '../services/dataService'

const PortfolioDataContext = createContext(null)

export function PortfolioDataProvider({ children }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    try {
      const fresh = await dataService.fetchAll()
      setData(fresh)
      setError(null)
    } catch (err) {
      setError(err)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  if (error) {
    return (
      <div className="loader">
        <div className="loader-content">
          <p className="loader-text">Impossible de charger le portfolio. Réessayez plus tard.</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="loader">
        <div className="loader-content">
          <div className="loader-spinner"></div>
          <p className="loader-text">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <PortfolioDataContext.Provider value={{ ...data, refresh }}>
      {children}
    </PortfolioDataContext.Provider>
  )
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioDataContext)
  if (!ctx) throw new Error('usePortfolioData must be used within PortfolioDataProvider')
  return ctx
}
