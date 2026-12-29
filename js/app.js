const themeBtn = document.getElementById("themeBtn");

const clearHistoryBtn =
    document.getElementById("clearHistoryBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");

    themeBtn.textContent =
        isLight ? "🌙 Dark Mode" : "☀️ Light Mode";

});

clearHistoryBtn.addEventListener("click", function () {

    DiceHistory.clear();

});

document.addEventListener("keydown", function (event) {

    if (
        event.code === "Space" &&
        event.target.tagName !== "BUTTON"
    ) {

        event.preventDefault();

        document.getElementById("rollBtn").click();

    }

});
