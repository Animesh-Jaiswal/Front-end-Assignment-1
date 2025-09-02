import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'

const API = 'https://jsonplaceholder.typicode.com/users'

export const fetchUsers = createAsyncThunk('users/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch(API)
    if (!res.ok) throw new Error('Network error')
    const data = await res.json()
    // Give each user a stable id property (JSONPlaceholder has id already)
    return data
  } catch (e) {
    return rejectWithValue(e.message || 'Failed to fetch users')
  }
})

export const updateUser = createAsyncThunk('users/update', async (user, { rejectWithValue }) => {
  try {
    // Mock remote update (JSONPlaceholder accepts but won't persist)
    const res = await fetch(`${API}/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    })
    if (!res.ok) throw new Error('Update failed')
    const data = await res.json()
    return data
  } catch (e) {
    return rejectWithValue(e.message || 'Update failed')
  }
})

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    search: '',
    filterCompany: 'all',
    page: 1,
    pageSize: 5,
    toast: null,
  },
  reducers: {
    setSearch(state, action) { state.search = action.payload; state.page = 1 },
    setFilterCompany(state, action) { state.filterCompany = action.payload; state.page = 1 },
    setPage(state, action) { state.page = action.payload },
    setPageSize(state, action) { state.pageSize = action.payload; state.page = 1 },
    clearToast(state) { state.toast = null }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Error fetching users'
        state.toast = { id: nanoid(), type: 'error', message: state.error }
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.items.findIndex(u => u.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
        state.toast = { id: nanoid(), type: 'success', message: 'User updated' }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.toast = { id: nanoid(), type: 'error', message: action.payload || 'Update failed' }
      })
  }
})

export const { setSearch, setFilterCompany, setPage, setPageSize, clearToast } = usersSlice.actions
export default usersSlice.reducer
