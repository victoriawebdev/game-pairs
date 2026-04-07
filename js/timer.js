import createElement from "./create-element.js";
import {
  cardsCount,
  container,
  numberSuccessCards,
  WAIT_TIME_MS,
  createStartFormAgain,
} from "./main.js";
import Widget from "./widget.js";

export default class TimerDisplay {
  constructor(seconds) {
    if (typeof seconds !== "number" || seconds < 1) {
      throw new TypeError("Кол-во секунд должно быть числом больше 1");
    }
    this.startTime = seconds;
    this.currentTime = seconds;
  }

  set currentTime(time) {
    this._currentTime = time;
    if (this.rootElement) {
      this.rootElement.textContent = time;
    }
  }

  get currentTime() {
    return this._currentTime;
  }

  start() {
    this.interval = setInterval(() => this.tick(), WAIT_TIME_MS);
  }

  pause() {
    clearInterval(this.interval);
  }

  reset() {
    this.pause();
    this.currentTime = this.startTime;
  }

  tick() {
    if (numberSuccessCards === cardsCount) {
      this.pause();
      new Widget(container, "Победа!!!", createStartFormAgain);
      return;
    }
    if (this.currentTime <= 1) {
      this.currentTime = 0;
      this.reset();
      new Widget(container, "Время вышло☹", createStartFormAgain);
      return;
    }
    --this.currentTime;
  }

  getComponentElement() {
    this.start();

    if (this.rootElement) return this.rootElement;

    const timer = createElement({
      name: "span",
      className: "timer d-flex justify-content-center align-items-center",
    });

    this.rootElement = timer;
    this.rootElement.textContent = this.currentTime;

    return timer;
  }
}
