import createElement from "./create-element.js";

export default class Widget {
  constructor(wrap, message, onClick) {
    this.wrap = wrap;
    this.message = message;
    this.onClick = onClick;

    this.createElement();
  }

  createElement() {
    const widget = createElement({
        name: "div",
        className:
          "widget d-flex flex-column justify-content-center align-items-center",
      }),
      message = createElement({
        name: "span",
        className: "widget__text",
        text: this.message,
      }),
      button = createElement({
        name: "button",
        className: "widget__btn btn btn-reset",
        text: "Сыграть ещё раз",
      });

    widget.append(message, button);
    this.wrap.append(widget);

    button.addEventListener("click", () => this.onClick());

    return widget;
  }
}
