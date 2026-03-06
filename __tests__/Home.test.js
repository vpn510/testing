import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter as Router } from 'react-router-dom'
import { UserProvider } from '../context/UserContext'
import Home from '../pages/Home'

describe('Home Page', () => {
  const renderWithProviders = (component) => {
    return render(
      <UserProvider>
        <Router>
          {component}
        </Router>
      </UserProvider>
    )
  }

  test('Test Case 48: Should have search input with type="search"', () => {
    renderWithProviders(<Home />)
    const searchInput = screen.getByDisplayValue('')
    expect(searchInput).toHaveAttribute('type', 'search')
  })

  test('Test Case 50: Should have search button with data-testid="searchButton"', () => {
    renderWithProviders(<Home />)
    const searchButton = screen.getByTestId('searchButton')
    expect(searchButton).toBeInTheDocument()
  })

  test('Test Case 51: Should display main heading "GitHub Profile Visualizer"', () => {
    renderWithProviders(<Home />)
    const headings = screen.getAllByText('GitHub Profile Visualizer')
    expect(headings.length).toBeGreaterThan(0)
  })

  test('Test Case 52: Should display home page image with correct alt text', () => {
    renderWithProviders(<Home />)
    const image = screen.getByAltText('github profile visualizer home page')
    expect(image).toBeInTheDocument()
  })

  test('Test Case 33-34: Header should have "GitHub Profile Visualizer" title', () => {
    renderWithProviders(<Home />)
    const heading = screen.getByRole('heading', { name: /GitHub Profile Visualizer/i })
    expect(heading).toBeInTheDocument()
  })

  test('Test Case 37: Header should have "Home" link', () => {
    renderWithProviders(<Home />)
    const homeLinks = screen.getAllByText('Home')
    expect(homeLinks.length).toBeGreaterThan(0)
  })

  test('Test Case 41: Header should have "Repositories" link', () => {
    renderWithProviders(<Home />)
    const reposLink = screen.getByText('Repositories')
    expect(reposLink).toBeInTheDocument()
  })

  test('Test Case 42: Header should have "Analysis" link', () => {
    renderWithProviders(<Home />)
    const analysisLink = screen.getByText('Analysis')
    expect(analysisLink).toBeInTheDocument()
  })
})
