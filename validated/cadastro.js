document.getElementById('cadForm').addEventListener('submit',async function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const fone = document.getElementById('fone').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    const response = await axios.post('http://localhost:3003/cliente', {
        nome: nome,
        fone: fone,
        email: email,
        senha: senha
    })
    .then(response => {
        console.log("Resposta da API:", response.data)
        if (response.data.success) {
            document.getElementById('message').innerText = "Cadastro realizado com sucesso!";
            document.getElementById('message').style.color = "green";
            
            window.location.href = '../Views/index.html';
        } else {
            document.getElementById('message').innerText = response.data.message || "Usuário não cadastrado.";
            document.getElementById('message').style.color = "red";
        }
    })
    .catch(error => {
        console.error("Erro ao fazer a requisição:", error);
        document.getElementById('message').innerText = "Erro ao conectar com o servidor.";
        document.getElementById('message').style.color = "red";
    });
});