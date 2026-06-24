const result = document.getElementById("result");

function checkPalindrome() {

    let text = document.getElementById("text").value
        .toLowerCase()
        .replaceAll(" ", "");

    let reversed = text.split("").reverse().join("");

    if (text === reversed)
        result.textContent = "Це паліндром";
    else
        result.textContent = "Це не паліндром";
}