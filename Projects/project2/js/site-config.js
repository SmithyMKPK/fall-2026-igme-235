/// The configuration settings of the site, ranging from entry count in a page to where and how things are exactly being stored

// The foundation of the R & M API's url
const ApiBaseUrl = "https://rickandmortyapi.com/api";

// How many small entries are in a page
const PageSize = 20;

// The delay, in miliseconds, that the page requests so the API's rate limit (429 total) isn't
// reached
const RequestDelay = 200;

// NOTE: Images share the API's rate limit, meaning that it's more than likely some characters' 
// images will have to be retries
// The number of times an image will retry to be loaded
const MaxImageRetries = 3;

// NOTE: To ensure rate limiting doesn't happen again, randomness is done to create drastically 
// different times.
// The amount of time, in miliseconds, that images will try to be reloaded for trying again
const BaseImageRetryTime = 500;


// The keys containing things being saved in local storage
const StorageKeys = Object.freeze({
    CHARACTERS: "allCharacters",
    SEARCH_TERM: "lastSearchTerm",
    SEARCH_TYPE: "lastSearchType",
});