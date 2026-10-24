import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { Link } from 'react-router-dom'
import slug from 'slug'

export function Recipe({
  title,
  ingredients,
  instructions,
  imgurl,
  author,
  id,
  fullRecipe = false,
}) {
  return (
    <article>
      {fullRecipe ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/recipes/${id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {fullRecipe && <div>{fullRecipe}</div>}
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
      {author && (
        <em>
          <br />
          Written by <User {...author} />
        </em>
      )}
    </article>
  )
}

Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.string,
  instructions: PropTypes.string,
  imgurl: PropTypes.string,
  author: PropTypes.shape(User.propTypes),
  id: PropTypes.string.isRequired,
  fullRecipe: PropTypes.bool,
}
