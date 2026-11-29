import { useMutation as useGraphQLMutation } from '@apollo/client/react/index.js'
import { CREATE_RECIPE } from '../api/graphql/recipes.js'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'
import { useChat } from '../hooks/useChat.js'

export function CreateRecipe() {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [instructions, setInstructions] = useState('')
  const [imgurl, setImageURL] = useState('')
  const [token] = useAuth()
  const { sendMessage } = useChat()

  const [createRecipe, { loading, data }] = useGraphQLMutation(CREATE_RECIPE, {
    refetchQueries: 'active',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ingredientsArray = ingredients
      .split(';')
      .map((step) => step.trim())
      .filter((step) => step !== '')
    const instructionsArray = instructions
      .split(';')
      .map((step) => step.trim())
      .filter((step) => step !== '')

    try {
      const response = await createRecipe({
        context: { headers: { Authorization: `Bearer ${token}` } },
        variables: {
          title,
          ingredients: ingredientsArray,
          instructions: instructionsArray,
          imgurl,
        },
      })
      const recipe = response?.data?.createRecipe
      if (recipe) {
        sendMessage({
          message: `just posted a new recipe: "${recipe.title}"!`,
          link: `/recipes/${recipe.id}/${slug(recipe.title)}`,
        })
      }
    } catch (error) {
      console.error('Error creating recipe:', error)
    }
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
