import { gql } from '@apollo/client/core/index.js'
export const GET_RECIPES = gql`
  query getRecipes {
    recipes {
      id
      title
      ingredients
      instructions
      imgurl
      tags
      updatedAt
      createdAt
      author {
        username
      }
    }
  }
`
