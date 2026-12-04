const header = document.querySelector("header")
const user = JSON.parse(localStorage.getItem("user")) || {nome:'Miguel', role:'admin'}

if(header){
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
        ${user.nome} ${user.role == 'admin'? '- Admin':''}
        <button>Sair</button>
      </div>`
}
