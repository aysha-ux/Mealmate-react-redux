import { createAsyncThunk, createSlice, current } from "@reduxjs/toolkit"
import axios from "axios"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const slots = ["breakfast", "lunch", "dinner"]

const emptyPlan = {}
days.forEach(day => {
  emptyPlan[day] = { breakfast: null, lunch: null, dinner: null }
})

export const generateWeek = createAsyncThunk(
  "plan/generateWeek",
  async (_, { getState }) => {
    const plan = getState().planReducer.present
    const diet = getState().goalsReducer.diet
    const empty = []
    days.forEach(day => {
      slots.forEach(slot => {
        if (!plan[day][slot]) empty.push({ day, slot })
      })
    })

    let requests
    if (diet) {
      const list = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${diet}`)
      const meals = list.data.meals
      requests = empty.map(() => {
        const pick = meals[Math.floor(Math.random() * meals.length)]
        return axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${pick.idMeal}`)
      })
    } else {
      requests = empty.map(() => axios.get("https://www.themealdb.com/api/json/v1/1/random.php"))
    }

    const results = await Promise.all(requests)
    return empty.map((item, index) => ({ ...item, meal: results[index].data.meals[0] }))
  }
)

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
  },
  extraReducers: (builder) => {
  builder.addCase(generateWeek.fulfilled, (state, action) => {
    state.past.push(current(state.present))
    state.future = []
    action.payload.forEach(({ day, slot, meal }) => {
      state.present[day][slot] = meal
    })
  })
}
})

export const { addToPlan, removeFromPlan, undo, redo } = planSlice.actions
export { days, slots }
export default planSlice.reducer