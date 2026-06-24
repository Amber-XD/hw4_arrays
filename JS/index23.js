const result = document.getElementById("result");

function findSymbol() {

    let text = document.getElementById("text").value;
    let symbol = document.getElementById("symbol").value;

    let indexes = [];

    for (let i = 0; i < text.length; i++) {

        if (text[i] === symbol) {
            indexes.push(i);
        }
    }

    result.textContent = `Кількість: ${indexes.length}. Індекси: ${indexes.join(", ")}`;
}