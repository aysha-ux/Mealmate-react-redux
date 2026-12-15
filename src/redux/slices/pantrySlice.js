import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

export const findMatches = createAsyncThunk(
  "pantry/findMatches",
  async (ingredients) => {
    const results = await Promise.all(
      ingredients.map(ing =>
        axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing.trim().replace(/ /g, "_")}`)
      )
    )
    const count = {}
    results.forEach(res => {
      (res.data.meals || []).forEach(meal => {
        if (!count[meal.idMeal]) count[meal.idMeal] = { ...meal, matches: 0 }
        count[meal.idMeal].matches++
      })
    })
    return Object.values(count).sort((a, b) => b.matches - a.matches)
  }
)

const pantrySlice = createSlice({
  name: "pantry",
  initialState: { items: [], matches: [], loading: false },
  reducers: {
    addIngredient: (state, action) => {
      if (!state.items.includes(action.payload)) state.items.push(action.payload)
    },
    removeIngredient: (state, action) => {
      state.items = state.items.filter(item => item != action.payload)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(findMatches.pending, (state) => {
      state.loading = true
    })
    builder.addCase(findMatches.fulfilled, (state, apiResult) => {
      state.loading = false
      state.matches = apiResult.payload
    })
    builder.addCase(findMatches.rejected, (state) => {
      state.loading = false
      state.matches = []
    })
  }
})

export const { addIngredient, removeIngredient } = pantrySlice.actions
export default pantrySlice.reducer