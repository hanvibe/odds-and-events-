const bank = [];
const odds = [];
const evens = [];

const numberForm = document.querySelector ("#numberForm");
const numberInput = document.querySelector ("#numberInput");

const sortOneBtn = document.querySelector("#sortOneBtn");
const sortAllBtn = document.querySelector("#sortAllBtn");

const bankBox = document.querySelector("#Bank");
const oddsBox = document.querySelector("#Odds");
const evensBox = document.querySelector("#Evens");

function render() {
    bankBox.textContent = bank.join(" ");
    oddsBox.textContent = odds.join(" ");
    evensBox.textContent = evens.join(" ");
}

function addNumber(event) {
    event.preventDefault();
    const number = Number(numberInput.value);
    if (numberInput.value === "") {
        return;
    }

    bank.push(number);
    numberInput.value = "";

    render();
}

function sortOne() {
    if (bank.length === 0) {
        return;
    }

    const number = bank.shift();

    if (number % 2 === 0) {
        evens.push(number);
    }   else {
        odds.push(number);
    }

    render();
}

function sortAll() {
  while (bank.length > 0) {
    sortOne();
  }
}

numberForm.addEventListener("submit", addNumber);
sortOneBtn.addEventListener("click", sortOne);
sortAllBtn.addEventListener("click", sortAll);

render();