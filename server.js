const express = require("express");
const app = express();

app.use(express.json());

// serve static website
app.use(express.static("public"));


// municipal alert API
app.post("/municipal-alert", (req, res) => {

    const highWasteAreas = req.body.areas;

    console.log("🚨 HIGH WASTE ALERT RECEIVED");

    highWasteAreas.forEach(area => {
        console.log("Area:", area.name);
        console.log("Waste Level:", area.level);
        console.log("Density:", area.score + "%");
        console.log("---------------------");
    });

    console.log("Sending alert to municipal office...\n");

    res.json({
        message: "High waste alert sent to municipal office"
    });

});


const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server running on http://localhost:3000");
});