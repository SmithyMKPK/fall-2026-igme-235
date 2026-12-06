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