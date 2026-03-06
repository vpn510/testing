import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'
import { UserProvider } from '../context/UserContext'
import Analysis from '../pages/Analysis'

describe('Analysis Page', () => {
  const renderWithProviders = (component) => {
    return render(
      <UserProvider>
        <Router>
          {component}
        </Router>
      </UserProvider>
    )
  }

  test('Test Case 7-11: Should show "No Data Found" when username is empty', () => {
    renderWithProviders(<Analysis />)

    const image = screen.getByAltText('empty analysis')
    expect(image).toBeInTheDocument()

    const heading = screen.getByRole('heading', { name: /No Data Found/i })
    expect(heading).toBeInTheDocument()

    const paragraph = screen.getByText(
      'GitHub username is empty, please provide a valid username for Analysis'
    )
    expect(paragraph).toBeInTheDocument()

    const button = screen.getByRole('button', { name: /Go to Home/i })
    expect(button).toBeInTheDocument()
  })

  test('Test Case 13: Should show empty analysis image when username is empty', () => {
    renderWithProviders(<Analysis />)

    const emptyImage = screen.getByAltText('empty analysis')
    expect(emptyImage).toBeInTheDocument()
  })
})
