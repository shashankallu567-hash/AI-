const express = require('express');
const router = express.Router();
// Mock Doctor Recommendation API
router.get('/specialization', (req, res) => {
    res.json({ message: 'Doctor Spec API Active' });
});
module.exports = router;
