import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, useMatch } from 'react-router-dom'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import Menu from './components/Menu'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

import { Container } from '@mui/material'

import './index.css'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState({ message: null, type: null })

  const match = useMatch('/blogs/:id')
  const blogToShow = match ? blogs.find(blog => blog.id === match.params.id) : null

  const navigate = useNavigate()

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
      navigate('/')
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('blogappuser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const addBlog = async blogObject => {
    try {
      const savedBlog = await blogService.create(blogObject)
      const blogWithUser = {
        ...savedBlog,
        user: { username: user.username, name: user.name, id: savedBlog.user },
      }
      setBlogs(blogs.concat(blogWithUser))
      showNotification(
        `a new blog "${savedBlog.title}" by ${savedBlog.author} added`,
        'success'
      )
      navigate('/')
    } catch {
      showNotification('could not add blog, check title, author and url', 'error')
    }
  }

  const likeBlog = async blogToLike => {
    try {
      if (!user) {
        showNotification('log in to like blogs', 'error')
        return
      }
      const updatedBlog = await blogService.update(blogToLike.id, {
        title: blogToLike.title,
        author: blogToLike.author,
        url: blogToLike.url,
        likes: blogToLike.likes + 1,
      })

      setBlogs(
        blogs.map(blog =>
          blog.id === blogToLike.id ? { ...blog, likes: updatedBlog.likes } : blog
        )
      )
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
      navigate('/')
    } catch {
      showNotification('could not remove blog', 'error')
    }
  }

  const blogsSortedByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Menu user={user} onLogout={handleLogout} />
      <Notification message={notification.message} type={notification.type} />

      <Routes>
        <Route path="/" element={<BlogList blogs={blogsSortedByLikes} />} />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blogToShow}
              user={user}
              onLike={likeBlog}
              onDelete={removeBlog}
            />
          }
        />
        <Route
          path="/login"
          element={
            user === null ? <LoginForm login={handleLogin} /> : <Navigate replace to="/" />
          }
        />
        <Route
          path="/create"
          element={
            user === null ? (
              <Navigate replace to="/login" />
            ) : (
              <BlogForm createBlog={addBlog} />
            )
          }
        />
      </Routes>
    </Container>
  )
}

export default App