import { createSlice } from "@reduxjs/toolkit"

const goalsSlice = createSlice({
  name: "goals",
  initialState: { diet: "", calorieTarget: 2000 },
  reducers: {
    setDiet: (state, action) => {
      state.diet = action.payload
    },
    setCalorieTarget: (state, action) => {
      state.calorieTarget = Number(action.payload)
    }
  }
})

export const { setDiet, setCalorieTarget } = goalsSlice.actions
export default goalsSlice.reducer