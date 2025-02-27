export default class RaceHistory extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"});
        this.shadowRoot.innerHTML = this.getTemplateContent();

        this.historyLi = this.shadowRoot.querySelector(".history-container");        

        this.results = JSON.parse(localStorage.getItem("RACE_HISTORY")) || [];
        this.renderLi();
    }

    connectedCallback() {
        document.addEventListener("race-finished", (event) => this.addWinner(event.detail.winner));
    }

    addWinner(winner) {
        const timestamp = new Date().toLocaleString();
        const raceRecord = document.createElement("li");
        
        raceRecord.textContent = `(${timestamp}) ${winner} won the race`;
        this.historyLi.prepend(raceRecord);

        //display 10 latest results
        let storedResults = JSON.parse(localStorage.getItem("RACE_HISTORY")) || [];
        storedResults.unshift({timestamp, winner});
        storedResults = storedResults.slice(0, 10);

        
        localStorage.setItem("RACE_HISTORY", JSON.stringify(storedResults));

        this.results = storedResults;

        this.renderLi();
    }

    renderLi() {
        this.historyLi.innerHTML = "";
        this.results.forEach(({timestamp, winner}) => {
            const raceRecord = document.createElement("li");
            raceRecord.textContent = `(${timestamp}) ${winner} won the race`;
            this.historyLi.appendChild(raceRecord)
        });
    }

    getTemplateContent() {
        return `
        <style>
            .history-container {
                font-size: 1.1rem;
            }
            li:first-child {
                font-weight: bold;
                font-size: 1.2rem;
            }
        </style>
        <ul class="history-container"></ul>
        `;
    }
}
customElements.define("race-history", RaceHistory);