
(() => {

    const storageKey = "studyhub_spaced_repetition";

    const day = 24 * 60 * 60 * 1000;

    const $ = id => document.getElementById(id);

    if (typeof flashcards === "undefined") {
        $("srMessage").textContent =
            "Flashcard data could not be loaded.";
        return;
    }

    let schedule = {};
    let currentCard = null;
    let revealed = false;

    try {

        const saved = JSON.parse(
            localStorage.getItem(storageKey) || "{}"
        );

        if (saved && typeof saved === "object") {
            schedule = saved;
        }

    } catch (error) {
        schedule = {};
    }

    function saveSchedule() {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(schedule)
            );

            $("srMessage").textContent =
                "Revision schedule saved.";

        } catch (error) {

            $("srMessage").textContent =
                "Progress cannot be saved permanently.";

        }

    }

    function getSelectedCards() {

        const topic = $("srTopic").value;

        return flashcards.filter(card =>
            topic === "all" ||
            String(card.topic) === topic
        );

    }

    function getDueCards() {

        return getSelectedCards()
            .filter(card =>
                !schedule[card.id] ||
                schedule[card.id].due <= Date.now()
            )
            .sort((a, b) =>
                (schedule[a.id]?.due || 0) -
                (schedule[b.id]?.due || 0)
            );

    }

    function calculateInterval(card, rating) {

        const previous =
            schedule[card.id]?.interval || 0;

        switch (rating) {

            case "again":
                return 0;

            case "hard":
                return Math.min(
                    180,
                    Math.max(1, Math.round(previous * 1.2))
                );

            case "good":
                return Math.min(
                    180,
                    Math.max(2, Math.round(previous * 2))
                );

            case "easy":
                return Math.min(
                    180,
                    Math.max(4, Math.round(previous * 3))
                );

        }

    }

    function formatInterval(interval) {

        if (interval === 0) {
            return "10 minutes";
        }

        return interval === 1
            ? "1 day"
            : interval + " days";

    }

    function rateCard(rating) {

        if (!currentCard || !revealed) return;

        const interval =
            calculateInterval(currentCard, rating);

        const delay = interval === 0
            ? 10 * 60 * 1000
            : interval * day;

        schedule[currentCard.id] = {

            interval: interval,

            due: Date.now() + delay,

            reviews:
                (schedule[currentCard.id]?.reviews || 0) + 1,

            lastRating: rating

        };

        saveSchedule();

        render();

    }

    function updateStatistics() {

        const cards = getSelectedCards();

        const due = getDueCards().length;

        const reviewed = cards.filter(
            card => schedule[card.id]
        ).length;

        const scheduled = cards.length - due;

        $("srDue").textContent = due;

        $("srReviewed").textContent = reviewed;

        $("srScheduled").textContent = scheduled;

        const percentage = cards.length
            ? Math.round(reviewed / cards.length * 100)
            : 0;

        $("srProgress").style.width =
            percentage + "%";

        $("srProgressText").textContent =
            percentage + "% Reviewed";

    }

    function updateNextReview() {

        const futureCards = getSelectedCards()
            .map(card => schedule[card.id]?.due)
            .filter(due => due > Date.now());

        if (futureCards.length === 0) {

            $("srNextReview").textContent =
                "No future reviews scheduled.";

            return;

        }

        const next = Math.min(...futureCards);

        $("srNextReview").textContent =
            "Next scheduled review: " +
            new Date(next).toLocaleString("en-GB");

    }

    function render() {

        const dueCards = getDueCards();

        currentCard = dueCards[0] || null;

        revealed = false;

        $("srAnswer").hidden = true;

        $("srRatings").hidden = true;

        $("srReveal").hidden = !currentCard;

        updateStatistics();

        updateNextReview();

        if (!currentCard) {

            $("srQuestion").textContent =
                "All due cards completed!";

            $("srCardTopic").textContent =
                "Return when your next review is due.";

            return;

        }

        $("srCardTopic").textContent =
            "TOPIC " + currentCard.topic;

        $("srQuestion").textContent =
            currentCard.question;

        $("srAnswer").textContent =
            currentCard.answer;

    }

    function revealAnswer() {

        if (!currentCard) return;

        revealed = true;

        $("srAnswer").hidden = false;

        $("srRatings").hidden = false;

        $("srReveal").hidden = true;

        const ratings = [
            "again", "hard", "good", "easy"
        ];

        ratings.forEach(rating => {

            const interval =
                calculateInterval(currentCard, rating);

            const label =
                rating.charAt(0).toUpperCase() +
                rating.slice(1);

            $("sr-" + rating).textContent =
                label + " — " + formatInterval(interval);

        });

    }

    $("srReveal").addEventListener(
        "click",
        revealAnswer
    );

    $("srTopic").addEventListener(
        "change",
        render
    );

    $("srRefresh").addEventListener(
        "click",
        render
    );

    ["again", "hard", "good", "easy"].forEach(rating => {

        $("sr-" + rating).addEventListener(
            "click",
            () => rateCard(rating)
        );

    });

    $("srReset").addEventListener("click", () => {

        if (!confirm("Reset all spaced repetition progress?")) {
            return;
        }

        schedule = {};

        saveSchedule();

        render();

    });

    render();

})();
