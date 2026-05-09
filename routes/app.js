const express = require('express')
const router = express.Router()
const protect = require('../middleware/appMiddleware')
const validate = require('../middleware/validate')
const { createSchema, updateSchema} = require('../schema/app')
const {
    getAllApps,
    getApp,
    addApp,
    updateApp,
    delApp
} = require("../controllers/appControllers")

router.get('/', protect, getAllApps)
router.get('/:id',protect, getApp)
router.post('/',validate(createSchema), protect, addApp)
router.put('/:id', validate(updateSchema),protect, updateApp)
router.delete('/:id',protect, delApp)

module.exports = router