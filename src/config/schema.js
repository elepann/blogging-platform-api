const Joi = require('joi');

const postSchema = Joi.object({
    title: Joi.string()
        .min(5)
        .required(),
    content: Joi.string()
        .min(5)
        .optional(),
    category: Joi.string()
        .min(5)
        .required(),
    tags: Joi.string()
        .min(5)
        .required()
});

const updateSchema = Joi.object({
    title: Joi.string()
        .min(5)
        .optional(),
    content: Joi.string()
        .min(5)
        .optional(),
    category: Joi.string()
        .min(5)
        .optional(),
    tags: Joi.string()
        .min(5)
        .optional()
});

module.exports = { postSchema, updateSchema };