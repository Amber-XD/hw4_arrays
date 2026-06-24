const result = document.getElementById("result");

function findLongest() {

    let words = document.getElementById("text").value.split(" ");

    let longest = words[0];

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    result.textContent = `Найдовше слово: ${longest}`;
}