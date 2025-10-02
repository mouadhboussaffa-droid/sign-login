const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let users = [];

app.post('/signin', (req, res) => {
    const { username, password } = req.body;
    users.push({ username, password, time: new Date() });
    console.log("تم تسجيل:", { username, password });
    res.json({ message: "تم تسجيل البيانات!" });
});

app.get('/all-users', (req, res) => {
    res.json(users);
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
