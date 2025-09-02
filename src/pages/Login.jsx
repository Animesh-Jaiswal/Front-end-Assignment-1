import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../features/auth/authSlice'
import { Navigate, useLocation } from 'react-router-dom'

export default function Login() {
  const dispatch = useDispatch()
  const { status, error, isAuthenticated } = useSelector(s => s.auth)
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [email, setEmail] = useState('animesh@example.com')
  const [password, setPassword] = useState('Animesh123')

  if (isAuthenticated) return <Navigate to={from} replace />

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(login({ email, password }))
  }

  return (
    <div className="h-full flex items-center justify-center">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="label">Email</label>
            <input className="input" onChange={e => setEmail(e.target.value)} type="email" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" onChange={e => setPassword(e.target.value)} type="password" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn btn-primary w-full" disabled={status==='loading'}>
            {status==='loading' ? 'Signing in...' : 'Sign in'}
          </button>
          <p className="text-xs text-gray-500">Use <b>animesh@example.com</b> / <b>Animesh123</b></p>
        </form>
      </div>
    </div>
  )
}
