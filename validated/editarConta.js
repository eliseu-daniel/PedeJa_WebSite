document.addEventListener("DOMContentLoaded", function() {
        function carregarDadosConta() {
            axios.get('http://localhost:3003/dadosConta/id')
                .then(response => {
                    const dadosConta = response.data;
                    document.getElementById("email").value = dadosConta.emailCliente || '';
                    document.getElementById("telefone").value = dadosConta.foneCliente || '';
                    document.getElementById("senha").value = dadosConta.senhaCliente || '';
                    document.getElementById("confirmar_senha").value = dadosConta.senhaCliente || '';
                })
                .catch(error => {
                    console.error('Erro ao carregar dados da conta:', error);
                    alert('Erro ao carregar os dados da conta.');
                });
        }

        // Chama a função para carregar os dados da conta do usuário
        carregarDadosConta();
    });
