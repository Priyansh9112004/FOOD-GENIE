/* FOOD GENIE Auth Context
 * Demo authentication with localStorage persistence for Login & Register
 */

import { createContext, useContext, useState, useCallback } from 'react'
import { STORAGE_KEYS } from '../services/api'

const AuthContext = createContext(null)

const SEEDED_USERS = [
  {
    id: 'demo-user',
    name: 'Rohan Kapoor',
    email: 'rohan@foodgenie.demo',
    phone: '+91 98112 34098',
    password: 'password123',
    role: 'customer',
  },
  {
    id: 'demo-admin',
    name: 'Chef Kabir (Admin)',
    email: 'admin@foodgenie.demo',
    phone: '+91 98200 11223',
    password: 'admin123',
    role: 'admin',
  },
]

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS)
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEEDED_USERS))
      return SEEDED_USERS
    }
    return JSON.parse(raw)
  } catch {
    return SEEDED_USERS
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession)

  const login = useCallback((email, password) => {
    const users = loadUsers()
    const match = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!match) {
      return { ok: false, error: 'Invalid email or password. Try the demo credentials below.' }
    }
    const safeUser = { id: match.id, name: match.name, email: match.email, phone: match.phone, role: match.role }
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUser))
    setUser(safeUser)
    return { ok: true, user: safeUser }
  }, [])

  const register = useCallback(({ name, email, phone, password }) => {
    const users = loadUsers()
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password,
      role: 'customer',
    }
    const nextUsers = [...users, newUser]
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(nextUsers))
    const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: newUser.role }
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUser))
    setUser(safeUser)
    return { ok: true, user: safeUser }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.SESSION)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, seededUsers: SEEDED_USERS }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
