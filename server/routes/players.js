const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');
const auth = require('../middleware/auth');

router.get('/leaderboard/:leaderboardId', playerController.getByLeaderboard);

router.post('/:leaderboardId', auth, playerController.add);

router.get('/:playerId', playerController.getById);

router.put('/:playerId', auth, playerController.update);

router.delete('/:playerId', auth, playerController.remove);

module.exports = router;
