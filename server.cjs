const express = require("express");
const app = express();

// Vi bruger eksempeldata, så vi kan teste serveren først.
const bagerier = [
    { navn: "Rondo", bydel: "Nørrebro", pris: 35, score: 5.3 },
    { navn: "Norange", bydel: "Nørrebro", pris: 40, score: 4.8 }
];

app.get("/api/bagerier", function (req, res) {
    // Læser bydel og makspris fra adressen i Insomnia.
    const bydel = req.query.bydel;
    const makspris = Number(req.query.makspris);
    const stop = [];

    for (const bageri of bagerier) {
        if (bageri.bydel === bydel && bageri.pris <= makspris && stop.length < 2) {
            stop.push(bageri);
        }
    }

    res.json(stop);
});
// Gør HTML-siden, CSS-filen og tegningen tilgængelige i browseren.
app.get(
    ["/din-bolletur.html", "/din-bolletur.css", "/bolletur-rute.png"],
    function (req, res) {
        res.sendFile(__dirname + req.path);
    }
);
// Starter serveren på port 3000.
app.listen(3000, function () {
    console.log("Serveren kører på http://localhost:3000");
});
