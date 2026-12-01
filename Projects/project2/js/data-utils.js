/// Home of all of the sorting, filtering, and sorting algorithms that exist

// Narrows a set of characters down by the current search term, if there is one
function searchCharacters(characters){
    if (searchTerm === ""){
        return characters;
    }
 
    switch (selectedSearchType){
        case SearchType.NAME:
            return characters.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
        case SearchType.EPISODE: 
            let episodeNumber = Number(searchTerm);
            return characters.filter(c =>
                c.episode.some(url => Number(url.split("/").pop()) === episodeNumber));
        default:
            return characters;
    }
}

// Returns the full list of characters matching the search plus the current sort/filter
function getSelectedCharacters(allCharacters){
    const matches = searchCharacters(allCharacters);
 
    switch (selectedSortType){
        case SortType.NAME_ALPHABETICAL:
            return [...matches].sort((a, b) => a.name.localeCompare(b.name));
 
        case SortType.NAME_REVERSE_ALPHABETICAL:
            return [...matches].sort((a, b) => b.name.localeCompare(a.name));
 
        case SortType.STATUS_ALIVE:
        case SortType.STATUS_DEAD:
            return matches.filter(c => c.status === StatusValue[selectedSortType]);
 
        case SortType.GENDER:
            // Until a gender is picked in the second dropdown, nothing is filtered out
            if (selectedGender === GenderType.NONE){
                return matches;
            }
            return matches.filter(c => c.gender === GenderValue[selectedGender]);
 
        default:
            return matches;
    }
}

// Storage can be unavailable or full, so every access is guarded
function readStorage(key){
    try {
        return localStorage.getItem(key);
    }
    catch {
        return null;
    }
}
 
function writeStorage(key, value){
    try {
        localStorage.setItem(key, value);
    }
    catch (error){
        console.warn("Couldn't save to localStorage:", error);
    }
}