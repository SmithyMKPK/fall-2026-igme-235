/**
 * A collection all of the node references that are in one general screen
 */
class Scene{
    /**
     * The actions that the scene's 
     */
    #selectActions = new Map();

    /**
     * A reference to all of the nodes in a single scene
     * @type {Array<FocusNode>}
     */
    #focusNodes

    /**
     * The node to be focused on initially when the scene is loaded
     * @type {FocusNode | null}
     */
    #initialFocus;

    /**
     * The top-most node in the scene.
     * @type {PIXI.Container}
     */
    #root;


    /**
     * Returns the node that should initially be focused for when the scene is loaded
     * @type {FocusNode | null}
     */
    get initialFocus(){
        return this.#initialFocus;
    }


    /**
     * Creates a scene, starting with the nodes that first come with the scene
     * @param {Array<FocusNode>} initialFocusNodes The nodes that initially come with the scene
     * @param {null | FocusNode} initiallyFocusedNode The node that is focused at the start
     */
    constructor(initialFocusNodes = [], initiallyFocusedNode = null){
        this.#root = new PIXI.Container();
        this.#focusNodes = [];
        this.#initialFocus = initiallyFocusedNode;

        for (let node of initialFocusNodes){
            this.addChild(node);
        }
    }

    /**
     * Adds a child to the scene
     * @param {FocusNode} child The node being added
     */
    addChild(child){
        this.#focusNodes.push(child);
        this.#root.addChild(child.object);
        child.addEventListener('selected', this.#onNodeSelected);
    }

    /**
     * Removes references to all of the children from the scene
     */
    clear(){
        this.#focusNodes.length = 0;
    }

    /**
     * Removes a child from the scene by the reference of the object
     * @param {FocusNode} possibleChild The child that could exist in the 
     */
    removeChildByValue(possibleChild){
        for (let i = 0; i < this.#focusNodes.length; i++){
            let currentChild = this.#focusNodes[i];

            if (currentChild === possibleChild){
                this.#focusNodes.splice(i, 1);
            }
        }
    }

    /**
     * Loads the entire scene by adding the root to the application stage
     * @param {PIXI.Application} app A reference to the application
     */
    load(app){
        if (this.#root){
            app.stage.addChild(this.#root);
        }
    }

    /**
     * Removes each of the children from a scene
     * @param {PIXI.Application} app A reference to the entire application
     */
    unload(app){
        if (this.#root){
            app.stage.removeChild(this.#root);
        }
    }

    /**
     * Runs the action that was registered for the node that was selected
     * @param {Event} event The node that was selected
     */
    #onNodeSelected = (event) => {
        let node = /** @type {FocusNode} */ (event.target);
        let action = this.#selectActions.get(node);

        if (action){
            action();
        }
    };

    /**
     * Sets what happens when a given node is selected
     * @param {FocusNode} node The node to listen for
     * @param {() => void} action What to do when it is selected
     */
    setSelectAction(node, action){
        this.#selectActions.set(node, action);
    }
}