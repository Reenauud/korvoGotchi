import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

export interface cleanState {
  value: boolean
}

const initialState: cleanState = {
  value: false
}

export const cleanStateSlice = createSlice({
  name: 'clean',
  initialState,
  reducers: {
    changeEatState: (state, action: PayloadAction<boolean>) => {
        console.log("action.payload", action.payload)
      state.value = action.payload
       },
  },
})

export const { changeEatState } = cleanStateSlice.actions

export default cleanStateSlice.reducer
