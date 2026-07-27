// Add your code to this file
let body = document.querySelector("body");
body.style.backgroundColor = "rgb(22, 0, 139)";

let heading = document.querySelector("h1");
heading.style.textDecoration = "underline";

let introductionText = document.querySelector("h2");
introductionText.style.textAlign = "center";
introductionText.innerHTML = "Here are Pokemon's incredible Gen 1 starters!";

let images = document.querySelectorAll("img");
for (i = 0; i < images.length; i++) {
    images[i].style.borderStyle = "dotted";
    images[i].style.borderColor = "#edbd54";
}

let names = document.getElementsByClassName("pokemon_names");
for (i = 0; i < names.length; i++) {
    names[i].style.color = "#fff98a";
}

let bulbasaur = document.getElementById("bulbasaur_container");
bulbasaur.style.backgroundColor = "#4e8e8e";

let footer = document.querySelector("footer");
footer.innerHTML = "All Star Code - DOM Project";
footer.style.fontFamily = "Courier New";
footer.style.fontStyle = "italic";
footer.style.textDecoration = "underline overline";