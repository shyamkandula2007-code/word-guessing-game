const words = [
    { word: "APPLE", hint: "A popular fruit" },
    { word: "JAVASCRIPT", hint: "Programming language for web" },
    { word: "ELEPHANT", hint: "Largest land animal" },
    { word: "PYRAMID", hint: "Ancient monument shape" }
];

// Select a random word
let selected = words[Math.floor(Math.random() * words.length)];

let hiddenWord = selected.word.split("");
let display = Array(hiddenWord.length).fill("_");
let guessedLetters = [];
let wrongGuesses = [];

document.getElementById("hint").textContent = selected.hint;
document.getElementById("wordDisplay").textContent = display.join(" ");

function makeGuess() {
    let input = document.getElementById("guessInput").value.toUpperCase();
    document.getElementById("guessInput").value = "";

    if (!input.match(/[A-Z]/) || input.length !== 1) {
        alert("Enter a valid letter!");
        return;
    }

    if (guessedLetters.includes(input) || wrongGuesses.includes(input)) {
        alert("You already guessed this letter!");
        return;
    }

    if (hiddenWord.includes(input)) {
        guessedLetters.push(input);
        hiddenWord.forEach((letter, index) => {
            if (letter === input) display[index] = input;
        });
    } else {
        wrongGuesses.push(input);
    }

    document.getElementById("wordDisplay").textContent = display.join(" ");
    document.getElementById("wrong").textContent = wrongGuesses.join(", ");

    if (display.join("") === hiddenWord.join("")) {
        alert("Congratulations! You guessed the word: " + selected.word);
    }
}
