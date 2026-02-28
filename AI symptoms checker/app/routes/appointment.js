const express = require('express');
const router = express.Router();
// Mock Appointments
router.post('/book', (req, res) => {
    res.json({ message: 'Appointment Booked Successfully', status: 'Confirmed' });
});
router.get('/search', (req, res) => {
    res.json({ clinics: [{ name: 'City Clinic', available: true }] });
});
module.exports = router;
