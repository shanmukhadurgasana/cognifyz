const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
let users = [];
app.get('/', (req, res) => {
    res.render('index');
});
app.post('/register', (req, res) => {
    const { name, email, password, age, gender, course } = req.body;
    if(!name || !email || !password || !age) {
        return res.send("All fields are required");
    }
    if(!email.includes("@")) {
        return res.send("Invalid Email");
    }
    if(password.length < 6) {
        return res.send("Password too short");
    }
    if(age < 18) {
        return res.send("Age must be above 18");
    }
    const userData = {
        name,
        email,
        age,
        gender,
        course
    };
    users.push(userData);
    res.render('success', {
        user: userData
    });
});
app.listen(3002, () => {
    console.log("Server running on port 3002");
});