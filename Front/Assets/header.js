const header = document.querySelector("header")
const user = JSON.parse(localStorage.getItem("user"))

// Sem sessão válida (ou sessão antiga sem id) volta para o login
if(!user || !user.id){
    localStorage.removeItem("user")
    window.location.href = "/Front/Paginas/login.html"
}

if(header && user){
    header.innerHTML = ''
    header.innerHTML += ` <div class="logo">
            <h2>VivaEventos</h2>

      </div>
      <div class="Linkpag">
        <a href="/Front/Paginas/eventos.html">Eventos</a>
         <a href="/Front/Paginas/meueventos.html">Meus eventos</a>
         ${user.role == 'admin'? '<a href="/Front/Paginas/index.html">Criar eventos</a>':''}
      </div>
      <div class="perfil">
        ${escaparHtml(user.nome)} ${user.role == 'admin'? '- Admin':''}
        <button type="button">Sair</button>
      </div>`

    header.querySelector(".perfil button").addEventListener("click", sair)
}

function sair(){
    localStorage.removeItem("user")
    window.location.href = "/Front/Paginas/login.html"
}

// Funções compartilhadas pelas páginas (header.js é carregado antes de cada js de página)
function lerDados(chave){
    return JSON.parse(localStorage.getItem(chave)) || []
}

function salvarDados(chave, dados){
    localStorage.setItem(chave, JSON.stringify(dados))
}

function gerarId(){
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

function escaparHtml(texto){
    const div = document.createElement("div")
    div.textContent = texto
    return div.innerHTML
}

function criarElemento(tag, texto, classe){
    const elemento = document.createElement(tag)
    elemento.textContent = texto
    if(classe) elemento.className = classe
    return elemento
}

// Data de hoje no formato AAAA-MM-DD (mesmo formato do input type="date")
function hojeISO(){
    const hoje = new Date()
    const mes = String(hoje.getMonth() + 1).padStart(2, '0')
    const dia = String(hoje.getDate()).padStart(2, '0')
    return `${hoje.getFullYear()}-${mes}-${dia}`
}

function formatarData(dataISO){
    const partes = dataISO.split('-')
    return `${partes[2]}/${partes[1]}/${partes[0]}`
}

function formatarPreco(preco){
    return 'R$ ' + Number(preco).toFixed(2).replace('.', ',')
}

// Retorna "em breve", "aberta" ou "encerrada" conforme o período de inscrições
function statusInscricao(evento){
    const hoje = hojeISO()
    if(hoje < evento.dataInicio) return 'em breve'
    if(hoje > evento.dataFim) return 'encerrada'
    return 'aberta'
}
