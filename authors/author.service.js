const AuthorSchema = require('./author.schema')

const getAuthors = async (page, pageSize) => {
    const authors = await AuthorSchema.find()
        .limit(pageSize)
        .skip((page - 1) * pageSize)
        .sort({ createdAt: -1 })

    const totalAuthors = await AuthorSchema.countDocuments()
    const totalPages = Math.ceil(totalAuthors / pageSize)

    return {
        page,
        pageSize,
        totalAuthors,
        totalPages,
        authors
    }
}

const getAuthorById = async (id) => {
    return await AuthorSchema.findById(id)
}

const createAuthor = async (body) => {
    const newAuthor = new AuthorSchema({
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        dateOfBirth: body.dateOfBirth,
        avatar: body.avatar
    })

    return await newAuthor.save()
}

const updateAuthor = async (id, body) => {
    const options = { new: true }
    return await AuthorSchema.findByIdAndUpdate(id, body, options)
}

const deleteAuthor = async (id) => {
    return await AuthorSchema.findByIdAndDelete(id)
}

module.exports = {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
}
