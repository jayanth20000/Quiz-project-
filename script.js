const quiz = [
    { question: "1. HTML stands for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language", "Hyperlinks Text"], answer: 0 },
    { question: "2. Which CSS property changes text color?", options: ["font-color", "color", "background", "text-style"], answer: 1 },
    { question: "3. Which JS function prints to console?", options: ["console.write()", "console.log()", "print()", "log.console()"], answer: 1 }
];

let current = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    selected = null;
    const q = quiz[current];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = opt;
        div.onclick = () => selectOption(index, div);
        optionsEl.appendChild(div);
    });
}

function selectOption(index, element) {
    selected = index;
    document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
    element.classList.add("selected");
}

nextBtn.addEventListener("click", () => {
    if (selected !== null && selected === quiz[current].answer) {
        score++;
    }

    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {
        showAdvancedResult();
    }
});

function showAdvancedResult() {
    const total = quiz.length;
    const percentage = Math.round((score / total) * 100);
    const wrong = total - score;

    let message = "";
    if (percentage === 100) message = "🏆 Excellent Performance!";
    else if (percentage >= 70) message = "👏 Great Job Buddy!";
    else if (percentage >= 50) message = "👍 Good Try Buddy!";
    else message = "📘 Keep Practicing Buddy!";

    document.querySelector(".quiz-container").innerHTML = `
        <div class="result-box">
            <h2>Quiz Completed 🚀</h2>

            <div class="circle">
                <div class="inner-circle">
                    <span id="percentValue">0%</span>
                </div>
            </div>

            <p><strong>Correct:</strong> ${score}</p>
            <p><strong>Wrong:</strong> ${wrong}</p>
            <p><strong>Total Questions:</strong> ${total}</p>
            <h3>${message}</h3>

            <button onclick="location.reload()">Restart Quiz</button>
        </div>
    `;

    animatePercentage(percentage);
}

function animatePercentage(target) {
    let count = 0;
    const percentEl = document.getElementById("percentValue");

    const interval = setInterval(() => {
        count++;
        percentEl.innerText = count + "%";
        if (count >= target) clearInterval(interval);
    }, 20);
}

loadQuestion();