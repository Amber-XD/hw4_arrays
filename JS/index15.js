const result = document.getElementById("result");

function makeUpper() {

    let text = document.getElementById("text").value;

    text = text[0].toUpperCase() + text.slice(1);

    result.textContent = text;
}