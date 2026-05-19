const STORAGE_KEY = "leetcode_show_difficulty";

function shouldHideDifficulty() {
    return localStorage.getItem(STORAGE_KEY) !== "true";
}

function hideDifficulty() {
    if (!shouldHideDifficulty()) {
        showDifficulty();
        return;
    }

    const difficultyTexts = ["Easy", "Medium", "Hard"];

    const elements = document.querySelectorAll("*");

    elements.forEach(el => {
        const text = el.textContent?.trim();

        const isDifficulty =
            difficultyTexts.includes(text);

        const hasFewChildren =
            el.children.length === 0;

        if (isDifficulty && hasFewChildren) {
            el.dataset.blindModeHidden = "true";
            el.style.visibility = "hidden";
        }
    });
}

function showDifficulty() {
    const hiddenElements = document.querySelectorAll(
        '[data-blind-mode-hidden="true"]'
    );

    hiddenElements.forEach(el => {
        el.style.visibility = "visible";
    });
}

function setupSubmissionDetection() {
    document.addEventListener("click", (event) => {
        const button = event.target.closest("button");

        if (!button) return;

        const text = button.textContent?.trim();

        if (text === "Submit") {
            waitForSubmissionResult();
        }
    });
}

function waitForSubmissionResult() {
    const observer = new MutationObserver(() => {

        const successText = document.body.innerText;

        const accepted =
            successText.includes("Accepted");

        if (accepted) {
            localStorage.setItem(STORAGE_KEY, "true");

            showDifficulty();

            observer.disconnect();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

function resetForNewProblem() {

    const currentUrl = location.pathname;

    if (currentUrl.includes("/problems/")) {
        localStorage.setItem(STORAGE_KEY, "false");
    }
}

resetForNewProblem();

hideDifficulty();

setupSubmissionDetection();

const pageObserver = new MutationObserver(() => {
    hideDifficulty();
});

pageObserver.observe(document.body, {
    childList: true,
    subtree: true
});
