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
    #mana;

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
        this.#mana = this.#maxMana;
        this.#moves = moves;
        this.#attackBuffPercentage = 1.;
        this.#defenseBuffPercentage = 1.;
    }

    //#region Getters
    /**
     * Provides the name of the character 
     * @returns The name of the character as a string
     */
    getName(){
        return this.#name;
    }

    /**
     * Provides the number of health points a character has at a given point
     * @returns The number of health points the character has as a float
     */
    getHealthPoints(){
        return this.#currentHealthPoints;
    }

    /**
     * Provides the amount of mana a character has at any given point during battle
     * @returns The amount of mana a character has left as a float
     */
    getMana(){
        return this.#mana;
    }

    /**
     * Gives the moves a character has
     * @returns A copy of the moves that the character has as an array of Move objects
     */
    getMoves(){
        return this.#moves.slice();
    }

    /**
     * Gives the attack buff percentage the character has at a given point
     * @returns The percentage of additional damage the character deals as a float
     */
    getAttackBuffPercentage(){
        return this.#attackBuffPercentage;
    }

    /**
     * Gives the defense buff percentage the 
     * @returns The percentage of damage the character negates as a float
     */
    getDefenseBuffPercentage(){
        return this.#defenseBuffPercentage;
    }
    //#endregion

    //#region Utility Methods
    /**
     * Removes a particular amount of damage from a user
     * @param {Number} howMuch The amount of damage being taken as an integer
     */
    takeDamage(howMuch){
        this.#currentHealthPoints = Math.floor(0, this.#currentHealthPoints -= howMuch);
    }

    /**
     * Recovers a particular amount of health to the user
     * @param {Number} howMuch The amount of damage being returned as an integer
     */
    giveHealth(howMuch){
        this.#currentHealthPoints = Math.min(this.#currentHealthPoints -= howMuch, this.#maxHealthPoints);
    }

    /**
     * Removes a set amount of mana from a character
     * @param {Number} howMuch The amount of mana being taken as an integer
     */
    takeMana(howMuch){
        this.#mana = Math.floor(0, this.#mana -= howMuch);
    }

    /**
     * Recovers an amount of mana to the user
     * @param {Number} howMuch The amount of mana being returned as an integer
     */
    giveMana(howMuch){
        this.#mana = Math.min(this.#mana -= howMuch, this.#maxMana);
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
     * @param {TargetType} targetType The kind of target the move can have
     * @param {Number} turnCooldown The maximum turns the move will be on cooldown for
     * @param {Number} manaCost The amount of mana the move will cost
     */
    constructor(name, target, turnCooldown, manaCost){
        this.#name = name;
        this.#targetType = target;
        this.#defaultTurnCooldown = turnCooldown;
        this.#currentTurnCooldown = 0;
        this.#manaCost = manaCost;
    }

    //#region Getters
    /**
     * Finds the name of the move and returns it
     * @returns The name of the move
     */
    getName(){
        return this.#name;
    }
    
    /**
     * Gets the target the the move made for
     * @returns The kind of target the move is meant for
     */
    getTargetType(){
        return this.#targetType
    }

    /**
     * Gets the amount of mana a move costs
     * @returns The amount of mana the move costs
     */
    getManaCost(){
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

    }
    //#endregion

}

/**
 * A move meant to harm someone
 */
class Attack extends Move{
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
    AttackType = Object.freeze({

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
     * @param {String} name The name of the attack
     * @param {TargetType} target The kind of target the attack is made for
     * @param {Number} turnCooldown The amount of turns the attack will be on cooldown form
     * @param {Number} manaCost The amount of mana it costs to use the move
     * @param {Number} damage The amount of damage the move will 
     * @param {AttackType} attackType The kind of damage the attack is taking 
     */
    constructor(name, target, turnCooldown, manaCost, damage, attackType){
        super(name, target, turnCooldown, manaCost);
        this.#damage = damage;
        this.#attackType = attackType;
    }

    /**
     * gets the amount of damage an attack does
     * @returns The amount of damage an attack does
     */
    getDamage(){
        return this.#damage;
    }

    use(targets, user){
        targets.array.forEach(target => this.#calculateDamage(target, user));  
    }

    #calculateDamage(target, user){
        let userAttackBuffPercentage = user.getAttackBuffPercentage();
        let targetDefenseBuffPercentage = target.getDefenseBuffPercentage();

        //let damageDone = d_{damageDone}=\operatorname{round}\left(\max\left(\frac{p_{basePower}\cdot a_{attackBuff}}{t_{targetDefense}}\cdot r_{randomBonus},\ 0\right)\right)
    }
}

// A move meant to provide some kind of buff to a certain stat
class BuffDebuff extends Move{
    constructor(name, target, turnCooldown, manaCost){
        super(name, target, turnCooldown, manaCost);
    }
}