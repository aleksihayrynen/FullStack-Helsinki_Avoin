const { test, after, describe, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

const dummyBlogs = [
    {
        title: 'testiDB Blogi',
        author: 'mina',
        url: 'http://väärin.fi',
        likes: 4,
    },
    {
        title: 'Toinen testi',
        author: 'jee',
        url: 'http://adagsghdfg.fi',
        likes: 19,
    },
]

let token

beforeEach(async () => {
    await User.deleteMany({})
    await Blog.deleteMany({})

    // create a user and log in to get a token
    const passwordHash = await bcrypt.hash('sekret', 10)
    const user = await new User({
        username: 'root',
        name: 'Root User',
        passwordHash,
    }).save()

    const loginResponse = await api
        .post('/api/login')
        .send({ username: 'root', password: 'sekret' })
        .expect(200)

    token = loginResponse.body.token

    // the initial blogs belong to this user
    const savedBlogs = await Blog.insertMany(
        dummyBlogs.map(blog => ({ ...blog, user: user._id }))
    )

    // keep the user's blogs list in sync with the inserted blogs
    user.blogs = savedBlogs.map(blog => blog._id)
    await user.save()
})

describe('blogs API', () => {
    test('all blogs are returned', async () => {
        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('blogs are returned as json', async () => {
        await api
            .get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/)
    })

    test('blogs have a field named id, not _id', async () => {
        const response = await api.get('/api/blogs')

        for (const blog of response.body) {
            assert.ok(blog.id)
            assert.strictEqual(blog._id, undefined)
        }
    })

    test('a valid blog can be added', async () => {
        const newBlog = {
            title: 'New blog',
            author: 'tester',
            url: 'http://example.com',
            likes: 3,
        }

        await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        const titles = response.body.map(blog => blog.title)

        assert.strictEqual(response.body.length, dummyBlogs.length + 1)
        assert(titles.includes('New blog'))
    })

    test('the author sent in the request body is saved', async () => {
        const newBlog = {
            title: 'Author from body',
            author: 'Custom Author',
            url: 'http://authorfrombody.com',
            likes: 2,
        }

        const result = await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)

        assert.strictEqual(result.body.author, 'Custom Author')
    })

    test('adding a blog with empty like value gives 0 likes', async () => {
        const newBlog = {
            title: 'Empty like',
            author: 'tester',
            url: 'http://nolikes.com',
            likes: '',
        }

        await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        const addedBlog = response.body.find(blog => blog.title === 'Empty like')

        assert.strictEqual(response.body.length, dummyBlogs.length + 1)
        assert.ok(addedBlog)
        assert.strictEqual(addedBlog.likes, 0)
    })

    test('a blog without title is not added', async () => {
        const newBlog = {
            author: 'tester',
            url: 'http://notitle.com',
            likes: 5,
        }

        await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('a blog without url is not added', async () => {
        const newBlog = {
            title: 'No url',
            author: 'tester',
            likes: 5,
        }

        await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('a blog without author is not added', async () => {
        const newBlog = {
            title: 'No author',
            url: 'http://noauthor.com',
            likes: 5,
        }

        await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(400)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('using put to change values', async () => {
        const blogsAtStart = await api.get('/api/blogs')
        const blogToUpdate = blogsAtStart.body[0]

        const updatedData = {
            title: 'Put Test',
            author: 'tester',
            url: 'http://updaters.com',
            likes: 4812,
        }

        await api
            .put(`/api/blogs/${blogToUpdate.id}`)
            .send(updatedData)
            .expect(200)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        const checkBlog = response.body.find(blog => blog.id === blogToUpdate.id)

        assert.strictEqual(response.body.length, dummyBlogs.length)
        assert.strictEqual(checkBlog.title, 'Put Test')
        assert.strictEqual(checkBlog.likes, 4812)
    })
})

describe('deleting blogs', () => {
    test('a blog can be deleted by its creator', async () => {
        const blogsAtStart = await api.get('/api/blogs')
        const blogToDelete = blogsAtStart.body[0]

        await api
            .delete(`/api/blogs/${blogToDelete.id}`)
            .set('Authorization', `Bearer ${token}`)
            .expect(204)

        const blogsAtEnd = await api.get('/api/blogs')
        const titles = blogsAtEnd.body.map(blog => blog.title)

        assert.strictEqual(blogsAtEnd.body.length, dummyBlogs.length - 1)
        assert(!titles.includes(blogToDelete.title))
    })

    test('deleting a blog removes it from the user blogs list', async () => {
        const blogsAtStart = await api.get('/api/blogs')
        const blogToDelete = blogsAtStart.body[0]

        await api
            .delete(`/api/blogs/${blogToDelete.id}`)
            .set('Authorization', `Bearer ${token}`)
            .expect(204)

        const userAtEnd = await User.findOne({ username: 'root' })
        const ids = userAtEnd.blogs.map(id => id.toString())

        assert(!ids.includes(blogToDelete.id))
        assert.strictEqual(ids.length, dummyBlogs.length - 1)
    })

    test('deleting without a token fails with 401', async () => {
        const blogsAtStart = await api.get('/api/blogs')

        await api
            .delete(`/api/blogs/${blogsAtStart.body[0].id}`)
            .expect(401)

        const blogsAtEnd = await api.get('/api/blogs')
        assert.strictEqual(blogsAtEnd.body.length, dummyBlogs.length)
    })

    test('a blog cannot be deleted by another user', async () => {
        const passwordHash = await bcrypt.hash('sekret2', 10)
        await new User({
            username: 'other',
            name: 'Other User',
            passwordHash,
        }).save()

        const otherLogin = await api
            .post('/api/login')
            .send({ username: 'other', password: 'sekret2' })
            .expect(200)

        const blogsAtStart = await api.get('/api/blogs')
        const blogToDelete = blogsAtStart.body[0]

        await api
            .delete(`/api/blogs/${blogToDelete.id}`)
            .set('Authorization', `Bearer ${otherLogin.body.token}`)
            .expect(403)

        const blogsAtEnd = await api.get('/api/blogs')
        assert.strictEqual(blogsAtEnd.body.length, dummyBlogs.length)
    })

    test('deleting a non-existing blog returns 404', async () => {
        await api
            .delete('/api/blogs/5a3d5da590700081a82a3445')
            .set('Authorization', `Bearer ${token}`)
            .expect(404)

        const blogsAtEnd = await api.get('/api/blogs')
        assert.strictEqual(blogsAtEnd.body.length, dummyBlogs.length)
    })

    test('deleting with a malformatted id returns 400', async () => {
        await api
            .delete('/api/blogs/123')
            .set('Authorization', `Bearer ${token}`)
            .expect(400)
    })
})

describe('token authentication', () => {
    const newBlog = {
        title: 'Token test blog',
        author: 'tester',
        url: 'http://tokentest.com',
        likes: 1,
    }

    test('adding a blog without a token fails with 401', async () => {
        const result = await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(401)
            .expect('Content-Type', /application\/json/)

        assert(result.body.error.includes('token'))

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('adding a blog with an invalid token fails with 401', async () => {
        const result = await api
            .post('/api/blogs')
            .set('Authorization', 'Bearer thisisnotavalidtoken')
            .send(newBlog)
            .expect(401)
            .expect('Content-Type', /application\/json/)

        assert.strictEqual(result.body.error, 'token missing or invalid')

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('adding a blog with a valid token but no Bearer prefix fails with 401', async () => {
        await api
            .post('/api/blogs')
            .set('Authorization', token)
            .send(newBlog)
            .expect(401)

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
    })

    test('adding a blog with a valid token succeeds with 201', async () => {
        const result = await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        assert.strictEqual(result.body.title, 'Token test blog')

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length + 1)
    })

    test('a blog added with a valid token belongs to the logged in user', async () => {
        const result = await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)

        const user = await User.findOne({ username: 'root' })
        const savedBlog = await Blog.findById(result.body.id)

        assert.strictEqual(savedBlog.user.toString(), user._id.toString())
    })

    test('a new blog is added to the user blogs list', async () => {
        const result = await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)

        const user = await User.findOne({ username: 'root' })
        const ids = user.blogs.map(id => id.toString())

        assert(ids.includes(result.body.id))
        assert.strictEqual(ids.length, dummyBlogs.length + 1)
    })
})

after(async () => {
    await mongoose.connection.close()
})