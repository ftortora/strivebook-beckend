const express = require('express')
const blogPosts = express.Router()
const blogPostController = require('./blogPost.controller')

blogPosts.get('/blogPosts', blogPostController.findAll)
blogPosts.get('/blogPosts/:blogPostId', blogPostController.findOne)
blogPosts.get('/authors/:authorId/blogPosts', blogPostController.findByAuthorId)
blogPosts.post('/blogPosts', blogPostController.create)
blogPosts.put('/blogPosts/:blogPostId', blogPostController.update)
blogPosts.delete('/blogPosts/:blogPostId', blogPostController.deleteOne)

module.exports = blogPosts
