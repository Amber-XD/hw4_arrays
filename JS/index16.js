const result = document.getElementById("result");

function checkWords() {

    let text = document.getElementById("text").value;

    let badWords = [
        "блін",
        "чорт",
        "дурень",
        "ідіот",
        "хрін",
        "капець"
    ];

    for (let word of badWords) {

        let regex = new RegExp(word, "gi");

        text = text.replace(regex, "❤️");
    }

    result.textContent = text;
}