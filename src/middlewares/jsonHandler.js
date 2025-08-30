// lida com as informaçoes que chegam pelo body
export async function jsonHandler(req, res) {
  const buffers = [];

  // passamos por toda req e pegamos todas as chunks para armazenar no buffers
  for await (const chunck of req) {
    buffers.push(chunck);
  }

  //
  try {
    // criamos uma propriedade personalizada, para armezenar somente informaçoes que queremos
    req.body = JSON.parse(Buffer.concat(buffers).toString());
  } catch (error) {
    req.body = null;
  }
  // informamos que o conteudo que vai chegar é para ser tratado como json
  res.setHeader("Content-Type", "application/json");
}
