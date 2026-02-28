const express = require("express");

const app = express();
app.use(express.json());

app.post("/sort", (req, res) => {
    const { data } = req.body;

    if (!data || typeof data !== "string") {
        return res.status(400).json({ error: "Invalid input. Please send a string in the 'data' field." });
    }

    const sortedArray = data.split("").sort();

    res.json({
        word: sortedArray
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});