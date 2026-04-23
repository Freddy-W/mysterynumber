console.log("Waddup")

let getal = 0
let mysteryNumber = Math.random() *6
mysteryNumber = Math.round(mysteryNumber)
const plusKnop = document.querySelector("#plus")
const minKnop = document.querySelector("#min")
let getalVeld = document.querySelector("#h1")
const controleerKnop = document.querySelector("#controleer")
let textAbove = document.querySelector("#textAbove")

console.log(mysteryNumber)

function updateGetal() {
    console.log("getal: " + getal)
    getalVeld.textContent = getal
}

function verhoogGetal() {
    getal = getal + 1
    updateGetal()
}

function verlaagGetal() {
    getal = getal - 1
    updateGetal()
}

function controleerGetal() {
    console.log("Controleert getal")
    if(getal === mysteryNumber){
        console.log("Goed geraden!")
        textAbove.textContent = "Goed geraden!"
    }
    
    else if(getal > mysteryNumber){
        console.log("Fout!")
        textAbove.textContent = "Fout! Te hoog!"
        
    }

    else{
        console.log("Fout!")
        textAbove.textContent = "Fout! Te laag!";
    }
}

plusKnop.addEventListener('click', verhoogGetal)
minKnop.addEventListener('click', verlaagGetal)
controleerKnop.addEventListener(`click`, controleerGetal)

