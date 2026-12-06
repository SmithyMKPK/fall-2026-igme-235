/**
 * A collection all of the node references that are in one general screen
 */
class Scene{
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
     * @type {PIXI.Container | null}
     */
    #root = null;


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
     */
    constructor(initialFocusNodes = [], initiallyFocusedNode = null){
        this.#focusNodes = initialFocusNodes;
        this.#initialFocus = initiallyFocusedNode;
    }

    /**
     * Adds a child to the scene
     * @param {FocusNode} child The node being added
     */
    addChild(child){
        this.#focusNodes.push(child);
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
}