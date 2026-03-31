const express = require('express');
const router = express.Router();
const {
  getInsights,
  generateInsights,
  chatAdvisor,
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.route('/insights').get(protect, getInsights);
router.route('/generate').post(protect, generateInsights);
router.route('/chat').post(protect, chatAdvisor);

module.exports = router;
