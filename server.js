const express = require('express');
const db = require('./database');

const app = express();
app.use(express.json());

//Teste API
app.get('/', (req, res) => {
    res.send('API de Gestão de Pacientes');
});

//Criar Paciente
app.post('/pacientes', (req, res) => {
    const { nome, idade, condicao } = req.body;

    db.run(
        'INSERT INTO pacientes (nome, idade, condicao) VALUES (?, ?, ?)',
        [nome, idade, condicao],
        function (err) {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({ id: this.lastID });
        }
    );

});

//Listar pacientes
app.get('/pacientes', (req, res) => {
    db.all('SELECT * FROM pacientes', [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

//Criar atendimento
app.post('/atendimentos', (req, res) => {
    const { paciente_id, data, observacoes } = req.body;

    db.run(
        'INSERT INTO atendimentos (paciente_id, data, observacoes) VALUES (?, ?, ?)',
        [paciente_id, data, observacoes],
        function (err) {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({ id: this.lastID });
        }
    );
});

// Listar todos os atendimentos (com nome do paciente)
app.get('/atendimentos', (req, res) => {
    db.all(`
        SELECT 
            atendimentos.id,
            pacientes.nome AS paciente,
            atendimentos.data,
            atendimentos.observacoes
        FROM atendimentos
        JOIN pacientes 
        ON atendimentos.paciente_id = pacientes.id
    `, [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

//Buscar histórico de um paciente
app.get('/pacientes/:id/atendimentos', (req, res) => {
    const { id } = req.params;

    db.all(`
        SELECT 
            atendimentos.id,
            pacientes.nome AS paciente,
            atendimentos.data,
            atendimentos.observacoes
        FROM atendimentos
        JOIN pacientes 
        ON atendimentos.paciente_id = pacientes.id
        WHERE pacientes.id = ?
    `, [id], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log('servidor rodando em http://localhost:3000')
    });