const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {

    let searchValue = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");
    let found = 0;

    cards.forEach(function(card) {

        let content = card.innerText.toLowerCase();

        if (content.includes(searchValue)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").hidden =
        found !== 0;

});