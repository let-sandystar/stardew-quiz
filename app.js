// variabler
const menu = document.querySelector("#menu");
const menuBtns = menu.querySelectorAll("button");
const gameSection = document.querySelector("#game-card");
const result = document.querySelector("#result-section");

let currentRound = [];
let currentIndex = 0;
let score = 0; 


//Fisher-yates shufflare mer random än mathrandom men fett klurig
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor( Math.random() * (i + 1) );
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
};

/* funktion för att starta spelet
Shuffla studenter
Spara gissning */

const startGame = (amount) => {
    const shuffledStudents = [...students];
    shuffleArray(shuffledStudents);
    console.log(shuffledStudents);
    
    currentRound = shuffledStudents.slice(0,amount); //plockar ut antalet valda studenter av de som shufflats
    currentIndex = 0; 
    score = 0; //nollar poängräknaren

    showCard(currentRound[currentIndex]);
};

/* funktion för att visa studenterna
i kortet. Svarsalternativ
DOM manipulation */

const showCard = (student) => {
    const img = document.querySelector(".card-img-top");
    const gameBtns = document.querySelectorAll("#game-card button");

    const others = students.filter(s => s.id !== students.id); 
    const randomStudents = shuffleArray(others).slice(0,3);
    const options = shuffleArray([...randomStudents.map(s => s.name), student.name]);

    img.src = student.image;

    gameBtns.forEach((btn, i) => {
        btn.textContent = options[i];
        btn.onclick = () => handleGuess(options[i], student.name);
    });
};

const handleGuess = (guess, correct) => {
    if (guess === correct){
        score ++;
    }

    currentIndex ++;
    
    if (currentIndex < currentRound.length) {
        showCard(currentRound[currentIndex]);
    } else {
        showResult(); 
    }
};

// uppdatera resultatssektionen
const showResult = () => {
    result.innerHTML = 
    `<h3 class = "text-center">Result:<h3>
    <p class = "text-center">You knew ${score} out of ${currentRound.length} students<p>`; //visar antalet rätt av möjliga
}

/* eventlyssnare för menyvalen
påkalla startfunktionen och få in mängden studenter */

menuBtns.forEach(button => {
    button.addEventListener("click", () => {
        //lyssnar på varje knapp, ternary-operatörer ist för if-satser knappvalet körs ifall texten och numret stämmer
        const choice = button.innerText.includes("5") ? 5:
            button.innerText.includes("10") ? 10:
            students.length;
            console.log("which button was clicked:", button.textContent, choice); // visar antalet studenter på sista knappen, 5 på 5 och 10 på 10 👍
            startGame(choice);
    });
});
