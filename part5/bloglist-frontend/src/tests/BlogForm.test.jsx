import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from '../components/BlogForm'

describe('<BlogForm />', () => {
  test('calls createBlog with the right details when a blog is created', async () => {
    const createBlog = vi.fn()
    const userSession = userEvent.setup()

    render(<BlogForm createBlog={createBlog} />)

    await userSession.type(screen.getByLabelText('title'), 'Testing forms')
    await userSession.type(screen.getByLabelText('author'), 'Ann Tester')
    await userSession.type(screen.getByLabelText('url'), 'http://example.com/forms')

    await userSession.click(screen.getByRole('button', { name: 'create' }))

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({
      title: 'Testing forms',
      author: 'Ann Tester',
      url: 'http://example.com/forms',
    })
  })
})