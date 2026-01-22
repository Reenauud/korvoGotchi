import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'
import PET_STATE from '../petState'

export interface petState {
  value: string
}

const initialState: petState = {
  value: PET_STATE.HAPPY
}

export const petStateSlice = createSlice({
  name: 'state',
  initialState,
  reducers: {
    changePetState: (state, action: PayloadAction<string>) => {
        console.log("action.payload", action.payload)
      state.value = action.payload
       },
  },
})

export const { changePetState } = petStateSlice.actions

export default petStateSlice.reducer
