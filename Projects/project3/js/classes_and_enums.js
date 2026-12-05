/**
 * This script is meant to store the different classes, subclasses, and singletons
 */


//#region Game classes
/**
 * Everything that makes up a fighter in the game
 */
class Character{
    /**
     * The name of the character
     */
    #name;

    /**
     * The max health points the character should have
     */
    #maxHealthPoints;

    /**
     * The current health points the character has
     */
    #currentHealthPoints;

    /**
     * The max mana the character should have
     */
    #maxMana;

    /**
     * The current mana the character has
     */
    #currentMana;

    /**
     * The moves the character has
     */
    #moves;

    /**
     * The loose damage the character will deal with addition to their base damage
     */
    #attackBuffPercentage;
    
    /**
     * The damage the character may nullify or amplify 
     */
    #defenseBuffPercentage;


    /**
     * Adds everything to build the character
     * @param {String} name The name of the character
     * @param {Number} healthPoints The max health of the character
     * @param {Number} mana The max mana of the character
     * @param {Array<Move>} moves The moves the character has
     */
    constructor(name, healthPoints, mana, moves){
        this.#name = name;
        this.#maxHealthPoints = healthPoints;
        this.#currentHealthPoints = this.#maxHealthPoints;
        this.#maxMana = mana;
        this.#currentMana = this.#maxMana;
        this.#moves = moves;
        this.#attackBuffPercentage = 1.;
        this.#defenseBuffPercentage = 1.;
    }

    //#region Getters
    /**
     * Returns the name of the character
     */
    get name(){
        return this.#name;
    }

    /**
     * Returns the max health points the character has
     */
    get maxHealthPoints(){
        return this.#maxHealthPoints
    }

    /**
     * Returns the number of health points the character has
     */
    get currentHealthPoints(){
        return this.#currentHealthPoints;
    }

    /**
     * Returns The amount of mana a character has left
     */
    get currentMana(){
        return this.#currentMana;
    }

    /**
     * Returns a copy of the moves the character has
     */
    get moves(){
        return this.#moves.slice();
    }

    /**
     * Returns the amplified damage the character gives
     */
    get attackBuffPercentage(){
        return this.#attackBuffPercentage;
    }

    /**
     * Returns the percentage of incoming damage the character negates
     */
    get defenseBuffPercentage(){
        return this.#defenseBuffPercentage;
    }
    //#endregion

    //#region Utility Methods
    /**
     * Removes a particular amount of damage from a user
     * @param {Number} howMuch The amount of damage being taken as an integer
     */
    takeDamage(howMuch){
        this.#currentHealthPoints = Math.max(0, this.#currentHealthPoints -= howMuch);
    }

    /**
     * Recovers a particular amount of health to the user
     * @param {Number} howMuch The amount of damage being returned as an integer
     */
    giveHealth(howMuch){
        this.#currentHealthPoints = Math.min(this.#currentHealthPoints += howMuch, this.#maxHealthPoints);
    }

    /**
     * Removes a set amount of mana from a character
     * @param {Number} howMuch The amount of mana being taken as an integer
     */
    takeMana(howMuch){
        this.#currentMana = Math.max(0, this.#currentMana -= howMuch);
    }

    /**
     * Recovers an amount of mana to the user
     * @param {Number} howMuch The amount of mana being returned as an integer
     */
    giveMana(howMuch){
        this.#currentMana = Math.min(this.#currentMana += howMuch, this.#maxMana);
    }

    /**
     * Applies a buff or a debuff to a particular stat
     * @param {number} effectingStat The stat being altered
     * @param {number} percentage The degree the number is being effected by
     */
    addStatBuff(effectingStat, percentage){
        switch (effectingStat){
            case BuffDebuff.EffectingStat.ATTACK:
                this.#attackBuffPercentage += Math.min(Math.max(percentage, 0.1), 2.0);
                break;
            case BuffDebuff.EffectingStat.DEFENSE:
                this.#defenseBuffPercentage += Math.min(Math.max(percentage, 0.1), 2.0);
                break;
        }
    }
    //#endregion
}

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

/**
 * An aspect of the composition of a move's effects
 */
