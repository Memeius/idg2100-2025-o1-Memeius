// Used The Hacktivity all class and GPT o4 to help with the code
// Handles the race logic, updates the track and check for the winner
import { fireEvent } from "./event-fire.js";
export default class RaceTrack extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        // Get attribute number for laneheight and empty array for horses
        this.laneHeight = parseInt(this.getAttribute('height')) || 100;
        this.horses = [];

        // Display default winMsg and fills the component with the template content
        this.winningMsg = "Yet to be determined"
        this.shadowRoot.innerHTML = this.getTemplateContent();
    }

    connectedCallback() {
        this.horses = Array.from(this.querySelectorAll("race-horse")); // fills the array with horses
        this.winnerMsg = this.shadowRoot.querySelector(".winner-message");
        
        document.addEventListener("race-start", () => this.setFinishLine());
        document.addEventListener("race-reset", () => this.resetWinnerMsg());
      
        this.lanePos();
        this.updateTrackSize();

        
        document.addEventListener("horse-moved", (event) => this.checkWinner(event));
    }

    // Finding and dynamically setting the finishline this is triggered when the game starts
    setFinishLine() {
        const finishLine = this.shadowRoot.querySelector(".finish-line");

        requestAnimationFrame(() => {
            this.trackLength = this.offsetWidth;
            finishLine.style.left = `${this.trackLength - 100}px`;
        });
    }

    updateTrackSize() {
        const track = this.shadowRoot.querySelector(".track");

        requestAnimationFrame(() => {
            this.trackLength = this.offsetWidth;

            track.style.width = `${this.trackLength}px`
            track.style.height = `${this.horses.length * this.laneHeight}px`;

            
            this.lanePos();  
        });
    }

    lanePos() {
        this.horses.forEach((horse, index) =>{
            const laneTop = index * this.laneHeight;

            const horseDiv = horse.shadowRoot.querySelector(".horse");
            if (horseDiv) {
                horseDiv.style.position = "absolute";
                horseDiv.style.top = `${laneTop}px`;
            }
        });
    }

    // Checks if someone has won and if they have display msg and fire race-finished to stop further interaction until reset
    checkWinner (event) {
        const {name, position} = event.detail;
        if (position >= this.trackLength - 110) {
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
            }
            .winner-message {
                margin-top: 10px;
                font-size: 1.5rem;
                font-weight: bold;
                text-align: center;
                color: #2c3e50;
                background-color: yellow;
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