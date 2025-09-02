import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import themeReducer from '../features/theme/themeSlice'
import usersReducer from '../features/users/usersSlice'

const SESSION_KEY = 'app/auth'
const LOCAL_SETTINGS_KEY = 'app/settings'

function loadSessionAuth() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    return { auth: parsed }
  } catch {
    return undefined
  }
}
function saveSessionAuth(state) {
  try {
    const { auth } = state
    const safe = {
      isAuthenticated: auth.isAuthenticated,
      user: auth.user ? { id: auth.user.id, name: auth.user.name, email: auth.user.email, role: auth.user.role } : null,
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safe))
  } catch {}
}

function loadLocalSettings() {
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    return { theme: parsed }
  } catch {
    return undefined
  }
}
function saveLocalSettings(state) {
  try {
    const { theme } = state
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(theme))
  } catch {}
}

const preloadedState = {
  ...(loadSessionAuth() || {}),
  ...(loadLocalSettings() || {}),
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    users: usersReducer,
  },
  preloadedState,
})

store.subscribe(() => {
  const state = store.getState()
  saveSessionAuth(state)
  saveLocalSettings(state)
})

export default store
