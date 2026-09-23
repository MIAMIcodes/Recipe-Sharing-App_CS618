import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { createRecipe } from '../api/recipes.js'

export function CreateRecipe() {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [instructions, setInstructions] = useState([])
  const [imgurl, setImageURL] = useState('')
  const [token] = useAuth()

  const queryClient = useQueryClient()

  const createRecipeMutation = useMutation({
    mutationFn: () =>
      createRecipe(token, { title, ingredients, instructions, imgurl }),
    onSuccess: () => queryClient.invalidateQueries(['recipes']),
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
    createRecipeMutation.mutate()
  }

  if (!token) return <div>Please log in to create new posts.</div>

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
        value={createRecipeMutation.isPending ? 'Creating...' : 'Create'}
        disabled={!title || createRecipeMutation.isPending}
      />
      {createRecipeMutation.isSuccess ? (
        <>
          <br />
          <br />
          Recipe created successfully!
        </>
      ) : null}
    </form>
  )
}
