import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Mock login: accepts animesh@example.com / Animesh123
export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  await new Promise(r => setTimeout(r, 500))
  if (email === 'animesh@example.com' && password === 'Animesh123') {
    return { id: 1, name: 'Animesh', email, role: 'admin' }
  }
  return rejectWithValue('Invalid credentials')
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.isAuthenticated = false
      state.user = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Login failed'
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
