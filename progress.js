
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
/* =====================================
   STUDYHUB BOOKMARK SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const BOOKMARK_KEY = "studyhub_bookmarks";

    let bookmarks = {};

    try {
        const saved = JSON.parse(
            localStorage.getItem(BOOKMARK_KEY)
        );

        if (saved && typeof saved === "object" &&
            !Array.isArray(saved)) {

            bookmarks = saved;

        }

    } catch (error) {
        console.warn("Unable to load bookmarks.");
    }

    function saveBookmarks() {

        try {

            localStorage.setItem(
                BOOKMARK_KEY,
                JSON.stringify(bookmarks)
            );

            return true;

        } catch (error) {

            alert("Bookmarks could not be saved.");
            return false;

        }

    }

    const currentPage = window.location.pathname
        .split("/")
        .pop();

    const isTopicPage =
        /^chemistry-topic[1-5]\.html$/.test(currentPage);

    /* ADD BOOKMARK BUTTONS TO LESSONS */

    if (isTopicPage) {

        const sections = document.querySelectorAll(
            "main.lesson .note"
        );

        sections.forEach(function (section, index) {

            const heading = section.querySelector(":scope > h2");

            if (!heading) return;

            const title = heading.textContent.trim();

            if (
                title === "Topic Navigation" ||
                title === "Topic Progress" ||
                title.toLowerCase().includes("quiz")
            ) return;

            if (!section.id) {

                const slug = title.toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "");

                section.id = "bookmark-" + slug;

                if (document.getElementById(section.id) !== section) {
                    section.id += "-" + index;
                }

            }

            const bookmarkId =
                currentPage + "#" + section.id;

            const button = document.createElement("button");

            button.type = "button";
            button.className = "bookmark-button";

            function updateButton() {

                const saved = Boolean(bookmarks[bookmarkId]);

                button.textContent = saved
                    ? "★ Bookmarked"
                    : "☆ Save Bookmark";

                button.classList.toggle("saved", saved);

                button.setAttribute("aria-pressed", saved);

            }

            button.addEventListener("click", function () {

                const previous = bookmarks[bookmarkId];

                if (previous) {

                    delete bookmarks[bookmarkId];

                } else {

                    bookmarks[bookmarkId] = {
                        title: title,
                        page: currentPage,
                        section: section.id,
                        date: new Date().toISOString()
                    };

                }

                if (!saveBookmarks()) {

                    if (previous) {
                        bookmarks[bookmarkId] = previous;
                    } else {
                        delete bookmarks[bookmarkId];
                    }

                }

                updateButton();

            });

            heading.insertAdjacentElement("afterend", button);

            updateButton();

        });

        if (window.location.hash) {

            const target = document.getElementById(
                window.location.hash.slice(1)
            );

            if (target) {
                target.scrollIntoView();
            }

        }

    }

    /* DASHBOARD BOOKMARK LIST */

    const bookmarkList = document.getElementById(
        "saved-bookmarks"
    );

    function renderBookmarks() {

        if (!bookmarkList) return;

        bookmarkList.replaceChildren();

        const entries = Object.entries(bookmarks).filter(
            ([id, item]) =>
                item &&
                typeof item.title === "string" &&
                typeof item.section === "string" &&
                /^chemistry-topic[1-5]\.html$/.test(item.page)
        );

        const count = document.getElementById("bookmark-count");

        if (count) {
            count.textContent =
                entries.length + " saved sections";
        }

        if (entries.length === 0) {

            const message = document.createElement("p");

            message.textContent =
                "No bookmarks yet. Save important sections while studying.";

            bookmarkList.appendChild(message);

            return;

        }

        entries.sort(function (a, b) {

            return String(b[1].date)
                .localeCompare(String(a[1].date));

        });

        entries.forEach(function ([id, bookmark]) {

            const row = document.createElement("div");

            row.className = "bookmark-item";

            const link = document.createElement("a");

            link.href =
                bookmark.page + "#" +
                encodeURIComponent(bookmark.section);

            const topic = document.createElement("small");

            topic.textContent = "CHEMISTRY — TOPIC " +
                bookmark.page.match(/\d+/)[0];

            const title = document.createElement("strong");

            title.textContent = bookmark.title;

            link.appendChild(topic);
            link.appendChild(title);

            const remove = document.createElement("button");

            remove.type = "button";
            remove.className = "remove-bookmark";
            remove.textContent = "Remove";

            remove.addEventListener("click", function () {

                const previous = bookmarks[id];

                delete bookmarks[id];

                if (!saveBookmarks()) {
                    bookmarks[id] = previous;
                }

                renderBookmarks();

            });

            row.appendChild(link);
            row.appendChild(remove);

            bookmarkList.appendChild(row);

        });

    }

    renderBookmarks();

});

