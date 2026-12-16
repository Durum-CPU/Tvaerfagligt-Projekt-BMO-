
// 1. BMO PROGRESSION

const progressChart = document.getElementById("progressChart");

new Chart(progressChart, {
    type: "doughnut",

    data: {
        labels: ["Besøgt", "Mangler"],

        datasets: [{
            data: [9, 92],
            backgroundColor: [
                "#56856A",
                "#E5E1D8"
            ],
            borderWidth: 0
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});


// 2. GEOGRAPHICAL DISTRIBUTION

const areaChart = document.getElementById("areaChart");

new Chart(areaChart, {
    type: "bar",

    data: {
        labels: [
            "Nørrebro",
            "Østerbro",
            "Indre By",
            "Amager",
            "Vesterbro",
            "Frederiksberg",
            "Aarhus",
            "Nordvest"
        ],

        datasets: [{
            label: "Antal BMO-steder",

            data: [20, 14, 12, 7, 7, 6, 5, 4],

            backgroundColor: "#56856A",
            borderRadius: 6
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
            y: {
                beginAtZero: true
            }
        },

        plugins: {
            legend: {
                display: false
            }
        }
    }
});


// 3. BMO RATINGS

const ratingChart = document.getElementById("ratingChart");

new Chart(ratingChart, {
    type: "radar",

    data: {
        labels: [
            "Bolle",
            "Smør",
            "Ost",
            "Kaffe",
            "Sødt"
        ],

        datasets: [{
            label: "Gennemsnitlig bedømmelse",

            data: [4.38, 4.40, 4.52, 4.50, 4.43],

            backgroundColor: "rgba(86, 133, 106, 0.2)",
            borderColor: "#56856A",
            pointBackgroundColor: "#56856A"
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
            r: {
                min: 0,
                max: 7
            }
        }
    }
});
