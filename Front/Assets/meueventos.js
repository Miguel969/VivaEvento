const listaEventos = document.querySelector('.lista-eventos');

if(user) {
    renderizarIngressos();
}

function renderizarIngressos()
{
    listaEventos.innerHTML = '';
    const eventos = lerDados('tickets');
    // Cada usuário vê somente os próprios ingressos
    const compras = lerDados('listaTickets').filter(compra => compra.usuarioId === user.id);
    if(compras.length === 0) {
        listaEventos.appendChild(criarElemento('p', 'Você ainda não comprou ingressos.', 'vazio'));
        return;
    }

    // Agrupa as compras por evento
    const eventosComprados = [];
    compras.forEach(function(compra) {
        if(!eventosComprados.includes(compra.eventoId)) {
            eventosComprados.push(compra.eventoId);
        }
    });

    eventosComprados.forEach(function(eventoId) {
        const evento = eventos.find(evento => evento.id === eventoId);
        const card = document.createElement('article');
        card.className = 'card-evento';
        card.appendChild(criarElemento('h2', evento ? evento.titulo : 'Evento indisponível'));

        if(evento) {
            const info = document.createElement('div');
            info.className = 'info-evento';
            info.appendChild(criarElemento('span', 'Data: ' + formatarData(evento.data)));
            info.appendChild(criarElemento('span', 'Local: ' + evento.local));
            card.appendChild(info);
        }

        const codigos = document.createElement('div');
        codigos.className = 'codigos';
        compras.filter(compra => compra.eventoId === eventoId).forEach(function(compra) {
            codigos.appendChild(criarElemento('span', compra.codigo + ' - ' + compra.quantidade + (compra.quantidade == 1 ? ' ingresso' : ' ingressos')));
        });
        card.appendChild(codigos);
        listaEventos.appendChild(card);
    });
}
