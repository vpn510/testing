import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import LoaderComponent from '../components/Loader'
import { UserContext } from '../context/UserContext'
import { fetchUserRepositories } from '../services/githubService'
import '../styles/Repository.css'

const Repository = () => {
  const { username } = useContext(UserContext)
  const [repositories, setRepositories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!username) return

    const fetchRepos = async () => {
      setLoading(true)
      setError(false)

      try {
        const response = await fetchUserRepositories(username)
        if (response.ok) {
          const data = await response.json()
          setRepositories(data || [])
        } else {
          setError(true)
        }
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [username])

  if (!username) {
    return (
      <>
        <Header />
        <main className="repository-main">
          <div className="no-data-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/empty-repositories.png"
              alt="empty repositories"
              className="no-data-image"
            />
            <h1>No Data Found</h1>
            <p>GitHub username is empty, please provide a valid username for Repositories</p>
            <Link to="/">
              <button>Go to Home</button>
            </Link>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="repository-main">
        <div className="repository-container">
          <h1 className="repository-title">Repositories</h1>

          {loading && <LoaderComponent />}

          {error && (
            <div className="failure-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-view.png"
                alt="failure view"
                className="failure-image"
              />
              <p>Something went wrong. Please try again</p>
              <button
                onClick={() => {
                  setError(false)
                  window.location.reload()
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && repositories.length === 0 && (
            <div className="no-repos">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-repositories.png"
                alt="no repositories"
                className="no-repos-image"
              />
              <h2>No Repositories Found</h2>
            </div>
          )}

          {!loading && !error && repositories.length > 0 && (
            <ul className="repository-list">
              {repositories.map((repo) => (
                <li key={repo.id} className="repository-item" data-testid="repoItem">
                  <Link to={`/repositories/${repo.name}`} className="repo-link">
                    <div className="repo-content">
                      <div className="repo-header">
                        <img
                          src={repo.owner.avatar_url}
                          alt={repo.owner.login}
                          className="repo-owner-image"
                        />
                        <div className="repo-info">
                          <h3 className="repo-name">{repo.name}</h3>
                          <p className="repo-owner">@{repo.owner.login}</p>
                        </div>
                      </div>
                      <div className="repo-stats">
                        {repo.language && (
                          <span className="repo-language">{repo.language}</span>
                        )}
                        <span className="repo-stars">⭐ {repo.stargazers_count}</span>
                        <span className="repo-forks">🔀 {repo.forks_count}</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </>
  )
}

export default Repository
