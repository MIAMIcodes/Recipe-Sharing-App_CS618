import { GraphQLError } from 'graphql'
import { createUser, loginUser } from '../services/users.js'
import { createRecipe, likeRecipe } from '../services/recipes.js'
export const mutationSchema = `#graphql
    type Mutation {
        signupUser(username: String!, password: String!): User
        loginUser(username: String!, password: String!): String
        createRecipe(title: String!, ingredients: [String], instructions: [String], imgurl: String, tags:[String]): Recipe
        likeRecipe(id: ID!): Recipe
    }
    `
export const mutationResolver = {
  Mutation: {
    signupUser: async (parent, { username, password }) => {
      return await createUser({ username, password })
    },
    loginUser: async (parent, { username, password }) => {
      return await loginUser({ username, password })
    },
    createRecipe: async (
      parent,
      { title, ingredients, instructions, imgurl, tags },
      { auth },
    ) => {
      if (!auth) {
        throw new GraphQLError(
          'You need to be authenticated to perform this action.',
          {
            extensions: {
              code: 'UNAUTHORIZED',
            },
          },
        )
      }
      return await createRecipe(auth.sub, {
        title,
        ingredients,
        instructions,
        imgurl,
        tags,
      })
    },
    likeRecipe: async (parent, { id }, { auth }) => {
      if (!auth) {
        throw new GraphQLError('Login to like a recipe!', {
          extensions: {
            code: 'UNAUTHORIZED',
          },
        })
      }
      const { recipe } = await likeRecipe(id, auth.sub)
      return recipe
    },
  },
}
