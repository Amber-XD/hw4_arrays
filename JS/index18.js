const result = document.getElementById("result");

function shorten() {

    let text = document.getElementById("text").value;
    let maxLength = +document.getElementById("maxLength").value;

    if (text.length > maxLength) {
        text = text.slice(0, maxLength) + "...";
    }

    result.textContent = text;
}