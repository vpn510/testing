import { Link } from 'react-router-dom'
import '../styles/NotFound.css'

const NotFound = () => {
  return (
    <main className="not-found-main">
      <div className="not-found-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/not-found.png"
          alt="page not found"
          className="not-found-image"
        />
        <h1 className="not-found-heading">PAGE NOT FOUND</h1>
        <p className="not-found-text">
          we are sorry, the page you requested could not be found Please go back to the homepage.
        </p>
        <Link to="/">
          <button className="go-home-button">Go to Home</button>
        </Link>
      </div>
    </main>
  )
}

export default NotFound
