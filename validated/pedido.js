function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR');
}

async function fetchOrders() {
    try {
        const response = await axios.get('http://localhost:3003/pedido');

        const tableBody = document.getElementById('tableBody');

        response.data.forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.idPedido}</td>
                <td>${order.nomeCliente}</td>
                <td>${formatDate(order.dataHora)}</td>
                <td>${order.statusPedido}</td>
                <td>
                    <button class='btn btn-sm btn-secondary'>Cancelar</button>
                    <button class='btn btn-sm btn-primary' onclick="window.location.href='detalhesEntrega.html?pedido=${order.idPedido}'">Realizar Entrega</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Erro ao buscar os pedidos:', error);
    }
}

fetchOrders();
