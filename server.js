import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createServer } from "node:http";

import express from "express";
import { Server } from "socket.io";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static(join(`.`, `public`)));

const context = {
  messages: [],
};

io.on(`connection`, (socket) => {
  console.log(`${socket.id} connected;`);
  socket.emit(`sendMessagesEvent`, context.messages);

  socket.on(`sendMessageEvent`, (message) => {
    console.log(`${socket.id}: "${message}";`);
    context.messages.push(message);

    io.emit(`sendMessageEvent`, message);
  });
  socket.on(`disconnect`, () => {
    console.log(`${socket.id} disconnected;`);
  });
});

const listener = server.listen(3000, () => {
  console.log(`Server running on port ${listener.address().port}.`);
});
