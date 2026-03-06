import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../components/Header'
import LoaderComponent from '../components/Loader'
import { UserContext } from '../context/UserContext'
import { fetchRepositoryDetails } from '../services/githubService'
import '../styles/RepositoryItemDetails.css'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

const RepositoryItemDetails = () => {
  const { repoName } = useParams()
  const { username } = useContext(UserContext)
  const [repoData, setRepoData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!username) return

    const fetchDetails = async () => {
      setLoading(true)
      setError(false)

      try {
        const response = await fetchRepositoryDetails(username, repoName)
        if (response.ok) {
          const data = await response.json()
          setRepoData(data)
        } else {
          setError(true)
        }
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [username, repoName])

  if (!username) {
    return (
      <>
        <Header />
        <main className="repo-details-main">
          <div className="failure-view">
            <img
              src="https://assets.ccbp.in/frontend/react-js/failure-view.png"
              alt="failure view"
            />
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="repo-details-main">
        <div className="repo-details-container">
          <h1 className="details-title">Repositories</h1>

          {loading && <LoaderComponent />}

          {error && (
            <div className="failure-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-view.png"
                alt="failure view"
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

          {!loading && !error && repoData && (
            <div className="repo-details-content">
              <div className="repo-details-header">
                <h2>{repoData.name}</h2>
                <p>{repoData.description || 'No description'}</p>
              </div>

              <div className="repo-details-stats">
                <div className="stat">
                  <span className="stat-label">⭐ Stars</span>
                  <span className="stat-value">{repoData.stargazers_count}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">🔀 Forks</span>
                  <span className="stat-value">{repoData.forks_count}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">👁 Watchers Counts</span>
                  <span className="stat-value">{repoData.watchers_count}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">🐛 Issues Counts</span>
                  <span className="stat-value">{repoData.open_issues_count}</span>
                </div>
              </div>

              {repoData.contributors && repoData.contributors.length > 0 && (
                <div className="contributors-section">
                  <h3>Contributors</h3>
                  <div className="contributors-list">
                    {repoData.contributors.map((contributor) => (
                      <div key={contributor.id} className="contributor-item">
                        <img
                          src={contributor.avatar_url}
                          alt="contributor profile"
                          className="contributor-avatar"
                        />
                        <div className="contributor-info">
                          <p className="contributor-name">{contributor.login}</p>
                          <p className="contributor-contributions">
                            {contributor.contributions} contributions
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {repoData.lanuages && repoData.lanuages.length > 0 && (
                <div className="languages-section">
                  <h3>Languages</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={repoData.lanuages}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {repoData.lanuages.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>

                  <ul className="languages-list">
                    {repoData.lanuages.map((lang) => (
                      <li key={lang.name} className="language-item">
                        <span className="language-name">{lang.name}</span>
                        <span className="language-value">{lang.value} bytes</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default RepositoryItemDetails
