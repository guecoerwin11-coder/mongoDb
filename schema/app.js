const {z} = require('zod')

const createSchema = z.object({
    name: z.string().min(1).max(100),
    content: z.string().min(1).max(1000)
})

const updateSchema = z.object({
    name: z.string().min(1).max(100).optional(),
    content: z.string().min(1).max(1000).optional()
})

module.exports = {
    createSchema, updateSchema
}