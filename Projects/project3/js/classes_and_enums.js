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
     * @param {BuffDebuff.EffectingStat} effectingStat The stat being altered
     * @param {number} percentage The degree the number is being effected by
     */
    addStatBuff(effectingStat, percentage){
        switch (effectingStat){
            case BuffDebuff.EffectingStat.ATTACK:
                this.#attackBuffPercentage += Math.min(Math.max(newValue, 0.1), 2.0);
                break;
            case BuffDebuff.EffectingStat.DEFENSE:
                this.#defenseBuffPercentage += Math.min(Math.max(newValue, 0.1), 2.0);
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
    * The different kinds of targets moves can have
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
     */
    #damage;

    /**
     * The kind of damage the attack will take
     */
    #attackType;

    /**
     * What kind of damage 
     */
    static AttackType = Object.freeze({

        /**
         * A particular amount to a target's current health
         */
        FLAT: 0,

        /**
         * A percentage of the target's max health
         */
        PERCENTAGE: 1,
    })

    /**
     * Defines the attack
     * @param {Number} damage The amount of damage the move will 
     * @param {AttackType} attackType The kind of damage the attack is taking 
     */
    constructor(damage, attackType){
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
        let unroundedDamage;
        let randomAttackModifier = Math.random() * (1.10 - 0.95) + 0.95;

        switch (this.#attackType){
            case AttackType.FLAT:
                unroundedDamage = ((this.#damage * userAttackBuffPercentage) / 
                    (targetDefenseBuffPercentage) * randomAttackModifier);
                break;
            case this.AttackType.PERCENTAGE:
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
     */
    static EffectingStat = Object.freeze({
        DEFENSE: 0,
        ATTACK: 1,
    });

    #effectingStat;
    #percentage;

    /**
     * Dictates what the stat should be 
     * @param {EffectingStat} effectingStat The stat that's being effected
     * @param {Number} percentage The percentage (positive or negative) thats being added to the 
     * stat
     */
    constructor(effectingStat, percentage){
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
 * A base cass that only allows one instance of its subclass
 */
class Singleton{
    /**
     * Provides a way to create a singleton
     * @returns An active, consistant Singleton instance
     */
    constructor(){
        let Class = this.constructor;

        if (Singleton.#instance){
            return Singleton.#instance;
        }
        else{
            Singleton.#instance = this;
        }
    }

    /**
     * Returns an instance of the singleotn
     */
    static get instance(){
        if (!Singleton.#instance){
            Singleton.#instance = new Singleton;
        }

        return Singleton.#instance;
    }
}


/**
 * A container for the active node, and its expanded tree, to act upon
 */
class NodeGraph extends Singleton{

    /**
     * @type {FocusNode} The node being actively focused on
     */
    #currentNode;

    /**
     * @type {Array<FocusNode>} The nodes that was last being used
     */
    #previousNodes = null;

    constructor(initialNode){
        this.constructor()

        this.setCurrentNode(initialNode);
    }

    /**
     * Sets a current node to be 
     * @param {FocusNode} toWhat The node to be swapped out for a 
     */
    setCurrentNode(toWhat){
        if (this.#currentNode){
            this.#currentNode.setFocused(false);
            this.#previousNodes.push(this.#currentNode);
        }

        this.#currentNode = toWhat;
        this.#currentNode.setFocused(true);
    }
}
//#endregion