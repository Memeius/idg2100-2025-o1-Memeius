//import {fireEvents} from "./event-fire.js"
export default class RaceHorse extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode: "open"})
        
    }
}
// THIS COMPONENT IS TO ADD FUNCTIONALITY WHERE THE KEYPRESSES WILL MOVE THE HORSES along the track