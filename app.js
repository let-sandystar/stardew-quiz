// variabler
const menu = document.querySelector("#menu");
const menuBtns = menu.querySelectorAll("button");
const gameSection = document.querySelector("#game-card");
const result = document.querySelector("#result-section");

/* funktion för att starta spelet
Shuffla studenter
Spara gissning */

function startGame(amount) {
   //Fisher-yates shufflare mer random än mathrandom men fett klurig
    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor( Math.random() * (i + 1) );
            const temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
    }
}

/* funktion för att visa studenterna
i kortet. Svarsalternativ
DOM manipulation */

/* eventlyssnare för menyvalen
påkalla startfunktionen och få in mängden studenter */

menuBtns.forEach(button => {
    button.addEventListener("click", () => {
        //lyssnar på varje knapp, ternary-operatörer ist för if-satser knappvalet körs ifall texten och numret stämmer
        const choice = button.innerText.includes("5") ? 5:
            button.innerText.includes("10") ? 10:
            students.length;
            console.log("button was clicked", choice); // visar antalet studenter på sista knappen, 5 på 5 och 10 på 10 👍
    });
});
