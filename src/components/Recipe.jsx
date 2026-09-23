import PropTypes from 'prop-types'
import { User } from './User.jsx'

export function Recipe({ title, ingredients, instructions, imgurl, author }) {
  return (
    <article>
      <h3>{title}</h3>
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
          Written by <User id={author} />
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
  author: PropTypes.string,
}
