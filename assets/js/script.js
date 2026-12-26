console.log("script charge")
import { references } from "./references.js";
const displayeltsContainer = document.querySelector(".display-collection");
const collectionSelect = document.querySelector("#collection-select");
let selectedCollection = "default";

collectionSelect.addEventListener("change", (event) => {
    selectedCollection = event.target.value;
    let cardTempParent = document.querySelectorAll(".display-collection .card");
    cardTempParent.forEach((card) => {
        displayeltsContainer.removeChild(card);
    });
    displayCollection(references, selectedCollection);
    displayCounters();
    cardCounter = 0;
    cardOwned = 0;
    const btnDel = document.querySelectorAll(".btn-remove");
    const spanTotal = document.querySelector(".cards-total");
    const card = document.querySelector(".card");
    
    btnDel.forEach((elts) => {
        elts.addEventListener("click", (event) => {
            if (elts.parentNode.parentNode.classList.contains("card-possessed")){
                elts.parentNode.parentNode.classList.remove("card-possessed");
                spanTotal.textContent = parseInt(spanTotal.textContent) - 1;
                for (const elt of Object.keys(possessedCards[selectedCollection])){
                    if (possessedCards[selectedCollection][elt][1] === elts.dataset.token){
                        possessedCards[selectedCollection][elt][2] -= 1;
                        localStorage.setItem("possessedCards", JSON.stringify(possessedCards));
                    }
                }
            }
        });
    });
    
    const btnAdds = document.querySelectorAll(".btn-add");
    btnAdds.forEach((elts) => {
        elts.addEventListener("click", (event) => {
            if (elts.parentNode.parentNode.classList.contains("card-possessed")){
            }
            else{
                elts.parentNode.parentNode.classList.add("card-possessed");
                spanTotal.textContent = parseInt(spanTotal.textContent) + 1;
                for (const elt of Object.keys(possessedCards[selectedCollection])){
                    if (possessedCards[selectedCollection][elt][1] === elts.dataset.token){
                        possessedCards[selectedCollection][elt][2] += 1;
                        localStorage.setItem("possessedCards", JSON.stringify(possessedCards));
                    }
                }
            }
        });
    });
})

function createCard(collection, reference) {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");
    cardDiv.dataset.reference = reference[1];

    for (const elt of Object.keys(possessedCards[collection])){
        if (possessedCards[collection][elt][1] === reference[1]){
            if (possessedCards[collection][elt][2] > 0) {
                cardDiv.classList.add("card-possessed");
                cardOwned += 1;
            }
        }
    }
    
    const paragraphDiv = document.createElement("div");
    paragraphDiv.classList.add("card-info");
    
    const cardPC = document.createElement("p");
    cardPC.textContent = `${collection} - ${reference[0]}`;
    paragraphDiv.appendChild(cardPC);

    const cardPR = document.createElement("p");
    cardPR.textContent = `reference: ${reference[1]}`;
    paragraphDiv.appendChild(cardPR);

    const btnsDiv = document.createElement("div");
    btnsDiv.classList.add("card-btns");

    const btnAdd = document.createElement("button");
    btnAdd.classList.add("btn-add");
    btnAdd.textContent = "Add +";
    btnAdd.dataset.token = reference[1];
    btnsDiv.appendChild(btnAdd);

    const btnRemove = document.createElement("button");
    btnRemove.classList.add("btn-remove");
    btnRemove.textContent = "Remove -";
    btnRemove.dataset.token = reference[1];
    btnsDiv.appendChild(btnRemove);

    const cardImg = document.createElement("img");
    cardImg.src = `./assets/img/cards-imgs/${collection}/${reference[1].replace("/", "-")}.png`;
    cardImg.title = "image title";
    cardImg.alt = "reference";
    
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("card-info-container");
    infoDiv.appendChild(paragraphDiv);
    cardDiv.appendChild(infoDiv);
    cardDiv.appendChild(cardImg);
    cardDiv.appendChild(btnsDiv);
    
    // RETURN HTML ELT:
    // <div class="card">
    //      <img src="dir image" title="image title" alt="reference">
    //      <div class="card-info-container">
    //          <div class="card-info">
    //              <p>%collection% - %cardName%</p>
    //              <p>%reference%</p>
    //          </div>
    //      </div>
    //      <div class="card-btns">
    //          <button class="btn-add">Add +</button>
    //          <button class="btn-remove">Remove -</button>
    //      </div>
    // </div>
    return cardDiv;
}

let cardOwned = 0;
let cardCounter = 0;
function displayCollection(references, selectedCollection) {
    for (const collection of Object.keys(references)) {
        for (const reference of Object.keys(references[collection])) {
            if (selectedCollection === "default"){
            }
            else if(selectedCollection === collection){
                cardCounter += 1;
                displayeltsContainer.appendChild(createCard(collection, references[collection][reference]));
            }
        }
    }
}

function createLocalCollection (reference){
    let possessedCards = {};
    for (const collection of Object.keys(references)) {
        possessedCards[collection] = [];
        for (const reference of Object.keys(references[collection])) {
            possessedCards[collection].push(references[collection][reference]);
            possessedCards[collection][reference].push(0);
        }
    }
    localStorage.setItem("possessedCards", JSON.stringify(possessedCards));
    return possessedCards;
}

function displayCounters(){
    const collectionCards = document.querySelector(".collection-info");
    collectionCards.textContent = `${selectedCollection} :`;
    
    const spanTotal = document.createElement("span");
    spanTotal.classList.add("cards-total");
    spanTotal.textContent = cardOwned;
    collectionCards.appendChild(spanTotal);
    
    const spanSeparator = document.createElement("span");
    spanSeparator.classList.add("cards-separator");
    spanSeparator.textContent = " / ";
    collectionCards.appendChild(spanSeparator);
    
    const spanCurrent = document.createElement("span");
    spanCurrent.classList.add("cards-current");
    spanCurrent.textContent = cardCounter;
    collectionCards.appendChild(spanCurrent);

    // RETURN HTML ELT:
    // <p class="collection-info"> %selectedCollection%
    //  <span class="cards-current">%CurrentCards%</span>
    //  <span class="cards-separator"> / </span>
    //  <span class="cards-total">%cardsCounter%</span>
    // </p>
}

if (localStorage.getItem("possessedCards") === null){
    createLocalCollection(references);
}
const possessedCards = JSON.parse(localStorage.getItem("possessedCards"));