const http = require('http');

const server = http.createServer((req, res) => {
  res.write('Hallo aus der Cloud 🚀');
  res.end();
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});

