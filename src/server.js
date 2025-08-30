import http from "node:http";

import { jsonHandler } from "./middlewares/jsonHandler.js";

// função para cuidar do req e ser, async pois depende da res do midllewear
async function listener(req, res) {
  await jsonHandler(req, res);
}

// criando o servidor sem precisar armazenar e iniciar em uma cosnt
http.createServer(listener).listen(3333);
