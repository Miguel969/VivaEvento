const loginForm = document.getElementById('login');
const CadastroForm = document.getElementById('Cadastro');
let dadosUser = JSON.parse(localStorage.getItem('dadosUser')) || [];

// Usuários cadastrados antes do id existir recebem um id único
dadosUser.forEach(function(usuario) {
    if(!usuario.id) {
        usuario.id = gerarId();
    }
});
localStorage.setItem('dadosUser', JSON.stringify(dadosUser));

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('senha').value;
    if(!email || !password) {
        alert('Preencha email e senha!');
        return;
    }
    let user = dadosUser.find(user => user.email.toLowerCase() === email && user.password === password);
    if(user) {
        alert('Login bem-sucedido!');
        localStorage.setItem('user', JSON.stringify(user));
        window.location.href = 'eventos.html';
    } else {
        alert('Email ou senha incorretos!');
    }
})
CadastroForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('emailCadastro').value.trim().toLowerCase();
    const password = document.getElementById('passwordCadastro').value;
    if(!nome || !email || !password) {
        alert('Preencha todos os campos!');
        return;
    }
    if(dadosUser.some(user => user.email.toLowerCase() === email)) {
        alert('Email já cadastrado!');
        return;
    }
    let user = { id: gerarId(), nome, email, password, role: 'user' };
    if(dadosUser.length === 0) {
        user.role = 'admin';
    }
    dadosUser.push(user);
    localStorage.setItem('dadosUser', JSON.stringify(dadosUser));
    alert('Cadastro realizado com sucesso!');
    CadastroForm.reset();
    trocarTelas();
})
function gerarId()
{
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function trocarTelas()
{
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'flex';
        CadastroForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        CadastroForm.style.display = 'flex';
    }
}
