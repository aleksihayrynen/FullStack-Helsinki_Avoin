const BlogForm = ({
    title,
    author,
    url,
    onTitleChange,
    onAuthorChange,
    onUrlChange,
    onSubmit,
}) => (
    <form onSubmit={onSubmit}>
        <h2>create new</h2>
        <div>
            <label>
                title
                <input type="text" value={title} onChange={onTitleChange} />
            </label>
        </div>
        <div>
            <label>
                author
                <input type="text" value={author} onChange={onAuthorChange} />
            </label>
        </div>
        <div>
            <label>
                url
                <input type="text" value={url} onChange={onUrlChange} />
            </label>
        </div>
        <button type="submit">create</button>
    </form>
)

export default BlogForm