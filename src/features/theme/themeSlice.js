import { createSlice } from '@reduxjs/toolkit'

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    darkMode: false,
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
  },
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode
    },
    setDarkMode(state, action) {
      state.darkMode = action.payload
    },
    setNotifications(state, action) {
      state.notifications = { ...state.notifications, ...action.payload }
    }
  }
})

export const { toggleDarkMode, setDarkMode, setNotifications } = themeSlice.actions
export default themeSlice.reducer
