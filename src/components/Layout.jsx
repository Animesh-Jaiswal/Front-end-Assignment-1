import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import { toggleDarkMode } from '../features/theme/themeSlice'
import { Sun, Moon } from './icons'

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const dark = useSelector(s => s.theme.darkMode)
  const user = useSelector(s => s.auth.user)

  // Apply dark class on root html
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="p-4 text-xl font-bold dark:text-white">My Admin</div>
        <nav className="flex-1 p-2 space-y-1">
          <NavItem to="/">Dashboard</NavItem>
          <NavItem to="/users">Users</NavItem>
          <NavItem to="/settings">Settings</NavItem>
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500">
          {user ? <>Signed in as <span className="font-medium text-gray-700 dark:text-gray-200">{user.name}</span></> : '—'}
        </div>
      </aside>
      
      {/* Sidebar for mobile */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>

          {/* Sidebar content */}
          <aside className="relative w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xl font-bold dark:text-white">My Admin</div>
              <button className="btn" onClick={() => setIsMenuOpen(false)}>✕</button>
            </div>
            <nav className="space-y-2">
              <NavItem to="/" onClick={() => setIsMenuOpen(false)}>Dashboard</NavItem>
              <NavItem to="/users" onClick={() => setIsMenuOpen(false)}>Users</NavItem>
              <NavItem to="/settings" onClick={() => setIsMenuOpen(false)}>Settings</NavItem>
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500">
              {user ? <>Signed in as <span className="font-medium text-gray-700 dark:text-gray-200">{user.name}</span></> : '—'}
            </div>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 dark:text-white">
          <div className="md:hidden">
            <button className="btn" onClick={() => setIsMenuOpen(true)}>
              ☰
            </button>
          </div>
          <Link to="/" className="font-semibold">Assignment Project</Link>
          <div className="flex items-center gap-2">
            <button className="btn" onClick={() => dispatch(toggleDarkMode())} aria-label="Toggle theme">
              {dark ? <Sun /> : <Moon />}
            </button>
            <button className="btn" onClick={() => { dispatch(logout()); navigate('/login') }}>Logout</button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-950">
          <div className="container-app">{children}</div>
        </main>
      </div>
    </div>
  )
}

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        'block px-3 py-2 rounded-xl ' +
        (isActive
          ? 'bg-blue-600 text-white'
          : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800')
      }
      end
    >
      {children}
    </NavLink>
  )
}
