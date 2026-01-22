import { configureStore } from '@reduxjs/toolkit'
import cleanStateSliceReducer from './Slices/cleanSlice'
import giveEatSliceReducer from './Slices/giveEatSlice'
import giveWaterSliceReducer from './Slices/giveWaterSlice'
import petStateSliceReducer from './Slices/petStateSlice'

const Store = configureStore({
  reducer: {
    state: petStateSliceReducer,
    drink: giveWaterSliceReducer,
    eat : giveEatSliceReducer,
    clean : cleanStateSliceReducer
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof Store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof Store.dispatch

export default Store

