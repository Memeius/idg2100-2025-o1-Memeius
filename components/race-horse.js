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
        
        this.laneHeight = this.track?.laneHeight || 70;
        this.lanePos();
    }


    // take in attribute info from html with name and key button to press
    keyPress(event) {
        if (!this.isPlaying) {
            console.warn(`${this.name} ignored key press, isPlaying=false`);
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
        this.isPlaying = true;
        this.position = 0;
        this.updatePos();
        console.log(` Horse ${this.name} is now racing! isPlaying=${this.isPlaying}`);

        this.keyHandler = (event) => this.keyPress(event);
        document.addEventListener("keyup", (event) => this.keyPress(event));
    }

    move() {
        if (this.isPlaying) {
            this.position += this.speed;
            this.updatePos();
        }else {
            console.warn(`Horse ${this.name} tried to move but isPlaying=false`);
        }
    }

    getPos() {
        return this.position;
    }

    updatePos() {
        this.horseEl.style.transform = `translateX(${this.position}px)`;
    }

    resetGame() {
        this.isPlaying = false;
        this.position = 0;
        this.updatePos();
        console.log(`Resetting horse ${this.name}. isPlaying is now FALSE.`);

        if (this.keyHandler) {
            document.removeEventListener("keyup", this.keyHandler);
            this.keyHandler = null
        }
    }

    lanePos() {
        const horses = Array.from(this.track.querySelectorAll("race-horse"));
        const index = horses.indexOf(this);

        this.laneHeight = this.track.laneHeight || 70

        const laneTop = index * this.track.laneHeight;

        this.horseEl.style.position = "absolute";
        this.horseEl.style.top = `${laneTop}px`;

        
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