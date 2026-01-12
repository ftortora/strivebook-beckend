const BlogPostSchema = require('./blogPost.schema')

const getBlogPosts = async (page, pageSize) => {
    const blogPosts = await BlogPostSchema.find()
        .populate('author')
        .limit(pageSize)
        .skip((page - 1) * pageSize)
        .sort({ createdAt: -1 })

    const totalBlogPosts = await BlogPostSchema.countDocuments()
    const totalPages = Math.ceil(totalBlogPosts / pageSize)

    return {
        page,
        pageSize,
        totalBlogPosts,
        totalPages,
        blogPosts
    }
}

const getBlogPostById = async (id) => {
    return await BlogPostSchema.findById(id).populate('author')
}

const getBlogPostsByAuthorId = async (authorId) => {
    return await BlogPostSchema.find({ author: authorId }).populate('author')
}

const searchBlogPostsByTitle = async (title) => {
    return await BlogPostSchema.find({
        title: {
            $regex: title,
            $options: 'i'
        }
    }).populate('author')
}

const createBlogPost = async (body) => {
    const newBlogPost = new BlogPostSchema({
        category: body.category,
        title: body.title,
        cover: body.cover,
        readTime: body.readTime,
        author: body.author,
        content: body.content
    })

    return await newBlogPost.save()
}

const updateBlogPost = async (id, body) => {
    const options = { new: true }
    return await BlogPostSchema.findByIdAndUpdate(id, body, options).populate('author')
}

const deleteBlogPost = async (id) => {
    return await BlogPostSchema.findByIdAndDelete(id)
}

module.exports = {
    getBlogPosts,
    getBlogPostById,
    getBlogPostsByAuthorId,
    searchBlogPostsByTitle,
    createBlogPost,
    updateBlogPost,
    deleteBlogPost
}
