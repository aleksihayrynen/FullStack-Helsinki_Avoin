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
    await Blog.insertMany(dummyBlogs.map(blog => ({ ...blog, user: user._id })))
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

    test('adding a blog without a token fails with 401', async () => {
        const newBlog = {
            title: 'No token blog',
            author: 'tester',
            url: 'http://notoken.com',
            likes: 1,
        }

        await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(401)

        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.length, dummyBlogs.length)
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

    test('a blog can be deleted', async () => {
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
})

after(async () => {
    await mongoose.connection.close()
})