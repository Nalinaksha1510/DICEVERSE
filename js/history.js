const DiceHistory = {

    rolls: [],

    add(value) {

        this.rolls.unshift(value);

        if (this.rolls.length > 10) {
            this.rolls.pop();
        }

        this.render();
    },

    render() {

        const historyList =
            document.getElementById("historyList");

        historyList.innerHTML = "";

        if (this.rolls.length === 0) {
            historyList.innerHTML =
                "<li>No rolls yet</li>";
            return;
        }

        this.rolls.forEach((item, index) => {

            const li = document.createElement("li");

            li.innerHTML =
                `<span>#${index + 1}</span>
                 <span>${item}</span>`;

            historyList.appendChild(li);

        });
    },

    clear() {

        this.rolls = [];
        this.render();

    }

};
