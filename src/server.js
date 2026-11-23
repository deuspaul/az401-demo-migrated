// PLACEHOLDER SAMPLE — not the final course app
const http = require('node:http');
const { handler } = require('./app');
const port = Number(process.env.PORT) || 3000;
http.createServer(handler).listen(port, () => console.log(`az401-demo (PLACEHOLDER SAMPLE) listening on ${port}`));
