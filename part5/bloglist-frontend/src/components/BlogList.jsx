import { Link } from 'react-router-dom'
import { Paper, Stack, Typography } from '@mui/material'

const BlogList = ({ blogs }) => (
    <Stack spacing={1.5}>
        <Typography variant="h5">blogs</Typography>
        {blogs.map(blog => (
            <Paper key={blog.id} className="blog" variant="outlined" sx={{ p: 2 }}>
                <Typography component={Link} to={`/blogs/${blog.id}`} color="inherit" sx={{ textDecoration: 'none' }}>
                    {blog.title} {blog.author}
                </Typography>
            </Paper>
        ))}
    </Stack>
)

export default BlogList