import { fireEvent } from "./event-fire.js";

// Used The Hacktivity all class and GPT o4 to help with the code
export default class RaceHorse extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        // Get in data and display for in the game
        this.key = this.getAttribute('key') || "a";
        this.name = this.getAttribute('horsename') || "NoName";
        this.playerInfo = `${this.name} (Key: ${this.key.toUpperCase()})`

        // Start pos, speed and play state
        this.position = 0;
        this.speed = 20;
        this.isPlaying = false;

        this.shadowRoot.innerHTML = this.getTemplateContent();
        this.horseEl = this.shadowRoot.querySelector(".horse");
    }

    connectedCallback() {
        document.addEventListener("race-start", () => {
            console.log("race-start event detected in race-track");
            this.raceStart();
        });
        document.addEventListener("race-reset", () => this.raceReset());
        document.addEventListener("race-finished", () => this.isPlaying = false)
    }


    // Input
    keyPress(event) {
        if (!this.isPlaying) return; // stopes if game is over
        if (event.key === this.key) {
            this.move();
            
        }
    }

    raceStart() {
        this.isPlaying = true;
        this.position = 0;
        this.updatePos();
        console.log(` Horse ${this.name} is now racing! isPlaying=${this.isPlaying}`);

        if (!this.keyHandler) {
            this.keyHandler = (event) => this.keyPress(event);
            document.addEventListener("keyup", (event) => this.keyPress(event));   
        }
    }

    move() {
        if (this.isPlaying) {
            this.position += this.speed;
            this.updatePos();

            console.log(`${this.name} moved to position ${this.position}`);
            fireEvent("horse-moved", {name: this.name, position: this.position});
        }
    }

    getPos() {
        return this.position;
    }

    updatePos() {
        this.horseEl.style.transform = `translateX(${this.position}px)`;
    }

    raceReset() {
        this.isPlaying = false;
        this.position = 0;
        this.updatePos();
        console.log(`Resetting horse ${this.name}. isPlaying is now FALSE.`);

        if (this.keyHandler) {
            document.removeEventListener("keyup", this.keyHandler);
            this.keyHandler = null
        }
    }

    getTemplateContent(){
        return `      
        <style>
        .horse {
            display: flex;
            flex-direction: column;
            position: absolute;
            left: 0; 
            font-size: 2rem;
            transition: transform 0.1s linear;
        }
        .player {
            top: -25;
            font-weight: bold;
            margin-bottom: 5px; 
            text-align: center;
            font-size: 1rem;
            position: relative;
        }
        .emoji {
            transform: scale(-1, 1);
            margin: 0;
            text-align:right;
        }
    </style>
        <div>
            
            <div class="horse">
                <p class="player">${this.playerInfo}</p>
                <p class="emoji">🐎</p>
            </div>
        </div>`;
    }




}
customElements.define("race-horse", RaceHorse);
// THIS COMPONENT IS TO ADD FUNCTIONALITY WHERE THE KEYPRESSES WILL MOVE THE HORSES along the track