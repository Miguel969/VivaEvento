const listaEventos = document.querySelector('.lista-eventos');
const modalVer = document.getElementById('modal-ver');
const formComprar = document.getElementById('comprar');
const campoQuantidade = document.getElementById('quantidade');
let eventoAtualId = null;

if(user) {
    renderizarEventos();
}

campoQuantidade.addEventListener('input', atualizarTotal);

formComprar.addEventListener('submit', function(event) {
    event.preventDefault();
    const evento = lerDados('tickets').find(evento => evento.id === eventoAtualId);
    const quantidade = Number(campoQuantidade.value);
    if(!evento) {
        alert('Evento não encontrado!');
        return;
    }
    if(statusInscricao(evento) !== 'aberta') {
        alert('As inscrições deste evento não estão abertas!');
        return;
    }
    if(!Number.isInteger(quantidade) || quantidade < 1) {
        alert('Informe uma quantidade inteira maior que zero!');
        return;
    }
    if(quantidade > evento.ingressosDisponiveis) {
        alert('Quantidade maior que as vagas disponíveis (' + evento.ingressosDisponiveis + ')!');
        return;
    }

    const codigo = gerarCodigo();
    const compras = lerDados('listaTickets');
    compras.push({
        id: gerarId(),
        usuarioId: user.id,
        eventoId: evento.id,
        quantidade,
        dataCompra: new Date().toISOString(),
        codigo
    });
    salvarDados('listaTickets', compras);

    const eventos = lerDados('tickets');
    eventos.find(item => item.id === evento.id).ingressosDisponiveis -= quantidade;
    salvarDados('tickets', eventos);

    modalVer.hidePopover();
    renderizarEventos();
    alert('Compra confirmada! Seu código: ' + codigo);
})

function gerarCodigo()
{
    const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const usados = lerDados('listaTickets').map(compra => compra.codigo);
    let codigo;
    do {
        codigo = '';
        for(let i = 0; i < 8; i++) {
            codigo += caracteres[Math.floor(Math.random() * caracteres.length)];
        }
    } while(usados.includes(codigo));
    return codigo;
}

function renderizarEventos()
{
    listaEventos.innerHTML = '';
    const hoje = hojeISO();
    // Evento só aparece antes do início das inscrições se "mostrar antes" estiver marcado
    const visiveis = lerDados('tickets').filter(evento => evento.mostrarAntes || hoje >= evento.dataInicio);
    if(visiveis.length === 0) {
        listaEventos.appendChild(criarElemento('p', 'Nenhum evento disponível no momento.', 'vazio'));
    }
    visiveis.forEach(function(evento) {
        listaEventos.appendChild(criarCard(evento));
    });
}

function criarCard(evento)
{
    const card = document.createElement('article');
    card.className = 'card-evento';
    card.appendChild(criarElemento('h2', evento.titulo));

    const info = document.createElement('div');
    info.className = 'info-evento';
    info.appendChild(criarElemento('span', 'Data: ' + formatarData(evento.data)));
    info.appendChild(criarElemento('span', 'Local: ' + evento.local));
    info.appendChild(criarElemento('span', 'Preço: ' + formatarPreco(evento.preco)));
    info.appendChild(criarElemento('span', evento.ingressosDisponiveis > 0 ? 'Vagas disponíveis: ' + evento.ingressosDisponiveis : 'Esgotado'));
    info.appendChild(criarElemento('span', 'Inscrições ' + statusInscricao(evento)));
    card.appendChild(info);

    const acoes = document.createElement('div');
    acoes.className = 'acoes-evento';
    const botaoVer = criarElemento('button', 'Ver');
    botaoVer.type = 'button';
    botaoVer.addEventListener('click', function() {
        abrirEvento(evento.id);
    });
    acoes.appendChild(botaoVer);
    card.appendChild(acoes);
    return card;
}

function abrirEvento(id)
{
    const evento = lerDados('tickets').find(evento => evento.id === id);
    if(!evento) {
        return;
    }
    eventoAtualId = id;
    document.getElementById('ver-titulo').textContent = evento.titulo;
    document.getElementById('ver-descricao').textContent = evento.descricao;

    const dados = document.getElementById('ver-dados');
    dados.innerHTML = '';
    [
        ['Local', evento.local],
        ['Data', formatarData(evento.data)],
        ['Preço', formatarPreco(evento.preco)],
        ['Vagas disponíveis', evento.ingressosDisponiveis],
        ['Inscrições', formatarData(evento.dataInicio) + ' a ' + formatarData(evento.dataFim)]
    ].forEach(function(linha) {
        dados.appendChild(criarElemento('dt', linha[0]));
        dados.appendChild(criarElemento('dd', linha[1]));
    });

    formComprar.reset();
    atualizarTotal();
    modalVer.showPopover();
}

function atualizarTotal()
{
    const evento = lerDados('tickets').find(evento => evento.id === eventoAtualId);
    const quantidade = Number(campoQuantidade.value);
    const total = evento && Number.isInteger(quantidade) && quantidade > 0 ? evento.preco * quantidade : 0;
    document.getElementById('total-compra').textContent = 'Total: ' + formatarPreco(total);
}
