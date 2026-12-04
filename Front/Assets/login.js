const loginForm = document.getElementById('login');
const CadastroForm = document.getElementById('Cadastro');
let dadosUser = JSON.parse(localStorage.getItem('dadosUser')) || [];
loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('senha').value; 
    let user = dadosUser.find(user => user.email === email && user.password === password);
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
    const nome = document.getElementById('nome').value; 
    const email = document.getElementById('emailCadastro').value;
    const password = document.getElementById('passwordCadastro').value;
    if(dadosUser.some(user => user.email === email)) {
        alert('Email já cadastrado!');
        return;
    }
    let user = { nome, email, password, role: 'user' };  
    if(dadosUser.length === 0) {
        user.role = 'admin'; 
    }
    dadosUser.push(user);
    localStorage.setItem('dadosUser', JSON.stringify(dadosUser));
    alert('Cadastro realizado com sucesso!');
})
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