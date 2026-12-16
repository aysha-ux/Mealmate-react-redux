import { configureStore } from "@reduxjs/toolkit"
import recipeSlice from "./slices/recipeSlice"
import favouritesSlice from "./slices/favouritesSlice"
import planSlice from "./slices/planSlice"
import storageMiddleware from "./storageMiddleware"
import pantrySlice from "./slices/pantrySlice"
import themeSlice from "./slices/themeSlice"
import budgetSlice from "./slices/budgetSlice"
import goalsSlice from "./slices/goalsSlice"
import authSlice from "./slices/authSlice"



const saved = JSON.parse(localStorage.getItem("mealmate"))

const store = configureStore({
  reducer: {
    recipeReducer: recipeSlice,
    favouritesReducer: favouritesSlice,
    planReducer: planSlice,
    pantryReducer: pantrySlice,
    themeReducer: themeSlice,
    budgetReducer: budgetSlice,
    goalsReducer: goalsSlice,
    authReducer: authSlice

  },
  preloadedState: saved || undefined,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(storageMiddleware)
})

export default store