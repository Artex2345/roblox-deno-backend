const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/servers/:placeId", async (req, res) => {
    const placeId = req.params.placeId;

    try {
        const response = await fetch(`https://games.roproxy.com/v1/games/${placeId}/servers/Public?sortOrder=Asc&limit=100`);
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.toString() });
    }
});

app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
});
