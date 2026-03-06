import { render, screen } from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'
import { UserProvider } from '../context/UserContext'
import Repository from '../pages/Repository'

describe('Repository Page', () => {
  const renderWithProviders = (component) => {
    return render(
      <UserProvider>
        <Router>
          {component}
        </Router>
      </UserProvider>
    )
  }

  test('Test Case 82-85: Should show "No Data Found" when username is empty', () => {
    renderWithProviders(<Repository />)

    const image = screen.getByAltText('empty repositories')
    expect(image).toBeInTheDocument()

    const heading = screen.getByRole('heading', { name: /No Data Found/i })
    expect(heading).toBeInTheDocument()

    const paragraph = screen.getByText(
      'GitHub username is empty, please provide a valid username for Repositories'
    )
    expect(paragraph).toBeInTheDocument()

    const button = screen.getByRole('button', { name: /Go to Home/i })
    expect(button).toBeInTheDocument()
  })

  test('Test Case 88: Should show empty repositories image when username is empty', () => {
    renderWithProviders(<Repository />)

    const emptyImage = screen.getByAltText('empty repositories')
    expect(emptyImage).toBeInTheDocument()
  })

  test('Test Case 38: Header should have "Home" link in Repository Route', () => {
    renderWithProviders(<Repository />)
    
    const homeLinks = screen.getAllByText('Home')
    expect(homeLinks.length).toBeGreaterThan(0)
  })
})
