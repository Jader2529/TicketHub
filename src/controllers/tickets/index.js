export function index({ req, res, database }) {
  const tickets = database.select("tickets"); // pega todos os tickets
  return res.end(JSON.stringify(tickets)); // envia como resposta JSON
}
