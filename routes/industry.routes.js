const express = require('express');
const router = express.Router();
const { getIndustries, createIndustry, updateIndustry } = require('../controllers/industry.controllers');

router.get('/', getIndustries);
router.post('/', createIndustry);
router.put('/', updateIndustry);
module.exports = router;