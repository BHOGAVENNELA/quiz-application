const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["CSS", "HTML", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling websites?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language makes websites interactive?",
        options: ["JavaScript", "HTML", "SQL", "C"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let currentQuestion = 0;
let score = 0;

const startBtn = document.getElementById("start-btn");
const container = document.querySelector(".quiz-container");

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];

    container.innerHTML = `
        <h2>Question ${currentQuestion + 1} of ${questions.length}</h2>
        <h3>${q.question}</h3>
        <div id="options"></div>
        <p id="feedback"></p>
    `;

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.className = "option-btn";

        btn.addEventListener("click", () => {
            if (option === q.answer) {
                score++;
                document.getElementById("feedback").textContent = "Correct!";
            } else {
                document.getElementById("feedback").textContent =
                    "Correct answer: " + q.answer;
            }

            document.querySelectorAll(".option-btn").forEach(b => {
                b.disabled = true;
            });

            const nextBtn = document.createElement("button");
            nextBtn.textContent = "Next Question";
            nextBtn.addEventListener("click", nextQuestion);
            container.appendChild(nextBtn);
        });

        document.getElementById("options").appendChild(btn);
    });
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    container.innerHTML = `
        <h1>Quiz Completed!</h1>
        <h2>Your Score: ${score} / ${questions.length}</h2>
        <button onclick="location.reload()">Restart Quiz</button>
    `;
}
