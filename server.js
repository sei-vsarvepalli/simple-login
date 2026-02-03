require("dotenv").config();
const express = require("express");
const login = require('./login.js');
const app = express();
const PORT = 3000;
const users = JSON.parse(process.env.USERS_JSON);

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.post("/login", async (req, res) => {
    const { username, password } = req.body;
    
    let success = await login.execute(username, password, users);
    if(success) {
	res.send(`&#9989; Hello ${username}, you are logged in.`);	
    } else {
	res.send('&#10060; Username or Password is incorrect');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

