export default function createElement({
  name,
  className,
  id,
  text,
  textInnerHTML,
}) {
  const element = document.createElement(name);

  if (className) {
    if (className.includes(" ")) {
      element.classList.add(...className.split(" "));
    } else {
      element.classList.add(className);
    }
  }

  if (id) element.id = id;

  if (text) element.textContent = text;
  if (textInnerHTML) element.innerHTML = textInnerHTML;

  return element;
}
