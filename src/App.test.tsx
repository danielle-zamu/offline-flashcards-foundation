import { render, screen } from '@testing-library/react'
import { HashRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('application shell', () => {
  it('renders the foundation home screen', () => {
    render(<HashRouter><App /></HashRouter>)
    expect(screen.getByRole('heading', { name: 'Your study space is ready.' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
  })
})
