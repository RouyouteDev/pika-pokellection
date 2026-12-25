console.log("script charge")
import { references } from "./references.js";
const displayeltsContainer = document.querySelector(".display-collection");
const collectionSelect = document.querySelector("#collection-select");
let selectedCollection = "default";

collectionSelect.addEventListener("change", (event) => {
    selectedCollection = event.target.value;
    let cardTempParent = document.querySelectorAll(".display-collection .card");
    console.log(cardTempParent);
    cardTempParent.forEach((card) => {
        displayeltsContainer.removeChild(card);
    });
    displayCollection(references, selectedCollection);
})

function createCard(collection, reference) {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    const cardImg = document.createElement("img");
    cardImg.src = "dir image";
    cardImg.title = "image title";
    cardImg.alt = "reference";
    cardDiv.appendChild(cardImg);

    const cardP = document.createElement("p");
    cardP.textContent = `${collection} - ${reference}`;
    
    cardDiv.appendChild(cardP);
    // RETURN HTML ELT:
    // <div class="card">
    //  <img src="dir image" title="image title" alt="reference">
    //      <p>%collection% - %reference%</p>
    // </div>
    return cardDiv;
}

function displayCollection(references, selectedCollection) {
    for (const collection of Object.keys(references)) {
        for (const reference of Object.keys(references[collection])) {
            if (selectedCollection === "default"){
            }
            else if(selectedCollection === collection){
                console.log("collection", collection, "reference", reference);
                displayeltsContainer.appendChild(createCard(collection, reference));
            }
        }
    }
}