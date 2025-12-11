const express = require('express')
const usercontrol = require('../controllers/usercontroller')

const router = express.Router()

router.get('/', usercontrol.getAllBooks)
router.get('/:code', usercontrol.getBookByCode)
router.post('/', usercontrol.addBook)
router.delete('/:code', usercontrol.delBook)
router.put('/:code', usercontrol.updateBook);
module.exports = router