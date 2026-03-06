import { Link } from 'react-router-dom'
import '../styles/Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-title">
          <h1>GitHub Profile Visualizer</h1>
        </Link>
        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/repositories" className="nav-link">Repositories</Link>
            </li>
            <li className="nav-item">
              <Link to="/analysis" className="nav-link">Analysis</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
