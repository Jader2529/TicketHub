//arquivo para armazenar as funções das mensagens enviadas
import { randomUUID } from "node:crypto";

export function create({ req, res }) {
  const { equipment, description, user_name } = req.body;
  const ticket = {
    id: randomUUID(),
    user_name,
    equipment,
    description,
    created_at: new Date(),
    updated_at: new Date(),
    status: "open",
  };
  return res.writeHead(201).end(JSON.stringify(ticket));
}
