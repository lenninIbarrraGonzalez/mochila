import { combineReducers } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import organizationsReducer from './organizationsSlice'
import typesDocumentsReducer from './documentsSlice'

const rootReducer = combineReducers({
  user: userReducer,
  organizations: organizationsReducer,
  typesDocuments: typesDocumentsReducer

})

export default rootReducer
