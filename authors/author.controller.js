const authorService = require('./author.service')

const findAll = async (request, response, next) => {
    try {
        const { page = 1, pageSize = 10 } = request.query
        const {
            totalAuthors,
            totalPages,
            authors
        } = await authorService.getAuthors(page, pageSize)

        response.status(200).send({
            statusCode: 200,
            page: Number(page),
            pageSize: Number(pageSize),
            totalPages: Number(totalPages),
            totalAuthors: Number(totalAuthors),
            authors
        })
    } catch (error) {
        next(error)
    }
}

const findOne = async (request, response, next) => {
    try {
        const { authorId } = request.params
        const author = await authorService.getAuthorById(authorId)

        if (!author) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Author not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            author
        })
    } catch (error) {
        next(error)
    }
}

const create = async (request, response, next) => {
    try {
        const { body } = request
        const author = await authorService.createAuthor(body)

        response.status(201).send({
            statusCode: 201,
            author
        })
    } catch (error) {
        next(error)
    }
}

const update = async (request, response, next) => {
    try {
        const { authorId } = request.params
        const { body } = request
        const author = await authorService.updateAuthor(authorId, body)

        if (!author) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Author not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            message: 'Author updated successfully',
            author
        })
    } catch (error) {
        next(error)
    }
}

const deleteOne = async (request, response, next) => {
    try {
        const { authorId } = request.params
        const author = await authorService.deleteAuthor(authorId)

        if (!author) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Author not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            message: 'Author deleted successfully'
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    findAll,
    findOne,
    create,
    update,
    deleteOne
}
