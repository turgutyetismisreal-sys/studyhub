
console.log("Study Hub successfully loaded!");

function checkTopic2() {

    const answers = {
        q1: "b",
        q2: "a",
        q3: "c",
        q4: "a",
        q5: "b"
    };

    const explanations = {
        q1: "Al loses a higher-energy 3p electron.",
        q2: "Paired electrons repel each other.",
        q3: "Two outer-shell electrons are removed before the jump.",
        q4: "4s electrons are removed before 3d electrons.",
        q5: "Bromine isotopes have approximately equal abundances."
    };

    let score = 0;
    let feedback = [];

    for (let question in answers) {

        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (!selected) {
            document.getElementById("result").textContent =
                "Please answer all five questions.";
            return;
        }

        if (selected.value === answers[question]) {
            score++;
            feedback.push(question.toUpperCase() + ": Correct!");
        } else {
            feedback.push(
                question.toUpperCase() +
                ": Incorrect. " + explanations[question]
            );
        }
    }
saveQuizScore(2, score, 5);
    const percentage = score / 5 * 100;

    document.getElementById("result").textContent =
        `Your Score: ${score}/5 (${percentage}%)\n\n` +
        feedback.join("\n\n");
}

function saveQuizScore(topic, score, total) {

    const storageKey = "studyhub_quiz_history";

    try {

        let history = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (!Array.isArray(history)) {
            history = [];
        }

        const result = {

            topic: topic,

            score: score,

            total: total,

            percentage: Math.round(score / total * 100),

            date: new Date().toISOString()

        };

        history.push(result);

        localStorage.setItem(
            storageKey,
            JSON.stringify(history)
        );

        console.log("Quiz result saved:", result);

    } catch (error) {

        console.warn("Quiz result could not be saved.", error);

    }

}

// =====================================
// AUTOMATIC TOPIC NAVIGATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    if (
    !document.body.classList.contains("topic-page") &&
    !document.body.classList.contains("revision-page")
) {
    return;
}

    const lesson = document.querySelector(".lesson");

    if (!lesson) return;

    const headings = lesson.querySelectorAll(".note h2");

    if (!headings.length) return;

    const layout = document.createElement("div");
    layout.className = "lesson-layout";

    const sidebar = document.createElement("aside");
    sidebar.className = "lesson-sidebar";

    sidebar.innerHTML = `
        <a class="back-link" href="chemistry-unit1.html">
            ← All Topics
        </a>

        <p class="sidebar-label">CHEMISTRY UNIT 1</p>

        <h3>On This Page</h3>

        <div class="sidebar-links"></div>

        <div class="sidebar-bottom">
            <a href="chemistry-flashcards.html">
                Flashcards
            </a>

            <a href="chemistry-revision.html">
                Revision Centre
            </a>

            <a href="chemistry-mistakes.html">
                Mistake Notebook
            </a>
        </div>
    `;

    const linksContainer =
        sidebar.querySelector(".sidebar-links");

    headings.forEach(function (heading, index) {

        if (!heading.id) {
            heading.id = "lesson-heading-" + (index + 1);
        }

        const link = document.createElement("a");

        link.href = "#" + heading.id;

        link.textContent = heading.textContent.trim();

        linksContainer.appendChild(link);

    });

    lesson.parentNode.insertBefore(layout, lesson);

    layout.appendChild(sidebar);
    layout.appendChild(lesson);

});

/* =====================================
   INTERACTIVE MOLE CALCULATOR
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const moleForm = document.getElementById(
        "mole-calculator-form"
    );

    if (!moleForm) return;

    moleForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const mass = parseFloat(
            document.getElementById("calculator-mass").value
        );

        const molarMass = parseFloat(
            document.getElementById("calculator-molar-mass").value
        );

        const result = document.getElementById(
            "mole-calculator-result"
        );

        if (
            !Number.isFinite(mass) ||
            !Number.isFinite(molarMass) ||
            mass < 0 ||
            molarMass <= 0
        ) {

            result.textContent =
                "Please enter a valid mass and positive molar mass.";

            return;

        }

        const moles = mass / molarMass;

        if (!Number.isFinite(moles)) {

            result.textContent =
                "The result is outside the supported numerical range.";

            return;

        }

        const formattedResult = Number(
            moles.toPrecision(6)
        );

        result.textContent =
            mass + " ÷ " + molarMass +
            " = " + formattedResult + " mol";

    });

});
