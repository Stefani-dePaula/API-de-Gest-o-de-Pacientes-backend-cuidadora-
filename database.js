const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.db');

db.serialize(() => {
  // tabelas
  db.run(`
    CREATE TABLE IF NOT EXISTS pacientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      idade INTEGER,
      condicao TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS atendimentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      paciente_id INTEGER,
      data TEXT,
      observacoes TEXT
    )
  `);
});

// Dados iniciais
db.get("SELECT COUNT(*) as count FROM pacientes", (err, row) => {
  if (row.count === 0) {
    console.log("Inserindo dados iniciais...");

   db.run(`INSERT INTO pacientes (nome, idade, condicao) VALUES 
  ('Dona Maria', 78, 'Hipertensão'),
  ('João Silva', 80, 'Diabetes'),
  ('Ana Souza', 75, 'Alzheimer'),
  ('Carlos Pereira', 82, 'Parkinson'),
  ('Lucia Fernandes', 70, 'Artrite'),
  ('Marcos Lima', 77, 'Insuficiência cardíaca'),
  ('Beatriz Souza', 83, 'Demência'),
  ('Pedro Alves', 79, 'AVC'),
  ('Helena Costa', 74, 'Osteoporose')
`);

   db.run(`INSERT INTO atendimentos (paciente_id, data, observacoes) VALUES 
  (1, '2026-04-08', 'Paciente está bem'),
  (1, '2026-04-07', 'Pressão controlada'),

  (2, '2026-04-08', 'Paciente com tontura'),
  (2, '2026-04-06', 'Glicemia elevada'),

  (3, '2026-04-08', 'Paciente confusa, necessário acompanhamento'),
  (3, '2026-04-05', 'Esqueceu medicação'),

  (4, '2026-04-08', 'Tremores leves'),
  (4, '2026-04-06', 'Dificuldade de locomoção'),

  (5, '2026-04-08', 'Relatou dores nas articulações'),

  (6, '2026-04-08', 'Cansaço ao caminhar'),

  (7, '2026-04-08', 'Paciente desorientada'),

  (8, '2026-04-08', 'Recuperação pós AVC estável'),

  (9, '2026-04-08', 'Queixa de dores na coluna')
`);
  }
});

module.exports = db;