const express = require('express');
const routes = express.Router();
const { getBlogs, createBlogs, updateBlogs, deleteBlogs, singleBlogs, searchBlogs } = require('../controller/itemController.js');

routes.get('/posts', getBlogs);
routes.get('/search', searchBlogs);
routes.get('/posts/:id', singleBlogs);
routes.post('/posts', createBlogs);
routes.put('/posts/:id', updateBlogs);
routes.delete('/posts/:id', deleteBlogs);

module.exports = routes;