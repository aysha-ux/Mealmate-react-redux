const storageMiddleware = (store) => (next) => (action) => {
  const result = next(action)

  if (action.type.startsWith("favourites/") || action.type.startsWith("plan/") || action.type.startsWith("budget/") || action.type.startsWith("goals/")) {

  const state = store.getState()

  localStorage.setItem("mealmate", JSON.stringify({
    favouritesReducer: state.favouritesReducer,
    planReducer: state.planReducer,
    budgetReducer: state.budgetReducer,
    goalsReducer: state.goalsReducer
  }))
}

if (action.type.startsWith("auth/")) {
  localStorage.setItem("mealmateUser", JSON.stringify(store.getState().authReducer.user))
}

  return result
}

export default storageMiddleware