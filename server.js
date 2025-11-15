const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const db = require("./db");  // <-- USE db.js

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/update.html"));
});

app.post("/update", (req, res) => {
    const { id, username, email } = req.body;

    const query = "UPDATE users SET username = ?, email = ? WHERE id = ?";
    const values = [username, email, id];

    db.execute(query, values, (err, result) => {
        if (err) return res.send("Error updating user.");

        if (result.affectedRows === 0) {
            return res.send("User not found!");
        }

        res.send("Profile updated successfully!");
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
