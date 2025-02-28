// Used The Hacktivity all class and GPT o4 to help with the code
export default class CountdownComponent extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: 'open'});
        
        this.seconds = this.getAttribute('seconds') || 5;
        this.currentCount = this.seconds;

        this.shadowRoot.innerHTML = this.getTemplateContent();
        
        this.startBtn = this.shadowRoot.querySelector('#startButton');
        this.resetBtn = this.shadowRoot.querySelector('#resetButton');
        this.countdownRender = this.shadowRoot.querySelector("#currentCount");

        this.startBtn.addEventListener("click", () => this.startCountdown());
        this.resetBtn.addEventListener("click", () => this.raceReset());
    }

    fireEvent(eventName, payload) {
        document.dispatchEvent(new CustomEvent(eventName,{detail:payload}));
    }

    startCountdown(){
        this.startBtn.disabled = true; // Disable the button until the game is over

        this.countdownRender.textContent = this.currentCount;

        this.countdownTimer = setInterval(() => {
            if (this.currentCount > 1){
                this.currentCount--;
                this.countdownRender.textContent = this.currentCount;
            } else {
                clearInterval(this.countdownTimer); 
                this.countdownRender.textContent = "GO!!!";
                this.fireEvent('race-start');
            }
        }, 1000);
    }

    raceReset(){
        clearInterval(this.countdownTimer); // Stops the countdown
        this.seconds = this.getAttribute('seconds') || 5; // Reset number
        this.currentCount = this.seconds;
        this.countdownRender.textContent = this.currentCount; // Update display value
        this.startBtn.disabled = false;
        this.fireEvent('race-reset');
    }

    getTemplateContent(){
        return `
        <style>
            button {
                font-size: 1.1rem;
                padding: 15px;
                margin: 10px;
                width: 80px;
                background: lightsteelblue;
                border: 1px solid grey;
                cursor: pointer;
            }

            #currentCount {
                padding: 15px;
                margin: 10px;
                font-size: 1.2rem;
                font-weight: bold;
                text-align: center;
                border: 1px solid grey;
            }
        </style>        
        <div>
            <div>
                <button id="startButton">GO!</button>
                <button id="resetButton">Reset</button>
            </div>
            <p id="currentCount">${this.currentCount}</p>
        </div>`;
    }
}
customElements.define("countdown-timer", CountdownComponent);