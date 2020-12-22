import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
  current: null,
  isLoading: false
}

export const fetchRegisterUsers = createAsyncThunk('registerUsers/fetchAll', async () => {
  const response = await fetch('/api/registerUsers')
  return await response.json()
})

export const fetchRegisterUserById = createAsyncThunk('registerUsers/fetchById', async (id) => {
  const response = await fetch(`/api/registerUsers/${id}`)
  return await response.json()
})

export const createRegisterUser = createAsyncThunk('registerUsers/create', async (data) => {
  const response = await fetch('/api/registerUsers', {
    method: 'POST',
    body: JSON.stringify(data)
  })

  return await response.json()
})

export const updateRegisterUser = createAsyncThunk('registerUsers/update', async ({ id, data }) => {
  const response = await fetch(`/api/registerUsers/${id}`, {
    method: 'POST',
    body: JSON.stringify(data)
  })

  return await response.json()
})

const registerUsersSlice = createSlice({
  name: 'registerUsersSlice',
  initialState,
  extraReducers: {
    [fetchRegisterUsers.pending]: (state, action) => {
      state.isLoading = true
    },
    [fetchRegisterUsers.fulfilled]: (state, action) => {
      state.data = action.payload
      state.isLoading = false
    },
    [fetchRegisterUserById.pending]: (state, action) => {
      state.isLoading = true
    },
    [fetchRegisterUserById.fulfilled]: (state, action) => {
      state.current = action.payload
      state.isLoading = false
    },
    [createRegisterUser.pending]: (state, action) => {
      state.isLoading = true
    },
    [createRegisterUser.fulfilled]: (state, action) => {
      state.data.push(action.payload)
      state.isLoading = false
    },
    [updateRegisterUser.pending]: (state, action) => {
      state.isLoading = true
    },
    [updateRegisterUser.fulfilled]: (state, action) => {
      const { id, ...rest } = action.payload
      const index = state.data.findIndex((registerUser) => registerUser.id === id)

      if (index >= 0) {
        state.data[index] = { id, ...rest }
      }

      state.isLoading = false
    }
  }
})

export default registerUsersSlice.reducer
