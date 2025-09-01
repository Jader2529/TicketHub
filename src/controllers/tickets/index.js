export function index({ req, res, database }) {
  const { status } = req.query;
  const filters = status ? { status } : null;

  const tickets = database.select("tickets", filters); // pega todos os tickets
  return res.end(JSON.stringify(tickets)); // envia como resposta JSON
}
