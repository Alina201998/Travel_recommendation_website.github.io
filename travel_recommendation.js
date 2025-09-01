// Example destination data
const destinations = {
    "usa": {
        img: "images/newyork.jpg",
        name: "United States",
        desc: "A land of diversity and opportunity."
    },
    "japan": {
        img: "images/tokyo.jpg",
        name: "Japan",
        desc: "The land of the rising sun."
    },
    "toronto": {
        img: "images/toronto.jpg",
        name: "Toronto",
        desc: "A vibrant Canadian city."
    }
};

const searchBox = document.getElementById("search-box");
const card = document.getElementById("destination-card");
const img = document.getElementById("destination-img");
const name = document.getElementById("destination-name");
const desc = document.getElementById("destination-desc");

// Prevent form from reloading the page
document.querySelector(".search-container").addEventListener("submit", function (e) {
    e.preventDefault();
});

searchBox.addEventListener("input", function () {
    let query = searchBox.value.toLowerCase().trim();

    if (destinations[query]) {
        img.src = destinations[query].img;
        name.textContent = destinations[query].name;
        desc.textContent = destinations[query].desc;
        card.classList.add("show");
    } else {
        card.classList.remove("show");
    }
});
