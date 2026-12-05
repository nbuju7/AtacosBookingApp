import { createContext, useContext, useState, useEffect } from 'react'

const USERS_FILE = new URL('../data/users.txt', import.meta.url).href

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true
}

export const AuthContext = createContext(initialState)

export function AuthProvider({ children }) {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    loadSession()
  }, [])

  function loadSession() {
    try {
      const raw = localStorage.getItem('adq_user')
      if (raw) {
        const user = JSON.parse(raw)
        setState({ user, isAuthenticated: true, isLoading: false })
        return
      }
    } catch (e) {
      // ignore malformed session
    }
    setState({ ...state, isLoading: false })
  }

  async function readUsers() {
    const stored = localStorage.getItem('adq_users')
    let users = []
    try {
      const response = await fetch(USERS_FILE)
      const text = await response.text()
      users = text
        .trim()
        .split('\n')
        .filter(line => line.length > 0)
        .map(line => {
          const [username, password, role, firstName, lastName, email] = line.split(',')
          return { username, password, role, firstName, lastName, email }
        })
    } catch (e) {
      // users.txt may not be available in tests
    }
    if (stored) {
      try {
        users = [...users, ...JSON.parse(stored)]
      } catch (e) {
        // ignore
      }
    }
    return users
  }

  async function login(username, password) {
    const users = await readUsers()
    const user = users.find(u => u.username === username && u.password === password)
    if (!user) {
      throw new Error('Invalid username or password')
    }
    const session = { username, role: user.role, firstName: user.firstName, lastName: user.lastName, email: user.email }
    localStorage.setItem('adq_user', JSON.stringify(session))
    setState({ user: session, isAuthenticated: true, isLoading: false })
    return user.role
  }

  async function signup({ firstName, lastName, username, password, email }) {
    const users = await readUsers()
    if (users.find(u => u.username === username)) {
      throw new Error('Username already exists')
    }
    const role = 'user'
    const newUser = { username, password, role, firstName, lastName, email }
    const allUsers = [...users, newUser]
    localStorage.setItem('adq_users', JSON.stringify(allUsers))
    localStorage.setItem(`adq_user_${username}`, JSON.stringify(newUser))
    return role
  }

  function logout() {
    localStorage.removeItem('adq_user')
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }

  const value = {
    ...state,
    login,
    logout,
    signup
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
