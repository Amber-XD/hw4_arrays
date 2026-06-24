const result = document.getElementById("result");

function countWords() {

    let text = document.getElementById("text").value.trim();

    if (text === "") {
        result.textContent = 0;
        return;
    }

    let words = text.split(/\s+/);

    result.textContent = `Кількість слів: ${words.length}`;
}