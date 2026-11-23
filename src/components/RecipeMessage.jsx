import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

export function RecipeMessage({ username, message, link }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 10000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        style={{
          backgroundColor: '#222',
          color: '#fff',
          padding: '14px 18px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <strong>{username}:</strong> {message}
        {link && <Link to={link}> View Recipe</Link>}
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label='Close notification'
        style={{
          color: '#aaa',
          fontSize: '16px',
          cursor: 'pointer',
          lineHeight: '1',
        }}
      >
        Click to dismiss
      </button>
    </>
  )
}

RecipeMessage.propTypes = {
  username: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  link: PropTypes.string,
}
