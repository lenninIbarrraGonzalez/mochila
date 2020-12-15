import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
  current: null,
  isLoading: false
}

export const fecthTypesDocuments = createAsyncThunk('typesDocuments/fetchAll', async () => {
  const response = await fetch('/api/typesDocuments')
  return await response.json()
})

const documentsSlice = createSlice({
  name: 'typesDocuments',
  initialState,
  extraReducers: {
    [fecthTypesDocuments.pending]: (state, action) => {
      state.isLoading = true
    },
    [fecthTypesDocuments.fulfilled]: (state, action) => {
      state.data = action.payload
      state.isLoading = false
    }

  }
})

export default documentsSlice.reducer
