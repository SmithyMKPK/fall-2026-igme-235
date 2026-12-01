/// The script where all of the magic occurs within the site

//#region HTML Elements
const SortSelect = document.querySelector("#sort-select");
const GenderSelectDropdown = document.querySelector("#gender-select");
const SearchSelect = document.querySelector("#search-select");
const SearchText = document.querySelector("#search-text");
const SearchButton = document.querySelector("#search-button");
 
const SmallEntryContainer = document.querySelector("#small-entry-container");
 
const PageControls = document.querySelector("#page-controls");
const PrevPageButton = document.querySelector("#prev-page");
const NextPageButton = document.querySelector("#next-page");
const PageIndicator = document.querySelector("#page-indicator");

const BigEntryDialog = document.querySelector("#big-entry-container");

const RandomButton = document.querySelector("#random-button");
//#endregion

//#region Page State
let selectedSearchType = SearchType.NONE;
let selectedSortType = SortType.NONE;
let selectedGender = GenderType.NONE;
let searchTerm = "";
 
let allCharactersPromise = null;
let currentResults = [];
let currentPage = 1;
//#endregion

//#region Page Controller Methods
// Loads the characters, applies the search/sort/filter, and shows the first page
async function updateResults(){
    showMessage("Loading...");
 
    try {
        let allCharacters = await getAllCharacters();
 
        currentResults = getSelectedCharacters(allCharacters);
        currentPage = 1;
        renderPage();
    }
    catch (error){
        console.warn(error);
        allCharactersPromise = null;
        showMessage("Couldn't load characters. Wait a minute and try again.");
    }
}
 
// Validates and saves the search, then refreshes the results
function submitSearch(){
    let term = SearchText.value.trim();
 
    if (term !== "" && selectedSearchType === SearchType.NONE){
        showMessage("Pick what to search by first.");
        return;
    }
 
    // NOTE: RegEx is used due to numbers being a particular requirement for episode searching
    if (selectedSearchType === SearchType.EPISODE && term !== "" && !/^\d+$/.test(term)){
        showMessage("Episode searches need a number, like 5.");
        return;
    }
 
    searchTerm = term;
    writeStorage(StorageKeys.SEARCH_TERM, term);
    writeStorage(StorageKeys.SEARCH_TYPE, selectedSearchType);
 
    updateResults();
}
 
// Puts the last saved search back into the inputs (it doesn't run the search)
function restoreSavedSearch(){
    selectedSearchType = parseEnum(SearchType, readStorage(StorageKeys.SEARCH_TYPE));
    searchTerm = readStorage(StorageKeys.SEARCH_TERM) ?? "";
 
    SearchSelect.value = selectedSearchType;
    SearchText.value = searchTerm;
}
//#endregion

//#region Event Listeners
SortSelect.addEventListener("change", (event) => {
    selectedSortType = parseEnum(SortType, event.target.value);
 
    // The gender dropdown only appears for the gender sort, and resets each time
    GenderSelectDropdown.hidden = selectedSortType !== SortType.GENDER;
    GenderSelectDropdown.value = GenderType.NONE;
    selectedGender = GenderType.NONE;
 
    updateResults();
});
 
GenderSelectDropdown.addEventListener("change", (event) => {
    selectedGender = parseEnum(GenderType, event.target.value);
    updateResults();
});
 
// Picking a search type doesn't search by itself; the Search button (or Enter) does
SearchSelect.addEventListener("change", (event) => {
    selectedSearchType = parseEnum(SearchType, event.target.value);
});
 
SearchButton.addEventListener("click", submitSearch);
 
SearchText.addEventListener("keydown", (event) => {
    if (event.key === "Enter"){
        submitSearch();
    }
});

SmallEntryContainer.addEventListener("click", (event) => {
    let entry = event.target.closest(".small-id-entry");
    if (!entry){
        return;
    }

    let character = currentResults.find(c => c.id === Number(entry.dataset.id));
    if (character){
        openBigEntry(character);
    }
});

BigEntryDialog.addEventListener("click", (event) => {
    if (event.target === BigEntryDialog){
        BigEntryDialog.close();
    }
});

RandomButton.addEventListener("click", async () => {
    // Disabled due to how it's possible that the first attempt at this may cause the characters
    // to have to be loaded
    RandomButton.disabled = true;

    try {
        let allCharacters = await getAllCharacters();
        let randomIndex = Math.floor(Math.random() * allCharacters.length);

        openBigEntry(allCharacters[randomIndex]);
    }
    catch (error){
        console.warn(error);
        allCharactersPromise = null;
        showMessage("Couldn't load characters. Wait a minute and try again.");
    }
    finally {
        RandomButton.disabled = false;
    }
});
 
PrevPageButton.addEventListener("click", () => changePage(-1));
NextPageButton.addEventListener("click", () => changePage(1));
//#endregion



PageControls.hidden = true;
restoreSavedSearch();