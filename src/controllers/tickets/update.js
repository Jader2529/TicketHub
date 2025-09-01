export function update({ req, res, database }) {
  const { id } = req.params;
  const { description } = req.body;

  return res.end();
}
