/// Contains methods and info on necessary methods key to local data saving and API fetching

// Returns a promise after a specific number of miliseconds called into it
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Returns all of the characters existing in the API
function getAllCharacters(){
    if (!allCharactersPromise){
        allCharactersPromise = loadAllCharacters();
    }
 
    return allCharactersPromise;
}

// Gets JSON from the R & M API. Accepts an endpoint ("/character") or a full URL (like info.next)
async function fetchAPI(urlOrEndpoint){
    // Ternary statement to double check whether the param was a url or endpoint
    let url = urlOrEndpoint.startsWith("http") ? urlOrEndpoint : ApiBaseUrl + urlOrEndpoint;
    let response = await fetch(url);
 
    if (!response.ok){
        throw new Error("Failed API request: " + response.status);
    }
 
    return await response.json();
}

// Loads every character using the saved copy in localStorage when there is one
async function loadAllCharacters(){
    let cachedResult = readStorage(StorageKeys.CHARACTERS);
 
    if (cachedResult){
        try {
            return JSON.parse(cachedResult);
        }
        catch {
            // Console.log's aren't allowed, thus I'm just commenting it out
            // console.log("Cached data corrupted (somehow). Creating new instance...")
        }
    }
 
    let allCharacters = [];
    let url = "/character";
 
    while (url){
        const data = await fetchAPI(url);
 
        allCharacters.push(...data.results);
        url = data.info.next;
 
        if (url){
            await sleep(RequestDelay);
        }
    }
 
    writeStorage(StorageKeys.CHARACTERS, JSON.stringify(allCharacters));
    return allCharacters;
}