import fs from "node:fs/promises"; // Importa o módulo para ler e escrever arquivos usando Promises

// Define o caminho do arquivo que vai guardar os dados (nosso "banco de dados" em JSON)
const DATABASE_PATH = new URL("db.json", import.meta.url);

export class Database {
  #database = {}; // Cria um objeto privado para guardar os dados dentro da classe

  constructor() {
    // Quando a classe é criada, tenta ler o arquivo db.json
    fs.readFile(DATABASE_PATH, "utf8")
      .then((data) => {
        // Se conseguir ler, transforma o conteúdo do arquivo em objeto JS
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        // Se o arquivo não existir ou der erro, cria ele vazio
        this.#persist();
      });
  }

  // Função privada para salvar os dados no arquivo db.json
  #persist() {
    fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database));
  }
  insert(table, data) {
    // Verifica se a "tabela" já existe no banco e é um array
    if (Array.isArray(this.#database[table])) {
      // Se existir, adiciona o novo dado no final da tabela
      this.#database[table].push(data);
    } else {
      // Se não existir, cria a tabela e coloca o dado dentro
      this.#database[table] = [data];
    }
    // Salva as alterações no arquivo do banco de dados
    this.#persist();
  }

  select(table, filters) {
    // Pega os dados da tabela
    // Se a tabela não existir, retorna um array vazio
    let data = this.#database[table] ?? [];

    if (filters) {
      data = data.filter((row) => {
        return Object.entries(filters).some(([key, value]) => {
          return row[key].toLowerCase().includes(value.toLowerCase());
        });
      });
    }

    // Retorna os dados
    return data;
  }
  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = {
        ...this.#database[table][rowIndex],
        ...data,
      };
      this.#persist();
    }
  }
  delete(table, id) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
      this.#persist;
    }
    this.#persist();
  }
}
