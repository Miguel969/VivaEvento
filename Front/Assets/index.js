const modalCriar = document.getElementById('modal-criar-evento');
const formCriar = document.getElementById('CriarEvento');
const areaCriar = document.querySelector('.criar-evento');
const listaEventos = document.querySelector('.lista-eventos');

// Somente o admin cria eventos
if(user && user.role !== 'admin') {
    window.location.href = 'eventos.html';
} else if(user) {
    ['data-inicio', 'data-fim', 'data-evento'].forEach(function(id) {
        document.getElementById(id).min = hojeISO();
    });
    renderizarEventos();
}

formCriar.addEventListener('submit', function(event) {
    event.preventDefault();
    const titulo = document.getElementById('nome-evento').value.trim();
    const local = document.getElementById('local-evento').value.trim();
    const descricao = document.getElementById('descricao-evento').value.trim();
    const limite = Number(document.getElementById('limite-vagas').value);
    const dataInicio = document.getElementById('data-inicio').value;
    const dataFim = document.getElementById('data-fim').value;
    const dataEvento = document.getElementById('data-evento').value;
    const preco = Number(document.getElementById('preco').value);
    const mostrarAntes = document.getElementById('mostrar-antes').checked;
    const hoje = hojeISO();

    if(!titulo || !local || !descricao || !dataInicio || !dataFim || !dataEvento) {
        alert('Preencha todos os campos!');
        return;
    }
    if(!Number.isInteger(limite) || limite < 1) {
        alert('O limite de vagas deve ser um número inteiro maior que zero!');
        return;
    }
    if(isNaN(preco) || preco < 1) {
        alert('O preço do ingresso deve ser no mínimo 1!');
        return;
    }
    if(dataInicio < hoje) {
        alert('O início das inscrições não pode ser antes de hoje!');
        return;
    }
    if(dataFim <= dataInicio) {
        alert('O fim das inscrições deve ser depois do início!');
        return;
    }
    if(dataEvento < hoje) {
        alert('A data do evento não pode ser antes de hoje!');
        return;
    }

    const eventos = lerDados('tickets');
    eventos.push({
        id: gerarId(),
        criadorId: user.id,
        titulo,
        descricao,
        local,
        data: dataEvento,
        dataInicio,
        dataFim,
        preco,
        totalIngressos: limite,
        ingressosDisponiveis: limite,
        mostrarAntes
    });
    salvarDados('tickets', eventos);

    formCriar.reset();
    modalCriar.hidePopover();
    renderizarEventos();
    alert('Evento criado com sucesso!');
})

function renderizarEventos()
{
    listaEventos.querySelectorAll('.card-evento, .vazio').forEach(function(item) {
        item.remove();
    });
    const meusEventos = lerDados('tickets').filter(evento => evento.criadorId === user.id);
    if(meusEventos.length === 0) {
        listaEventos.insertBefore(criarElemento('p', 'Você ainda não criou eventos.', 'vazio'), areaCriar);
    }
    meusEventos.forEach(function(evento) {
        listaEventos.insertBefore(criarCard(evento), areaCriar);
    });
}

function criarCard(evento)
{
    const card = document.createElement('article');
    card.className = 'card-evento';
    card.appendChild(criarElemento('h2', evento.titulo));

    const info = document.createElement('div');
    info.className = 'info-evento';
    info.appendChild(criarElemento('span', 'Status: Inscrições ' + statusInscricao(evento)));
    info.appendChild(criarElemento('span', 'Limite: ' + evento.totalIngressos));
    info.appendChild(criarElemento('span', 'Vagas ocupadas: ' + (evento.totalIngressos - evento.ingressosDisponiveis)));
    card.appendChild(info);

    const acoes = document.createElement('div');
    acoes.className = 'acoes-evento';
    const botaoVer = criarElemento('button', 'Ver');
    const botaoEditar = criarElemento('button', 'Editar');
    const botaoExcluir = criarElemento('button', 'Excluir');
    [botaoVer, botaoEditar, botaoExcluir].forEach(function(botao) {
        botao.type = 'button';
        acoes.appendChild(botao);
    });
    botaoVer.addEventListener('click', function() {
        alert(evento.titulo + '\n' + evento.descricao + '\nLocal: ' + evento.local + '\nData: ' + formatarData(evento.data) + '\nPreço: ' + formatarPreco(evento.preco));
    });
    botaoEditar.addEventListener('click', function() {
        alert('Função de editar ainda não está disponível.');
    });
    botaoExcluir.addEventListener('click', function() {
        alert('Função de excluir ainda não está disponível.');
    });
    card.appendChild(acoes);
    return card;
}
