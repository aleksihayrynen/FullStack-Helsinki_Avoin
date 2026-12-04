import { useState } from 'react'
import { TextField, Button, Stack, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    createBlog({ title: title, author: author, url: url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ maxWidth: 480 }}>
        <Typography variant="h5">create new</Typography>
        <TextField label="title" value={title} onChange={e => setTitle(e.target.value)} />
        <TextField label="author" value={author} onChange={e => setAuthor(e.target.value)} />
        <TextField label="url" value={url} onChange={e => setUrl(e.target.value)} />
        <Button type="submit" variant="contained">create</Button>
      </Stack>
    </form>
  )
}

export default BlogForm