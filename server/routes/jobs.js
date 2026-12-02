// Route used to get list of job listings

const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const db = getDB();
        const jobs = await db.collection("jobs").find({}).toArray();

        res.json({ jobs });
    } catch(error) {
        console.error("Error fetching jobs: ", error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


module.exports = router;