import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

export interface giveEatState {
  value: boolean
}

const initialState: giveEatState = {
  value: false
}

export const giveEatSlice = createSlice({
  name: 'eat',
  initialState,
  reducers: {
    changeEatState: (state, action: PayloadAction<boolean>) => {
        console.log("action.payload", action.payload)
      state.value = action.payload
       },
  },
})

export const { changeEatState } = giveEatSlice.actions

export default giveEatSlice.reducer
