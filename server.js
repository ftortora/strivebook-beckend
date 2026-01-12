const express = require('express')
const cors = require('cors')
const startServer = require('./config/db')
require('dotenv').config()

const PORT = process.env.PORT || 4545

const logger = require('./middlewares/logger')
const responseTime = require('./middlewares/responseTime')
const errorHandler = require('./middlewares/errorHandler')

const authorsRoute = require('./authors/author.routes')
const blogPostsRoute = require('./blogPosts/blogPost.routes')

const server = express()

server.use(cors())
server.use(express.json())
server.use(logger)
server.use(responseTime)

server.use('/', authorsRoute)
server.use('/', blogPostsRoute)

server.use(errorHandler)

startServer(PORT, server)
