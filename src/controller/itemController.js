const db = require('../config/database.js');
const { postSchema, updateSchema } = require('../config/schema.js');

//ROUTES AMBIL SEMUA BLOGS
const getBlogs = (req, res) => {
    //query untuk get all blogs
    const sql = 'SELECT BLOG_ID, BLOG_TITLE, BLOG_CONTENT, BLOG_CATEGORY, BLOG_TAGS FROM BLOGS';
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(404).json({
                success: false,
                message: 'No Blogs Found'
            })
        };

        if (result.length > 0) {
            return res.status(200).json({
                success: true,
                message: 'Blogs Found Successfuly',
                data: result
            });
        };
    });
};

const searchBlogs = (req, res) => {
    const { term } = req.query;
    if (!term) {
        return res.status(500).json({
            message: 'no term detected'
        });
    };

    const keyword = `%${term}%`;
    const sql = 'select blog_id, blog_title, blog_content, blog_category, blog_tags from blogs where blog_title like ? or blog_content like ? or blog_category like ? or blog_tags like ?';

    db.query(sql, [keyword, keyword, keyword, keyword], (err, result) => {
        if (err) {
            console.error('error query', err.message);
            return res.status(400).json({
                success: false,
                message: 'DB query error',
                errMess: err.message
            });
        };

        if (result === 0) {
            return res.status(200).json({
                success: true,
                message: 'No blogs related'
            });
        };

        res.status(200).json({
            success: true,
            message: 'successfuly retrieved blogs',
            data: result
        })
    });
};

//ROUTES BIKIN BLOGS BARU
const createBlogs = (req, res) => {
    const { title, content, categories, tags } = req.body;
    const { error, value } = postSchema.validate({
        title: title,
        content: content,
        category: categories,
        tags: tags
    });

    //validate data from req.body
    if (error) {
        console.log(error.message);
        return;
    };

    const sql = 'INSERT INTO BLOGS (blog_title, blog_content, blog_category, blog_tags) VALUES (?, ?, ?, ?)';

    //db execution
    db.query(sql, [title, content, categories, tags], (err, result) => {
        if (err) {
            return res.status(400).json({
                success: false,
                message: `Failed to add blogs ${err}`
            });
        };

        res.status(201).json({
            success: true,
            message: 'Blogs Created Successfuly'
        })
    });
}

//ROUTES UPDATE BLOGS
const updateBlogs = (req, res) => {
    const id = parseInt(req.params.id);
    const { error, value } = updateSchema.validate(req.body);
    //validasi req.body, isi data yang dikirimin user..
    if (error) {
        console.error('Validation error');
        return error.details[0].message;
    };

    const { title, content, categories, tags } = req.body;

    let rawData = {
        blog_title: title,
        blog_content: content,
        blog_category: categories,
        blog_tags: tags
    }

    const entries = Object.entries(rawData).filter((item) => item[1] !== undefined); //filtering content: ['value'];

    const setClause = entries.map((item) => item[0] + ' = ? ').join(', ');
    //_key berarti ngelewatin param pertama, mau ngolah params ke2 aja.
    const dataDB = entries.map(([_key, val]) => val);
    const sql = `UPDATE blogs SET ${setClause} WHERE blog_id = ?`;

    //spread operator, dari array disebar pake ...
    db.query(sql, [...dataDB, id], (err, result) => {
        if (err) {
            console.error(err.message);
            return res.status(400).json({
                success: false,
                message: 'Failed to update blogs',
                errMess: err.message
            });
        };

        if (result.affectedRows === 0) {
            console.error(err.message);
            return res.status(500).json({
                success: false,
                message: 'Internal Server Error',
                errMess: err.message
            })
        }

        res.status(200).json({
            success: true,
            message: 'blogs updated successfuly',
        });
    });
};

const deleteBlogs = (req, res) => {
    const id = parseInt(req.params.id);
    const sql = `DELETE FROM blogs WHERE blog_id = ${id}`;

    db.query(sql, (err, result) => {
        if (err) {
            console.error(err.message);
            return res.status(404).json({
                success: false,
                message: 'Failed to delete blogs'
            });
        };

        res.status(204).json({
            success: true,
            message: 'Successfuly delete blogs'
        });
    });
};

const singleBlogs = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({
        success: false,
        message: 'ID not Valid'
    });
    const sql = 'SELECT blog_id, blog_title, blog_content, blog_category, blog_tags FROM blogs WHERE blog_id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err.message);
            return res.status(404).json({
                success: false,
                message: `Failed to retrieve blogs with id = ${id}`
            });
        };

        if (result.length === 0) {
            console.error('Blogs with the following id not found');
            return res.status(500).json({
                success: false,
                message: 'Internal Server Error',
                errMess: 'blogs with following id not found'
            });
        };

        res.status(200).json({
            success: true,
            message: 'successfuly retrieved blogs with the following id',
            data: result
        });
    });
};

module.exports = { getBlogs, createBlogs, updateBlogs, deleteBlogs, singleBlogs, searchBlogs };