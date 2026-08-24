const searchInput = document.getElementById("characterSearch");
const characters = document.querySelectorAll(".character");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCharacters = 0;

    characters.forEach(function (character) {
        const name = character.querySelector("h3").textContent.toLowerCase();
        const description = character.querySelector("p").textContent.toLowerCase();

        if (
            name.includes(searchValue) ||
            description.includes(searchValue)
        ) {
            character.style.display = "block";
            visibleCharacters++;
        } else {
            character.style.display = "none";
        }
    });

    if (visibleCharacters === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
});

const seasons = document.querySelectorAll(".season");

seasons.forEach(function (season) {
    season.addEventListener("click", function () {
        seasons.forEach(function (item) {
            item.classList.remove("active");
        });

        season.classList.add("active");
    });
});

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});