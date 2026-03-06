import { BrowserRouter as Router, Switch, Route } from 'react-router-dom'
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
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/repositories" exact component={Repository} />
          <Route path="/repositories/:repoName" exact component={RepositoryItemDetails} />
          <Route path="/analysis" exact component={Analysis} />
          <Route component={NotFound} />
        </Switch>
      </Router>
    </UserProvider>
  )
}

export default App
