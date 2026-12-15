import { createSlice, current } from "@reduxjs/toolkit"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const slots = ["breakfast", "lunch", "dinner"]

const emptyPlan = {}
days.forEach(day => {
  emptyPlan[day] = { breakfast: null, lunch: null, dinner: null }
})

const planSlice = createSlice({
  name: "plan",
  initialState: { present: emptyPlan, past: [], future: [] },
  reducers: {
    addToPlan: (state, action) => {
      const { day, slot, meal } = action.payload
      state.past.push(current(state.present))
      state.future = []
      state.present[day][slot] = meal
    },
    removeFromPlan: (state, action) => {
      const { day, slot } = action.payload
      state.past.push(current(state.present))
      state.future = []
      state.present[day][slot] = null
    },
    undo: (state) => {
      if (state.past.length > 0) {
        state.future.push(current(state.present))
        state.present = state.past.pop()
      }
    },
    redo: (state) => {
      if (state.future.length > 0) {
        state.past.push(current(state.present))
        state.present = state.future.pop()
      }
    }
  }
})

export const { addToPlan, removeFromPlan, undo, redo } = planSlice.actions
export { days, slots }
export default planSlice.reducer