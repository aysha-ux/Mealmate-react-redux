import { createAsyncThunk, createSlice, current } from "@reduxjs/toolkit"
import axios from "axios"
import { getPlanCost } from "../../utils/planCost"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const slots = ["breakfast", "lunch", "dinner"]

const emptyPlan = {}
days.forEach(day => {
  emptyPlan[day] = { breakfast: null, lunch: null, dinner: null }
})

const shuffle = (array) => [...array].sort(() => Math.random() - 0.5)

export const generateWeek = createAsyncThunk(
  "plan/generateWeek",
  async (_, { getState }) => {
    const plan = JSON.parse(JSON.stringify(getState().planReducer.present))
    const diet = getState().goalsReducer.diet
    const budget = getState().budgetReducer.weekly

    const empty = []
    days.forEach(day => {
      slots.forEach(slot => {
        if (!plan[day][slot]) empty.push({ day, slot })
      })
    })

    // 1. build a pool of recipes with full details
    let requests
    if (diet) {
      const list = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${diet}`)
      requests = shuffle(list.data.meals).slice(0, 15).map(m =>
        axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`)
      )
    } else {
      requests = Array.from({ length: 15 }, () =>
        axios.get("https://www.themealdb.com/api/json/v1/1/random.php")
      )
    }
    const results = await Promise.all(requests)
    const pool = []
    results.forEach(res => {
      const meal = res.data.meals[0]
      if (!pool.find(p => p.idMeal == meal.idMeal)) pool.push(meal)
    })

    // 2. fill each empty slot while staying inside the budget
    const picks = []
    let overBudget = false
    empty.forEach(({ day, slot }) => {
      const options = pool.map(meal => {
        plan[day][slot] = meal
        const cost = getPlanCost(plan)
        plan[day][slot] = null
        return { meal, cost }
      })

      const fits = options.filter(o => o.cost <= budget)
      let chosen
      if (fits.length > 0) {
        const unused = fits.filter(o =>
          !Object.values(plan).some(d => Object.values(d).some(m => m && m.idMeal == o.meal.idMeal))
        )
        const choices = unused.length > 0 ? unused : fits
        chosen = choices[Math.floor(Math.random() * choices.length)]
      } else {
        chosen = [...options].sort((a, b) => a.cost - b.cost)[0]
        overBudget = true
      }

      plan[day][slot] = chosen.meal
      picks.push({ day, slot, meal: chosen.meal })
    })

    return { picks, overBudget }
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
    },
    clearPlan: (state) => {
  state.past.push(current(state.present))
  state.future = []
  state.present = JSON.parse(JSON.stringify(emptyPlan))
},
moveMeal: (state, action) => {
  const { from, to } = action.payload
  if (from.day == to.day && from.slot == to.slot) return
  state.past.push(current(state.present))
  state.future = []
  const moving = state.present[from.day][from.slot]
  state.present[from.day][from.slot] = state.present[to.day][to.slot]
  state.present[to.day][to.slot] = moving
}
  },
  extraReducers: (builder) => {
  builder.addCase(generateWeek.fulfilled, (state, action) => {
    state.past.push(current(state.present))
    state.future = []
action.payload.picks.forEach(({ day, slot, meal }) => {
        state.present[day][slot] = meal
    })
  })
}
})

export const { addToPlan, removeFromPlan, undo, redo, clearPlan, moveMeal } = planSlice.actions
export { days, slots }
export default planSlice.reducer