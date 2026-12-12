/**
 * An action a character can take while its their turn
 */
class Move{
    /**
     * The name of the move
     */
    #name;

    /**
     * A way to describe what a move entails
     */
    #description;

    /**
     * The kind of target the move will have
     */
    #targetType;

    /**
     * The maximum number of turns the move will be on cooldown for
     */
    #defaultTurnCooldown;

    /**
     * The current number of turns the move is on cooldown for 
     */
    #currentTurnCooldown;

    /**
     * The amount of mana the move costs
     */
    #manaCost;

    /**
     * The components that make up the move
     */
    #components

    /**
    * @enum {number} The different kinds of targets moves can have
    */
    TargetType = Object.freeze({
        SELF: 0,
        ENEMY: 1,
        ALL: 2,
    });

    /**
     * Creates an instance of a move
     * @param {String} name The name of the move
     * @param {String} description Describes what the move is
     * @param {TargetType} targetType The kind of target the move can have
     * @param {Number} turnCooldown The maximum turns the move will be on cooldown for
     * @param {Number} manaCost The amount of mana the move will cost
     * @param {Array<MoveComponent>} components A list of aspects that make up a move 
     */
    constructor(name, description, targetType, turnCooldown, manaCost, components){
        this.#name = name;
        this.#description = description;
        this.#targetType = targetType;
        this.#defaultTurnCooldown = turnCooldown;
        this.#currentTurnCooldown = 0;
        this.#manaCost = manaCost;
        this.#components = components;
    }

    //#region Getters
    /**
     * Returns the name of the move
     */
    get name(){
        return this.#name;
    }

    /**
     * Returns the description of the move
     */
    get description(){
        return this.#description;
    }
    
    /**
     * Returns The kind of target the move is meant for
     */
    get targetType(){
        return this.#targetType
    }

    /**
     * Returns the amount of mana the move costs
     */
    get manaCost(){
        return this.#manaCost;
    }
    //#endregion

    //#region Utility Methods
    /**
     * Checks whether or not a move is on cooldown
     * @returns Whether or not the move is on cooldown
     */
    isOnCooldown(){
        return this.#currentTurnCooldown > 0;
    }

    /**
     * Sets the move's cooldown to zero, making it ready to be used again
     */
    reset(){
        this.#currentTurnCooldown = 0;
    }

    /**
     * Sets the move to be on cooldown
     */
    setOnCooldown(){
        this.#currentTurnCooldown = this.#defaultTurnCooldown;
    }

    /**
     * Applies the move's effects to a group of targets
     * @param {Array<Character>} targets The targets the move will effect
     * @param {Character} user The character making the attack
     */
    use(targets, user){
        this.#components.forEach(component => {
            component.apply(targets, user);
            this.setOnCooldown();
        });
    }
    //#endregion

}