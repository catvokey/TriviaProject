// Define the base pool of at least 15 trivia questions

const base_questions = [
{
    id: 1,
    question: "Which Pokémon is number 001 in the Pokédex?",
    options: ["Charmander", "Pikachu", "Bulbasaur", "Squirtle"],
    correctAnswer: "Bulbasaur"
},
{
    id: 2,
    question: "What is the max number of Pokémon a trainer can carry in their party? ",
    options: ["4", "6", "8", "5"],
    correctAnswer: "6"
},
{
    id: 3,
    question: "What does the word Pokémon stand for?",
    options: ["Pokey Mans", "Poke a Man", "Polka Monsters", "Pocket Monsters"],
    correctAnswer: "Pocket Monsters"
},
{
    id: 4,
    question: "Who is Ash Ketchum's iconic Pokémon partner?",
    options: ["Pikachu", "Charizard", "Steven", "Wargreymon"],
    correctAnswer: "Pikachu"
},
{
    id: 5,
    question: "Which Pokémon evolves from Magikarp at Level 20?",
    options: ["Dragonite", "Wailord", "Gyarados", "Milotic"],
    correctAnswer: "Gyarados"
},
{
    id: 6,
    question: "What is the name of the first region in the main series games?",
    options: ["Kanto", "Johto", "Sinnoh", "The Goulds"],
    correctAnswer: "Kanto"
},
{
    id: 7,
    question: "Which Pokémon type was introduced in Pokémon X and Y?",
    options: ["Steel", "Dark", "Normal", "Fairy"],
    correctAnswer: "Fairy"
},
{
    id: 8,
    question: "Which sleeping Pokémon blocks routes in Kanto until you wake it with the Poké Flute?",
    options: ["Kecleon", "Sudowoodo", "Snorlax", "Lugia"],
    correctAnswer: "Snorlax"
},
{
    id: 9,
    question: "What item is used to prevent Pokémon evolution?",
    options: ["Stopstone", "Everstone", "Neverstone", "Babystone"],
    correctAnswer: "Everstone"
},
{
    id: 10,
    question: "Which Pokémon type is immune to Electric-type attacks?",
    options: ["Ground", "Steel", "Electric", "Fighting"],
    correctAnswer: "Ground"
},
{
    id: 11,
    question: "What year was the first Pokémon game released?",
    options: ["1999", "2001", "1901", "1996"],
    correctAnswer: "1996"
},
{
    id: 12,
    question: "How many Pokémon were in the Pokédex in Generation 1?",
    options: ["250", "151", "96", "190"],
    correctAnswer: "151"
},
{
    id: 13,
    question: "What was the first Pokémon designed and added to the games?",
    options: ["Rhydon", "Pikachu", "Charmander", "Ditto"],
    correctAnswer: "Rhydon"
},
{
    id: 14,
    question: "What is the only Pokémon to have Water/Fire typing?",
    options: ["Reshiram", "Groudon", "Moltres", "Volcanion"],
    correctAnswer: "Volcanion"
},
{
    id: 15,
    question: "Which Pokémon was originally meant to be the series' mascot before Pikachu became the face of the brand?",
    options: ["Jigglypuff", "Clefairy", "Grimer", "Sandslash"],
    correctAnswer: "Clefairy"
}]


// Load any user-submitted questions saved in localStorage when the website opens

// Merge default questions and localStorage questions into the active pool of available trivia questions

// Start or reset a new trivia playthrough

// Randomly select 10 unique questions from the available pool so no question repeats during a single playthrough

// Display the current question and its possible answer choices

// Handle user answer selection: check if the chosen answer matches the correct answer and update the score

// Advance to the next question or transition to the end of game once all 10 questions are answered

// Display the final score showing how many of the 10 questions the user answered correctly

// Show (or enable) the "Play Again" button

// Handle "Play Again" click to reset state and start a fresh 10-question round without repeating prior round logic

// Listen for form submission when a user adds a new trivia question

// Validate all form inputs

// Display a validation error message if any required fields are incomplete, or save the new question if valid

// Append the new question to localStorage and update the available question pool in memory

// Clear/reset the form after a successful submission

// DOM content loaded
