import { createSlice } from "@reduxjs/toolkit"

const budgetSlice = createSlice({
  name: "budget",
  initialState: { weekly: 1000 },
  reducers: {
    setBudget: (state, action) => {
      state.weekly = Number(action.payload)
    }
  }
})

export const { setBudget } = budgetSlice.actions
export default budgetSlice.reducer