import { render, screen } from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'
import NotFound from '../pages/NotFound'

describe('NotFound Component', () => {
  test('Test Case 1: Should display image with alt "page not found"', () => {
    render(
      <Router>
        <NotFound />
      </Router>
    )
    const imageElement = screen.getByAltText('page not found')
    expect(imageElement).toBeInTheDocument()
  })

  test('Test Case 2: Should display heading with text "PAGE NOT FOUND"', () => {
    render(
      <Router>
        <NotFound />
      </Router>
    )
    const headingElement = screen.getByRole('heading', { name: /PAGE NOT FOUND/i })
    expect(headingElement).toBeInTheDocument()
  })

  test('Test Case 3: Should display paragraph with correct text', () => {
    render(
      <Router>
        <NotFound />
      </Router>
    )
    const paragraphElement = screen.getByText(
      'we are sorry, the page you requested could not be found Please go back to the homepage.'
    )
    expect(paragraphElement).toBeInTheDocument()
  })

  test('Test Case 4 & 5: Should display button with "Go to Home" text wrapped with Link', () => {
    render(
      <Router>
        <NotFound />
      </Router>
    )
    const buttonElement = screen.getByRole('button', { name: /Go to Home/i })
    expect(buttonElement).toBeInTheDocument()
  })

  test('Test Case 6: Button should navigate to home when clicked', () => {
    render(
      <Router>
        <NotFound />
      </Router>
    )
    const linkElement = screen.getByRole('link')
    expect(linkElement).toHaveAttribute('href', '/')
  })
})
