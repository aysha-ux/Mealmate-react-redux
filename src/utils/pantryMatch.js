export const hasIngredient = (pantryItems, name) => {
  const n = name.toLowerCase()
  return pantryItems.some(p => n.includes(p) || p.includes(n))
}