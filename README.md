# MealMate

Plan your week, build your grocery list, and stay on budget.
Built with **React, Redux Toolkit and TheMealDB API**.

**Live demo:** [<your Vercel link>](https://mealmate-react-redux.vercel.app/)

## Screenshots

### Landing page
![Landing page](./screenshots/landing.png)

### Recipes
![Recipes page](./screenshots/recipes.png)

### Chatbot assistant
![Chatbot](./screenshots/chatbot.png)

### Smart grocery list with budget
![Grocery list](./screenshots/grocery.png)

### Cook from my fridge (Pantry)
![Pantry](./screenshots/pantry.png)

### Weekly planner with drag and drop
![Planner](./screenshots/planner.png)

## Features
- Weekly meal planner with drag and drop (move or swap meals)
- "Generate my week" that plans meals within your budget and diet
- Smart grocery list: merges duplicate ingredients, adds up quantities, and skips what's in your pantry- Cook from my fridge: recipes ranked by fewest missing ingredients
- Estimated cost vs weekly budget, and daily calories chart
- Undo / redo for the plan
- Chatbot that controls the app (try "add pasta to Monday dinner")
- Search with suggestions, category filter and sort
- Favourites, dark mode, login and register (demo)

## Chatbot commands
- `add pasta to Monday dinner`
- `generate my week`
- `set budget to 3000`
- `set diet to vegan`
- `undo`, `clear plan`
- `show grocery list`

## Redux concepts used
| Concept | Where |
|---|---|
| `createSlice` (8 slices) | recipe, favourites, plan, pantry, theme, budget, goals, auth || `createAsyncThunk` + axios | recipes, categories, generate week, pantry matcher |
| `createSelector` | grocery list, cost, daily calories |
| `createEntityAdapter` | normalized recipe state |
| Custom middleware | saves state to `localStorage` |
| Undo / redo | past, present, future state in `planSlice` |
| Protected routes | login with `authSlice` |

## Tech stack
React, Redux Toolkit, React Router, Bootstrap, FontAwesome, SweetAlert2, Recharts, @hello-pangea/dnd, Vite

## Run locally
```bash
git clone https://github.com/aysha-ux/Mealmate-react-redux
cd mealmate
npm install
npm run dev
```

## Notes
- Recipes come from the free [TheMealDB](https://www.themealdb.com/api.php) API.
- Prices and calories are **estimates**, because the API has no price data.
- Login is a **demo** that stores accounts in the browser. A real backend (Node, Express, MongoDB) is planned.

## Author
Aysha Rayya | www.linkedin.com/in/aysha-rayya

