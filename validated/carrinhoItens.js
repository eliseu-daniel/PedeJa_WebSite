function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const cartContainer = document.getElementById('cart-container');
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
        document.getElementById('total').textContent = 'Total: R$ 0.00';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('card', 'mb-3');

        const itemBody = document.createElement('div');
        itemBody.classList.add('card-body');

        const itemName = document.createElement('h5');
        itemName.textContent = item.nomeProduto;

        const itemPrice = document.createElement('p');
        const preco = parseFloat(item.precoProduto).toFixed(2);
        itemPrice.textContent = `Preço: R$ ${preco}`;

        const quantityControls = document.createElement('div');
        quantityControls.classList.add('quantity-controls');

        const decreaseButton = document.createElement('button');
        decreaseButton.classList.add('btn', 'btn-sm', 'btn-outline-secondary');
        decreaseButton.textContent = '-';
        decreaseButton.addEventListener('click', () => updateQuantity(item.idItem, -1));

        const quantityInput = document.createElement('input');
        quantityInput.classList.add('quantity');
        quantityInput.value = item.quantidade;
        quantityInput.setAttribute('readonly', true);

        const increaseButton = document.createElement('button');
        increaseButton.classList.add('btn', 'btn-sm', 'btn-outline-secondary');
        increaseButton.textContent = '+';
        increaseButton.addEventListener('click', () => updateQuantity(item.idItem, 1));

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('btn', 'btn-sm', 'btn-danger');
        deleteButton.textContent = 'Excluir';
        deleteButton.addEventListener('click', () => removeItem(item.idItem));

        const productImage = document.createElement('img');
        if (item.imagemProduto) {
            productImage.src = `data:image/jpeg;base64,${item.imagemProduto}`;
            productImage.alt = item.nomeProduto;
            productImage.classList.add('product-image');
        }

        quantityControls.appendChild(decreaseButton);
        quantityControls.appendChild(quantityInput);
        quantityControls.appendChild(increaseButton);

        itemBody.appendChild(productImage);
        itemBody.appendChild(itemName);
        itemBody.appendChild(itemPrice);
        itemBody.appendChild(quantityControls);
        itemBody.appendChild(deleteButton);

        itemDiv.appendChild(itemBody);
        cartContainer.appendChild(itemDiv);

        total += preco * item.quantidade;
    });

    document.getElementById('total').textContent = `Total: R$ ${total.toFixed(2)}`;
    document.getElementById('total-input').value = total.toFixed(2);
}

function updateQuantity(itemId, delta) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.idItem === itemId);
    if (item) {
        item.quantidade += delta;
        if (item.quantidade <= 0) {
            item.quantidade = 1;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    }
}

function removeItem(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(i => i.idItem !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

renderCart();
