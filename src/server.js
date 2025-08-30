import http from "node:http";

import { jsonHandler } from "./middlewares/jsonHandler.js";
import { routeHandler } from "./middlewares/routeHandler.js";

// função para cuidar do req e ser, async pois depende da res do midllewear jsonHandler
async function listener(req, res) {
  await jsonHandler(req, res);
  routeHandler(req, res);
}

// criando o servidor sem precisar armazenar e iniciar em uma variavel
http.createServer(listener).listen(3333);
