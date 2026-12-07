
/* =====================================
   STUDYHUB TOPIC PROGRESS SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "studyhub_topic_progress";

    const topics = [
        {
            id: "topic1",
            name: "Formulae, Equations and Amounts of Substance",
            file: "chemistry-topic1.html"
        },
        {
            id: "topic2",
            name: "Atomic Structure and the Periodic Table",
            file: "chemistry-topic2.html"
        },
        {
            id: "topic3",
            name: "Bonding and Structure",
            file: "chemistry-topic3.html"
        },
        {
            id: "topic4",
            name: "Introductory Organic Chemistry and Alkanes",
            file: "chemistry-topic4.html"
        },
        {
            id: "topic5",
            name: "Alkenes",
            file: "chemistry-topic5.html"
        }
    ];

    function loadProgress() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (saved && saved.topics &&
                typeof saved.topics === "object") {
                return saved;
            }

        } catch (error) {

            console.warn("Unable to load topic progress.");

        }

        return {
            topics: {},
            lastTopic: null
        };

    }

    let progress = loadProgress();

    function saveProgress() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );

            return true;

        } catch (error) {

            console.warn("Unable to save topic progress.");

            return false;

        }

    }

    const currentPage = window.location.pathname
        .split("/")
        .pop();

    const currentTopic = topics.find(
        topic => topic.file === currentPage
    );

    /* RECORD TOPIC VISITS */

    if (currentTopic) {

        if (!progress.topics[currentTopic.id]) {

            progress.topics[currentTopic.id] = {
                completed: false
            };

        }

        progress.topics[currentTopic.id].lastVisited =
            new Date().toISOString();

        progress.lastTopic = currentTopic.id;

        saveProgress();

        createCompletionButton();

    }

    /* TOPIC COMPLETION BUTTON */

    function createCompletionButton() {

        const lesson = document.querySelector("main.lesson");

        if (!lesson) return;

        if (document.getElementById("topic-completion")) return;

        const section = document.createElement("section");

        section.id = "topic-completion";
        section.className = "note topic-completion";

        section.innerHTML = `
            <h2>Topic Progress</h2>

            <p id="completion-status"></p>

            <button type="button" id="completion-button">
                Mark as Completed
            </button>

            <p id="progress-save-message" aria-live="polite"></p>

            <a class="progress-return"
               href="chemistry-unit1.html">
                Return to Unit 1 →
            </a>
        `;

        lesson.appendChild(section);

        const button = document.getElementById(
            "completion-button"
        );

        const status = document.getElementById(
            "completion-status"
        );

        const message = document.getElementById(
            "progress-save-message"
        );

        function updateButton() {

            const completed =
                progress.topics[currentTopic.id].completed;

            button.textContent = completed
                ? "✓ Completed — Undo"
                : "Mark as Completed";

            status.textContent = completed
                ? "You have marked this topic as completed."
                : "Complete your revision before marking this topic.";

            button.classList.toggle(
                "topic-completed",
                completed
            );

        }

        button.addEventListener("click", function () {

            const record = progress.topics[currentTopic.id];

            const previous = record.completed;

            record.completed = !previous;

            if (!saveProgress()) {

                record.completed = previous;

                message.textContent =
                    "Progress could not be saved.";

                return;

            }

            message.textContent = "Progress saved.";

            updateButton();

        });

        updateButton();

    }

    /* UNIT 1 PROGRESS DASHBOARD */

    const overview = document.getElementById(
        "unit-progress-overview"
    );

    if (overview) {

        const completedCount = topics.filter(
            topic =>
                progress.topics[topic.id]?.completed === true
        ).length;

        const percentage = Math.round(
            completedCount / topics.length * 100
        );

        const lastTopic = topics.find(
            topic => topic.id === progress.lastTopic
        );

        const nextTopic = topics.find(
            topic => !progress.topics[topic.id]?.completed
        );

        const continueTopic =
            lastTopic || nextTopic || topics[0];

        overview.innerHTML = `
            <div class="unit-progress-header">

                <div>
                    <h2>Your Study Progress</h2>
                    <p>
                        ${completedCount} of ${topics.length}
                        topics completed
                    </p>
                </div>

                <strong class="unit-progress-percentage">
                    ${percentage}%
                </strong>

            </div>

            <progress class="unit-progress-track"
                      value="${completedCount}"
                      max="${topics.length}"
                      aria-label="Completed topics">
            </progress>

            <a class="continue-study-button"
               href="${continueTopic.file}">

                <small>
                    ${lastTopic
                        ? "CONTINUE STUDYING"
                        : "START STUDYING"}
                </small>

                <strong>
                    ${continueTopic.name}
                </strong>

                <span>→</span>

            </a>

            <div class="topic-progress-list"></div>
        `;

        const list = overview.querySelector(
            ".topic-progress-list"
        );

        topics.forEach(function (topic, index) {

            const record = progress.topics[topic.id];

            let status = "Not Started";
            let statusClass = "not-started";

            if (record?.completed) {

                status = "Completed";
                statusClass = "completed";

            } else if (record) {

                status = "In Progress";
                statusClass = "in-progress";

            }

            const row = document.createElement("a");

            row.href = topic.file;
            row.className = "topic-progress-row";

            row.innerHTML = `
                <div class="topic-progress-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="topic-progress-name">
                    ${topic.name}
                </div>

                <span class="topic-status ${statusClass}">
                    ${status}
                </span>
            `;

            list.appendChild(row);

        });

    }

});
