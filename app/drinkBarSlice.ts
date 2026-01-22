import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'
import Animation from './Animation'

export interface DrinkbarState {
  value: [{ "drinkBar": number }, { "eatBar": number }, {"happyBar" : number}]
}

const initialState: DrinkbarState = {
  value: [{ "drinkBar": 1 }, { "eatBar": 1 }, {"happyBar": 1}]
}

export const drinkBarSlice = createSlice({
  name: 'drinkBar',
  initialState,
  reducers: {
    drinkIncrement: (state) => {
      state.value[0].drinkBar += 0.1


    },
    drinkDecrement: (state) => {
      state.value[0].drinkBar -= 0.1
      if (state.value[0].drinkBar <= 0.5) {
        Animation("sad")
      }
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value[0].drinkBar += action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { drinkIncrement, drinkDecrement, incrementByAmount } = drinkBarSlice.actions

export default drinkBarSlice.reducer
