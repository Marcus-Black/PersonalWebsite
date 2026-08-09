const express = require('express');
const router = express.Router();

router.use('/projects', require("./projects"));
router.use('/about', require('./about'));
router.use('/feedback', '/connect', require('./communication'));
