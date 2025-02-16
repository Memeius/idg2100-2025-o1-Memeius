//import {fireEvents} from "./event-fire.js"
export default class RaceHorse extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
        this.key = this.getAttribute('key');
        this.name = this.getAttribute('name');


    }


    // take in attribute info from html with name and key button to press

    getTemplateContent(){
        return `      
        <style>
            .emoji {
                transform:scale(-1, 1);
            }
        </style>
        <div>
            <p id="currentCount">${this.userInfo}</p>
            <div class="horse">
                <p class="emoji">🐎</p>
            </div>
        </div>`;
    }




}
customElements.define("race-horse", RaceHorse);
// THIS COMPONENT IS TO ADD FUNCTIONALITY WHERE THE KEYPRESSES WILL MOVE THE HORSES along the track