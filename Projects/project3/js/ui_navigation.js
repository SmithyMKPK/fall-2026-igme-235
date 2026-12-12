/**
 * This script is made to handle everything involving the focus buttons
 */

/**
 * @type {HTMLElement | null} The button to move the focus to the left
 */
const LeftButton = document.getElementById("left");

/**
 * @type {HTMLElement | null} The button to move the current focus to the right
 */
const RightButton = document.getElementById("right");;


/**
 * @type {HTMLElement | null} The button to move the current focus up
 */
const UpButton = document.getElementById("up");

/**
 * @type {HTMLElement | null} The button to move the current focus down
 */
const DownButton = document.getElementById("down");


/**
 * @type {HTMLElement | null} The button to select the node that the focus is on
 */
const ConfirmButton = document.getElementById("confirm");

/**
 * @type {HTMLElement | null} The button that moves the state of the UI to a previous state
 */
const BackButton = document.getElementById("back");

/**
 * The NodeGraph that the game uses
 * @type {NodeGraph}
 */
const NodeGraphInstance = NodeGraph.instance;


LeftButton?.addEventListener("click", () => {
    let neighbor = NodeGraphInstance.currentNode?.leftNeighbor;

    if (neighbor){
        NodeGraphInstance.currentNode = neighbor;
    }

    console.log("left handler", NodeGraphInstance.currentNode, neighbor);
});

RightButton?.addEventListener("click", () => {
    let neighbor = NodeGraphInstance.currentNode?.rightNeighbor;

    if (neighbor){
        NodeGraphInstance.currentNode = neighbor;
    }
});

UpButton?.addEventListener("click", () => {
    let neighbor = NodeGraphInstance.currentNode?.upNeighbor;

    if (neighbor){
        NodeGraphInstance.currentNode = neighbor;
    }
});

DownButton?.addEventListener("click", () => {
    let neighbor = NodeGraphInstance.currentNode?.downNeighbor;

    if (neighbor){
        NodeGraphInstance.currentNode = neighbor;
    }
});

ConfirmButton?.addEventListener("click", () => {
    let selectedNode = NodeGraphInstance.currentNode;

    if (selectedNode){
        selectedNode.select();
    }
});

BackButton?.addEventListener("click", () => {
    let previousNode = NodeGraphInstance.previousNode;

    if (previousNode){
        NodeGraphInstance.setLastNode(previousNode);
    }
});