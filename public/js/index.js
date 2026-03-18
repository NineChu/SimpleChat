/** @type {import("socket.io-client").Socket} */
const socket = io();

const mainElement = document.querySelector(`main`);
/** @type {HTMLButtonElement} */
const buttonSend = mainElement.querySelector(`#buttonSend`);
/** @type {HTMLPreElement} */
const divMessages = mainElement.querySelector(`#divMessages`);
/** @type {HTMLInputElement} */
const inputMessage = mainElement.querySelector(`#inputMessage`);

const context = {
  messages: [],
};

/**
 *
 * @param {string} tagname
 * @param {HTMLElement?} [parent=mainElement]
 */
function createDomElement(tagname, parent = mainElement) {
  const element = document.createElement(tagname);
  parent.appendChild(element);
  return element;
}

/**
 *
 * @param {string} text
 */
function addMessage(text) {
  const message = createDomElement(`p`, divMessages);
  message.classList.add(`message`);
  message.innerHTML += `${text}`;
  divMessages.scrollTo(0, divMessages.scrollHeight);
}

function sendMessage() {
  if (inputMessage.value == ``) return;
  context.messages.push(inputMessage.value);
  socket.emit(`sendMessageEvent`, inputMessage.value);
  inputMessage.value = ``;
}

socket.on(`sendMessageEvent`, (message) => {
  addMessage(message);
});
socket.on(`sendMessagesEvent`, (messages) => {
  for (const message of messages) {
    addMessage(message);
  }
});

const handlers = {
  buttonSend: (event) => {
    sendMessage();
  },
  /** @type {(event: KeyboardEvent) => void} */
  inputMessage: (event) => {
    if (event.code == `Enter`) {
      sendMessage();
    }
  },
};

function main() {
  buttonSend.addEventListener(`click`, handlers.buttonSend);
  inputMessage.addEventListener(`keydown`, handlers.inputMessage);
}

main();
