const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/login", (request, response) => {
    const { username, password } = request.body;

    if (username === "admin" && password === "admin") {
        return response.status(200).json({
            message: "Login successful",
            username: username
        });
    }

    return response.status(401).json({
        message: "Invalid username or password"
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});