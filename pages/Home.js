import { useContext, useState } from 'react'
import { HiOutlineSearch } from 'react-icons/hi'
import { RiBuildingLine } from 'react-icons/ri'
import { IoMdLink } from 'react-icons/io'
import { IoLocationOutline } from 'react-icons/io5'
import Header from '../components/Header'
import LoaderComponent from '../components/Loader'
import { UserContext } from '../context/UserContext'
import { fetchUserProfile } from '../services/githubService'
import '../styles/Home.css'

const Home = () => {
  const { username, setUsername } = useContext(UserContext)
  const [searchInput, setSearchInput] = useState('')
  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const handleSearch = async () => {
    if (searchInput.trim() === '') return

    setLoading(true)
    setError(false)

    try {
      const response = await fetchUserProfile(searchInput)
      if (response.ok) {
        const data = await response.json()
        setUsername(searchInput)
        setProfileData(data)
        setSearchInput('')
      } else {
        setError(true)
      }
    } catch (err) {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <>
      <Header />
      <main className="home-main">
        <div className="home-container">
          {!profileData && !error && (
            <div className="home-intro">
              <img
                src="https://assets.ccbp.in/frontend/react-js/github-profile-visualizer-home-page.png"
                alt="github profile visualizer home page"
                className="home-image"
              />
              <h1 className="home-heading">GitHub Profile Visualizer</h1>
            </div>
          )}

          <div className="search-section">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter GitHub username"
              className="search-input"
            />
            <button
              onClick={handleSearch}
              data-testid="searchButton"
              className="search-button"
            >
              <HiOutlineSearch size={20} />
            </button>
          </div>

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
                  setProfileData(null)
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {profileData && !loading && (
            <div className="profile-section">
              <div className="profile-header">
                <img
                  src={profileData.avatar_url}
                  alt={profileData.name}
                  className="profile-image"
                />
                <div className="profile-info">
                  <h2 className="profile-name">{profileData.name}</h2>
                  <p className="profile-login">@{profileData.login}</p>
                  {profileData.bio && (
                    <p className="profile-bio">{profileData.bio}</p>
                  )}
                </div>
              </div>

              <div className="profile-stats">
                <div className="stat-item">
                  <p className="stat-label">BIO</p>
                  <p className="stat-value">{profileData.bio || 'N/A'}</p>
                </div>
                <div className="stat-item">
                  <p className="stat-label">FOLLOWERS</p>
                  <p className="stat-value">{profileData.followers}</p>
                </div>
                <div className="stat-item">
                  <p className="stat-label">FOLLOWING</p>
                  <p className="stat-value">{profileData.following}</p>
                </div>
                <div className="stat-item">
                  <p className="stat-label">PUBLIC REPOS</p>
                  <p className="stat-value">{profileData.public_repos}</p>
                </div>
              </div>

              <div className="profile-details">
                {profileData.company && (
                  <div className="detail-item">
                    <RiBuildingLine className="detail-icon" />
                    <div>
                      <p className="detail-label">Company</p>
                      <p className="detail-value">{profileData.company}</p>
                    </div>
                  </div>
                )}
                {profileData.blog && (
                  <div className="detail-item">
                    <IoMdLink className="detail-icon" />
                    <div>
                      <p className="detail-label">Blog</p>
                      <p className="detail-value">
                        <a href={profileData.blog} target="_blank" rel="noopener noreferrer">
                          {profileData.blog}
                        </a>
                      </p>
                    </div>
                  </div>
                )}
                {profileData.location && (
                  <div className="detail-item">
                    <IoLocationOutline className="detail-icon" />
                    <div>
                      <p className="detail-label">Location</p>
                      <p className="detail-value">{profileData.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default Home
