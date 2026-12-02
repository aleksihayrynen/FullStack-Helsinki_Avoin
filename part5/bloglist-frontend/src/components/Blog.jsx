import { useState } from 'react'

const Blog = ({ blog, user, onLike, onDelete }) => {

  const [detailsVisible, setDetailsVisible] = useState(false)


  const isOwner = user && blog.user && blog.user.username === user.username
  // console.log('owner check', { loggedIn: user, blogUser: blog.user })

  return (
    <div className="blog">
      <div>
        {blog.title} {blog.author}{' '}
        <button onClick={() => setDetailsVisible(!detailsVisible)}>
          {detailsVisible ? 'hide' : 'view'}
        </button>
      </div>

      {detailsVisible && (
        <div>
          <div>{blog.url}</div>
          <div>
            likes {blog.likes}{' '}
            <button onClick={() => onLike(blog)}>like</button>
          </div>
          <div>{blog.user && blog.user.name}</div>
          {isOwner && <button onClick={() => onDelete(blog)}>remove</button>}
        </div>
      )}
    </div>
  )
}

export default Blog