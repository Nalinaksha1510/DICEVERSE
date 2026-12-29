const DiceStats = {

    scores: [],
    frequencies: [0, 0, 0, 0, 0, 0],
    streak: 0,

    update(score, numbers) {

        this.scores.push(score);

        numbers.forEach(number => {
            this.frequencies[number - 1]++;
        });

        const last = this.scores[this.scores.length - 2];
        this.streak = score === last ? this.streak + 1 : 1;

        this.render();

    },

    render() {

        const scores = this.scores;

        document.getElementById("totalRolls").textContent =
            scores.length;

        if (scores.length === 0) {
            document.getElementById("highestScore").textContent = 0;
            document.getElementById("lowestScore").textContent = 0;
            document.getElementById("averageScore").textContent = 0;
            document.getElementById("luckyNumber").textContent = "-";
            document.getElementById("streakCount").textContent = 0;
            this.renderFrequency();
            return;
        }

        const highest = Math.max(...scores);
        const lowest = Math.min(...scores);

        const total = scores.reduce(
            (sum, value) => sum + value, 0
        );

        const average = total / scores.length;

        document.getElementById("highestScore").textContent =
            highest;

        document.getElementById("lowestScore").textContent =
            lowest;

        document.getElementById("averageScore").textContent =
            average.toFixed(2);

        document.getElementById("streakCount").textContent =
            this.streak;

        const maxFrequency = Math.max(...this.frequencies);

        const luckyNumber =
            this.frequencies.indexOf(maxFrequency) + 1;

        document.getElementById("luckyNumber").textContent =
            maxFrequency === 0 ? "-" : luckyNumber;

        this.renderFrequency();

    },

    renderFrequency() {

        const container =
            document.getElementById("frequencyList");

        container.innerHTML = "";

        this.frequencies.forEach((count, index) => {

            const row = document.createElement("div");

            row.className = "frequency-row";

            const totalDice = this.frequencies.reduce((a, b) => a + b, 0);

            const percentage =
                totalDice === 0 ? 0 : (count / totalDice) * 100;

            row.innerHTML = `
                <span>Dice ${index + 1}</span>
                <div class="frequency-track">
                    <div class="frequency-fill"
                         style="width: ${Math.min(percentage, 100)}%">
                    </div>
                </div>
                <span>${count}</span>
            `;

            container.appendChild(row);

        });

    },

    reset() {

        this.scores = [];
        this.frequencies = [0, 0, 0, 0, 0, 0];
        this.streak = 0;

        this.render();

    }

};
