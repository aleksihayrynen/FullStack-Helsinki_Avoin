const _ = require('lodash')

const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favouriteBlog = (blogs) => {
    if (blogs.length === 0) {
        return null
    }

    const blogLikesArray = blogs.map(blog => blog.likes)
    const maxLikes = blogLikesArray.reduce((a, b) => Math.max(a, b), -Infinity)
    const largestIndex = blogLikesArray.indexOf(maxLikes)
    const favourite = blogs[largestIndex]

    return blogs[largestIndex]
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const counts = _.countBy(blogs, 'author')
  const topAuthor = _.maxBy(Object.keys(counts), (author) => counts[author])

  return { author: topAuthor, blogs: counts[topAuthor] }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const blogsByAuthor = _.groupBy(blogs, 'author')

  const likesByAuthor = _.mapValues(blogsByAuthor, (authorBlogs) => {
    return _.sumBy(authorBlogs, 'likes')
  })

  const topAuthor = _.maxBy(Object.keys(likesByAuthor), (author) => likesByAuthor[author])

  return { author: topAuthor, likes: likesByAuthor[topAuthor] }
}


module.exports = {
    dummy,
    totalLikes,
    favouriteBlog,
    mostBlogs,
    mostLikes
}