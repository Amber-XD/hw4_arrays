const result = document.getElementById("result");

function compare() {

    let str1 = document.getElementById("str1").value;
    let str2 = document.getElementById("str2").value;

    if (str1.length > str2.length)
        result.textContent = 1;
    else if (str1.length < str2.length)
        result.textContent = -1;
    else
        result.textContent = 0;
}