const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

router.post('/login', async (req, res) => {
    const db = await connectToDatabase();
    const collection = db.collection('users');
    const theUser = await collection.findOne({ email: req.body.email });
    return theUser ? res.json({ email: theUser.email }) : res.status(404).end();
});

module.exports = router;
