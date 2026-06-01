let output = document.getElementById("output");

// Завдання 1
let styles = ["Jazz", "Blues"];

styles.push("Rock-n-Roll");

styles[Math.floor((styles.length - 1) / 2)] = "Classics";

let deleted = styles.shift();

styles.unshift("Rap", "Reggae");

output.innerHTML += "<h2>Завдання 1</h2>";
output.innerHTML += "Видалений елемент: " + deleted + "<br>";
output.innerHTML += "Масив: " + styles.join(", ") + "<br><br>";


// Завдання 2
function sumInput() {
    let numbers = [];

    while (true) {
        let value = prompt("Введіть число:");

        if (value === "" || value === null || !isFinite(value)) {
            break;
        }

        numbers.push(+value);
    }

    let sum = 0;

    for (let number of numbers) {
        sum += number;
    }

    return sum;
}

let resultSum = sumInput();

output.innerHTML += "<h2>Завдання 2</h2>";
output.innerHTML += "Сума введених чисел: " + resultSum + "<br><br>";


// Завдання 3
function getMaxSubSum(arr) {
    let maxSum = 0;
    let partialSum = 0;

    for (let item of arr) {
        partialSum += item;

        if (partialSum > maxSum) {
            maxSum = partialSum;
        }

        if (partialSum < 0) {
            partialSum = 0;
        }
    }

    return maxSum;
}

output.innerHTML += "<h2>Завдання 3</h2>";

output.innerHTML += "[-1, 2, 3, -9] = " +
    getMaxSubSum([-1, 2, 3, -9]) + "<br>";

output.innerHTML += "[2, -1, 2, 3, -9] = " +
    getMaxSubSum([2, -1, 2, 3, -9]) + "<br>";

output.innerHTML += "[-1, 2, 3, -9, 11] = " +
    getMaxSubSum([-1, 2, 3, -9, 11]) + "<br>";

output.innerHTML += "[-2, -1, 1, 2] = " +
    getMaxSubSum([-2, -1, 1, 2]) + "<br>";

output.innerHTML += "[100, -9, 2, -3, 5] = " +
    getMaxSubSum([100, -9, 2, -3, 5]) + "<br>";

output.innerHTML += "[1, 2, 3] = " +
    getMaxSubSum([1, 2, 3]) + "<br>";

output.innerHTML += "[-1, -2, -3] = " +
    getMaxSubSum([-1, -2, -3]) + "<br>";