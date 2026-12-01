const blogsRouter = require('express').Router()

const Blog = require('../models/blog')
const User = require('../models/user')
const { userExtractor } = require('../utils/middleware')



blogsRouter.get('/', async (request, response, next) => {
    try {
        const blogs = await Blog.find({}).populate('user', { username: 1, name: 1, id: 1 })
        response.json(blogs)
    } catch (error) {
        next(error)
    }
})

blogsRouter.get('/:id', async (request, response, next) => {
    try {
        const blog = await Blog.findById(request.params.id)

        if (blog) {
            response.json(blog)
        } else {
            response.status(404).end()
        }
    } catch (error) {
        next(error)
    }
})

blogsRouter.post('/', userExtractor, async (request, response, next) => {
    const body = request.body
    const user = await User.findById(request.user.id)

    if (!user) {
        return response.status(400).json({ error: 'userId missing or not valid' })
    }

    const blog = new Blog({
        user: user._id,
        title: body.title,
        author: body.author,
        url: body.url,
        likes: body.likes || 0, // empty string or missing likes becomes 0. Default value is set to 0 in models also
    })

    try {
        const savedBlog = await blog.save() // save() validates automatically
        user.blogs = user.blogs.concat(savedBlog._id)
        await user.save()
        response.status(201).json(savedBlog)
    } catch (error) {
        next(error) // ValidationError becomes a 400 in errorHandler
    }
})

blogsRouter.delete('/:id', userExtractor, async (request, response, next) => {
    try {
        const blog = await Blog.findById(request.params.id)

        if (!blog) {
            return response.status(404).end()
        }

        if (!blog.user || blog.user.toString() !== request.user.id.toString()) {
            return response.status(403).json({ error: 'only the creator can delete a blog' })
        }

        await blog.deleteOne()

        const user = await User.findById(request.user.id)
        user.blogs = user.blogs.filter(blogId => blogId.toString() !== blog._id.toString())
        await user.save()

        response.status(204).end()
    } catch (error) {
        next(error)
    }
})

blogsRouter.put('/:id', async (request, response, next) => {
    const { title, author, url, likes } = request.body

    try {
        const blog = await Blog.findById(request.params.id)
        if (!blog) {
            return response.status(404).end()
        }

        blog.title = title
        blog.author = author
        blog.url = url
        blog.likes = likes || 0

        const updatedBlog = await blog.save() // await, otherwise errors escape the catch
        response.json(updatedBlog)
    } catch (error) {
        next(error)
    }
})

module.exports = blogsRouter