import {fireEvent} from "./event-fire.js"
export default class RaceHorse extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        this.key = this.getAttribute('key') || "a";
        this.name = this.getAttribute('name') || "NoName";
        this.playerInfo = `${this.name} (Key: ${this.key.toUpperCase()})`

        this.position = 0;
        this.speed = 20;
        this.isPlaying = false;

        this.shadowRoot.innerHTML = this.getTemplateContent();
        this.horseEl = this.shadowRoot.querySelector(".horse");
    }

    connectedCallback() {
        document.addEventListener("startGame", () => {
            console.log("startGame event detected in race-track");
            this.startGame();
        });
        document.addEventListener("resetGame", () => this.resetGame());

        this.track = this.closest("race-track");
        
        this.laneHeight = this.track ? parseInt(this.getAttribute('laneheight')) || 60: 60;
        this.lanePos();
    }


    // take in attribute info from html with name and key button to press
    keyPress(event) {
        if (!this.isPlaying) {
            console.warn(`⛔ ${this.name} ignored key press, isPlaying=false`);
            return;
        }


        if (event.key === this.key) {
            this.move();
            console.log(`${this.name} moved to position ${this.position}`);
            //fireEvent("horse-moved", {name: this.name, position: this.position});
            this.track?.checkWinner(this); // check if the spesific horse has won 
        }
    }

    startGame() {
        if (this.isPlaying) {
            console.warn(`⚠️ startGame() called multiple times for ${this.name}. Ignoring.`);
            return;
        }
        this.isPlaying = true;
        this.position = 0;
        this.updatePos();
        console.log(`🏁 Horse ${this.name} is now racing! isPlaying=${this.isPlaying}`);

        this.keyHandler = (event) => this.keyPress(event);
        document.addEventListener("keyup", (event) => this.keyPress(event));
    }

    move() {
        if (this.isPlaying) {
            this.position += this.speed;
            this.updatePos();
            console.log(`🚀 Moving horse ${this.name}! New position: ${this.position}px`);
        }else {
            console.warn(`⛔ Horse ${this.name} tried to move but isPlaying=false`);
        }
    }

    getPos() {
        return this.position;
    }

    updatePos() {
        if (!this.horseEl) {
            console.error(`❌ Error: horseEl is not found for ${this.name}`);
            return;
        }
        this.horseEl.style.transform = `translateX(${this.position}px)`;
        console.log(`Horse ${this.name} updated position: ${this.position}px`);
    }

    resetGame() {
        this.isPlaying = false;
        this.position = 0;
        this.updatePos();
        console.log(`🔄 Resetting horse ${this.name}. isPlaying is now FALSE.`);

        if (this.keyHandler) {
            document.removeEventListener("keyup", this.keyHandler);
            this.keyHandler = null
        }
    }

    lanePos() {
        const horses = Array.from(this.track.querySelectorAll("race-horse"));
        const index = horses.indexOf(this);

        this.horseEl.style.position = "absolute";
        this.horseEl.style.top = `${index * this.laneHeight}px`

        this.nameTag.style.position = "absolute"; 
        this.nameTag.style.top = `${index * this.track.laneHeight + this.track.laneHeight / 2 - 10}px`;
    }

    getTemplateContent(){
        return `      
        <style>
            .horse-container {
                display: flex;
                align-items: center;
                position: absolute;
                width: 100%;
                height: ${this.laneHeight}px; /* Ensures each horse stays in its lane */
            }
            .horse {
                font-size: 2rem;
                transition: transform 0.1s linear;
                margin-left: 20px;
            }
            .player-name {
                width: 120px;
                text-align: right;
                font-weight: bold;
                position: absolute;
                left: -140px; /* Moves names outside the track but aligned */
                top: 50%;
                transform: translateY(-50%);
            }
            .emoji {
                transform: scale(-1, 1);
            }
        </style>
        <div>
            <p class="player">${this.playerInfo}</p>
            <div class="horse">
                <p class="emoji">🐎</p>
            </div>
        </div>`;
    }




}
customElements.define("race-horse", RaceHorse);
// THIS COMPONENT IS TO ADD FUNCTIONALITY WHERE THE KEYPRESSES WILL MOVE THE HORSES along the track