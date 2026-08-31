const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'sistema_saude',
    port: 3306
});

conexao.connect((erro) => {

    if (erro) {

        console.log('Erro ao conectar no banco');

        console.log(erro);

    } else {

        console.log('Banco conectado!');

    }

});

module.exports = conexao;