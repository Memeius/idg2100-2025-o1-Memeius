import { fireEvent } from "./event-fire.js";
export default class RaceTrack extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        this.trackLength = parseInt(this.getAttribute('length')) || 800;
        this.horses = [];

        this.shadowRoot.innerHTML = this.getTemplateContent();
    }

    // listen for startgame from countdowntimer
    startGame () {
        this.horses.forEach((horse) => horse.resetPosition());
        console.log('Game has begun!');
    }

    // track horses movement based on keypresses


    // Determine when a horse reach finish
        // This can be achived by taking the track size - an attribute then make track css work based on child of track
        // Emit gameOver when the first horse reaches tracksize - finishline number

    gameOver (horse) {
        if (horse.position() >= this.trackLength - 30) {
            
        }
    }





}
customElements.define("race-track", RaceTrack);
// // THIS COMPONENT WILL LISTEN TO THE MOVEMENTS OF THE HORSES AND ANNOUNCE THE WINNER