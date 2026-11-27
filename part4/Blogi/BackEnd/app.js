const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config')
const logger = require('./utils/logger')
const middleware = require('./utils/middleware')
const blogsRouter = require('./controllers/blog')

const app = express()

logger.info('NODE_ENV:', process.env.NODE_ENV)
logger.info('URI defined:', Boolean(config.MONGODB_URI))
logger.info('connecting to MongoDB')
mongoose
    .connect(config.MONGODB_URI, { family: 4 })
    .then(() => logger.info('connected to MongoDB'))
    .catch((error) => logger.error('error connecting to MongoDB:', error.message))

app.use(express.json())
app.use(middleware.requestLogger)

app.use('/api/blogs', blogsRouter)

app.use(middleware.unknownEndpoint)

module.exports = app