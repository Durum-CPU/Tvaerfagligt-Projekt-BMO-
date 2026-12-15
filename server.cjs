const express = require("express");
const path = require("node:path");
const bagerier = require("./bagerier.json");

const app = express();
const port = process.env.PORT || 3000;

// Dropdownen viser de bydele, hvor datasættet har bagerier med pris og score.
const bydele = [...new Set(bagerier.map(bageri => bageri.bydel))]
    .sort((a, b) => a.localeCompare(b, "da"));

app.get("/api/bydele", function (req, res) {
    res.json(bydele);
});

app.get("/api/bagerier", function (req, res) {
    const { bydel, makspris } = req.query;
    const prisgraense = Number(makspris);

    if (typeof bydel !== "string" || !bydele.includes(bydel)) {
        return res.status(400).json({ fejl: "Vælg en gyldig bydel." });
    }

    if (typeof makspris !== "string" || !makspris.trim()
        || !Number.isFinite(prisgraense) || prisgraense <= 0) {
        return res.status(400).json({ fejl: "Maksprisen skal være et positivt tal." });
    }

    // Vælg op til to stop. Højeste score kommer først og laveste pris afgør lighed.
    const stop = bagerier
        .filter(bageri => bageri.bydel === bydel && bageri.pris <= prisgraense)
        .sort((a, b) => b.score - a.score || a.pris - b.pris)
        .slice(0, 2);

    res.json(stop);
});

app.get("/", function (req, res) {
    res.redirect("/bollepas.html");
});

// Gør gruppens sider og deres filer tilgængelige fra samme server.
app.get(
    [
        "/bollepas.html", "/bollepas.css",
        "/index.html", "/style.css", "/index.js",
        "/din-bolletur.html", "/din-bolletur.css", "/bolletur-rute.png",
        "/karakter.html", "/karakter.js",
        "/sidste-side.html", "/sidsteside.css", "/sidsteside.js",
        "/BMO1.jpg", "/images/bolle.png", "/images/logo_2.png"
    ],
    function (req, res) {
        res.sendFile(path.join(__dirname, req.path));
    }
);

app.listen(port, function () {
    console.log("Serveren kører på http://localhost:" + port);
});
