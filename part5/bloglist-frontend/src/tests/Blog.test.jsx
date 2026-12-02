import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'


describe('<Blog />', () => {
  const blog = {
    title: 'Testing React components',
    author: 'Ann Tester',
    url: 'http://example.com/testing',
    likes: 7,
    user: { username: 'testi', name: 'Testi Person' },
  }

  const user = { username: 'testi', name: 'Testi Person' }

  test('renders title and author by default', () => {
    render(<Blog blog={blog} user={user} />)

    screen.getByText('Testing React components', { exact: false })
    screen.getByText('Ann Tester', { exact: false })
  })

  test('does not render url or likes by default', () => {
    render(<Blog blog={blog} user={user} />)

    const url = screen.queryByText('http://example.com/testing')
    const likes = screen.queryByText('likes 7', { exact: false })

    expect(url).toBeNull()
    expect(likes).toBeNull()
  })

  test('shows url, likes and user after clicking view', async () => {
    render(<Blog blog={blog} user={user} />)

    const userSession = userEvent.setup()
    await userSession.click(screen.getByText('view'))

    screen.getByText('http://example.com/testing')
    screen.getByText('likes 7', { exact: false })
    screen.getByText('Testi Person')
  })

  test('clicking like twice calls the event handler twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={blog} user={user} onLike={mockHandler} />)

    const userSession = userEvent.setup()

    await userSession.click(screen.getByRole('button', { name: 'view' }))

    const likeButton = screen.getByRole('button', { name: 'like' })
    await userSession.click(likeButton)
    await userSession.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })

})