// Used The Hacktivity all class and GPT o4 to help with the code
import { fireEvent } from "./event-fire.js";
export default class CountdownComponent extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: 'open'});
        
        this.seconds = this.getAttribute('seconds') || 5;
        this.currentCount = this.seconds;

        this.shadowRoot.innerHTML = this.getTemplateContent();
        
        this.goBtn = this.shadowRoot.querySelector('#goButton');
        this.resetBtn = this.shadowRoot.querySelector('#resetButton');
        this.countdownRender = this.shadowRoot.querySelector("#currentCount");

        this.goBtn.addEventListener("click", () => this.startCountdown());
        this.resetBtn.addEventListener("click", () => this.resetGame());
    }

    startCountdown(){
        this.goBtn.disabled = true; // Disable the button until the game is over

        this.countdownTimer = setInterval(() => {
            if (this.currentCount > 0){
                this.shadowRoot.querySelector('#currentCount').textContent = this.currentCount;
                this.currentCount--;
                

            } else {
                clearInterval(this.countdownTimer); 
                this.shadowRoot.querySelector('#currentCount').textContent = "GO!!!";
                fireEvent('startGame');
            }
        }, 1000);
    }


    resetGame(){
        clearInterval(this.countdownTimer); // Stops the countdown
        this.seconds = this.getAttribute('seconds') || 5; // Reset number
        this.currentCount = this.seconds;
        this.countdownRender.textContent = this.currentCount; // Update display value
        this.goBtn.disabled = false
        fireEvent('resetGame')
        
    }

    getTemplateContent(){
        return `        
        <div>
            <div>
                <button id="goButton">GO!</button>
                <button id="resetButton">Reset</button>
            </div>
            <p id="currentCount">${this.currentCount}</p>
        </div>`;
    }


    
    

}
customElements.define("countdown-timer", CountdownComponent);