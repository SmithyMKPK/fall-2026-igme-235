/**
 * This script is made to handle everything involving UI navigation
 */

/**
 * @type {HTMLButtonElement} The button to move the focus to the left
 */
const LeftButton;

/**
 * @type {HTMLButtonElement} The button to move the current focus to the right
 */
const RightButton;


/**
 * @type {HTMLButtonElement} The button to move the current focus up
 */
const UpButton;

/**
 * @type {HTMLButtonElement} The button to move the current focus down
 */
const DownButton;


/**
 * @type {HTMLButtonElement} The button to select the node that the focus is on
 */
const SelectButton;

/**
 * @type {HTMLButtonElement} The button that moves the 
 */
const BackButton;

/**
 * @type {Node} The node that is currently in focus
 */
let selectedNode;

/**
 * class FocusNode {
  constructor(pixiObject, onSelect) {
    this.view = pixiObject; // Your Pixi Sprite, Text, or Container
    this.onSelect = onSelect; // Function to run when "Enter/Confirm" is pressed
    this.neighbors = {
      up: null,
      down: null,
      left: null,
      right: null
    };
  }

  setNeighbors({ up, down, left, right }) {
    if (up) this.neighbors.up = up;
    if (down) this.neighbors.down = down;
    if (left) this.neighbors.left = left;
    if (right) this.neighbors.right = right;
  }

  setFocused(isFocused) {
    // Replicate Godot's white highlight tint (0xFFFFFF is default/no tint, 
    // so you can either tint unfocused items darker or use a white outline/overlay)
    this.view.tint = isFocused ? 0xFFFFFF : 0x888888; 
    
    // Alternatively, toggle a white border graphic child:
    // this.view.getChildByName('focusRing').visible = isFocused;
  }
}

class FocusManager {
  constructor(initialNode) {
    this.current = initialNode;
    this.current.setFocused(true);
  }

  move(direction) {
    const nextNode = this.current.neighbors[direction];
    if (nextNode) {
      this.current.setFocused(false);
      this.current = nextNode;
      this.current.setFocused(true);
    }
  }

  confirm() {
    if (this.current && this.current.onSelect) {
      this.current.onSelect();
    }
  }
}

 */