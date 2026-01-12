const blogPostService = require('./blogPost.service')

const findAll = async (request, response, next) => {
    try {
        const { page = 1, pageSize = 10, title } = request.query

        if (title) {
            const blogPosts = await blogPostService.searchBlogPostsByTitle(title)
            return response.status(200).send({
                statusCode: 200,
                blogPosts
            })
        }

        const {
            totalBlogPosts,
            totalPages,
            blogPosts
        } = await blogPostService.getBlogPosts(page, pageSize)

        response.status(200).send({
            statusCode: 200,
            page: Number(page),
            pageSize: Number(pageSize),
            totalPages: Number(totalPages),
            totalBlogPosts: Number(totalBlogPosts),
            blogPosts
        })
    } catch (error) {
        next(error)
    }
}

const findOne = async (request, response, next) => {
    try {
        const { blogPostId } = request.params
        const blogPost = await blogPostService.getBlogPostById(blogPostId)

        if (!blogPost) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Blog post not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            blogPost
        })
    } catch (error) {
        next(error)
    }
}

const findByAuthorId = async (request, response, next) => {
    try {
        const { authorId } = request.params
        const blogPosts = await blogPostService.getBlogPostsByAuthorId(authorId)

        response.status(200).send({
            statusCode: 200,
            blogPosts
        })
    } catch (error) {
        next(error)
    }
}

const create = async (request, response, next) => {
    try {
        const { body } = request
        const blogPost = await blogPostService.createBlogPost(body)

        response.status(201).send({
            statusCode: 201,
            blogPost
        })
    } catch (error) {
        next(error)
    }
}

const update = async (request, response, next) => {
    try {
        const { blogPostId } = request.params
        const { body } = request
        const blogPost = await blogPostService.updateBlogPost(blogPostId, body)

        if (!blogPost) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Blog post not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            message: 'Blog post updated successfully',
            blogPost
        })
    } catch (error) {
        next(error)
    }
}

const deleteOne = async (request, response, next) => {
    try {
        const { blogPostId } = request.params
        const blogPost = await blogPostService.deleteBlogPost(blogPostId)

        if (!blogPost) {
            return response.status(404).send({
                statusCode: 404,
                message: 'Blog post not found'
            })
        }

        response.status(200).send({
            statusCode: 200,
            message: 'Blog post deleted successfully'
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    findAll,
    findOne,
    findByAuthorId,
    create,
    update,
    deleteOne
}
