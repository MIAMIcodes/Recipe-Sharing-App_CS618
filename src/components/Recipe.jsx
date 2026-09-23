import PropTypes from 'prop-types'
import { User } from './User.jsx'

export function Recipe({ title, ingredients, instructions, imgurl, author }) {
  return (
    <article>
      <h3>{title}</h3>
      <div>{ingredients}</div>
      <div>{instructions}</div>
      <div>{imgurl}</div>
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
