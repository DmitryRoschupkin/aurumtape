const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

router.get('/search', itemController.searchItems);
router.get('/item/:id', itemController.getItemById);

module.exports = router;