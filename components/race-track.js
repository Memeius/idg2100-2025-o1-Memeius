import { fireEvent } from "./event-fire.js";
export default class RaceTrack extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        this.laneHeight = parseInt(this.getAttribute('height')) || 100;
        this.horses = [];

        this.winningMsg = "Yet to be determined"

        this.shadowRoot.innerHTML = this.getTemplateContent();
    }

    connectedCallback() {
        this.horses = Array.from(this.querySelectorAll("race-horse"));
        this.winnerMsg = this.shadowRoot.querySelector(".winner-message");
        
        document.addEventListener("startGame", () => this.setFinishLine());
        document.addEventListener("resetGame", () => this.resetWinnerMsg());
      
        this.updateTrackSize();
    }

    setFinishLine() {
        const finishLine = this.shadowRoot.querySelector(".finish-line");

        requestAnimationFrame(() => {
            this.trackLength = this.offsetWidth;

            finishLine.style.left = `${this.trackLength - 100}px`
            finishLine.style
            console.log(`Finish Line Set: ${finishLine.style.left}`);
        })
    }

    updateTrackSize() {
        const track = this.shadowRoot.querySelector(".track");

        requestAnimationFrame(() => {
            this.trackLength = this.offsetWidth;

            track.style.width = `${this.trackLength}px`
            track.style.height = `${this.horses.length * this.laneHeight}px`;

            
            this.horses.forEach(horse => horse.lanePos());  
        });
    }

    checkWinner (horse) {
        if (horse.getPos() >= this.trackLength - 110) {
            console.log(`${horse.getAttribute("name")} wins`);

            this.winningMsg = `${horse.getAttribute("name")} has won the race!`;
        
            this.winnerMsg.textContent = this.winningMsg;

            fireEvent("gameOver", {winner: horse.getAttribute("name")});
            this.horses.forEach(e => e.isPlaying = false);
        }
    }

    resetWinnerMsg() {
        if (this.winnerMsg) {
            this.winnerMsg.textContent = "Yet to be determined";
        }
    }

    getTemplateContent() {
        return `
        <style>*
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