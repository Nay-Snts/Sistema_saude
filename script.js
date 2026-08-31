const API = 'http://127.0.0.1:3000';

async function cadastrarPaciente() {

    const resposta = await fetch(`${API}/pacientes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome: document.getElementById('nomePaciente').value,
            idade: document.getElementById('idadePaciente').value,
            telefone: document.getElementById('telefonePaciente').value,
            endereco: document.getElementById('enderecoPaciente').value,
            historico: document.getElementById('historicoPaciente').value
        })
    });

    const dados = await resposta.json();

    alert(dados.mensagem);

}
async function cadastrarMedico() {

    const resposta = await fetch(`${API}/medicos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome: document.getElementById('nomeMedico').value,
            especialidade: document.getElementById('especialidadeMedico').value,
            telefone: document.getElementById('telefoneMedico').value
        })
    });

    const dados = await resposta.json();

    alert(dados.mensagem);

}
async function agendarConsulta() {

    const resposta = await fetch(`${API}/consultas`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            paciente_id: document.getElementById('pacienteConsulta').value,
            medico_id: document.getElementById('medicoConsulta').value,
            data_consulta: document.getElementById('dataConsulta').value,
            horario: document.getElementById('horarioConsulta').value,
            observacoes: document.getElementById('observacoesConsulta').value
        })
    });

    const dados = await resposta.json();

    alert(dados.mensagem);

}

async function listarRelatorios() {
    const resposta = await fetch(`${API}/relatorios/consultas`);

    const relatorios = await resposta.json();

    const lista = document.getElementById('listaRelatorios');

    lista.innerHTML = '';

    relatorios.forEach(relatorio => {

        lista.innerHTML += `
            <li>
                Especialidade: ${relatorio.especialidade}<br>
                Total de Consultas: ${relatorio.total_consultas}
            </li>
        `;

    });

}