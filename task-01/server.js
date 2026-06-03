const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
// Home Page Route
app.get('/', (req, res) => {
    res.render('index');
});
// Form Submission Route
app.post('/submit', (req, res) => {
    const name = req.body.username;
    const email = req.body.email;
    res.render('result', {
        username: name,
        useremail: email
    });
});
// Server Start
app.listen(3001, () => {
    console.log('Server running on port 3001');
});