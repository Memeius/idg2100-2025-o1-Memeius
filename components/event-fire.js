export function fireEvent(eventName, payload) {
    document.dispatchEvent(new CustomEvent(eventName,{detail:payload, bubbles: true, composed: true}));
}