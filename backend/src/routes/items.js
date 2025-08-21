const express = require('express');
const router = express.Router();
const validateItem = require("../utils/item-validator");
const dataManagerEvents = require("../utils/events");
const {readData} = require("../utils/data-handler");
const handlePagination = require('../utils/pagination-handler')


// GET /api/items
router.get('/', async (req, res, next) => {
    try {
        const data = await readData();
        let {perPage, pageNumber, q} = req.query;
        if (!perPage) {
            perPage = 50
        }
        if (!pageNumber) {
            pageNumber = 1
        }
        return res.json(handlePagination(data, pageNumber, perPage, q));
    } catch (err) {
        next(err);
    }
});

// GET /api/items/:id
router.get('/:id', async (req, res, next) => {
    try {
        const data = readData();
        const item = data.find(i => i.id === parseInt(req.params.id));
        if (!item) {
            const err = new Error('Item not found');
            err.status = 404;
            throw err;
        }
        res.json(item);
    } catch (err) {
        next(err);
    }
});

// POST /api/items
router.post('/', validateItem, async (req, res, next) => {
    try {
        const item = req.body;
        item.id = Date.now();
        dataManagerEvents.emit("itemCreated", item);
        res.status(201).json(item);
    } catch (err) {
        next(err);
    }
});

module.exports = router;