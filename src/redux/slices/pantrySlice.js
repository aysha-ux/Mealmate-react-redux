import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { getIngredients } from "../../utils/getIngredients"
import { hasIngredient } from "../../utils/pantryMatch"

export const findMatches = createAsyncThunk(
  "pantry/findMatches",
  async (ingredients) => {
    // 1. recipes that use at least one of my ingredients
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

    // 2. take the top 12 and get their full ingredients
    const top = Object.values(count).sort((a, b) => b.matches - a.matches).slice(0, 12)
    const details = await Promise.all(
      top.map(meal => axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`))
    )

    // 3. work out what is missing
    const have = [...ingredients, "salt", "pepper", "water"]
    const recipes = details.map(res => {
      const meal = res.data.meals[0]
      const all = getIngredients(meal)
      const missing = all.filter(item => !hasIngredient(have, item.name))
      return {
        ...meal,
        total: all.length,
        matches: all.length - missing.length,
        missing: missing.map(m => m.name)
      }
    })
    return recipes.sort((a, b) => a.missing.length - b.missing.length || b.matches - a.matches)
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