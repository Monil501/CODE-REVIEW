const express = require('express');
const aiController = require('../controller/ai.controller');

const router = express.Router();

// POST for code review (matches your frontend)
router.post('/get-review', aiController.getReview);

module.exports = router;