class MoveComponent{
    /**
     * Applies the component to the target
     * @param {Array<Character>} targets The targets to be effected
     * @param {Character} user The user making the move happen
     */
    apply(targets, user){}
}

/**
 * A component of a move meant to harm a target
 */
class Attack extends MoveComponent{
    /**
     * The amount of damage, whether to the max health or current health, the attack makes
     * @type {number}
     */
    #damage;

    /**
     * The kind of damage the attack will take
     * @type {AttackType}
     */
    #attackType;

    /**
     * What kind of damage is being done
     * @enum {number}
     */
    static AttackType = Object.freeze({
        FLAT: 0,
        PERCENTAGE: 1,
    })

    /**
     * Defines the attack
     * @param {Number} damage The amount of damage the move will 
     * @param {AttackType} attackType The kind of damage the attack is taking 
     */
    constructor(damage, attackType){
        super();
        this.#damage = damage;
        this.#attackType = attackType;
    }

    /**
     * Returns the amount of damage an attack does
     */
    get damage(){
        return this.#damage;
    }

    /**
     * Applies damage to each of the characters effected by the attack
     * @param {Array<Character>} targets All of the characters to be effected by the attack
     * @param {Character} user The character the attack is coming from
     */
    apply(targets, user){
        targets.forEach(target => this.#calculateDamage(target, user));  
    }

    /**
     * Calculates and applies the damage to a target
     * @param {Character} target The current character that's getting hit by the attack
     * @param {Character} user The character that's casting the attack
     */
    #calculateDamage(target, user){
        let userAttackBuffPercentage = user.attackBuffPercentage;
        let targetDefenseBuffPercentage = target.defenseBuffPercentage;
        let unroundedDamage = 0.;
        let randomAttackModifier = Math.random() * (1.10 - 0.95) + 0.95;

        switch (this.#attackType){
            case Attack.AttackType.FLAT:
                unroundedDamage = ((this.#damage * userAttackBuffPercentage) / 
                    (targetDefenseBuffPercentage) * randomAttackModifier);
                break;
            case Attack.AttackType.PERCENTAGE:
                unroundedDamage = (((this.#damage * target.maxHealthPoints) * 
                    userAttackBuffPercentage) / targetDefenseBuffPercentage) 
                    * randomAttackModifier;
                break;
        }

        let roundedDamage = Math.round(unroundedDamage);
        target.takeDamage(roundedDamage);
    }
}

// A move meant to provide some kind of buff to a certain stat
class BuffDebuff extends MoveComponent{
    /**
     * The different stats that the move can buff
     * @enum {number}
     */
    static EffectingStat = Object.freeze({
        DEFENSE: 0,
        ATTACK: 1,
    });

    /**
     * The stat being effected
     * 
     * @type {EffectingStat}
     */
    #effectingStat;

    /**
     * The percentage of a stat buff/debuff is getting taken away
     * 
     * @type {number}
     */
    #percentage;

    /**
     * Dictates what the stat should be 
     * @param {EffectingStat} effectingStat The stat that's being effected
     * @param {Number} percentage The percentage (positive or negative) thats being added to the 
     * stat
     */
    constructor(effectingStat, percentage){
        super();

        this.#effectingStat = effectingStat;
        this.#percentage = percentage;
    }

    //#region BD Getters
    get effectingStat(){
        return this.#effectingStat;
    }

    get percentage(){
        return this.#percentage;
    }
    //#endregion

    /**
     * Applies a stat effect to a character
     * @param {Array<Character>} targets The set of targets the component is effecting
     * @param {Character} user The one making the move happen
     */
    apply(targets, user){
        targets.forEach(target => {
            target.addStatBuff(this.#effectingStat, this.#percentage);
        });
    }
}
//#endregion

//#region Singletons
/**
 * A base, abstract cass that only allows one instance of its subclass
 */
class Singleton{
    /**
     * @type {WeakMap<Function, Singleton>} A map of each active singleton
     */
    static #instances = new WeakMap();

    /**
     * Creates and returns a singleton
     */
    constructor(){
        // First, reference the class itself so get set
        let currentClass = this.constructor;

        // The nature for this cass is to be abstract. While
        if (new.target === Singleton){
            throw new Error("Singleton class is abstract. Please use a subclass.");
        }

        // Next, prevent direct instantiation if an instance already exists
        if (Singleton.#instances.has(currentClass)){
            throw new Error(`${currentClass.name} already exists. Please use ${currentClass.name}.instance.`)
        }

    // Finally, store the newly created subclass instance
    Singleton.#instances.set(currentClass, this);
  }

  /**
   * Returns the reference of the singleton
   */
  static get instance() {
    if (!Singleton.#instances.has(this)){
      // This'd end up calling the constructor at the end of the day
      new this();
    }

    return /** @type {Singleton} */ Singleton.#instances.get(this); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
  }
}


/**
 * A container for the active node and the resulting expanded tree, to act upon
 */
class NodeGraph extends Singleton{
    /**
     * @type {FocusNode | null} The node being actively focused on
     */
    #currentNode;

    /**
     * @type {Array<FocusNode>} The nodes that was last being used
     */
    #previousNodeHistory;

    
    /** 
     * Gets the instance of the node graph
     * @returns {NodeGraph} */
    static get instance() {
        return /** @type {NodeGraph} */ (super.instance); // NOTE: The type casting is being done so that CheckJS doesn't get angy.
    }


    /**
     * Initializes the references of all of the prior nodes 
     */
    constructor(){
        super();
        this.#currentNode = null;
        this.#previousNodeHistory = [];
    }


    /**
     * Sets a current node to be a given value
     * @param {FocusNode} toWhat The node to be swapped out for a 
     * @returns {void}
     */
    set currentNode(toWhat){
        if (this.#currentNode){
            this.#currentNode.focused = false;
            this.#previousNodeHistory.push(this.#currentNode);
        }

        this.#currentNode = toWhat;
        this.#currentNode.focused = true;
    }

    /**
     * Gets a reference of the current node being focused on
     * @returns {FocusNode | null} The node that's actively being focused on 
     */
    get currentNode(){
        return this.#currentNode;
    }

    /**
     * Returns the last node that was focused on
     * @returns {FocusNode | null} The node that was last used
     */
    get previousNode(){
        return this.#previousNodeHistory.pop() ?? null;
    }

    /**
     * Removes all references to the graph
     */
    clearHistory(){
        this.#previousNodeHistory.length = 0;
    }
}
//#endregion

//#region UI Elements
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
//#endregion

/**
 * A collection all of the node references that are in one general screen
 */
class Scene{
    /**
     * A reference to all of the nodes in a single scene
     * @type {Array<FocusNode>}
     */
    #nodes


    /**
     * Creates a scene, starting with the nodes that first come with the scene
     * @param {Array<FocusNode>} initialNodes The nodes that initially come with the scene
     * @param {Array<String>} assetsToLoadPaths The paths of the nodes that need to load
     */
    constructor(initialNodes = [], assetsToLoadPaths = []){
        this.#nodes = initialNodes;
    }

    /**
     * Adds a child to the scene
     * @param {FocusNode} child The node being added
     */
    addChild(child){
        this.#nodes.push(child);
    }

    /**
     * Removes references to all of the children from the scene
     */
    clear(){
        this.#nodes.length = 0;
    }

    /**
     * Removes a child from the scene by the reference of the object
     * @param {FocusNode} possibleChild The child that could exist in the 
     */
    removeChildByValue(possibleChild){
        for (let i = 0; i < this.#nodes.length; i++){
            let currentChild = this.#nodes[i];

            if (currentChild === possibleChild){
                this.#nodes.splice(i, 1);
            }
        }
    }

    /**
     * Removes a child from the scene by the index with respect to the array of nodes
     * @param {number} index The index that the child
     */
    removeChildByIndex(index){
        if (index > -1 && index < this.#nodes.length){
            this.#nodes.splice(index, 1);
        }
    }

    /**
     * Loads the entire scene, adding them to the 
     * @param {PIXI.Application} app A reference to the application
     */
    load(app){
        this.#nodes.forEach(child => {
            app.stage.addChild(child.object);
        });
    }

    /**
     * Removes each of the children from a scene
     * @param {PIXI.Application} app A reference to the entire application
     */
    unload(app){
        this.#nodes.forEach(child => {
           app.stage.removeChild(child.object);
        })
    }
}