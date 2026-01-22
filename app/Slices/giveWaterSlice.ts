import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

export interface giveWaterState {
  value: boolean
}

const initialState: giveWaterState = {
  value: false
}

export const giveWaterSlice = createSlice({
  name: 'drink',
  initialState,
  reducers: {
    changeDrinkState: (state, action: PayloadAction<boolean>) => {
        console.log("action.payload", action.payload)
      state.value = action.payload
       },
  },
})

export const { changeDrinkState } = giveWaterSlice.actions

export default giveWaterSlice.reducer
