import { createSelector } from "@reduxjs/toolkit"
import { days, slots } from "./slices/planSlice"
import { getIngredients } from "../utils/getIngredients"
import { caloriesByCategory } from "../utils/calories"
import { ingredientPrices, defaultPrice } from "../utils/prices"

const selectPlan = state => state.planReducer.present

export const selectGroceryList = createSelector([selectPlan], (plan) => {
  const merged = {}

  days.forEach(day => {
    slots.forEach(slot => {
      const meal = plan[day][slot]
      if (meal) {
        getIngredients(meal).forEach(item => {
          const key = item.name.toLowerCase()
          if (!merged[key]) {
            merged[key] = { name: item.name, measures: [] }
          }
          if (item.measure) merged[key].measures.push(item.measure)
        })
      }
    })
  })

  return Object.values(merged).sort((a, b) => a.name.localeCompare(b.name))
})

export const selectDailyCalories = createSelector([selectPlan], (plan) =>
  days.map(day => {
    let calories = 0
    slots.forEach(slot => {
      const meal = plan[day][slot]
      if (meal) calories += caloriesByCategory[meal.strCategory] || 500
    })
    return { day: day.slice(0, 3), calories }
  })
)

export const selectGroceryCost = createSelector([selectGroceryList], (list) =>
  list.reduce((total, item) =>
    total + (ingredientPrices[item.name.toLowerCase()] || defaultPrice), 0)
)

import { hasIngredient } from "../utils/pantryMatch"

const selectPantryItems = state => state.pantryReducer.items

export const selectToBuy = createSelector([selectGroceryList, selectPantryItems], (list, pantry) =>
  list.filter(item => !hasIngredient(pantry, item.name))
)

export const selectAlreadyHave = createSelector([selectGroceryList, selectPantryItems], (list, pantry) =>
  list.filter(item => hasIngredient(pantry, item.name))
)

export const selectToBuyCost = createSelector([selectToBuy], (list) =>
  list.reduce((total, item) =>
    total + (ingredientPrices[item.name.toLowerCase()] || defaultPrice), 0)
)