import { Card, CardContent, Typography, Button, Link, Stack } from '@mui/material'

const Blog = ({ blog, user, onLike, onDelete }) => {
  if (!blog) {
    return null
  }

  const isOwner = user && blog.user && blog.user.username === user.username

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          by {blog.author}
        </Typography>
        <Typography gutterBottom>
          <Link href={blog.url}>{blog.url}</Link>
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Added by {blog.user && blog.user.name}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Typography>{blog.likes} likes</Typography>
          {user && (
            <Button variant="outlined" size="small" onClick={() => onLike(blog)}>
              like
            </Button>
          )}
          {isOwner && (
            <Button variant="outlined" size="small" color="error" onClick={() => onDelete(blog)}>
              remove
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}

export default Blog