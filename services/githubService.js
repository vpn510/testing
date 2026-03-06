const API_KEY = '289234723783_38' // Replace with actual GitHub personal access token

export const fetchUserProfile = async (username) => {
  const apiUrl = `https://apis2.ccbp.in/gpv/profile-details/${username}?api_key=${API_KEY}`
  const response = await fetch(apiUrl)
  return response
}

export const fetchUserRepositories = async (username) => {
  const apiUrl = `https://apis2.ccbp.in/gpv/repos/${username}?api_key=${API_KEY}`
  const response = await fetch(apiUrl)
  return response
}

export const fetchRepositoryDetails = async (username, repoName) => {
  const apiUrl = `https://apis2.ccbp.in/gpv/specific-repo/${username}/${repoName}?api_key=${API_KEY}`
  const response = await fetch(apiUrl)
  return response
}

export const fetchUserAnalysis = async (username) => {
  const apiUrl = `https://apis2.ccbp.in/gpv/profile-summary/${username}?api_key=${API_KEY}`
  const response = await fetch(apiUrl)
  return response
}
