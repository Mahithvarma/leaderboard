const express = require('express');
const router = express.Router();
const roundController = require('../controllers/roundController');
const auth = require('../middleware/auth');

router.get('/leaderboard/:leaderboardId', roundController.getByLeaderboard);

router.post('/:leaderboardId', auth, roundController.create);

router.get('/:roundId', roundController.getById);

router.put('/:roundId', auth, roundController.update);

router.delete('/:roundId', auth, roundController.delete);

module.exports = router;
