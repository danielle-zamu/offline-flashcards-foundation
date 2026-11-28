import { render, screen } from '@testing-library/react'
import { HashRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('application shell', () => {
  it('renders the Phase 2 home screen', () => {
    render(<HashRouter><App /></HashRouter>)
    expect(screen.getByRole('heading', { name: 'Test local persistence safely.' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
  })
})
