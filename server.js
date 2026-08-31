const express = require('express');
const cors = require('cors');
const conexao = require('./database');

const app = express();

app.use(cors());
app.use(express.json());

/*
=====================================
PACIENTES
=====================================
*/

app.get('/pacientes', (req, res) => {

    conexao.query(
        'SELECT * FROM pacientes ORDER BY id DESC',
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);

        }
    );
    });

app.post('/pacientes', (req, res) => {

    const {
        nome,
        idade,
        telefone,
        endereco,
        historico
    } = req.body;

    const sql = `
        INSERT INTO pacientes
        (nome, idade, telefone, endereco, historico)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, idade, telefone, endereco, historico],
        (erro) => {
             if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Paciente cadastrado com sucesso'
            });

        }
    );

});

/*
=====================================
MEDICOS
=====================================
*/

app.get('/medicos', (req, res) => {

    conexao.query(
        'SELECT * FROM medicos ORDER BY id DESC',
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);

        }
    );

});

app.post('/medicos', (req, res) => {

    const {
         nome,
        especialidade,
        telefone
    } = req.body;

    const sql = `
        INSERT INTO medicos
        (nome, especialidade, telefone)
        VALUES (?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, especialidade, telefone],
        (erro) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Médico cadastrado com sucesso'
            });

        }
    );

});

/*
=====================================
CONSULTAS
=====================================
*/

app.get('/consultas', (req, res) => {

    const sql = `
        SELECT
            consultas.id,
            pacientes.nome AS paciente,
            medicos.nome AS medico,
            medicos.especialidade,
            consultas.data_consulta,
            consultas.horario,
            consultas.observacoes
        FROM consultas
        INNER JOIN pacientes
            ON consultas.paciente_id = pacientes.id
        INNER JOIN medicos
            ON consultas.medico_id = medicos.id
        ORDER BY consultas.data_consulta DESC
    `;
    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);

    });

});

app.post('/consultas', (req, res) => {

    const {
        paciente_id,
        medico_id,
        data_consulta,
        horario,
        observacoes
    } = req.body;

    const sql = `
        INSERT INTO consultas
        (paciente_id, medico_id, data_consulta, horario, observacoes)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [
            paciente_id,
            medico_id,
            data_consulta,
            horario,
            observacoes
        ],
        (erro) => {

            if (erro) {

                console.log(erro);

                return res.status(500).json({
                    erro: 'Erro ao agendar consulta'
                });

            }

            res.json({
                mensagem: 'Consulta agendada com sucesso'
            });

        }
    );

});
/*
=====================================
RELATORIOS
=====================================
*/

app.get('/relatorios/consultas', (req, res) => {

    const sql = `
        SELECT
            medicos.especialidade,
            COUNT(consultas.id) AS total_consultas
        FROM consultas
        INNER JOIN medicos
            ON consultas.medico_id = medicos.id
        GROUP BY medicos.especialidade
    `;

    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }
 res.json(resultado);

    });

});

/*
=====================================
SERVIDOR
=====================================
*/

app.listen(3000, () => {

    console.log('Servidor rodando na porta 3000');

});