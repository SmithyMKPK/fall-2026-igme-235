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
     * Loads the entire scene, adding them to the 
     * @param {PIXI.Application} app A reference to the application
     */
    load(app){
        this.#focusNodes.forEach(child => {
            app.stage.addChild(child.object);
        });
    }

    /**
     * Removes each of the children from a scene
     * @param {PIXI.Application} app A reference to the entire application
     */
    unload(app){
        this.#focusNodes.forEach(child => {
           app.stage.removeChild(child.object);
        })
    }
}