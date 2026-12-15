import { createSlice } from "@reduxjs/toolkit"

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: [],
  reducers: {
    addToFavourites: (state, action) => {
      state.push(action.payload)
    },
    removeFromFavourites: (state, action) => {
      return state.filter(item => item.idMeal != action.payload)
    }
  }
})

export const { addToFavourites, removeFromFavourites } = favouritesSlice.actions
export default favouritesSlice.reducer