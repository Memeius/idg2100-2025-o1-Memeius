// Used The Hacktivity all class and GPT o4 to help with the code
export default class RaceHorse extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        // Get in data and display for in the game
        this.key = this.getAttribute('key') || "a";
        this.name = this.getAttribute('name') || "NoName";
        this.playerInfo = `${this.name} (Key: ${this.key.toUpperCase()})`

        // Start pos, speed and play state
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
        document.addEventListener("gameOver", () => this.isPlaying = false)

        // Finds the track and place the horse inside of a lane
        this.track = this.closest("race-track");
        this.laneHeight = this.track?.laneHeight || 70;
        this.lanePos();
    }


    // Input
    keyPress(event) {
        if (!this.isPlaying) return; // stopes if game is over
        if (event.key === this.key) {
            this.move();
            console.log(`${this.name} moved to position ${this.position}`);
            this.track?.checkWinner(this); // check if the spesific horse has won 
        }
    }

    startGame() {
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