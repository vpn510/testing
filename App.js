import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import Home from './pages/Home'
import Repository from './pages/Repository'
import RepositoryItemDetails from './pages/RepositoryItemDetails'
import Analysis from './pages/Analysis'
import NotFound from './pages/NotFound'
import './styles/App.css'

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/repositories" element={<Repository />} />
          <Route path="/repositories/:repoName" element={<RepositoryItemDetails />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </UserProvider>
  )
}

export default App
