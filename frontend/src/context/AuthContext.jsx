import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import api, { TOKEN_KEY } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY))

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return
    api.get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const onLogout = () => setUser(null)
    window.addEventListener('mmi:logout', onLogout)
    return () => window.removeEventListener('mmi:logout', onLogout)
  }, [])

  const startSession = useCallback(({ user, token }) => {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(user)
    return user
  }, [])

  const login = useCallback(async (credentials) => {
    const res = await api.post('/auth/login', credentials)
    return startSession(res.data)
  }, [startSession])

  const register = useCallback(async (payload) => {
    const res = await api.post('/auth/register', payload)
    return startSession(res.data)
  }, [startSession])

  const logout = useCallback(async () => {
    try { await api.post('/auth/logout') } catch { /* token may already be invalid */ }
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, setUser, loading, login, register, logout, isAdmin: user?.role === 'admin' }),
    [user, loading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}

export function homeFor(user) {
  return user?.role === 'admin' ? '/admin' : '/dashboard'
}
