const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');
const auth = require('../middleware/auth');

router.get('/', leaderboardController.getAll);

router.post('/', auth, leaderboardController.create);

router.get('/:id', leaderboardController.getById);

router.put('/:id', auth, leaderboardController.update);

router.delete('/:id', auth, leaderboardController.delete);

router.get('/:id/stats', leaderboardController.getStats);

module.exports = router;
