import { RecipeList } from '../components/RecipeList.jsx'
import { CreateRecipe } from '../components/CreateRecipe.jsx'
import { RecipeFilter } from '../components/RecipeFilter.jsx'
import { RecipeSorting } from '../components/RecipeSorting.jsx'
import { Header } from '../components/Header.jsx'
import { Status } from '../components/Status.jsx'
import { MessageRoom } from '../components/MessageRoom.jsx'
import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useQuery as useGraphQLQuery } from '@apollo/client/react/index.js'
import { GET_RECIPES, GET_RECIPES_BY_AUTHOR } from '../api/graphql/recipes.js'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function RecipeSite() {
  const [author, setAuthor] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('descending')

  const recipesQuery = useGraphQLQuery(
    author ? GET_RECIPES_BY_AUTHOR : GET_RECIPES,
    {
      variables: { author, options: { sortBy, sortOrder } },
    },
  )

  useEffect(() => {
    recipesQuery.refetch()
  }, [author, sortBy, sortOrder, recipesQuery])

  const recipes =
    recipesQuery.data?.recipesByAuthor ?? recipesQuery.data?.recipes ?? []
  const { status } = useSocket()

  return (
    <div style={{ padding: 8 }}>
      <Helmet>
        <title>Recipe Repository!</title>
        <meta
          name='description'
          content='A repository of recipes created by users.'
        />
      </Helmet>
      <Header />
      <br />
      <hr />
      <br />
      <Status />
      <br />
      <hr />
      {status === 'connected' && <MessageRoom />}
      <br />
      <CreateRecipe />
      <br />
      <hr />
      Filter by:
      <RecipeFilter
        field='author'
        value={author}
        onChange={(value) => setAuthor(value)}
      />
      <br />
      <RecipeSorting
        fields={['createdAt', 'updatedAt', 'likes']}
        value={sortBy}
        onChange={(value) => setSortBy(value)}
        orderValue={sortOrder}
        onOrderChange={(orderValue) => setSortOrder(orderValue)}
      />
      <hr />
      <RecipeList recipes={recipes} />
    </div>
  )
}
