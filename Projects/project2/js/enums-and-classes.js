/// The storage for all enums and classes.

// The exact ways to search characters via the search bar
const SearchType = Object.freeze({
    NONE: 0,
    NAME: 1,
    EPISODE: 2,
});
 
// The ways to sort characters given the sort dropdown
const SortType = Object.freeze({
    NONE: 0,
    GENDER: 1,
    NAME_ALPHABETICAL: 2,
    NAME_REVERSE_ALPHABETICAL: 3,
    STATUS_DEAD: 4,
    STATUS_ALIVE: 5,
});
 
// The different genders that exist within characters
const GenderType = Object.freeze({
    NONE: 0,
    FEMALE: 1,
    MALE: 2,
    GENDERLESS: 3,
    UNKNOWN: 4,
});

// Each map takes an enum value to the exact string the API uses in its data (casing included)
const GenderValue = Object.freeze({
    [GenderType.FEMALE]: "Female",
    [GenderType.MALE]: "Male",
    [GenderType.GENDERLESS]: "Genderless",
    [GenderType.UNKNOWN]: "unknown",
});
 
const StatusValue = Object.freeze({
    [SortType.STATUS_ALIVE]: "Alive",
    [SortType.STATUS_DEAD]: "Dead",
});

// Converts a raw value (like a dropdown's string) into a valid enum number, or NONE if it isn't one
function parseEnum(enumObject, rawValue){
    const value = Number(rawValue);
    return Object.values(enumObject).includes(value) ? value : enumObject.NONE;
}