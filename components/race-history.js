export default class RaceHistory extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"});
        this.shadowRoot.innerHTML = this.getTemplateContent();

        this.historyLi = this.shadowRoot.querySelector(".history-container");

        this.raceRecord = document.createElement("li");

        this.results = JSON.parse(localStorage.getItem("RACE_HISTORY")) || [];
        this.renderLi();
    }

    connectedCallback() {
        document.addEventListener("race-finished", (event => {
            this.addWinner(event.detail.winner);
        }));
    }

    addWinner(winner) {
        const timestamp = new Date().toLocaleDateString();
 
        this.raceRecord.textContent = `(${timestamp}) ${winner} won the race`;
        this.historyLi.prepend(raceRecord);
        
        this.results.unshift({timestamp, winner});
        localStorage.setItem("RACE_HISTORY", JSON.stringify(this.results));
    }

    renderLi() {
        this.results.forEach(({timestamp, winner}) => {
            this.raceRecord.textContent = `(${timestamp}) ${winner} won the race`;
            this.historyLi.appendChild(this.raceRecord)
        });
    }
/*
raceResults.push({ timestamp: Date.now(), winner: 'Horse Name' });
localStorage.setItem('RACE_HISTORY', JSON.stringify(raceResults));
*/

    getTemplateContent() {
        return `
        <style>
            .history-container {
                font-size: 1.1rem;
            }
        </style>
        <ul class="history-container"></ul>
        `;
    }
}
customElements.define("race-history", RaceHistory);