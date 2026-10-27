import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'
import { useState } from 'react'

export function Recipe({
  title,
  ingredients,
  instructions,
  imgurl,
  author,
  id,
  likes = 0,
  onLike,
  fullRecipe = false,
}) {
  const [isLiking, setIsLiking] = useState(false)

  const handleLike = async () => {
    if (isLiking) return
    setIsLiking(true)
    try {
      await onLike()
    } finally {
      setIsLiking(false)
    }
  }

  return (
    <article>
      {fullRecipe ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/recipes/${id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {fullRecipe && (
        <>
          <div>Ingredients:</div>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
          <div>Instructions:</div>
          <ul>
            {instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ul>
          <div>
            <img
              src={imgurl}
              alt={title}
              style={{ width: '100%', height: '300px', objectFit: 'cover' }}
            />
          </div>
        </>
      )}
      {author && (
        <em>
          Written by <User {...author} />
        </em>
      )}
      <br />
      <br />
      <div>{likes} likes!</div>
      <br />
      <div>
        {onLike && (
          <button onClick={handleLike} disabled={isLiking}>
            Like/unlike this recipe.
          </button>
        )}
      </div>
    </article>
  )
}

Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.arrayOf(PropTypes.string),
  instructions: PropTypes.arrayOf(PropTypes.string),
  imgurl: PropTypes.string,
  author: PropTypes.shape(User.propTypes),
  id: PropTypes.string.isRequired,
  likes: PropTypes.number,
  fullRecipe: PropTypes.bool,
  onLike: PropTypes.func,
}
