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
})

function createCard(collection, reference) {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    const cardImg = document.createElement("img");
    cardImg.src = "dir image";
    cardImg.title = "image title";
    cardImg.alt = "reference";
    cardDiv.appendChild(cardImg);

    const paragraphDiv = document.createElement("div");
    paragraphDiv.classList.add("card-info");
    
    const cardPC = document.createElement("p");
    cardPC.textContent = `${collection}`;
    paragraphDiv.appendChild(cardPC);

    const cardPR = document.createElement("p");
    cardPR.textContent = `${reference}`;
    paragraphDiv.appendChild(cardPR);

    const btnsDiv = document.createElement("div");
    btnsDiv.classList.add("card-btns");

    const btnAdd = document.createElement("button");
    btnAdd.classList.add("btn-add");
    btnAdd.textContent = "Add +";
    btnsDiv.appendChild(btnAdd);

    const btnRemove = document.createElement("button");
    btnRemove.classList.add("btn-remove");
    btnRemove.textContent = "Remove -";
    btnsDiv.appendChild(btnRemove);

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("card-info-container");
    infoDiv.appendChild(paragraphDiv);
    infoDiv.appendChild(btnsDiv);
    cardDiv.appendChild(infoDiv);
    
    // RETURN HTML ELT:
    // <div class="card">
    //      <img src="dir image" title="image title" alt="reference">
    //      <div class="card-info-container">
    //          <div class="card-info">
    //              <p>%collection%</p>
    //              <p>%reference%</p>
    //          </div>
    //          <div class="card-btns">
    //              <button class="btn-add">Add +</button>
    //              <button class="btn-remove">Remove -</button>
    //          </div>
    //      </div>
    // </div>
    return cardDiv;
}


let cardCounter = 0;
function displayCollection(references, selectedCollection) {
    for (const collection of Object.keys(references)) {
        for (const reference of Object.keys(references[collection])) {
            if (selectedCollection === "default"){
            }
            else if(selectedCollection === collection){
                console.log("collection", collection, "reference", reference);
                cardCounter += 1;
                displayeltsContainer.appendChild(createCard(collection, reference));
            }
        }
    }
}


function displayCounters(){
    const collectionCards = document.querySelector(".collection-info");
    collectionCards.textContent = `${selectedCollection} :`;
    
    const spanCurrent = document.createElement("span");
    spanCurrent.classList.add("cards-current");
    spanCurrent.textContent = cardCounter;
    collectionCards.appendChild(spanCurrent);

    const spanSeparator = document.createElement("span");
    spanSeparator.textContent = " / ";
    collectionCards.appendChild(spanSeparator);

    const spanTotal = document.createElement("span");
    spanTotal.classList.add("cards-total");
    spanTotal.textContent = "0";
    collectionCards.appendChild(spanTotal);
}

// <p class="collection-info">Cartes de la collection <span class="cards-current">0</span> / <span class="cards-total">0</span></p>