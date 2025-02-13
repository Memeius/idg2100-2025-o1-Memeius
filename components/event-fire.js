// fire event that will keep track of the time used to complete per horse seconds for countdown and more
export function fireEvent(eventName, payload) {
    document.dispatchEvent(new CustomEvent(eventName,{detail:payload, bubbles: true, composed: true}));
}