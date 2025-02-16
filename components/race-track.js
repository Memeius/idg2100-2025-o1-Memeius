import { fireEvent } from "./event-fire.js";
export default class RaceTrack extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        this.trackLength = parseInt(this.getAttribute('length')) || 800;
        this.horses = [];

        this.shadowRoot.innerHTML = this.getTemplateContent();
    }

    connectedCallback() {
        this.horses = Array.from(this.querySelectorAll("race-horse"));
        document.addEventListener("startGame", () => this.startGame());
        document.addEventListener("resetGame", () => this.resetGame());

        this.updateTrackSize();
    }

    updateTrackSize() {
        const track = this.shadowRoot.querySelector(".track")
        
        const horseCount = this.horses.length;
        this.laneHeight = Math.max(70, 500 / horseCount)

        track.style.height = `${horseCount * this.laneHeight}px`;
        
    }

    // listen for startgame from countdowntimer
    startGame () {
        if (this.horses.some(horse => horse.isPlaying)) {
            console.warn("⚠️ startGame() already in progress. Ignoring duplicate start.");
            return;
        }
        this.horses.forEach((horse) => horse.resetGame());
        console.log('Game has begun!');
    }

    // track horses movement based on keypresses


    // Determine when a horse reach finish
        // This can be achived by taking the track size - an attribute then make track css work based on child of track
        // Emit gameOver when the first horse reaches tracksize - finishline number

    checkWinner (horse) {
        if (horse.getPos() >= this.trackLength - 30) {
            console.log(`${horse.getAttribute("name")} wins`);
            fireEvent("gameOver", {winner: horse.getAttribute("name")});
            this.horses.forEach(e => e.isPlaying = false);
        }
    }


    resetGame() {
        if (this.horses.every(horse => horse.isPlaying === true)) {
            console.warn("⚠️ resetGame() called multiple times. Ignoring duplicate reset.");
            return;
        }

        this.horses.forEach(horse => horse.resetGame());
        console.log("Game has been reset.")
    }


    getTemplateContent() {
        return `
        <style>
            .track {
                width: ${this.trackLength}px;
                border: 2px solid black;
                position: relative;
                overflow: hidden;
                background-color: #ddd;
            }
        </style>
        <div class="track">
            <slot></slot>
        </div>
        `;
    }

}
customElements.define("race-track", RaceTrack);
// // THIS COMPONENT WILL LISTEN TO THE MOVEMENTS OF THE HORSES AND ANNOUNCE THE WINNER