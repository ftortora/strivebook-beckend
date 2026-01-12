const express = require('express')
const authors = express.Router()
const authorController = require('./author.controller')

authors.get('/authors', authorController.findAll)
authors.get('/authors/:authorId', authorController.findOne)
authors.post('/authors', authorController.create)
authors.put('/authors/:authorId', authorController.update)
authors.delete('/authors/:authorId', authorController.deleteOne)

module.exports = authors
