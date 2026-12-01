// Home for methods attempting to load 

// Retries a failed image with a growing wait, then gives up and marks it as failed
function setupImageRetry(image, originalSrc){
    image.addEventListener("error", () => {
        // Creates a new variable in a (potentially) newly loaded load attempts 
        let attempts = Number(image.dataset.loadAttempts || 0);
 
        // Whenever an image has exceeded the retry count, it's essentially a lost cause.
        // To ensure that there's a page of entirely alt texts, it's added to a CSS class that
        // handles it properly
        if (attempts >= MaxImageRetries){
            image.classList.add("image-failed");
            return;
        }
 
        image.dataset.loadAttempts = attempts + 1;
 
        let wait = BaseImageRetryTime + Math.random() * RequestDelay;
 
        setTimeout(() => {
            image.src = `${originalSrc}?retry=${attempts + 1}`;
        }, wait);
    });
}
 
// Creates a character entry that gives the basic information of the character
function buildSmallCharacterEntry(character){
    let smallEntry = document.createElement("div");
    let characterImage = document.createElement("img");
    let characterName = document.createElement("h3");
    let smallDetails = document.createElement("p");
 
    smallEntry.classList.add("small-id-entry");
    smallEntry.dataset.id = character.id;
 
    characterImage.src = character.image;
    characterImage.alt = character.name;
    characterImage.loading = "lazy";
    characterImage.referrerPolicy = "no-referrer";
    setupImageRetry(characterImage, character.image);
 
    characterName.textContent = character.name;
    smallDetails.textContent = `${character.status} - ${character.species}`;
 
    smallEntry.append(characterImage, characterName, smallDetails);
    return smallEntry;
}
 
// Replaces the contents of the entry list with the given characters
function renderCharacters(characters){
    let fragment = document.createDocumentFragment();
 
    for (const character of characters){
        fragment.appendChild(buildSmallCharacterEntry(character));
    }
 
    SmallEntryContainer.replaceChildren(fragment);
}
 
// Replaces the entry list with a message and hides the page controls
function showMessage(message){
    SmallEntryContainer.textContent = message;
    PageControls.hidden = true;
}
 
// Shows the current page's slice of the results and updates the page controls
function renderPage(){
    if (currentResults.length === 0){
        showMessage("No characters found.");
        return;
    }
 
    let totalPages = Math.ceil(currentResults.length / PageSize);
    currentPage = Math.min(Math.max(currentPage, 1), totalPages);
 
    let start = (currentPage - 1) * PageSize;
    renderCharacters(currentResults.slice(start, start + PageSize));
 
    PageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
    PrevPageButton.disabled = currentPage <= 1;
    NextPageButton.disabled = currentPage >= totalPages;
    PageControls.hidden = false;
}
 
// Changes the page to add or subtract by a particular number
function changePage(amount){
    currentPage += amount;
    renderPage();
    window.scrollTo({ top: 0 });
}

// Builds the full profile for one character
function buildBigCharacterEntry(character){
    let bigEntry = document.createElement("article");
    let characterImage = document.createElement("img");
    let characterName = document.createElement("h2");
    let details = document.createElement("dl");
    let closeButton = document.createElement("button");

    bigEntry.classList.add("big-entry");

    characterImage.src = character.image;
    characterImage.alt = character.name;
    characterImage.referrerPolicy = "no-referrer";
    setupImageRetry(characterImage, character.image);

    characterName.textContent = character.name;

    // Each episode is a URL ending in its number, so no extra request is needed
    let episodeNumbers = character.episode.map(url => url.split("/").pop());

    let detailRows = [
        ["Status", character.status],
        ["Species", character.species],
        ["Type", character.type || "None"],   // the API leaves this empty for most characters
        ["Gender", character.gender],
        ["Origin", character.origin.name],
        ["Last known location", character.location.name],
        ["Episodes", episodeNumbers.join(", ")],
    ];

    for (const [label, value] of detailRows){
        let term = document.createElement("dt");
        let description = document.createElement("dd");

        term.textContent = label;
        description.textContent = value;
        details.append(term, description);
    }

    closeButton.textContent = "Close";
    closeButton.addEventListener("click", () => BigEntryDialog.close());

    bigEntry.append(characterImage, characterName, details, closeButton);
    return bigEntry;
}

// Opens a big character entry
function openBigEntry(character){
    BigEntryDialog.replaceChildren(buildBigCharacterEntry(character));
    BigEntryDialog.showModal();
}