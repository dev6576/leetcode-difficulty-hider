function hideDifficulty() {
    const difficultyTexts = ["Easy", "Medium", "Hard"];

    const elements = document.querySelectorAll("span, div");

    elements.forEach(el => {
        const text = el.textContent?.trim();

        if (difficultyTexts.includes(text)) {
            el.style.display = "none";
        }
    });
}

hideDifficulty();

const observer = new MutationObserver(() => {
    hideDifficulty();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});