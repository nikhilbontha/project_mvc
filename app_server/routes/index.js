const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/main');

router.get('/', ctrlMain.index);       // Homepage
router.get('/about', ctrlMain.about);  // ✅ Make sure this is here
router.get('/get', ctrlMain.get); 

module.exports = router;
