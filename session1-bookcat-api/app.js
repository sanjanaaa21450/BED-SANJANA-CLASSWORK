const express = require('express');
const app = express();
const sql = require('mssql');

app.get('/', (req, res) => {
    res.send('Welcome to the Book Category API');
});


app.listen(3000, () => {
    console.log('Listening on port 3000');
});

app.get('/categories', (req, res) => {
    res.json([
        'Fiction',
        'Non-Fiction',
        'Biography'
    ]);
});