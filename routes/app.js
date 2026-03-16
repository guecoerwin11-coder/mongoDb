const express = require('express')
const router = express.Router()

const {
    getAllApps,
    getApp,
    addApp,
    updateApp,
    delApp
} = require("../controllers/appControllers")

router.get('/', getAllApps)
router.get('/:id', getApp)
router.post('/', addApp)
router.put('/:id', updateApp)
router.delete('/:id', delApp)

module.exports = router