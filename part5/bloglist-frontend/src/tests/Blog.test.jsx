import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'

describe('<Blog /> single blog view', () => {
  const blog = {
    id: 'blog123',
    title: 'Testing React components',
    author: 'Ann Tester',
    url: 'http://example.com/testing',
    likes: 7,
    user: { username: 'creator', name: 'Creator Person' },
  }

  const creator = { username: 'creator', name: 'Creator Person' }
  const otherUser = { username: 'other', name: 'Other Person' }

  describe('when nobody is logged in', () => {
    beforeEach(() => {
      render(<Blog blog={blog} user={null} />)
    })

    test('shows blog details and likes', () => {
      screen.getByText('Testing React components', { exact: false })
      screen.getByText('http://example.com/testing')
      screen.getByText('likes 7', { exact: false })
      screen.getByText('added by Creator Person')
    })

    test('shows no buttons', () => {
      expect(screen.queryByRole('button')).toBeNull()
    })
  })

  describe('when logged in as a user who is not the creator', () => {
    beforeEach(() => {
      render(<Blog blog={blog} user={otherUser} />)
    })

    test('shows the like button', () => {
      screen.getByRole('button', { name: 'like' })
    })

    test('does not show the remove button', () => {
      expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
    })
  })

  describe('when logged in as the creator', () => {
    test('shows both like and remove buttons', () => {
      render(<Blog blog={blog} user={creator} />)

      screen.getByRole('button', { name: 'like' })
      screen.getByRole('button', { name: 'remove' })
    })

    test('clicking like twice calls the handler twice', async () => {
      const mockHandler = vi.fn()
      render(<Blog blog={blog} user={creator} onLike={mockHandler} />)

      const userSession = userEvent.setup()
      const likeButton = screen.getByRole('button', { name: 'like' })
      await userSession.click(likeButton)
      await userSession.click(likeButton)

      expect(mockHandler.mock.calls).toHaveLength(2)
    })
  })
})