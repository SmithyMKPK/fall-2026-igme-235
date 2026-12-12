/**
 * Handles the loading of active scenes, lazily loading unloaded scenes, and scene control
 */
class SceneManager extends Singleton{
    /**
     * The scene that's currently active and on-screen
     * @type {Scene | null}
     */
    #activeScene;

    /**
     * A reference to the entire application the game is running on
     * @type {PIXI.Application | null}
     */
    #app;


    /** 
     * Gets the instance of the scene manager
     * @returns {SceneManager} */
    static get instance() {
        return /** @type {SceneManager} */ (super.instance); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
    }

    /**
     * Sets the value of the scene manager's application reference
     * @param {PIXI.Application} value The app that's being added
     */
    static set app(value){
        SceneManager.instance.#app = value;
    }


    /**
     * Initializes the references of all of the prior nodes 
     */
    constructor(){
        super();
        this.#activeScene = null;
        this.#app = null;
    }

    /**
     * Shifts into an entirely new scene, beginning the process
     * @param {Scene} toWhat The scene to begin loading
     */
    changeScene(toWhat){
        const NodeGraphInstance = NodeGraph.instance;

        if (!this.#app){
            console.warn("Somehow, the app instance doesn't exist yet. Maybe fix that devs?");
            return;
        }

        if (this.#activeScene){
            this.#unloadScene();
        }

        this.#activeScene = toWhat;
        this.#loadScene();
        
        if (this.#activeScene.initialFocus){
            NodeGraphInstance.currentNode = this.#activeScene.initialFocus;
        }
        else{
            console.warn("DEVELOPER FAULT: The current scene doesn't have a node to start out as focused. Please inform them.");
        }
    }

    /**
     * Unloads a scene by removing the root from the stage as long as it exists
     */
    #unloadScene(){
        if (this.#activeScene && this.#app){
            this.#activeScene.unload(this.#app);          
        }
    }

    /**
     * Loads a scene by adding the root to the stage, say that there's a scene active
     */
    #loadScene(){
        if (this.#activeScene && this.#app){
            this.#activeScene.load(this.#app);
        }
    }
}