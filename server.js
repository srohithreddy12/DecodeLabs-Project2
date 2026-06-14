const express = require("express");

const app = express();

app.use(express.json());

let users = [
    {
        id: 1,
        name: "Neha",
        email: "neha@gmail.com"
    }
];

// GET Home
app.get("/", (req, res) => {
    res.send("Welcome to DecodeLabs Project 2 API");
});

// GET All Users
app.get("/users", (req, res) => {
    res.json(users);
});

// GET User By ID
app.get("/users/:id", (req, res) => {

    const user = users.find(
        u => u.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

// POST User
app.post("/users", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and Email are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// PUT User
app.put("/users/:id", (req, res) => {

    const user = users.find(
        u => u.id == req.params.id
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    res.json(user);
});

// DELETE User
app.delete("/users/:id", (req, res) => {

    const index = users.findIndex(
        u => u.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});