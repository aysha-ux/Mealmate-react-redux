import { createAsyncThunk, createEntityAdapter, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchRecipes = createAsyncThunk(
  "recipes/fetchRecipes",
  async (query = "chicken") => {
    const result = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    return result.data.meals || []
  }
)

export const fetchRecipeById = createAsyncThunk(
  "recipes/fetchRecipeById",
  async (id) => {
    const result = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    return result.data.meals[0]
  }
)

export const fetchCategories = createAsyncThunk(
  "recipes/fetchCategories",
  async () => {
    const result = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php")
    return result.data.categories
  }
)

export const fetchByCategory = createAsyncThunk(
  "recipes/fetchByCategory",
  async (category) => {
    const result = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    )
    return result.data.meals || []
  }
)

const recipeAdapter = createEntityAdapter({
  selectId: (meal) => meal.idMeal
})

const recipeSlice = createSlice({
  name: "recipes",
  initialState: recipeAdapter.getInitialState({
    loading: false,
    error: "",
    selectedRecipe: null,
    categories: []
  }),
  extraReducers: (builder) => {
    builder.addCase(fetchRecipes.pending, (state) => {
      state.loading = true
    })
    builder.addCase(fetchRecipes.fulfilled, (state, apiResult) => {
      state.loading = false
      recipeAdapter.setAll(state, apiResult.payload)
      state.error = ""
    })
    builder.addCase(fetchRecipes.rejected, (state) => {
      state.loading = false
      recipeAdapter.removeAll(state)
      state.error = "Something went wrong. Please try again."
    })
    builder.addCase(fetchRecipeById.pending, (state) => {
      state.loading = true
    })
    builder.addCase(fetchRecipeById.fulfilled, (state, apiResult) => {
      state.loading = false
      state.selectedRecipe = apiResult.payload
      state.error = ""
    })
    builder.addCase(fetchRecipeById.rejected, (state) => {
      state.loading = false
      state.selectedRecipe = null
      state.error = "Something went wrong. Please try again."
    })
    builder.addCase(fetchCategories.fulfilled, (state, apiResult) => {
      state.categories = apiResult.payload
    })
    builder.addCase(fetchByCategory.pending, (state) => {
      state.loading = true
    })
    builder.addCase(fetchByCategory.fulfilled, (state, apiResult) => {
      state.loading = false
      recipeAdapter.setAll(state, apiResult.payload)
      state.error = ""
    })
    builder.addCase(fetchByCategory.rejected, (state) => {
      state.loading = false
      recipeAdapter.removeAll(state)
      state.error = "Something went wrong. Please try again."
    })
  },
})

export const { selectAll: selectAllRecipes } = recipeAdapter.getSelectors(
  state => state.recipeReducer
)
export default recipeSlice.reducer