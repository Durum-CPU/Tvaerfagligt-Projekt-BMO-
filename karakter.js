
function calculateBMOScore(bolle,ost,smor) {

    let average = (3 * bolle + 2 * ost + 1 * smor) / 6;

    let penalty = (Math.max(bolle,ost,smor)-Math.min(bolle,ost,smor)) / 12;

    let score = average - penalty;

    return Math.round(score * 10) / 10;
}

function calculateKITScore(bolle, ost, sodt, smor, kaffe) {

    let average = (3 * bolle + 2 * ost + 2 * sodt + smor + kaffe) / 9;

    let penalty = (Math.max(bolle, ost, sodt, smor, kaffe) - Math.min(bolle, ost, sodt, smor, kaffe)) / 18;

    let score = averag - penalty;

    return Math.round(score * 10) / 10;
}


function calculateBMO() {

    let bolle = Number(document.getElementById("bolle").value);
    let ost = Number(document.getElementById("ost").value);
    let smor = Number(document.getElementById("smor").value);

    let average = (3 * bolle + 2 * ost + smor) / 6;

    let penalty = (Math.max(bolle, ost, smor) - Math.min(bolle, ost, smor)) / 12;

    let score = average - penalty;

    document.getElementById("result").textContent =
        "Din BMO Score: " + (Math.round(score * 10) / 10).toFixed(1);
}


function calculateKIT() {

    let bolle = Number(document.getElementById("kitBolle").value);
    let ost = Number(document.getElementById("kitOst").value);
    let sodt = Number(document.getElementById("kitSodt").value);
    let smor = Number(document.getElementById("kitSmor").value);
    let kaffe = Number(document.getElementById("kitKaffe").value);

    let average = (3 * bolle + 2 * ost + 2 * sodt + smor + kaffe) / 9;

    let penalty = (Math.max(bolle, ost, sodt, smor, kaffe) - Math.min(bolle, ost, sodt, smor, kaffe)) / 18;

    let score = average - penalty;

    document.getElementById("kitResult").textContent =
        "Din KIT Score: " + (Math.round(score * 10) / 10).toFixed(1);
}


const bageriValg = document.querySelector("#bageri-valg");

bageriValg.addEventListener("change", function() {

    const valgtBageri = bageriValg.value;

    console.log("Valgt bageri:", valgtBageri);

});
