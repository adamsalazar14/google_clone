const input = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const luckyBtn = document.getElementById("luckyBtn");

function searchGoogle() {

    const query = input.value.trim();

    if(query === ""){
        return;
    }

    window.location.href =
        `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

searchBtn.addEventListener("click", searchGoogle);

luckyBtn.addEventListener("click", searchGoogle);

input.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        searchGoogle();
    }

});