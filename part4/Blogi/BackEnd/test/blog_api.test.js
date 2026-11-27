const { test, after, describe, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const assert = require('node:assert')
const app = require('../app')
const Blog = require("../models/blog")

const api = supertest(app)

const dummyBlogs = [
    {
        title: "testiDB Blogi",
        author: "mina",
        url: "http://väärin.fi",
        likes: 4,
    },
    {
        title: "Toinen testi",
        author: "jee",
        url: "http://adagsghdfg.fi",
        likes: 19,
    },
]



beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(dummyBlogs)
})

describe('API test', () => {  //was done before  ;()
    test('all blogs are returned', async () => {
        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, dummyBlogs.length)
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
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        const titles = response.body.map(blog => blog.title)

        assert.strictEqual(response.body.length, dummyBlogs.length + 1)
        assert(titles.includes('New blog'))
    })

    test.only('Adding a block with empty like value', async () => {
        const newBlog = {
            title: 'Empty test',
            author: 'tester',
            url: 'http://nolikes.com',
            likes: ""
        }

        await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)

        const response = await api.get('/api/blogs')
        const addedBlog = response.body.find(blog => blog.title === 'Empty test')

        assert.strictEqual(response.body.length, dummyBlogs.length + 1)
        assert.ok(addedBlog)
        assert.strictEqual(addedBlog.likes, 0)
    })
})





after(async () => {
    await mongoose.connection.close()
})