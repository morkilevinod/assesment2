const express = require('express');
const router = express.Router();
const {readStats} = require('../utils/stats')

// GET /api/stats
router.get('/', async (req, res, next) => {
  const stats = await readStats()
  res.json(stats);
});

module.exports = router;