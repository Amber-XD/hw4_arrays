let arr = [];

const result = document.getElementById("result");

function createArray() {

    arr = [];

    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }

    result.textContent = "Масив створено";
}

function showArray() {
    result.textContent = arr.join(", ");
}

function showEven() {

    let even = arr.filter(num => num % 2 === 0);

    result.textContent = even.join(", ");
}

function showSum() {

    let sum = arr.reduce((a, b) => a + b, 0);

    result.textContent = sum;
}

function showMax() {
    result.textContent = Math.max(...arr);
}

function addElement() {

    let index = +document.getElementById("index").value;
    let value = +document.getElementById("value").value;

    arr.splice(index, 0, value);

    result.textContent = arr.join(", ");
}

function deleteElement() {

    let index = +document.getElementById("deleteIndex").value;

    arr.splice(index, 1);

    result.textContent = arr.join(", ");
}