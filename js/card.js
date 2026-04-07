import createElement from "./create-element.js";
import { extraCardClass, imgFolder } from "./main.js";

export default class Card {
  _open = false;
  _success = false;

  constructor(wrap, cardContent, flip) {
    this.wrap = wrap;
    this.cardContent = cardContent;
    this.flip = flip;

    this.createElement();
  }

  createElement() {
    const card = createElement({
        name: "li",
        className: `card ${extraCardClass}`,
      }),
      front = createElement({
        name: "div",
        className: "front d-flex justify-content-center align-items-center",
      }),
      back = createElement({
        name: "div",
        className: "back",
      });

    card.dataset.value = this.cardContent;

    card.addEventListener("click", () => this.flip(this));

    card.append(front, back);
    this.wrap.append(card);

    this.card = card;
    this.front = front;
    this.front.textContent = this.cardContent;

    return card;
  }

  set cardContent(value) {
    this._cardContent = value;
    if (this.front) {
      this.front.textContent = value;
    }
  }

  get cardContent() {
    return this._cardContent;
  }

  set open(value) {
    this._open = value;
  }

  get open() {
    return this._open;
  }

  set success(value) {
    this._success = value;
  }

  get success() {
    return this._success;
  }
}

export class AmazingCard extends Card {
  createElement() {
    super.createElement();
    this.front.textContent = "";
    this.front.append(this.img);
  }

  set cardContent(value) {
    const cardsImgArray = [
      `${imgFolder}/ice.png`,
      `${imgFolder}/kiwi.png`,
      `${imgFolder}/apple.png`,
      `${imgFolder}/orange.png`,
      `${imgFolder}/watermelon.png`,
      `${imgFolder}/ice-cream.png`,
      `${imgFolder}/avocado.png`,
      `${imgFolder}/turtle.png`,
      `${imgFolder}/whale.png`,
      `${imgFolder}/bird.png`,

      `${imgFolder}/raccoon.png`,
      `${imgFolder}/ladybug.png`,
      `${imgFolder}/giraffe.png`,
      `${imgFolder}/elephant.png`,
      `${imgFolder}/frog.png`,
      `${imgFolder}/fish.png`,
      `${imgFolder}/starfish.png`,
      `${imgFolder}/chick.png`,
      `${imgFolder}/bench.png`,
      `${imgFolder}/house.png`,

      `${imgFolder}/pool.png`,
      `${imgFolder}/swing.png`,
      `${imgFolder}/helmet.png`,
      `${imgFolder}/excavator.png`,
      `${imgFolder}/window.png`,
      `${imgFolder}/door.png`,
      `${imgFolder}/pencil.png`,
      `${imgFolder}/hammer.png`,
      `${imgFolder}/level.png`,
      `${imgFolder}/roulette.png`,

      `${imgFolder}/stones.png`,
      `${imgFolder}/airplane.png`,
      `${imgFolder}/car.png`,
      `${imgFolder}/ship.png`,
      `${imgFolder}/tree.png`,
      `${imgFolder}/sheet.png`,
      `${imgFolder}/sun.png`,
      `${imgFolder}/cloud.png`,
      `${imgFolder}/snowflake.png`,
      `${imgFolder}/grass.png`,

      `${imgFolder}/lifebuoy.png`,
      `${imgFolder}/rainbow.png`,
      `${imgFolder}/planet.png`,
      `${imgFolder}/umbrella.png`,
      `${imgFolder}/balls.png`,
      `${imgFolder}/paints.png`,
      `${imgFolder}/laptop.png`,
      `${imgFolder}/computer-mouse.png`,
      `${imgFolder}/virtual-reality-glasses.png`,
      `${imgFolder}/sand-castle.png`,
    ];

    const img = createElement({
      name: "img",
    });
    img.style =
      "display: block; height: 70%; max-width: 95%; object-fit: contain;";
    img.src = cardsImgArray[value - 1];
    img.onerror = () => {
      img.src = `${imgFolder}/default.png`;
      throw new Error("Ошибка во время загрузки изображения");
    };

    this.img = img;
    this._cardContent = value;
  }

  get cardContent() {
    return super.cardContent;
  }
}
