import { Link } from 'react-router-dom'

const BlogList = ({ blogs }) => (
    <div>
        {blogs.map(blog => (
            <div key={blog.id} className="blog">
                <Link to={`/blogs/${blog.id}`}>
                    {blog.title} {blog.author}
                </Link>
            </div>
        ))}
    </div>
)

export default BlogList