export const getIngredients = (meal) => {
  const list = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (name && name.trim()) {
      list.push({ name: name.trim(), measure: measure ? measure.trim() : "" })
    }
  }
  return list
}