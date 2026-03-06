import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import Header from '../components/Header'
import LoaderComponent from '../components/Loader'
import { UserContext } from '../context/UserContext'
import { fetchUserAnalysis } from '../services/githubService'
import '../styles/Analysis.css'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6']

const Analysis = () => {
  const { username } = useContext(UserContext)
  const [analysisData, setAnalysisData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!username) return

    const fetchAnalysis = async () => {
      setLoading(true)
      setError(false)

      try {
        const response = await fetchUserAnalysis(username)
        if (response.ok) {
          const data = await response.json()
          setAnalysisData(data)
        } else {
          setError(true)
        }
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalysis()
  }, [username])

  if (!username) {
    return (
      <>
        <Header />
        <main className="analysis-main">
          <div className="no-data-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/empty-analysis.png"
              alt="empty analysis"
              className="no-data-image"
            />
            <h1>No Data Found</h1>
            <p>GitHub username is empty, please provide a valid username for Analysis</p>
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
      <main className="analysis-main">
        <div className="analysis-container">
          <h1 className="analysis-title">Analysis</h1>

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

          {!loading && !error && analysisData && (
            <div className="analysis-content">
              <div className="user-section">
                <img
                  src={analysisData.user.avatarUrl}
                  alt={analysisData.user.login}
                  className="user-avatar"
                />
                <h2 className="user-name">{analysisData.user.login}</h2>
              </div>

              <div className="chart-section">
                <div className="chart-container">
                  <h3>Commit History (Quarterly)</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={convertQuarterData(analysisData.quarterCommitCount)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="quarter"
                        angle={-45}
                        textAnchor="end"
                        height={80}
                      />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="commits"
                        stroke="#3B82F6"
                        dot={false}
                        name="Commits"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-container">
                  <h3>Language Per Repos</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={convertToChartData(analysisData.langRepoCount)}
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
                        {convertToChartData(analysisData.langRepoCount).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-container">
                  <h3>Language Per Commits</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={convertToChartData(analysisData.langCommitCount)}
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
                        {convertToChartData(analysisData.langCommitCount).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-container">
                  <h3>Commits Per Repo (Top 10)</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={convertToChartData(analysisData.repoCommitCount)}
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
                        {convertToChartData(analysisData.repoCommitCount).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

const convertToChartData = (data) => {
  return Object.entries(data).map(([name, value]) => ({
    name,
    value,
  }))
}

const convertQuarterData = (data) => {
  return Object.entries(data).map(([quarter, commits]) => ({
    quarter,
    commits,
  }))
}

export default Analysis
