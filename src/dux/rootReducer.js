import { combineReducers } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import organizationsReducer from './organizationsSlice'
import projectsReducer from './projectsSlice'
import registerUsersReducer from './registerUsersSlice'

const rootReducer = combineReducers({
  user: userReducer,
  organizations: organizationsReducer,
  projects: projectsReducer,
  registerUsers: registerUsersReducer
})

export default rootReducer
