// variabler
const menu = document.querySelector("#menu");
const menuBtns = menu.querySelectorAll("button");
const gameSection = document.querySelector("#game-card");
const result = document.querySelector("#result-section");
const gameBtns = document.querySelectorAll("#game-card button");
const img = document.querySelector(".card-img-top");
let wrongCharacters = []; //fick en dumbfounded upplevelse till varför variablerna deklareras let och const så nu är den utbytt så jag kan rensa den

//variabler för poängräkning samt avstämning för menyval
let currentRound = [];
let currentIndex = 0;
let score = 0; 
let previousScore = null;


//Fisher-yates shufflare jag lånat av Johan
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
    const shuffledCharacters = [...stardew];
    shuffleArray(shuffledCharacters);
    
    currentRound = shuffledCharacters.slice(0,amount); //plockar ut antalet valda studenter av de som shufflats
    currentIndex = 0; //visar vilket index av spelantalet vi är på vilket är nollställt från början
    score = 0; //nollar poängräknaren

    showCard(currentRound[currentIndex]);
};

/* funktion för att visa studenterna
i kortet. Svarsalternativ
DOM manipulation */

const showCard = (character) => {
    const others = stardew.filter(s => s.id !== character.id);//alla studenter förutom den rätta
    const randomCharacters = shuffleArray(others).slice(0,3);//shufflar random studenter & plockar ut tre felaktiga
    const options = shuffleArray([...randomCharacters.map(s => s.name), character.name]); //array med slumpade namn och rätt namn

    img.src = character.image; //lägger till valda studenten i bild
    gameSection.classList.remove("d-none");
    gameSection.classList.add("d-block");

    gameBtns.forEach((btn, i) => {
        btn.disabled = false;
        btn.textContent = options[i]; 
        btn.onclick = () => handleGuess(options[i], character.name);
    }); //tar alternativet av tre slumpade namn och ett rätt samt skickar klicket till en annan funktion
};

//funktion för att sålla svaren
const handleGuess = (guess, correct) => {
    //lägger till poäng ifall man gissar på rätt student
    if (guess === correct){
        score ++;
    } else {
        wrongCharacters.push({
            stardew: currentRound[currentIndex], 
            guess: guess}); //currentround innehåller min utplockade student aka objekt och currentindex för att urskilja kort från kort
    }; //försöka få ut studenter och gissning i en array som jag kan visa i resultatet sedan

    //plussar på indexet så vi kan räkna ner antalet studenter efter menyvalet
    currentIndex ++;
    
    //visar på knapparna om svaret var rätt eller fel genom att ändra klasserna
    gameBtns.forEach(btn => {
        if(btn.textContent === correct){
            btn.classList.toggle("btn-success");
            btn.disabled = true;
        } else if(btn.textContent === guess){
            btn.classList.toggle("btn-danger");
            btn.disabled = true;
        } else {
            btn.disabled = true;
        }
    });

    //timout så man hinner se färgerna
    setTimeout(() => {
        //om spelet fortfarande är igång
        if (currentIndex < currentRound.length) {
        showCard(currentRound[currentIndex]);
        gameBtns.forEach(btn => {
            btn.classList.remove("btn-danger");
            btn.classList.remove("btn-success");
        });
        } else {
        showResult(); 
        }
    },1500);

};

// uppdatera resultatssektionen
const showResult = () => {
    result.classList.remove("d-none");
    result.classList.add("d-block");
    document.querySelector("#score-text").textContent = 
    `You knew ${score} out of ${currentRound.length} characters`; //visar antalet rätt av möjliga
    gameSection.classList.remove("d-block");
    gameSection.classList.add("d-none");

    //Foreach för att bestämma vad som ska ske med varje felaktig gissning
    const wrongList = document.querySelector("#wrong-guesses");
    wrongList.innerHTML = "";
    wrongCharacters.forEach((show) => {
        wrongList.innerHTML += `<li class="list-group-item bg-light"><img src="${show.stardew.image}" class="card-img-top img-fluid" alt="${show.stardew.name}">you guessed <strong>${show.guess}</strong> but the characters name is: <strong>${show.stardew.name}</strong></li>`
    });

    //Ifall man har alla rätt 
    if (wrongCharacters.length === 0){
        document.querySelector("h4").textContent = "Perfect score 🌟";
    } else {
        document.querySelector("h4").textContent = "Characters you didn't know:";
    }

    //Feedback ifall man gjort bättre ifrån sig eller ej samt hur många rätt man haft tidigare att jämföra med senast körda runda
    const feedback = document.querySelector("#feedback");
    if (previousScore !== null) {
        if (score > previousScore){
            feedback.textContent = `You earned yourself a better grade ✨ current score: ${score} and previous score: ${previousScore}`
        } else if (score < previousScore) {
            feedback.textContent = `Sorry you've got yourself a minus 😔 current score: ${score} and previous score: ${previousScore}`
        } else {
            feedback.textContent = `You get to keep your grade 😊 current score: ${score} and previous score: ${previousScore}`
        }
    } else {
        feedback.textContent = "Play again to see if you can get a better grade"
    }

    previousScore = score; 

    //restart-knapp som kallar på en funktion
    document.querySelector("#restart-btn").addEventListener("click", () => {
       resetGame(); 
    });

};

//funktion för att nollställa alla element
const resetGame = () => {
    document.querySelector("#score-text").textContent = "";
    document.querySelector("#wrong-guesses").innerHTML = "";
    img.src = "";
    gameSection.classList.remove("d-block");
    gameSection.classList.add("d-none");
    menu.classList.remove("d-none");
    result.classList.remove("d-block");
    result.classList.add("d-none");
    gameBtns.forEach(btn => {
    btn.textContent = "name";
    btn.className = "btn btn-secondary w-100";
    });

    //Nollställer poängen och rundan
    currentRound = [];
    currentIndex = 0;
    score = 0; 

    //Nollställa felgissade studenter
    wrongCharacters = [];
}

/* eventlyssnare för menyvalen
påkalla startfunktionen och få in mängden studenter */
menuBtns.forEach(button => {
    button.addEventListener("click", () => {
        //lyssnar på varje knapp, ternary-operatörer ist för if-satser knappvalet körs ifall texten och numret stämmer
        const amount = button.dataset.amount;

        const choice = amount === "5" ? 5
            :amount === "10" ? 10
            :stardew.length;
            console.log("which button was clicked:", button.textContent, choice); // visar antalet studenter på sista knappen, 5 på 5 och 10 på 10 👍
            startGame(choice);
            menu.classList.add("d-none");
    });
});
