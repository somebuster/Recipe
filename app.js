(function () {
  "use strict";

  const STORAGE_KEY = "cupboard-recipes-pantry";
  const STAPLES_KEY = "cupboard-recipes-assume-staples";
  const STAPLES = ["salt", "black pepper", "olive oil", "vegetable oil", "butter", "water", "sugar"];
  const QUICK_ADD_SUGGESTIONS = [
    "eggs", "rice", "pasta", "onion", "garlic", "cheese", "bread", "milk",
    "canned tomatoes", "canned beans", "potato", "tortilla", "flour", "oats"
  ];

  const state = {
    pantry: loadPantry(),
    assumeStaples: loadStaplesPref(),
    search: "",
    activeTags: new Set(),
    maxMissing: "any"
  };

  const els = {
    addForm: document.getElementById("add-form"),
    input: document.getElementById("ingredient-input"),
    pantryList: document.getElementById("pantry-list"),
    assumeStaples: document.getElementById("assume-staples"),
    clearPantry: document.getElementById("clear-pantry"),
    quickAddList: document.getElementById("quick-add-list"),
    searchInput: document.getElementById("search-input"),
    missingFilter: document.getElementById("missing-filter"),
    tagFilters: document.getElementById("tag-filters"),
    resultsCount: document.getElementById("results-count"),
    recipeList: document.getElementById("recipe-list")
  };

  // ---------- persistence ----------

  function loadPantry() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function savePantry() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.pantry));
  }

  function loadStaplesPref() {
    const raw = localStorage.getItem(STAPLES_KEY);
    return raw === null ? true : raw === "true";
  }

  function saveStaplesPref() {
    localStorage.setItem(STAPLES_KEY, String(state.assumeStaples));
  }

  // ---------- ingredient matching ----------

  function normalize(str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, " ");
  }

  function stem(word) {
    if (word.endsWith("ies") && word.length > 4) return word.slice(0, -3) + "y";
    if (word.endsWith("oes") && word.length > 4) return word.slice(0, -2);
    if (word.endsWith("ses") && word.length > 4) return word.slice(0, -2);
    if (word.endsWith("s") && !word.endsWith("ss") && word.length > 3) return word.slice(0, -1);
    return word;
  }

  function stemPhrase(normalized) {
    return normalized.split(" ").filter(Boolean).map(stem);
  }

  function haveIngredient(ingredientName, pantryItems) {
    const ingNorm = normalize(ingredientName);
    const ingWords = stemPhrase(ingNorm);

    for (const raw of pantryItems) {
      const pNorm = normalize(raw);
      if (!pNorm) continue;
      if (pNorm === ingNorm) return true;
      if (ingNorm.includes(pNorm) || pNorm.includes(ingNorm)) return true;

      const pWords = stemPhrase(pNorm);
      if (pWords.length === 1 && ingWords.includes(pWords[0])) return true;
      if (ingWords.length === 1 && pWords.includes(ingWords[0])) return true;
    }
    return false;
  }

  function effectivePantry() {
    return state.assumeStaples ? state.pantry.concat(STAPLES) : state.pantry;
  }

  function scoreRecipe(recipe) {
    const pantry = effectivePantry();
    const missing = [];
    const have = [];
    for (const ing of recipe.ingredients) {
      if (haveIngredient(ing, pantry)) {
        have.push(ing);
      } else {
        missing.push(ing);
      }
    }
    return {
      recipe,
      have,
      missing,
      total: recipe.ingredients.length,
      percent: Math.round((have.length / recipe.ingredients.length) * 100)
    };
  }

  // ---------- rendering: pantry ----------

  function renderPantry() {
    els.pantryList.innerHTML = "";
    if (state.pantry.length === 0) {
      const empty = document.createElement("span");
      empty.className = "results-count";
      empty.textContent = "No ingredients added yet.";
      els.pantryList.appendChild(empty);
    }
    state.pantry.forEach((item, idx) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item;
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "×";
      removeBtn.setAttribute("aria-label", `Remove ${item}`);
      removeBtn.addEventListener("click", () => {
        state.pantry.splice(idx, 1);
        savePantry();
        renderAll();
      });
      chip.appendChild(removeBtn);
      els.pantryList.appendChild(chip);
    });
  }

  function renderQuickAdd() {
    els.quickAddList.innerHTML = "";
    QUICK_ADD_SUGGESTIONS.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "chip add-chip";
      chip.textContent = "+ " + item;
      chip.addEventListener("click", () => addPantryItem(item));
      els.quickAddList.appendChild(chip);
    });
  }

  function addPantryItem(raw) {
    const value = raw.trim();
    if (!value) return;
    const exists = state.pantry.some((p) => normalize(p) === normalize(value));
    if (exists) return;
    state.pantry.push(value);
    savePantry();
    renderAll();
  }

  // ---------- rendering: tag filters ----------

  function allTags() {
    const tags = new Set();
    RECIPES.forEach((r) => r.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }

  function renderTagFilters() {
    els.tagFilters.innerHTML = "";
    allTags().forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "chip" + (state.activeTags.has(tag) ? " active" : "");
      chip.textContent = tag;
      chip.addEventListener("click", () => {
        if (state.activeTags.has(tag)) {
          state.activeTags.delete(tag);
        } else {
          state.activeTags.add(tag);
        }
        renderAll();
      });
      els.tagFilters.appendChild(chip);
    });
  }

  // ---------- rendering: recipes ----------

  function passesFilters(scored) {
    const { recipe, missing } = scored;

    if (state.search) {
      const q = state.search.toLowerCase();
      if (!recipe.name.toLowerCase().includes(q)) return false;
    }

    if (state.activeTags.size > 0) {
      const hasAll = Array.from(state.activeTags).every((t) => recipe.tags.includes(t));
      if (!hasAll) return false;
    }

    if (state.maxMissing !== "any") {
      const max = parseInt(state.maxMissing, 10);
      if (missing.length > max) return false;
    }

    return true;
  }

  function renderRecipes() {
    const scored = RECIPES.map(scoreRecipe)
      .filter(passesFilters)
      .sort((a, b) => {
        if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
        if (b.percent !== a.percent) return b.percent - a.percent;
        return a.recipe.name.localeCompare(b.recipe.name);
      });

    els.resultsCount.textContent = `${scored.length} recipe${scored.length === 1 ? "" : "s"} found`;

    els.recipeList.innerHTML = "";
    if (scored.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No recipes match yet — add a few more ingredients or loosen your filters.";
      els.recipeList.appendChild(empty);
      return;
    }

    scored.forEach((s) => els.recipeList.appendChild(renderRecipeCard(s)));
  }

  function renderRecipeCard(scored) {
    const { recipe, have, missing, percent } = scored;
    const card = document.createElement("article");
    card.className = "recipe-card";

    const header = document.createElement("div");
    header.className = "recipe-card-header";

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const badge = document.createElement("span");
    badge.className = "match-badge " + (missing.length === 0 ? "full" : "partial");
    badge.textContent = missing.length === 0 ? "Ready to cook" : `${percent}% match`;

    header.appendChild(title);
    header.appendChild(badge);
    card.appendChild(header);

    const meta = document.createElement("p");
    meta.className = "recipe-meta";
    meta.textContent = `${recipe.time} min · serves ${recipe.servings} · ${recipe.tags.join(", ")}`;
    card.appendChild(meta);

    if (missing.length > 0) {
      const missingP = document.createElement("p");
      missingP.className = "missing-list";
      missingP.innerHTML = `<strong>Missing:</strong> ${missing.join(", ")}`;
      card.appendChild(missingP);
    }

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Ingredients & steps";
    details.appendChild(summary);

    const ingList = document.createElement("ul");
    ingList.className = "ingredients";
    recipe.ingredients.forEach((ing) => {
      const li = document.createElement("li");
      li.textContent = ing;
      li.className = have.includes(ing) ? "have" : "missing-item";
      ingList.appendChild(li);
    });
    details.appendChild(ingList);

    const stepsList = document.createElement("ol");
    recipe.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      stepsList.appendChild(li);
    });
    details.appendChild(stepsList);

    card.appendChild(details);
    return card;
  }

  function renderAll() {
    renderPantry();
    renderTagFilters();
    renderRecipes();
  }

  // ---------- events ----------

  els.addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addPantryItem(els.input.value);
    els.input.value = "";
    els.input.focus();
  });

  els.clearPantry.addEventListener("click", () => {
    if (state.pantry.length === 0) return;
    if (confirm("Clear all ingredients from your pantry?")) {
      state.pantry = [];
      savePantry();
      renderAll();
    }
  });

  els.assumeStaples.addEventListener("change", () => {
    state.assumeStaples = els.assumeStaples.checked;
    saveStaplesPref();
    renderRecipes();
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderRecipes();
  });

  els.missingFilter.addEventListener("change", () => {
    state.maxMissing = els.missingFilter.value;
    renderRecipes();
  });

  // ---------- init ----------

  els.assumeStaples.checked = state.assumeStaples;
  renderQuickAdd();
  renderAll();
})();
