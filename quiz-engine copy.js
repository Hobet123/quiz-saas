// -------- COOKIE HELPERS --------
function setCookie(name, value) {
    document.cookie = name + "=" + encodeURIComponent(value) + "; path=/";
}

function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )'+name+'=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
}

// -------- QUIZ LOGIC --------
let data = window.questionsData || {};
let questions = data.questions || [];

let current = parseInt(getCookie("quiz_current") || "0");
let score = parseInt(getCookie("quiz_score") || "0");

const main = document.getElementById("main");

function saveProgress() {
    setCookie("quiz_current", current);
    setCookie("quiz_score", score);
}

function showQuestion() {
    if (current >= questions.length) {
        return showResult();
    }

    const q = questions[current];

    main.innerHTML = `
        <h3>${q.question}</h3>
        <ul>
            ${q.options.map((opt, i) => `
                <li><button onclick="answer(${i})">${opt}</button></li>
            `).join('')}
        </ul>
    `;
}

function answer(i) {
    const q = questions[current];

    if (i === q.answer) {
        score++;
    }

    current++;
    saveProgress();
    showQuestion();
}

function showResult() {
    main.innerHTML = `
        <h2>Quiz Finished!</h2>
        <p>Your score: ${score} / ${questions.length}</p>
        <button onclick="restart()">Restart</button>
    `;
}

function restart() {
    current = 0;
    score = 0;
    saveProgress();
    showQuestion();
}

// start the quiz
showQuestion();
