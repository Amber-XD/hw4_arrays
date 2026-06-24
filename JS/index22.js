const result = document.getElementById("result");

function averageLength() {

    let words = document.getElementById("text").value.trim().split(/\s+/);

    let sum = 0;

    for (let word of words) {
        sum += word.length;
    }

    let average = sum / words.length;

    result.textContent = `Середня довжина: ${average.toFixed(2)}`;
}