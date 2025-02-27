// Used The Hacktivity all class and GPT o4 to help with the code
// Handles the race logic, updates the track and check for the winner
import { fireEvent } from "./event-fire.js";
export default class RaceTrack extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        // Get empty array for horses
        this.horses = [];

        // This variable will set the number used to substract with the track lenght to place the finish line
        this.finishLinePos = 100;

        // Display default winMsg and fills the component with the template content
        this.winningMsg = "Yet to be determined"
        this.shadowRoot.innerHTML = this.getTemplateContent();
    }

    connectedCallback() {
        this.horses = Array.from(this.querySelectorAll("race-horse")); // fills the array with horses
        this.winnerMsg = this.shadowRoot.querySelector(".winner-message");
        
        document.addEventListener("race-start", () => this.setFinishLine());
        document.addEventListener("race-reset", () => this.resetWinnerMsg());
      
        this.updateTrackSize();

        document.addEventListener("horse-moved", (event) => this.checkWinner(event));
    }

    // Finding and dynamically setting the finishline this is triggered when the game starts
    setFinishLine() {
        const finishLine = this.shadowRoot.querySelector(".finish-line");

        this.trackLength = this.offsetWidth;
        finishLine.style.left = `${this.trackLength - this.finishLinePos}px`;
    }

    updateTrackSize() {
        const track = this.shadowRoot.querySelector(".track");

        this.trackLength = this.offsetWidth;
        track.style.width = `${this.trackLength}px`;
    }

    // Checks if someone has won and if they have display msg and fire race-finished to stop further interaction until reset
    checkWinner (event) {
        const {name, position} = event.detail;
        // Using finishLinePos plus 18 to make the placement more accurate with the horse
        if (position >= this.trackLength - (this.finishLinePos + 18)) {
            console.log(`${name} wins`);

            this.winningMsg = `${name} has won the race!`;
            this.winnerMsg.textContent = this.winningMsg;

            fireEvent("race-finished", {winner: name});
        }
    }

    resetWinnerMsg() {
        this.winnerMsg.textContent = "Yet to be determined";
    }

    getTemplateContent() {
        return `
        <style>
            .finish-line {
                position: absolute;
                top: 0;
                right: 0;
                width: 10px;
                height: 100%;
                background-color: red;
                z-index: 0;
            }
            .winner-message {
                margin-top: 10px;
                font-size: 1.5rem;
                font-weight: bold;
                text-align: center;
                color: #2c3e50;
                background-color: yellow;
                z-index: 1;
                position: relative;
            }
        </style>
        <div class="track">
            <slot></slot>
            <div class="finish-line"></div>
        </div>
        <div class="winner-message">${this.winningMsg}</div>
        `;
    }
}
customElements.define("race-track", RaceTrack);