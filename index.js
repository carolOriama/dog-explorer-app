const API_BASE_URL = "https://dogapi.dog/api/v2";

const btnDogBreeds = document.getElementById("btn-dog-breeds");
const btnDogFact = document.getElementById("btn-dog-fact");
const btnDogGroups = document.getElementById("btn-dog-groups");
const btnBackToBreeds = document.getElementById("btn-back-to-breeds");

const statusContainer = document.getElementById("status-container");
const factsSection = document.getElementById("facts-section");
const factsContainer = document.getElementById("facts-container");
const breedsSection = document.getElementById("breeds-section");
const breedsContainer = document.getElementById("breeds-container");
const breedDetailsSection = document.getElementById("breed-details-section");
const breedDetailsContainer = document.getElementById(
  "breed-details-container",
);
const groupsSection = document.getElementById("groups-section");
const groupsContainer = document.getElementById("groups-container");

function showLoading(message) {
  statusContainer.innerHTML = `<p class="status-message">${message}</p>`;
}

function showError(message) {
  statusContainer.innerHTML = `<p class="error-message">${message}</p>`;
}

function clearStatus() {
  statusContainer.innerHTML = "";
}

function hideAllSections() {
  factsSection.style.display = "none";
  breedsSection.style.display = "none";
  breedDetailsSection.style.display = "none";
  groupsSection.style.display = "none";
}

async function fetchBreeds() {
  try {
    hideAllSections();
    showLoading("Loading breeds***");

    const response = await fetch(`${API_BASE_URL}/breeds`);
    if (!response.ok) {
      throw new Error("Failed to fetch breeds");
    }
    const data = await response.json();

    breedsContainer.innerHTML = "";

    data.data.forEach((breed) => {
      const attributes = breed.attributes;

      const breedCard = document.createElement("div");
      breedCard.className = "breed-card";

      const title = document.createElement("h3");
      title.textContent = attributes.name;
      title.addEventListener("click", () => {
        fetchBreedById(breed.id);
      });

      const desc = document.createElement("p");
      desc.textContent = attributes.description;

      const infoList = document.createElement("ul");
      infoList.innerHTML = `
        <li><strong>Hypoallergenic:</strong> ${attributes.hypoallergenic ? "Yes" : "No"}</li>
        <li><strong>Life span:</strong> ${attributes.life_min} - ${attributes.life_max} years</li>
        <li><strong>Male weight:</strong> ${attributes.male_weight_min} - ${attributes.male_weight_max} kg</li>
        <li><strong>Female weight:</strong> ${attributes.female_weight_min} - ${attributes.female_weight_max} kg</li>
      `;

      breedCard.appendChild(title);
      breedCard.appendChild(desc);
      breedCard.appendChild(infoList);

      breedsContainer.appendChild(breedCard);
    });

    clearStatus();
    breedsSection.style.display = "block";
  } catch (error) {
    console.error(error);
    showError("Failed to load dog breeds. Please troubleshoot and try again");
  }
}

async function fetchBreedById(id) {
  try {
    hideAllSections();
    showLoading("Loading breed details***");

    const response = await fetch(`${API_BASE_URL}/breeds/${id}`);
    if (!response.ok) {
      throw new Error("Error. Failed to fetch breed details");
    }
    const data = await response.json();
    const attributes = data.data.attributes;

    breedDetailsContainer.innerHTML = `
      <h3>${attributes.name}</h3>
      <p>${attributes.description}</p>
      <ul>
        <li><strong>Hypoallergenic:</strong> ${attributes.hypoallergenic ? "Yes" : "No"}</li>
        <li><strong>Life span:</strong> ${attributes.life_min} - ${attributes.life_max} years</li>
        <li><strong>Male weight:</strong> ${attributes.male_weight_min} - ${attributes.male_weight_max} kg</li>
        <li><strong>Female weight:</strong> ${attributes.female_weight_min} - ${attributes.female_weight_max} kg</li>
      </ul>
    `;

    clearStatus();
    breedDetailsSection.style.display = "block";
  } catch (error) {
    console.error(error);
    showError("Failed to load breed details. Please try again.");
  }
}

async function fetchDogFact() {
  try {
    hideAllSections();
    showLoading("Loading dog fact***");

    const response = await fetch(`${API_BASE_URL}/facts?limit=1`);
    if (!response.ok) {
      throw new Error("Failed to fetch dog fact");
    }
    const data = await response.json();

    const fact = data.data[0].attributes.body;
    factsContainer.innerHTML = `<p>${fact}</p>`;

    clearStatus();
    factsSection.style.display = "block";
  } catch (error) {
    console.error(error);
    showError("Failed to load dog facts. Please troubleshoot and try again");
  }
}

async function fetchGroups() {
  try {
    hideAllSections();
    showLoading("Loading dog groups***");

    const response = await fetch(`${API_BASE_URL}/groups`);
    if (!response.ok) {
      throw new Error("Failed to fetch dog groups");
    }
    const data = await response.json();

    groupsContainer.innerHTML = "";

    data.data.forEach((group) => {
      const attributes = group.attributes;
      const relationships = group.relationships;

      const groupCard = document.createElement("div");
      groupCard.className = "group-card";

      let breedsList = "";
      if (
        relationships &&
        relationships.breeds &&
        relationships.breeds.data &&
        relationships.breeds.data.length > 0
      ) {
        const breedIds = relationships.breeds.data.map((b) => b.id).join(", ");
        breedsList = `<p><strong>Related breed IDs:</strong> ${breedIds}</p>`;
      } else {
        breedsList = `<p><strong>Related breed IDs:</strong> None available</p>`;
      }

      groupCard.innerHTML = `
        <h3>${attributes.name}</h3>
        ${breedsList}
      `;
      groupsContainer.appendChild(groupCard);
    });

    clearStatus();
    groupsSection.style.display = "block";
  } catch (error) {
    console.error(error);
    showError("Failed to load dog groups. Please try again.");
  }
}

btnDogBreeds.addEventListener("click", fetchBreeds);
btnDogFact.addEventListener("click", fetchDogFact);
btnSogGroups.addEventListener("click", fetchGroups);

btnBackToBreeds.addEventListener("click", () => {
  hideAllSections();
  breedsSection.style.display = "block";
});
