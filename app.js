// variabler
const menu = document.querySelector("#menu");
const menuBtns = menu.querySelectorAll("button");
const gameSection = document.querySelector("#game-card");
const result = document.querySelector("#result-section");
const gameBtns = document.querySelectorAll("#game-card button"); //flyttade ut den hit för insåg att jag behöver den på fler ställen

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
    
    currentRound = shuffledStudents.slice(0,amount); //plockar ut antalet valda studenter av de som shufflats
    currentIndex = 0; //visar vilket index av spelantalet vi är på vilket är nollställt från början
    score = 0; //nollar poängräknaren

    showCard(currentRound[currentIndex]);
};

/* funktion för att visa studenterna
i kortet. Svarsalternativ
DOM manipulation */

const showCard = (student) => {
    const img = document.querySelector(".card-img-top");

    const others = students.filter(s => s.id !== student.id);//alla studenter förutom den rätta
    const randomStudents = shuffleArray(others).slice(0,3);//plockar ut tre av de felaktiga studenterna
    const options = shuffleArray([...randomStudents.map(s => s.name), student.name]); //array med slumpade namn och rätt namn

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
    

    //visar på knapparna om svaret var rätt eller fel genom att ändra klasserna
    gameBtns.forEach(btn => {
        if(btn.textContent === correct){
            /* btn.classList.remove("btn-outline-dark");
            btn.classList.add("btn-success"); */
            btn.classList.toggle("btn-success");
        } else if(btn.textContent === guess){
            /* btn.classList.remove("btn-outline-dark");
            btn.classList.add("btn-danger"); */
            btn.classList.toggle("btn-danger");
        }
    });

    //timout så man hinner se färgerna
    setTimeout(() => {
        if (currentIndex < currentRound.length) {
        showCard(currentRound[currentIndex]);
        gameBtns.forEach(btn => {
            btn.classList.remove("btn-danger");
            btn.classList.remove("btn-success");
        });
        } else {
        showResult(); 
        }
    },1500)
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
