let rectangle = null;

const result = document.getElementById("result");

function createRectangle() {

    rectangle = {
        x1: +document.getElementById("x1").value,
        y1: +document.getElementById("y1").value,
        x2: +document.getElementById("x2").value,
        y2: +document.getElementById("y2").value
    };

    result.innerHTML = `
        Точки прямокутника:<br>
        (${rectangle.x1}, ${rectangle.y1})<br>
        (${rectangle.x2}, ${rectangle.y1})<br>
        (${rectangle.x1}, ${rectangle.y2})<br>
        (${rectangle.x2}, ${rectangle.y2})
    `;
}

function showWidth() {
    let width = Math.abs(rectangle.x2 - rectangle.x1);
    result.textContent = `Ширина: ${width}`;
}

function showHeight() {
    let height = Math.abs(rectangle.y2 - rectangle.y1);
    result.textContent = `Висота: ${height}`;
}

function showArea() {
    let width = Math.abs(rectangle.x2 - rectangle.x1);
    let height = Math.abs(rectangle.y2 - rectangle.y1);

    result.textContent = `Площа: ${width * height}`;
}

function showPerimeter() {
    let width = Math.abs(rectangle.x2 - rectangle.x1);
    let height = Math.abs(rectangle.y2 - rectangle.y1);

    result.textContent = `Периметр: ${2 * (width + height)}`;
}

function changeWidth() {
    let newWidth = +document.getElementById("newWidth").value;

    rectangle.x2 = rectangle.x1 + newWidth;

    result.textContent = "Ширину змінено";
}

function changeHeight() {
    let newHeight = +document.getElementById("newHeight").value;

    rectangle.y2 = rectangle.y1 + newHeight;

    result.textContent = "Висоту змінено";
}

function changeBoth() {

    let width = +document.getElementById("width2").value;
    let height = +document.getElementById("height2").value;

    rectangle.x2 = rectangle.x1 + width;
    rectangle.y2 = rectangle.y1 + height;

    result.textContent = "Розміри змінено";
}

function moveX() {

    let dx = +document.getElementById("dx").value;

    rectangle.x1 += dx;
    rectangle.x2 += dx;

    result.textContent = "Прямокутник зміщено по X";
    console.log(rectangle);
}

function moveY() {

    let dy = +document.getElementById("dy").value;

    rectangle.y1 += dy;
    rectangle.y2 += dy;

    result.textContent = "Прямокутник зміщено по Y";
}

function moveBoth() {

    let dx = +document.getElementById("dx2").value;
    let dy = +document.getElementById("dy2").value;

    rectangle.x1 += dx;
    rectangle.x2 += dx;

    rectangle.y1 += dy;
    rectangle.y2 += dy;

    result.textContent = "Прямокутник зміщено";
}

function checkPoint() {

    let x = +document.getElementById("pointX").value;
    let y = +document.getElementById("pointY").value;

    let inside =
        x >= rectangle.x1 &&
        x <= rectangle.x2 &&
        y >= rectangle.y1 &&
        y <= rectangle.y2;

    result.textContent = inside
        ? "Точка знаходиться всередині"
        : "Точка знаходиться поза прямокутником";
}