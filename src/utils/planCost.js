import { getIngredients } from "./getIngredients"
import { ingredientPrices, defaultPrice } from "./prices"

export const getPlanCost = (plan) => {
  const names = new Set()
  Object.values(plan).forEach(day => {
    Object.values(day).forEach(meal => {
      if (meal) getIngredients(meal).forEach(item => names.add(item.name.toLowerCase()))
    })
  })
  let total = 0
  names.forEach(name => {
    total += ingredientPrices[name] || defaultPrice
  })
  return total
}