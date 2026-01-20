const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Analysis route working');
});

module.exports = router;