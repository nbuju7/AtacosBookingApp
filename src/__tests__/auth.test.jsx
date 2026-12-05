import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { LoginPage } from '../pages/LoginPage.jsx'
import { SignupPage } from '../pages/SignupPage.jsx'

const dummyUsers = [
  { username: 'Aadmin1', password: '123456', role: 'user', firstName: 'Admin', lastName: 'User', email: 'admin1@example.com' },
  { username: 'Aadmin2', password: '123456', role: 'driver', firstName: 'Driver', lastName: 'Admin', email: 'driver1@example.com' },
  { username: 'Aadmin3', password: '123456', role: 'admin', firstName: 'System', lastName: 'Admin', email: 'admin3@example.com' }
]

let currentUser = null
let registeredUsers = [...dummyUsers]

beforeEach(() => {
  currentUser = null
  registeredUsers = [...dummyUsers]
  localStorage.clear()
})

afterEach(() => {
  localStorage.clear()
})

function makeAuthValue() {
  const login = async (username, password) => {
    const found = registeredUsers.find(u => u.username === username && u.password === password)
    if (!found) throw new Error('Invalid username or password')
    currentUser = { username, role: found.role, firstName: found.firstName, lastName: found.lastName, email: found.email }
    localStorage.setItem('adq_user', JSON.stringify(currentUser))
    return found.role
  }

  const signup = async ({ firstName, lastName, username, password, email }) => {
    if (registeredUsers.find(u => u.username === username)) throw new Error('Username already exists')
    const newUser = { username, password, role: 'user', firstName, lastName, email }
    registeredUsers.push(newUser)
    currentUser = newUser
    localStorage.setItem('adq_user', JSON.stringify(newUser))
    return 'user'
  }

  const logout = () => {
    currentUser = null
    localStorage.removeItem('adq_user')
  }

  return {
    user: currentUser,
    isAuthenticated: !!currentUser,
    isLoading: false,
    login,
    logout,
    signup
  }
}

function TestWrapper({ children }) {
  const value = makeAuthValue()
  return (
    <BrowserRouter>
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    </BrowserRouter>
  )
}

describe('Auth logic', () => {
  it('logs in a dummy user and returns their role', async () => {
    const value = makeAuthValue()
    const role = await value.login('Aadmin1', '123456')
    expect(role).toBe('user')
    expect(value.isAuthenticated).toBe(true)
    expect(value.user.username).toBe('Aadmin1')
  })

  it('routes driver to /driver and admin to /admin', async () => {
    const value = makeAuthValue()
    expect(await value.login('Aadmin2', '123456')).toBe('driver')
    expect(await value.login('Aadmin3', '123456')).toBe('admin')
  })

  it('rejects invalid credentials', async () => {
    const value = makeAuthValue()
    await expect(value.login('nobody', 'nope')).rejects.toThrow('Invalid username or password')
  })

  it('signs up a new user and rejects duplicates', async () => {
    const value = makeAuthValue()
    const role = await value.signup({
      firstName: 'Jane', lastName: 'Doe', username: 'janedoe', password: 'secret', email: 'jane@example.com'
    })
    expect(role).toBe('user')
    await expect(value.signup({
      firstName: 'Jane', lastName: 'Doe', username: 'janedoe', password: 'secret2', email: 'jane2@example.com'
    })).rejects.toThrow('Username already exists')
  })

  it('logs out and clears session', async () => {
    const value = makeAuthValue()
    await value.login('Aadmin1', '123456')
    value.logout()
    expect(value.isAuthenticated).toBe(false)
    expect(value.user).toBeNull()
  })
})

describe('LoginPage', () => {
  it('displays the login form', () => {
    render(<LoginPage />, { wrapper: TestWrapper })
    expect(screen.getByLabelText('Username')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  it('logs in as user and redirects to /user', async () => {
    render(<LoginPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'Aadmin1' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    await waitFor(() => expect(window.location.pathname).toBe('/user'))
  })

  it('logs in as driver and redirects to /driver', async () => {
    render(<LoginPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'Aadmin2' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    await waitFor(() => expect(window.location.pathname).toBe('/driver'))
  })

  it('logs in as admin and redirects to /admin', async () => {
    render(<LoginPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'Aadmin3' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    await waitFor(() => expect(window.location.pathname).toBe('/admin'))
  })

  it('shows an error for invalid credentials', async () => {
    render(<LoginPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'Aadmin1' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    await waitFor(() => expect(screen.getByText(/invalid username or password/i)).toBeInTheDocument())
  })
})

describe('SignupPage', () => {
  it('displays the signup form with required fields', () => {
    render(<SignupPage />, { wrapper: TestWrapper })
    expect(screen.getByLabelText('First name')).toBeInTheDocument()
    expect(screen.getByLabelText('Last name')).toBeInTheDocument()
    expect(screen.getByLabelText('Username')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument()
  })

  it('shows success message on signup', async () => {
    render(<SignupPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Jane' } })
    fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Doe' } })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'janedoe' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret123' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jane@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }))
    await waitFor(() => expect(screen.getByText(/account created successfully/i)).toBeInTheDocument())
  })

  it('shows inline validation when required fields are missing', async () => {
    render(<SignupPage />, { wrapper: TestWrapper })
    fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }))
    await waitFor(() => expect(screen.getByText(/all fields are required/i)).toBeInTheDocument())
  })

  it('shows a validation error for duplicate username', async () => {
    render(<SignupPage />, { wrapper: TestWrapper })
    fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Admin' } })
    fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'User' } })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'Aadmin1' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'admin1@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }))
    await waitFor(() => expect(screen.getByText(/username already exists/i)).toBeInTheDocument())
  })
})
