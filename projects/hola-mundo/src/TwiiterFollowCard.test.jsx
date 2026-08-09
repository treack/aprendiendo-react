import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { TwiiterFollowCard } from './TwiiterFollowCard.jsx'

describe('TwiiterFollowCard', () => {
  it('renders the name, the user name and the avatar', () => {
    render(
      <TwiiterFollowCard userName="midudev" initialIsFollowing={false}>
        Miguel Ángel Durán
      </TwiiterFollowCard>
    )

    expect(screen.getByText('Miguel Ángel Durán')).toBeInTheDocument()
    expect(screen.getByText('@midudev')).toBeInTheDocument()
    expect(screen.getByAltText('El avatar')).toHaveAttribute(
      'src',
      'https://unavatar.io/midudev'
    )
  })

  it('starts as "Seguir" when initialIsFollowing is false', () => {
    render(
      <TwiiterFollowCard userName="midudev" initialIsFollowing={false}>
        Miguel Ángel Durán
      </TwiiterFollowCard>
    )

    expect(screen.getByText('Seguir')).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveClass('tw-followCard-button')
    expect(screen.getByRole('button')).not.toHaveClass('is-following')
  })

  it('starts as "Siguiendo" when initialIsFollowing is true', () => {
    render(
      <TwiiterFollowCard userName="midudev" initialIsFollowing>
        Miguel Ángel Durán
      </TwiiterFollowCard>
    )

    expect(screen.getByText('Siguiendo')).toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveClass('is-following')
  })

  it('toggles the following state when the button is clicked', async () => {
    render(
      <TwiiterFollowCard userName="midudev" initialIsFollowing={false}>
        Miguel Ángel Durán
      </TwiiterFollowCard>
    )

    const button = screen.getByRole('button')

    await userEvent.click(button)
    expect(screen.getByText('Siguiendo')).toBeInTheDocument()
    expect(button).toHaveClass('is-following')

    await userEvent.click(button)
    expect(screen.getByText('Seguir')).toBeInTheDocument()
    expect(button).not.toHaveClass('is-following')
  })
})
