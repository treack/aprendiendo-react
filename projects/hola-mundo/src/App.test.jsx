import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'

describe('App', () => {
  it('renders one card per user', () => {
    render(<App />)

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByText('@midudev')).toBeInTheDocument()
    expect(screen.getByText('@ivanquintero')).toBeInTheDocument()
  })

  it('passes the initial following state of each user', () => {
    render(<App />)

    expect(screen.getByText('Siguiendo')).toBeInTheDocument()
    expect(screen.getByText('Seguir')).toBeInTheDocument()
  })
})
