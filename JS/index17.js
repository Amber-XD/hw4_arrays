const result = document.getElementById("result");

function checkSpam() {

    let text = document.getElementById("text").value.toLowerCase();

    let spamWords = [
        "100% безкоштовно",
        "збільшення продажів",
        "тільки сьогодні",
        "неймовірна пропозиція",
        "ххх"
    ];

    let spam = false;

    for (let word of spamWords) {
        if (text.includes(word))
            spam = true;
    }

    result.textContent = spam
        ? "Спам знайдено"
        : "Спаму немає";
}