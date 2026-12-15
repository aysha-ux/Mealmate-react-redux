const storageMiddleware = (store) => (next) => (action) => {
  const result = next(action)

  if (action.type.startsWith("favourites/") || action.type.startsWith("plan/")) {
    const state = store.getState()
    localStorage.setItem("mealmate", JSON.stringify({
      favouritesReducer: state.favouritesReducer,
      planReducer: state.planReducer
    }))
  }

  return result
}

export default storageMiddleware