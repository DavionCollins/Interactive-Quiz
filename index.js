// Array of quiz questions
// Each question has:
// - question: the text shown to the user
// - options: possible answer choices
// - answer: the correct answer

const questions = [{question: "What is 8 x 7 ?", options: ["54", "56", "58", "60"], answer: "56"}, 
{question: "What is 45 / 5 ?", options: ["9", "52", "580", "61.5"], answer: "9"},
{question: "What is 12^2 ?", options: ["5", "100", "144", "650"], answer: "144"},
{question: "What is the square root of 81 ?", options: ["10", "8", "9", "4"], answer: "9"},
{question: "What is 15 + 27 ?", options: ["42", "44", "50", "43"], answer: "42"}];

// Keeps track of how many questions the user gets correct 

let score = 0;

// Function that checks if the user's answer is correct

function checkAnswer (userAnswer, correctAnswer) {
    // If the user's answer matches the correct answer
    if (userAnswer === correctAnswer) {
        score++;
        return "Correct!";
    }
    // If the user's answer is wrong

    else {
        return "Incorrect! The correct answer is " + correctAnswer + "."
}
}

// Function that calculates the final score as a percentage

function calculateScore (score, total) {
    return (score / total) * 100 + "%";
}

// Loop through each question in the questions array

for (let i = 0; i < questions.length; i++) {
    const userAnswer = questions[i].options[1]; // This is just a placeholder. In a real quiz, you'd get this from user input.

    // Check the user's answer and log the result

console.log(checkAnswer(userAnswer, questions[i].answer));
}


// Log the final score after all questions are answered

calculateScore(score, questions.length)
console.log("Your final score is: " + calculateScore(score, questions.length));