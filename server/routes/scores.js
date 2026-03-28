const express = require('express');
const router = express.Router();
const scoreController = require('../controllers/scoreController');
const auth = require('../middleware/auth');

router.get('/player/:playerId', scoreController.getByPlayer);

router.get('/round/:roundId', scoreController.getByRound);

router.get('/player/:playerId/round/:roundId', scoreController.getByPlayerAndRound);

router.put('/:playerId/round/:roundId', auth, scoreController.createOrUpdate);

router.delete('/:playerId/round/:roundId', auth, scoreController.delete);

module.exports = router;
