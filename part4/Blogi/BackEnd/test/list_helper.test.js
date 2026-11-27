const { test, describe } = require('node:test')
const assert = require('node:assert')

const listHelper = require('../utils/list_helper.js')
const { blogs, listWithOneBlog, tiedBlogs } = require('./example_blogs.js')

describe('Test module working / dummy', () => {
    test('dummy returns one', () => {
        const result = listHelper.dummy([])
        assert.strictEqual(result, 1)
    })
})


describe('total likes', () => {
    test('of empty list is zero', () => {
        assert.strictEqual(listHelper.totalLikes([]), 0)
    })

    test('when list has only one blog equals the likes of that', () => {
        assert.strictEqual(listHelper.totalLikes(listWithOneBlog), 7)
    })

    test('sum of a larger list works', () => {
        assert.strictEqual(listHelper.totalLikes(blogs), 36)
    })
})


describe('favourite blog', () => {
    test('empty list returns null', () => {
        assert.strictEqual(listHelper.favouriteBlog([]), null)
    })

    test('when list has only one blog is that blog', () => {
        assert.deepStrictEqual(listHelper.favouriteBlog(listWithOneBlog), blogs[0])
    })

    test('bigger list is the one with most likes', () => {
        assert.deepStrictEqual(listHelper.favouriteBlog(blogs), blogs[2])
    })

    test('when several blogs share the most likes, one of them is returned', () => {
        const result = listHelper.favouriteBlog(tiedBlogs)

        assert.ok(result === tiedBlogs[0] || result === tiedBlogs[1])
    })
})


describe('most blogs', () => {
  test('empty list is null', () => {
    assert.strictEqual(listHelper.mostBlogs([]), null)
  })

  test('when list has only one blog is the author of that blog', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(listWithOneBlog), {
      author: 'Michael Chan',
      blogs: 1,
    })
  })

  test('of a bigger list is the author with most blogs', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(blogs), {
      author: 'Robert C. Martin',
      blogs: 3,
    })
  })
})

describe('most likes', () => {
  test('of empty list is null', () => {
    assert.strictEqual(listHelper.mostLikes([]), null)
  })

  test('when list has only one blog is the author of that blog', () => {
    assert.deepStrictEqual(listHelper.mostLikes(listWithOneBlog), {
      author: 'Michael Chan',
      likes: 7,
    })
  })

  test('of a bigger list is the author with most likes in total', () => {
    assert.deepStrictEqual(listHelper.mostLikes(blogs), {
      author: 'Edsger W. Dijkstra',
      likes: 17,
    })
  })
})
