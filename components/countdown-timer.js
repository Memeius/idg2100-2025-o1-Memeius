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
        this.goBtn.disabled = true;// disable the button until the game i over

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
        clearInterval(this.countdownTimer);
        this.seconds = this.getAttribute('seconds') || 5;
        this.currentCount = this.seconds;
        this.countdownRender.textContent = this.currentCount;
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