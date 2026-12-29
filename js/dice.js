const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

const dice = document.getElementById("dice1");
const dice2 = document.getElementById("dice2");

const rollButton = document.getElementById("rollBtn");
const resetButton = document.getElementById("resetBtn");

const singleBtn = document.getElementById("singleBtn");
const doubleBtn = document.getElementById("doubleBtn");

const result = document.getElementById("result");
const soundBtn = document.getElementById("soundBtn");

let diceMode = "single";
let soundEnabled = true;

const diceAudio = new Audio("assets/sounds/dice-roll.mp3");
diceAudio.volume = 0.5;

function selectMode(mode) {

    diceMode = mode;

    singleBtn.classList.toggle(
        "active", mode === "single"
    );

    doubleBtn.classList.toggle(
        "active", mode === "double"
    );

    dice2.style.display =
        mode === "double" ? "inline-flex" : "none";

    result.textContent =
        mode === "single"
            ? "Single Dice Mode Selected"
            : "Two Dice Mode Selected";

}

singleBtn.addEventListener("click", function () {
    selectMode("single");
});

doubleBtn.addEventListener("click", function () {
    selectMode("double");
});

function playDiceSound() {

    if (!soundEnabled) return;

    diceAudio.currentTime = 0;

    diceAudio.play().catch(error => {
        console.log("Sound unavailable:", error);
    });

}

function animateDice(element) {

    element.classList.remove("rolling");

    void element.offsetWidth;

    element.classList.add("rolling");

}

function rollDice() {

    const number1 =
        Math.floor(Math.random() * 6) + 1;

    const number2 =
        Math.floor(Math.random() * 6) + 1;

    animateDice(dice);

    dice.textContent = diceFaces[number1 - 1];

    playDiceSound();

    if (diceMode === "single") {

        dice2.style.display = "none";

        result.textContent =
            "🎲 You rolled: " + number1;

        DiceHistory.add(
            "Single Dice: " + number1
        );

        DiceStats.update(number1, [number1]);

    } else {

        dice2.style.display = "inline-flex";

        animateDice(dice2);

        dice2.textContent =
            diceFaces[number2 - 1];

        const total = number1 + number2;

        result.textContent =
            "Dice 1: " + number1 +
            " | Dice 2: " + number2 +
            " | Total: " + total;

        DiceHistory.add(
            "Two Dice: " + number1 +
            " + " + number2 +
            " = " + total
        );

        DiceStats.update(
            total, [number1, number2]
        );

    }

}

rollButton.addEventListener("click", rollDice);

resetButton.addEventListener("click", function () {

    DiceHistory.clear();
    DiceStats.reset();

    dice.textContent = "⚄";
    dice2.textContent = "⚄";

    result.textContent =
        "Your result will appear here";

    selectMode("single");

    dice.classList.remove("rolling");
    dice2.classList.remove("rolling");

});

soundBtn.addEventListener("click", function () {

    soundEnabled = !soundEnabled;

    soundBtn.textContent =
        soundEnabled ? "🔊 SOUND ON" : "🔇 SOUND OFF";

});
