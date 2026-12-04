const Blog = ({ blog, user, onLike, onDelete }) => {
  if (!blog) {
    return null
  }

  const isOwner = user && blog.user && blog.user.username === user.username

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div><a href={blog.url}>{blog.url}</a></div>
      <div>
        likes {blog.likes}{' '}
        {user && <button onClick={() => onLike(blog)}>like</button>}
      </div>
      <div>added by {blog.user && blog.user.name}</div>
      {isOwner && <button onClick={() => onDelete(blog)}>remove</button>}
    </div>
  )
}

export default Blog