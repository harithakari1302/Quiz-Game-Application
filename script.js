const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Mark Language",
            "Hyper Tool Multi Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: "CSS"
    },

    {
        question: "Which language is used for web development?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const currentQuiz = quizData[currentQuestion];

    questionEl.innerText = currentQuiz.question;

    optionsEl.innerHTML = "";

    currentQuiz.options.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option");

        button.onclick = () => selectAnswer(option);

        optionsEl.appendChild(button);
    });
}

function selectAnswer(selected) {
    const correct = quizData[currentQuestion].answer;

    if (selected === correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    questionEl.innerHTML = "Quiz Completed!";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    scoreEl.innerHTML =
        `Your Score: ${score} / ${quizData.length}`;
}

loadQuestion();