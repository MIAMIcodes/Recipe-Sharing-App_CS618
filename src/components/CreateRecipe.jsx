import { useMutation as useGraphQLMutation } from '@apollo/client/react/index.js'
import {
  CREATE_RECIPE,
  GET_RECIPES,
  GET_RECIPES_BY_AUTHOR,
} from '../api/graphql/recipes.js'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'

export function CreateRecipe() {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [instructions, setInstructions] = useState('')
  const [imgurl, setImageURL] = useState('')
  const [token] = useAuth()

  const [createRecipe, { loading, data }] = useGraphQLMutation(CREATE_RECIPE, {
    context: { headers: { Authorization: `Bearer ${token}` } },
    refetchQueries: [GET_RECIPES, GET_RECIPES_BY_AUTHOR],
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    const ingredientsArray = ingredients
      .split(';')
      .map((step) => step.trim())
      .filter((step) => step !== '')
    const instructionsArray = instructions
      .split(';')
      .map((step) => step.trim())
      .filter((step) => step !== '')
    setIngredients(ingredientsArray)
    setInstructions(instructionsArray)
    createRecipe({
      variables: {
        title,
        ingredients: ingredientsArray,
        instructions: instructionsArray,
        imgurl,
      },
    })
  }

  if (!token) return <div>Please log in to create new recipes.</div>

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor='create-title'>Title: </label>
        <input
          style={{ width: '100%' }}
          type='text'
          name='create-title'
          id='create-title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <label htmlFor='create-ingredients'>
        Ingredients (separate each ingredient with a semicolon):{' '}
      </label>
      <textarea
        style={{ display: 'block', width: '100%', height: '150px' }}
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        rows={12}
      />
      <br />
      <br />
      <label htmlFor='create-instructions'>
        Instructions (separate each step with a semicolon):{' '}
      </label>
      <textarea
        style={{ display: 'block', width: '100%', height: '150px' }}
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
      />
      <br />
      <br />
      <label htmlFor='create-imgurl'>Image URL: </label>
      <input
        style={{ width: '100%' }}
        type='text'
        name='imgurl'
        id='imgurl'
        value={imgurl}
        onChange={(e) => setImageURL(e.target.value)}
      />
      <br />
      <br />
      <input
        type='submit'
        value={loading ? 'Creating...' : 'Create'}
        disabled={!title || loading}
      />
      {data?.createRecipe ? (
        <>
          <br />
          <br />
          Recipe{' '}
          <Link
            to={`/recipes/${data.createRecipe.id}/${slug(
              data.createRecipe.title,
            )}`}
          >
            {data.createRecipe.title}
          </Link>{' '}
          created successfully!
        </>
      ) : null}
    </form>
  )
}
