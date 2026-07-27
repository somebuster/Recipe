// Recipe database for the Cupboard Recipes app.
// Each ingredient name should be a simple, lowercase, singular-ish noun phrase
// so the matcher (see app.js) can compare it against what the user typed in.
const RECIPES = [
  {
    name: "Garlic Butter Pasta",
    tags: ["dinner", "vegetarian", "pasta", "quick"],
    time: 20,
    servings: 2,
    ingredients: ["pasta", "butter", "garlic", "parmesan", "black pepper", "salt"],
    steps: [
      "Boil pasta in salted water until al dente, reserving a cup of pasta water.",
      "Melt butter in a pan, add minced garlic and cook until fragrant (1 min).",
      "Toss drained pasta into the pan with a splash of pasta water.",
      "Stir in parmesan and black pepper, serve hot."
    ]
  },
  {
    name: "Tomato & Bean Stew",
    tags: ["dinner", "vegetarian", "vegan", "canned goods", "one pot"],
    time: 30,
    servings: 4,
    ingredients: ["canned tomatoes", "canned beans", "onion", "garlic", "olive oil", "salt", "black pepper", "paprika"],
    steps: [
      "Sauté diced onion and garlic in olive oil until soft.",
      "Add paprika, cook 30 seconds until fragrant.",
      "Add canned tomatoes and beans (drained), simmer 20 minutes.",
      "Season with salt and pepper, serve with bread or rice."
    ]
  },
  {
    name: "Egg Fried Rice",
    tags: ["dinner", "lunch", "rice", "quick"],
    time: 15,
    servings: 2,
    ingredients: ["rice", "egg", "soy sauce", "onion", "frozen peas", "vegetable oil"],
    steps: [
      "Heat oil in a wok, scramble beaten eggs and set aside.",
      "Add diced onion, stir-fry until soft.",
      "Add cold cooked rice and peas, stir-fry 3-4 minutes.",
      "Return eggs to the pan, add soy sauce, toss and serve."
    ]
  },
  {
    name: "Classic Omelette",
    tags: ["breakfast", "vegetarian", "quick"],
    time: 10,
    servings: 1,
    ingredients: ["egg", "butter", "salt", "black pepper", "cheese"],
    steps: [
      "Whisk eggs with a pinch of salt and pepper.",
      "Melt butter in a nonstick pan over medium heat.",
      "Pour in eggs, let set slightly, sprinkle cheese on one half.",
      "Fold and slide onto a plate."
    ]
  },
  {
    name: "Chickpea Curry",
    tags: ["dinner", "vegetarian", "vegan", "canned goods"],
    time: 30,
    servings: 3,
    ingredients: ["canned chickpeas", "canned tomatoes", "onion", "garlic", "curry powder", "vegetable oil", "rice"],
    steps: [
      "Sauté onion and garlic in oil until golden.",
      "Add curry powder, cook 1 minute until fragrant.",
      "Add tomatoes and drained chickpeas, simmer 15-20 minutes.",
      "Serve over rice."
    ]
  },
  {
    name: "Tuna Pasta Bake",
    tags: ["dinner", "pasta", "canned goods"],
    time: 35,
    servings: 4,
    ingredients: ["pasta", "canned tuna", "canned tomatoes", "cheese", "onion", "garlic"],
    steps: [
      "Preheat oven to 200C/400F.",
      "Boil pasta until just al dente.",
      "Mix pasta with tuna, tomatoes, sautéed onion and garlic.",
      "Top with cheese and bake 15-20 minutes until golden."
    ]
  },
  {
    name: "Peanut Butter Toast",
    tags: ["breakfast", "snack", "vegetarian", "quick"],
    time: 5,
    servings: 1,
    ingredients: ["bread", "peanut butter"],
    steps: [
      "Toast bread.",
      "Spread peanut butter while warm.",
      "Optional: drizzle honey or add banana slices."
    ]
  },
  {
    name: "Lentil Soup",
    tags: ["dinner", "vegetarian", "vegan", "one pot"],
    time: 40,
    servings: 4,
    ingredients: ["lentils", "onion", "carrot", "garlic", "vegetable stock", "olive oil", "salt", "black pepper"],
    steps: [
      "Sauté diced onion, carrot and garlic in olive oil.",
      "Add lentils and stock, bring to a boil.",
      "Simmer 25-30 minutes until lentils are tender.",
      "Blend partially if desired, season and serve."
    ]
  },
  {
    name: "Cheese Quesadilla",
    tags: ["lunch", "snack", "vegetarian", "quick"],
    time: 10,
    servings: 1,
    ingredients: ["tortilla", "cheese", "butter"],
    steps: [
      "Butter one side of a tortilla and place buttered-side down in a hot pan.",
      "Sprinkle cheese on top, fold or top with another tortilla.",
      "Cook until golden, flip, cook the other side.",
      "Slice and serve."
    ]
  },
  {
    name: "Spaghetti Aglio e Olio",
    tags: ["dinner", "pasta", "vegan", "quick"],
    time: 15,
    servings: 2,
    ingredients: ["pasta", "garlic", "olive oil", "chili flakes", "salt", "parsley"],
    steps: [
      "Boil pasta in salted water.",
      "Gently fry sliced garlic in olive oil with chili flakes until golden.",
      "Toss in drained pasta with a splash of pasta water.",
      "Finish with chopped parsley."
    ]
  },
  {
    name: "Baked Beans on Toast",
    tags: ["breakfast", "lunch", "vegetarian", "canned goods", "quick"],
    time: 10,
    servings: 1,
    ingredients: ["canned beans", "bread", "butter"],
    steps: [
      "Heat canned beans in a small pot.",
      "Toast bread and butter it.",
      "Pour beans over toast and serve."
    ]
  },
  {
    name: "Rice & Black Bean Bowl",
    tags: ["dinner", "lunch", "vegetarian", "vegan", "canned goods"],
    time: 25,
    servings: 2,
    ingredients: ["rice", "canned black beans", "onion", "garlic", "cumin", "lime", "vegetable oil"],
    steps: [
      "Cook rice according to package instructions.",
      "Sauté onion and garlic in oil, add cumin.",
      "Stir in drained black beans, heat through.",
      "Serve over rice with a squeeze of lime."
    ]
  },
  {
    name: "French Toast",
    tags: ["breakfast", "vegetarian", "quick"],
    time: 15,
    servings: 2,
    ingredients: ["bread", "egg", "milk", "cinnamon", "butter", "sugar"],
    steps: [
      "Whisk egg, milk, cinnamon and a little sugar.",
      "Dip bread slices in the mixture.",
      "Fry in buttered pan until golden on both sides.",
      "Serve with syrup or fruit."
    ]
  },
  {
    name: "Vegetable Stir Fry",
    tags: ["dinner", "vegetarian", "vegan", "quick"],
    time: 20,
    servings: 2,
    ingredients: ["mixed vegetables", "garlic", "soy sauce", "vegetable oil", "rice", "ginger"],
    steps: [
      "Heat oil in a wok until hot.",
      "Add garlic and ginger, stir-fry 30 seconds.",
      "Add vegetables, stir-fry 5-7 minutes until crisp-tender.",
      "Add soy sauce, toss and serve over rice."
    ]
  },
  {
    name: "Mac and Cheese",
    tags: ["dinner", "lunch", "vegetarian", "pasta", "comfort food"],
    time: 25,
    servings: 3,
    ingredients: ["pasta", "cheese", "butter", "flour", "milk", "salt"],
    steps: [
      "Boil pasta until al dente, drain.",
      "Melt butter, whisk in flour to make a roux.",
      "Slowly whisk in milk, cook until thickened.",
      "Stir in cheese until melted, combine with pasta, season and serve."
    ]
  },
  {
    name: "Potato Hash",
    tags: ["breakfast", "lunch", "vegetarian"],
    time: 25,
    servings: 2,
    ingredients: ["potato", "onion", "vegetable oil", "salt", "black pepper", "egg"],
    steps: [
      "Dice potatoes small, parboil 5 minutes, drain.",
      "Fry potatoes and diced onion in oil until crisp and golden.",
      "Season with salt and pepper.",
      "Top with a fried egg if desired."
    ]
  },
  {
    name: "Chicken Noodle Soup",
    tags: ["dinner", "lunch", "one pot"],
    time: 35,
    servings: 4,
    ingredients: ["chicken", "pasta", "carrot", "onion", "garlic", "chicken stock", "salt", "black pepper"],
    steps: [
      "Sauté onion, carrot and garlic in a pot.",
      "Add chicken stock and diced/shredded chicken, bring to a simmer.",
      "Add pasta/noodles and cook until tender.",
      "Season and serve."
    ]
  },
  {
    name: "Pancakes",
    tags: ["breakfast", "vegetarian"],
    time: 20,
    servings: 3,
    ingredients: ["flour", "egg", "milk", "sugar", "baking powder", "butter", "salt"],
    steps: [
      "Whisk dry ingredients together.",
      "Whisk in egg, milk and melted butter until just combined.",
      "Cook spoonfuls of batter on a hot greased pan until bubbles form, flip.",
      "Serve with syrup, fruit, or butter."
    ]
  },
  {
    name: "Greek Yogurt Bowl",
    tags: ["breakfast", "snack", "vegetarian", "no cook", "quick"],
    time: 5,
    servings: 1,
    ingredients: ["yogurt", "honey", "granola"],
    steps: [
      "Spoon yogurt into a bowl.",
      "Drizzle with honey.",
      "Top with granola and any fruit you have."
    ]
  },
  {
    name: "Tomato Soup",
    tags: ["dinner", "lunch", "vegetarian", "canned goods", "one pot"],
    time: 25,
    servings: 3,
    ingredients: ["canned tomatoes", "onion", "garlic", "vegetable stock", "butter", "salt", "black pepper"],
    steps: [
      "Sauté onion and garlic in butter until soft.",
      "Add canned tomatoes and stock, simmer 15 minutes.",
      "Blend until smooth.",
      "Season and serve, great with grilled cheese."
    ]
  },
  {
    name: "Grilled Cheese Sandwich",
    tags: ["lunch", "vegetarian", "quick"],
    time: 10,
    servings: 1,
    ingredients: ["bread", "cheese", "butter"],
    steps: [
      "Butter the outside of two bread slices.",
      "Place cheese between the unbuttered sides.",
      "Grill in a pan over medium heat until golden and cheese melts, flipping once."
    ]
  },
  {
    name: "Shakshuka",
    tags: ["breakfast", "dinner", "vegetarian", "canned goods"],
    time: 30,
    servings: 2,
    ingredients: ["canned tomatoes", "egg", "onion", "garlic", "paprika", "cumin", "olive oil", "salt"],
    steps: [
      "Sauté onion and garlic in olive oil, add paprika and cumin.",
      "Add canned tomatoes, simmer 10 minutes to thicken.",
      "Make wells in the sauce and crack eggs into them.",
      "Cover and cook until eggs are set, season and serve."
    ]
  },
  {
    name: "Beef Tacos",
    tags: ["dinner", "quick"],
    time: 25,
    servings: 3,
    ingredients: ["ground beef", "tortilla", "onion", "garlic", "cumin", "chili powder", "cheese", "lettuce"],
    steps: [
      "Brown ground beef with diced onion and garlic.",
      "Season with cumin and chili powder.",
      "Warm tortillas, fill with beef, cheese and lettuce."
    ]
  },
  {
    name: "Vegetable Fried Noodles",
    tags: ["dinner", "vegetarian", "vegan", "quick"],
    time: 20,
    servings: 2,
    ingredients: ["noodles", "mixed vegetables", "soy sauce", "garlic", "vegetable oil", "ginger"],
    steps: [
      "Cook noodles according to package, drain.",
      "Stir-fry garlic and ginger in oil, add vegetables.",
      "Add noodles and soy sauce, toss well and serve."
    ]
  },
  {
    name: "Banana Oatmeal",
    tags: ["breakfast", "vegetarian", "quick", "one pot"],
    time: 10,
    servings: 1,
    ingredients: ["oats", "milk", "banana", "honey", "cinnamon"],
    steps: [
      "Combine oats and milk in a pot, bring to a simmer.",
      "Cook 5 minutes, stirring, until creamy.",
      "Top with sliced banana, honey and cinnamon."
    ]
  },
  {
    name: "Pea and Ham Risotto",
    tags: ["dinner", "rice", "comfort food"],
    time: 35,
    servings: 3,
    ingredients: ["rice", "frozen peas", "ham", "onion", "garlic", "vegetable stock", "parmesan", "butter"],
    steps: [
      "Sauté onion and garlic in butter.",
      "Add rice, stir 1 minute, then add stock a ladle at a time, stirring until absorbed.",
      "Stir in peas and diced ham in the last 5 minutes.",
      "Finish with parmesan."
    ]
  },
  {
    name: "Hummus & Veggie Wrap",
    tags: ["lunch", "vegetarian", "vegan", "no cook", "quick"],
    time: 10,
    servings: 1,
    ingredients: ["tortilla", "hummus", "mixed vegetables", "lettuce"],
    steps: [
      "Spread hummus over a tortilla.",
      "Layer with vegetables and lettuce.",
      "Roll up tightly and slice in half."
    ]
  },
  {
    name: "Corn Chowder",
    tags: ["dinner", "vegetarian", "canned goods", "one pot"],
    time: 30,
    servings: 3,
    ingredients: ["canned corn", "potato", "onion", "milk", "butter", "vegetable stock", "salt", "black pepper"],
    steps: [
      "Sauté onion in butter, add diced potato and stock.",
      "Simmer until potato is tender, about 15 minutes.",
      "Add corn and milk, simmer 5 more minutes.",
      "Season and serve."
    ]
  },
  {
    name: "Simple Fried Rice with Egg",
    tags: ["dinner", "lunch", "vegetarian", "quick"],
    time: 15,
    servings: 1,
    ingredients: ["rice", "egg", "soy sauce", "vegetable oil"],
    steps: [
      "Heat oil, scramble egg and set aside.",
      "Add cold rice, stir-fry 3-4 minutes.",
      "Return egg, add soy sauce, toss and serve."
    ]
  },
  {
    name: "Caprese Salad",
    tags: ["lunch", "vegetarian", "no cook", "quick"],
    time: 10,
    servings: 2,
    ingredients: ["tomato", "mozzarella", "basil", "olive oil", "salt"],
    steps: [
      "Slice tomato and mozzarella.",
      "Arrange alternating slices on a plate, tuck in basil leaves.",
      "Drizzle with olive oil and season with salt."
    ]
  },
  {
    name: "Butternut Squash Soup",
    tags: ["dinner", "vegetarian", "vegan", "one pot"],
    time: 40,
    servings: 4,
    ingredients: ["butternut squash", "onion", "garlic", "vegetable stock", "olive oil", "salt", "black pepper"],
    steps: [
      "Sauté onion and garlic in olive oil.",
      "Add cubed squash and stock, simmer until squash is tender, ~25 minutes.",
      "Blend until smooth, season and serve."
    ]
  },
  {
    name: "Sausage and Peppers",
    tags: ["dinner", "quick"],
    time: 25,
    servings: 3,
    ingredients: ["sausage", "bell pepper", "onion", "garlic", "olive oil", "salt", "black pepper"],
    steps: [
      "Slice sausage, peppers and onion.",
      "Sauté sausage in olive oil until browned.",
      "Add peppers, onion and garlic, cook until soft.",
      "Season and serve, great in a bun or over rice."
    ]
  },
  {
    name: "Apple Cinnamon Oatmeal",
    tags: ["breakfast", "vegetarian", "quick", "one pot"],
    time: 12,
    servings: 1,
    ingredients: ["oats", "milk", "apple", "cinnamon", "honey"],
    steps: [
      "Combine oats and milk in a pot, bring to a simmer.",
      "Add diced apple and cinnamon, cook 5-6 minutes.",
      "Drizzle with honey and serve."
    ]
  },
  {
    name: "Chili Con Carne",
    tags: ["dinner", "canned goods", "one pot"],
    time: 40,
    servings: 4,
    ingredients: ["ground beef", "canned beans", "canned tomatoes", "onion", "garlic", "chili powder", "cumin"],
    steps: [
      "Brown ground beef with onion and garlic.",
      "Add chili powder and cumin, cook 1 minute.",
      "Add tomatoes and beans, simmer 25-30 minutes.",
      "Serve with rice or bread."
    ]
  },
  {
    name: "Avocado Toast",
    tags: ["breakfast", "lunch", "vegetarian", "vegan", "no cook", "quick"],
    time: 5,
    servings: 1,
    ingredients: ["bread", "avocado", "salt", "lime"],
    steps: [
      "Toast bread.",
      "Mash avocado with salt and a squeeze of lime.",
      "Spread on toast and serve."
    ]
  }
];
