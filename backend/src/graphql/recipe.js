import { getUserInfoById } from '../services/users.js'

export const recipeSchema = `#graphql
    type Recipe {
    id: ID!
    title: String!
    author: User
    ingredients: [String!]
    instructions: [String!]
    imgurl: String
    likes: Int
    likedByUser: [ID!]
    tags: [String!]
    createdAt: Float
    updatedAt: Float
    }
`

export const recipeResolver = {
  Recipe: {
    id: (recipe) => recipe._id || recipe.id,
    likes: (recipe) => recipe.likes || 0,
    likedByUser: (recipe) => recipe.likedByUser || [],
    author: async (recipe) => {
      return await getUserInfoById(recipe.author)
    },
  },
}
