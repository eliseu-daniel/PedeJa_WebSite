async function fetchCardapio() {
    try {
        const response = await axios.get('http://localhost:3003/item');
        const cardapioItems = response.data;

        const container = document.getElementById('cardapio-container');
        container.innerHTML = '';

        cardapioItems.forEach(item => {
            const colDiv = document.createElement('div');
            colDiv.classList.add('col');

            const cardDiv = document.createElement('div');
            cardDiv.classList.add('card', 'shadow-sm');

            const cardBody = document.createElement('div');
            cardBody.classList.add('card-body');

            const itemImage = document.createElement('img');
            const base64Image = `data:image/png;base64,${item.imagemProduto}`;
            itemImage.src = base64Image;
            itemImage.alt = item.imagemProduto;
            itemImage.style.width = '100px';
            itemImage.style.height = '100px';

            const itemName = document.createElement('p');
            itemName.textContent = item.nomeProduto;

            const priceContainer = document.createElement('div');
            priceContainer.classList.add('d-flex', 'justify-content-between', 'align-items-center');

            const addButton = document.createElement('button');
            addButton.classList.add('btn', 'btn-sm', 'btn-outline-secondary');
            addButton.textContent = 'Colocar no carrinho';

            const price = document.createElement('small');
            const preco = parseFloat(item.precoProduto);

            if (!isNaN(preco)) {
                price.textContent = `R$ ${preco.toFixed(2)}`;
            } else {
                price.textContent = 'Preço indisponível';
            }

            addButton.addEventListener('click', () => {
                addToCart(item);
            });

            priceContainer.appendChild(addButton);
            priceContainer.appendChild(price);
            
            cardBody.appendChild(itemImage);
            cardBody.appendChild(itemName);
            cardBody.appendChild(priceContainer);
            
            cardDiv.appendChild(cardBody);
            colDiv.appendChild(cardDiv);

            container.appendChild(colDiv);
        });
    } catch (error) {
        console.error("Erro ao buscar dados do cardápio:", error);
    }
}

function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];  

    const existingItem = cart.find(cartItem => cartItem.idItem === item.idItem);
    if (existingItem) {
        existingItem.quantidade += 1;
    } else {
        cart.push({...item, quantidade: 1});
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    alert('Item adicionado ao carrinho!');
}

fetchCardapio();
