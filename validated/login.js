document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('emailLogin').value;
    const senha = document.getElementById('senhaLogin').value;

    axios.post('http://localhost:3003/login', {
        email: email,
        senha: senha
    })
    .then(response => {

        if (response.data.success === true) {
            document.getElementById('message').innerText = "Login realizado com sucesso!";
            document.getElementById('message').style.color = "green";
            
            window.location.href = '../Views/sistema.html';
        } else {
            document.getElementById('message').innerText = response.data.message || "Usuário ou senha incorretos.";
            document.getElementById('message').style.color = "red";
        }
    })
    .catch(error => {
        console.error("Erro ao fazer a requisição:", error);

        if (error.response) {
            document.getElementById('message').innerText = error.response.data.message || "Erro ao conectar com o servidor.";
        } else if (error.request) {
            document.getElementById('message').innerText = "Erro ao conectar com o servidor.";
        } else {
            document.getElementById('message').innerText = "Erro desconhecido.";
        }
        
        document.getElementById('message').style.color = "red";
    });
});
