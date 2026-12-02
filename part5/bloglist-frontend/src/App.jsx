import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import Togglable from './components/Togglable'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'
import './index.css'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState({ message: null, type: null })

  const blogFormRef = useRef()

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(blogs))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('blogappuser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])


  const showNotification = (message, type) => {
    setNotification({ message: message, type: type })
    setTimeout(() => setNotification({ message: null, type: null }), 5000)
  }

  const handleLogin = async credentials => {
    try {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem('blogappuser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('blogappuser')
    blogService.setToken(null)
    setUser(null)
  }

  const addBlog = async blogObject => {
    try {
      const savedBlog = await blogService.create(blogObject)
      const blogWithUser = {
        ...savedBlog,
        user: { username: user.username, name: user.name, id: savedBlog.user },
      }
      setBlogs(blogs.concat(blogWithUser))
      blogFormRef.current.toggleVisibility()
      showNotification(
        `a new blog "${savedBlog.title}" by ${savedBlog.author} added`,
        'success'
      )
    } catch {
      showNotification('could not add blog, check title, author and url', 'error')
    }
  }

  const likeBlog = async blogToLike => {
    try {
      const updatedBlog = await blogService.update(blogToLike.id, {
        title: blogToLike.title,
        author: blogToLike.author,
        url: blogToLike.url,
        likes: blogToLike.likes + 1,
      })

      const newBlogs = blogs.map(blog => {
        if (blog.id === blogToLike.id) {
          return { ...blog, likes: updatedBlog.likes }
        } else {
          return blog
        }
      })

      setBlogs(newBlogs)
    } catch {
      showNotification('could not update likes', 'error')
    }
  }

  const removeBlog = async blogToRemove => {
    if (!window.confirm(`Remove blog ${blogToRemove.title} by ${blogToRemove.author}?`)) {
      return
    }

    try {
      await blogService.remove(blogToRemove.id)
      setBlogs(blogs.filter(blog => blog.id !== blogToRemove.id))
      showNotification(`removed ${blogToRemove.title}`, 'success')
    } catch {
      showNotification('could not remove blog', 'error')
    }
  }

  const blogsSortedByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <Notification message={notification.message} type={notification.type} />

      {user === null ? (
        <Togglable buttonLabel="login" initiallyVisible={true}>
          <LoginForm login={handleLogin} />
        </Togglable>
      ) : (
        <div>
          <h2>blogs</h2>
          <p>
            {user.name} logged in <button onClick={handleLogout}>logout</button>
          </p>

          <Togglable buttonLabel="create new blog" ref={blogFormRef}>
            <BlogForm createBlog={addBlog} />
          </Togglable>

          {blogsSortedByLikes.map(blog => (
            <Blog
              key={blog.id}
              blog={blog}
              user={user}
              onLike={likeBlog}
              onDelete={removeBlog}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default App