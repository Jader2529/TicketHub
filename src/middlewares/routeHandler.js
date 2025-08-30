// middlewares para lidar com as rotas
import { routes } from "../routes/index.js";

export function routeHandler(req, res) {
  // percorremos o array das rotas e verificamos se o methodo e caminho são os mesmos na lista
  const route = routes.find((route) => {
    return route.method === req.method && route.path === req.url;
  });
  if (route) {
    return route.controller({ req, res });
  }
  return res.writeHead(404).end();
}
