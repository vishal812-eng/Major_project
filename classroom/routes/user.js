const express = require('express');
const router = express.Router();

//index route
router.get('/', (req, res) => {
    res.send("Hello World from user routes");
});

//show-user route
router.get('/users/:id', (req, res) => {
    res.send("User Profile Page");
});

//posts route
router.get('/users/:id/posts', (req, res) => {
    res.send("User's Posts Page");
});