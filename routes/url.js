const express = require('express');
const { createShortUrl } = require('../controllers/url');
const { getAnalytics } = require('../controllers/url');
const router = express.Router();

router.post('/', createShortUrl);
router.get('/analytics/:shortId', getAnalytics);
module.exports = router;