/**
 * This script is made to handle everything involving the focus buttons
 */

/**
 * @type {HTMLButtonElement} The button to move the focus to the left
 */
const LeftButton = document.getElementById("left");

/**
 * @type {HTMLButtonElement} The button to move the current focus to the right
 */
const RightButton = document.getElementById("right");;


/**
 * @type {HTMLButtonElement} The button to move the current focus up
 */
const UpButton = document.getElementById("up");

/**
 * @type {HTMLButtonElement} The button to move the current focus down
 */
const DownButton = document.getElementById("down");


/**
 * @type {HTMLButtonElement} The button to select the node that the focus is on
 */
const ConfirmButton = document.getElementById("confirm");

/**
 * @type {HTMLButtonElement} The button that moves the state of the UI to a previous state
 */
const BackButton = document.getElementById("left");;


LeftButton.addEventListener("click", () => NodeGraph.set)