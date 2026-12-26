const express = require('express');
const router = express.Router();

const beatController = require('../controllers/beatController');
const genreController = require('../controllers/genreController');
const apiController = require('../controllers/apiController');

router.get('/beats', beatController.getAllBeats);
router.get('/beats/:id', beatController.getBeatById);
router.post('/beats', beatController.createBeat);
router.put('/beats/:id', beatController.updateBeat);
router.delete('/beats/:id', beatController.deleteBeat);

router.get('/genres', genreController.getAllGenres);
router.get('/info', apiController.getInfo);
router.get('/external', apiController.getExternal);

module.exports = router;