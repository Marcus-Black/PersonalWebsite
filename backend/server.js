const express = require('express');
const app = express();
const port = 8000;

app.use('/api', require('./routes/api'));

app.listen(port | '8000', () => {
    console.log(`Listening on port ${port}`);
})