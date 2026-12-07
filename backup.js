
// =====================================
// STUDYHUB BACKUP SYSTEM
// =====================================

const backupKeys = {
    studyhub_quiz_history: "array",
    studyhub_chemistry_flashcards: "object",
    "studyhub_topic_progress": "object",
    "studyhub_bookmarks": "object",
    studyhub_spaced_repetition: "object",
    studyhub_completed_papers: "array",
    studyhub_chemistry_unit1_progress: "array",
    studyhub_chemistry_mistakes: "array"
};

// EXPORT DATA

function exportStudyData() {

    try {

        const backup = {
            platform: "StudyHub",
            version: 1,
            exportedAt: new Date().toISOString(),
            data: {}
        };

        for (const key of Object.keys(backupKeys)) {

            const saved = localStorage.getItem(key);

            if (saved !== null) {
                backup.data[key] = JSON.parse(saved);
            }

        }

        const blob = new Blob(
            [JSON.stringify(backup, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "StudyHub-Backup-" +
            new Date().toISOString().slice(0, 10) +
            ".json";

        document.body.appendChild(link);

        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        showBackupMessage("Backup exported successfully.");

    } catch (error) {

        showBackupMessage("Export failed. Please try again.");

    }

}

// IMPORT DATA

async function importStudyData(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {

        const content = await file.text();

        const backup = JSON.parse(content);

        if (
            backup.platform !== "StudyHub" ||
            backup.version !== 1 ||
            !backup.data ||
            typeof backup.data !== "object" ||
            Array.isArray(backup.data)
        ) {
            throw new Error("Invalid StudyHub backup.");
        }

        const entries = Object.entries(backup.data);

        if (entries.length === 0) {
            throw new Error("This backup contains no study data.");
        }

        // Validate data before importing

        for (const [key, value] of entries) {

            if (!Object.hasOwn(backupKeys, key)) {
                throw new Error("Unknown backup data.");
            }

            const expected = backupKeys[key];

            if (
                expected === "array" &&
                !Array.isArray(value)
            ) {
                throw new Error("Invalid backup data.");
            }

            if (
                expected === "object" &&
                (
                    !value ||
                    typeof value !== "object" ||
                    Array.isArray(value)
                )
            ) {
                throw new Error("Invalid backup data.");
            }

        }

        const confirmed = confirm(
            "Import this backup? Existing data in the " +
            "included categories will be replaced."
        );

        if (!confirmed) return;

        const previousData = new Map();

        for (const [key] of entries) {
            previousData.set(key, localStorage.getItem(key));
        }

        try {

            for (const [key, value] of entries) {
                localStorage.setItem(key, JSON.stringify(value));
            }

        } catch (error) {

            for (const [key, value] of previousData) {

                if (value === null) {
                    localStorage.removeItem(key);
                } else {
                    localStorage.setItem(key, value);
                }

            }

            throw error;

        }

        alert("Study data imported successfully.");

        location.reload();

    } catch (error) {

        showBackupMessage(
            "Import failed: " + error.message
        );

    } finally {

        event.target.value = "";

    }

}

// STATUS MESSAGE

function showBackupMessage(message) {

    const element = document.getElementById("backupMessage");

    if (element) {
        element.textContent = message;
    }

}