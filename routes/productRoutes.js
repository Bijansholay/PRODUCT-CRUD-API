const express = require('express');
const router = express.Router()
const errorHandler = require('../middleware/errorHandler')
const { list, CreateUser, ReadUser, update,del } = require('../controller/logic')

router.get('/', errorHandler, list)
router.get('/read/:id', errorHandler, ReadUser)
router.post("/create", errorHandler, CreateUser)
router.put('/update/:id', errorHandler,  update)
router.delete('/del/:id', errorHandler, del)

module.exports = router