import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Flame, Mail, Lock, ArrowRight, ShieldCheck, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { user, login, logout, seededUsers } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const validate = () => {
    const next = {}
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setAuthError('')
    if (!validate()) return
    const res = login(email, password)
    if (!res.ok) {
      setAuthError(res.error)
      return
    }
    navigate(res.user.role === 'admin' ? '/admin' : '/menu')
  }

  const handleQuickDemo = (demoUser) => {
    setAuthError('')
    const res = login(demoUser.email, demoUser.password)
    if (res.ok) {
      navigate(res.user.role === 'admin' ? '/admin' : '/menu')
    }
  }

  if (user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[var(--accent)]/15 border border-[var(--accent)] flex items-center justify-center mx-auto">
            <User size={26} className="text-[var(--accent-light)]" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-[var(--fg)]">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-[var(--muted)] mt-1">{user.email}</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              to={user.role === 'admin' ? '/admin' : '/menu'}
              className="w-full py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors"
            >
              {user.role === 'admin' ? 'Go to Admin Dashboard' : 'Explore Menu'}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="w-full py-3 rounded-full border border-[var(--border)] text-sm font-medium text-[var(--fg)] hover:border-[var(--danger)] hover:text-[var(--danger)] transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-[var(--shadow-md)] space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent)] flex items-center justify-center mx-auto mb-3">
            <Flame size={24} className="text-[var(--accent-contrast)]" aria-hidden="true" />
          </div>
          <h1 className="font-display font-bold text-3xl text-[var(--fg)]">
            Sign In
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Access faster checkout, saved orders, and kitchen admin tools.
          </p>
        </div>

        {authError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/40 text-xs text-[var(--danger)]"
          >
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-err' : undefined}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            {errors.email && (
              <p id="login-email-err" role="alert" className="text-xs text-[var(--danger)] mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-pass-err' : undefined}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--fg)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            {errors.password && (
              <p id="login-pass-err" role="alert" className="text-xs text-[var(--danger)] mt-1">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            <span>Sign In</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="pt-4 border-t border-[var(--border)] space-y-2.5">
          <p className="text-xs font-medium text-[var(--muted)] text-center">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {seededUsers.map((demo) => (
              <button
                key={demo.id}
                type="button"
                onClick={() => handleQuickDemo(demo)}
                className="px-3 py-2 rounded-xl bg-[var(--bg-warm)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-medium text-[var(--fg)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {demo.role === 'admin' ? (
                  <ShieldCheck size={14} className="text-[var(--accent-light)]" aria-hidden="true" />
                ) : (
                  <User size={14} className="text-[var(--accent-light)]" aria-hidden="true" />
                )}
                <span>{demo.role === 'admin' ? 'Demo Admin' : 'Demo Customer'}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-[var(--muted)]">
          New to Food Genie?{' '}
          <Link to="/register" className="font-semibold text-[var(--accent-light)] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
