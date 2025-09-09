const WebSocket = require("ws");
const PORT = process.env.PORT || 8080;

const server = new WebSocket.Server({ port: PORT });

let clients = [];

server.on("connection", socket => {
  clients.push(socket);

  socket.on("message", message => {
    clients.forEach(client => {
      if (client !== socket && client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  socket.on("close", () => {
    clients = clients.filter(c => c !== socket);
  });
});

console.log(`Signaling server running on port ${PORT}`);
