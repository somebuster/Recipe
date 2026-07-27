# Cupboard Recipes

A small web app: tell it what's in your kitchen, and it suggests recipes ranked by how many ingredients you already have.

## Running it

No build step or server required — just open `index.html` in a browser.

For local development with live reload you can also serve it, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## How it works

- Add ingredients one at a time (or use the quick-add staples list). They're normalized and lightly stemmed (e.g. "tomatoes" matches "canned tomatoes") so exact spelling/plurals don't need to match.
- Toggle "assume I always have salt, pepper, oil, butter, sugar & water" to skip typing in common staples.
- Recipes are sorted by fewest missing ingredients, then by match percentage.
- Filter by search text, tags (breakfast/dinner/vegan/etc.), or a max-missing-ingredients cutoff.
- Your pantry list is saved in the browser's `localStorage`, so it persists between visits on the same device.
- The recipe database lives in `recipes.js` — add more recipes there following the existing shape (`name`, `tags`, `time`, `servings`, `ingredients`, `steps`).

Everything runs client-side; there's no backend or account system.
