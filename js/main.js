import Card, { AmazingCard } from "./card.js";
import createElement from "./create-element.js";
import TimerDisplay from "./timer.js";

const WAIT_TIME_MS = 1000,
  container = document.querySelector(".container"),
  imgFolder = "./img";

let comparedValues = [],
  numberSuccessCards = 0,
  cardsCount = null,
  extraCardClass = null;

function createArrayPairedNumbers() {
  let result = [];
  for (let i = 1; i <= cardsCount / 2; i++) {
    for (let j = 0; j < 2; j++) {
      result.push(i);
    }
  }
  return result;
}

function getRandomInRange(n, m) {
  const range = Math.abs(m - n),
    numberInRange = Math.round(Math.random() * range),
    min = Math.min(n, m);
  return min + numberInRange;
}

function shuffle(arr) {
  for (let i = 0; i < arr.length; i++) {
    const temp = arr[i],
      randomIndex = getRandomInRange(0, arr.length - 1);
    arr[i] = arr[randomIndex];
    arr[randomIndex] = temp;
  }
  return arr;
}

function createStartFormAgain() {
  container.innerHTML = "";
  comparedValues = [];
  numberSuccessCards = 0;
  createFormStartGame();
}

function createFormStartGame() {
  const gameTitle = createElement({
      name: "h1",
      className: "main-title title-reset",
      textInnerHTML: "Игра в пары",
    }),
    form = createElement({
      name: "form",
      className:
        "form d-flex flex-column justify-content-center align-items-center",
    }),
    span = createElement({
      name: "span",
      className: "form__text",
      text: "В поле можно ввести чётное число от 2 до 10",
    }),
    input = createElement({
      name: "input",
      className: "form__input",
    }),
    button = createElement({
      name: "button",
      className: "form__btn btn btn-reset",
      text: "Начать игру",
    });

  input.placeholder = "Количество карточек по вертикали/горизонтали";
  button.disabled = true;

  form.append(span, input, button);
  container.append(gameTitle, form);

  input.addEventListener("input", () => {
    button.disabled = input.value !== "" ? false : true;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    extraCardClass = "card-4";

    switch (Number(input.value)) {
      case 2:
        extraCardClass = "card-2";
        break;
      case 4:
        extraCardClass = "card-4";
        break;
      case 6:
        extraCardClass = "card-6";
        break;
      case 8:
        extraCardClass = "card-8";
        break;
      case 10:
        extraCardClass = "card-10";
        break;
    }

    if (input.value >= 2 && input.value <= 10 && input.value % 2 == 0) {
      cardsCount = Math.pow(Number(input.value), 2);
    } else {
      cardsCount = 16;
    }

    startGame();
    form.remove();
  });
}

function flip(card) {
  if (card.open === false) {
    card.open = true;
    card.card.classList.add("open");

    if (comparedValues.length < 1) {
      comparedValues.push(card);
    } else if (comparedValues.length === 1) {
      comparedValues.push(card);
      if (
        comparedValues[0].card.dataset.value ===
        comparedValues[1].card.dataset.value
      ) {
        for (const elem of comparedValues) {
          elem.success = true;
          elem.card.classList.add("success");
        }
        numberSuccessCards += 2;
      }
    } else if (comparedValues.length === 2) {
      if (
        comparedValues[0].card.dataset.value !==
        comparedValues[1].card.dataset.value
      ) {
        comparedValues[0].open = false;
        comparedValues[1].open = false;
        comparedValues[0].card.classList.remove("open");
        comparedValues[1].card.classList.remove("open");
      }
      comparedValues = [];
      comparedValues.push(card);
    }
  }
}

function startGame() {
  const cardsList = createElement({
      name: "ul",
      className: "cards d-flex justify-content-center flex-wrap list-reset",
    }),
    numbersArray = createArrayPairedNumbers(),
    shuffledArray = shuffle(numbersArray),
    timer = new TimerDisplay(60);

  for (const cardContent of shuffledArray) {
    new AmazingCard(cardsList, cardContent, flip);
  }

  container.append(cardsList, timer.getComponentElement());
}

createFormStartGame();

export {
  WAIT_TIME_MS,
  container,
  imgFolder,
  numberSuccessCards,
  cardsCount,
  extraCardClass,
  createStartFormAgain,
  createFormStartGame,
};
