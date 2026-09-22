import { initDatabase } from './db/init.js'

import { Recipe } from './db/models/recipe.js'

await initDatabase()

const recipe = new Recipe({
  title: 'Hello Mongoose!',
  author: 'Joseph Taylor',
  ingredients: '1 egg, 1 tbsp butter',
  instructions: 'combine egg with butter',
  tags: ['mongoose', 'mongodb'],
})

const createdRecipe = await recipe.save()

await Recipe.findByIdAndUpdate(createdRecipe._id, {
  $set: { title: 'Hello again, Mongoose!' },
})

const recipes = await Recipe.find()
console.log(recipes)
