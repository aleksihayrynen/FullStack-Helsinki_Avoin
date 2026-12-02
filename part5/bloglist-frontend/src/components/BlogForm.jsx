import { useState } from 'react'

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
            <h2>create new</h2>
            <div>
                <label>
                    title
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    author
                    <input type="text" value={author} onChange={e => setAuthor(e.target.value)} />
                </label>
            </div>
            <div>
                <label>
                    url
                    <input type="text" value={url} onChange={e => setUrl(e.target.value)} />
                </label>
            </div>
            <button type="submit">create</button>
        </form>
    )
}

export default BlogForm