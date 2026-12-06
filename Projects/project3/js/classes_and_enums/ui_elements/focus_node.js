/**
 * A bass class representing every node that can be focused
 */
class FocusNode{
    /**
     * @enum {number} The directions the neighbor nodes can be
     */
    static Directions = Object.freeze({
        LEFT: 0,
        RIGHT: 1,
        UP: 2,
        DOWN: 3,
    });

    /**
     * @type {PIXI.Container} The PIXI object the node is for
     */
    #object;

    /**
     * The cardinal direction of the 
     * 
     * @type {Map<number, FocusNode | null>}
     */
    #neighbors;

    /**
     * @type {PIXI.Bounds} The bounds the object has
     */
    #objectBounds;

    /**
     * @type {PIXI.Graphics} The border surrounding the PIXI object
     */
    #focusBorder;

    //#region Getters & Setters
    /**
     * Returns the object that the node contains
     */
    get object(){
        return this.#object;
    }

    /**
     * Gets the left node of the active focus node
     * @returns {FocusNode | null}
     */
    get leftNeighbor(){
        return this.#neighbors.get(FocusNode.Directions.LEFT) ?? null;
    }

    /**
     * Gets the right node of the active focus node
     * @returns {FocusNode | null}
     */
    get rightNeighbor(){
        return this.#neighbors.get(FocusNode.Directions.RIGHT) ?? null;
    }

    /**
     * Gets the node above the active focus node
     * @returns {FocusNode | null}
     */
    get upNeighbor(){
        return this.#neighbors.get(FocusNode.Directions.UP) ?? null;
    }

    /**
     * Gets the node below the active focus node
     * @returns {FocusNode | null}
     */
    get downNeighbor(){
        return this.#neighbors.get(FocusNode.Directions.DOWN) ?? null;
    }

    /**
     * Sets the leftmost neighbor of the node
     * @param {FocusNode} toWhat The node to switch into
     */
    set leftNeighbor(toWhat){
        this.#neighbors.set(FocusNode.Directions.LEFT, toWhat);
    }

    /**
     * Sets the rightmost neighbor of the node
     * @param {FocusNode} toWhat The node to switch into
     */
    set rightNeighbor(toWhat){
        this.#neighbors.set(FocusNode.Directions.RIGHT, toWhat);
    }

    /**
     * Sets the neighbor above the node
     * @param {FocusNode} toWhat The node to switch into
     */
    set upNeighbor(toWhat){
        this.#neighbors.set(FocusNode.Directions.UP, toWhat);
    }

    /**
     * Sets the neighbor below the node
     * @param {FocusNode} toWhat The node to switch into
     */
    set downNeighbor(toWhat){
        this.#neighbors.set(FocusNode.Directions.DOWN, toWhat);
    }

    /**
     * (Inspired by Godot's focus feature) makes the node that's being focused on a specific color
     * @param {boolean} isFocused Whether or not the node should be focused or not
     */
    set focused(isFocused){
        this.#focusBorder.visible = isFocused;
    }

    /**
     * Sets whether the object is hidden
     * 
     * @param {boolean} value Whether or not the value is actually hidden
     */
    set visible(value){
        this.#object.visible = value;
    }
    //#endregion

    /**
     * Creates the nodes and adds the neighbors
     * @param {PIXI.Container} pixiObject The object to actually be encompassed in the focus 
     * @param {FocusNode | null} upNode The node above the current node
     * @param {FocusNode | null} downNode The node below the current node
     * @param {FocusNode | null} leftNode The node to the left of the node
     * @param {FocusNode | null} rightNode The node to the right of the node
     */
    constructor(pixiObject, upNode = null, downNode = null, leftNode = null, rightNode = null){
        this.#object = pixiObject;
        this.#objectBounds = this.#object.getLocalBounds();
        this.#focusBorder = this.#createfocusBorder();
        this.#neighbors = new Map();

        this.#neighbors.set(FocusNode.Directions.UP, upNode);
        this.#neighbors.set(FocusNode.Directions.DOWN, downNode);
        this.#neighbors.set(FocusNode.Directions.LEFT, leftNode);
        this.#neighbors.set(FocusNode.Directions.RIGHT, rightNode);

        this.#object.addChild(this.#focusBorder);
        this.#focusBorder.visible = false;
    }

    /**
     * Adds a focus border to a sprite object
     * @returns {PIXI.Graphics} The border that surrounds the node
     */
    #createfocusBorder(){
        let b = this.#objectBounds;
        let focusBorder = new PIXI.Graphics().rect(b.x, b.y, b.width, b.height).stroke({width: 4, color: "#FFFFFF"});

        return focusBorder;
    }

    /**
     * Sends a reference to any listeners that an object has been selected
     * @returns {void}
     */
    select(){
        const SelectEvent = new CustomEvent('selected', {
            detail: this.#object,
        });
        
        dispatchEvent(SelectEvent);
    }

    /**
     * Completely removes all references to this object
     */
    free(){
        this.#object.destroy();
    }
}