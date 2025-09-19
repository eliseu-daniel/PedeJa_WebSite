document.getElementById('form-produto').addEventListener('submit', async function(event) {
    event.preventDefault();

    const form = document.getElementById('form-produto');
    const formData = new FormData(form);

    try {
        const response = await axios.post("http://localhost:3003/produto", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        
        console.log("Produto cadastrado com sucesso:", response.data);
        alert("Produto cadastrado com sucesso!");
        form.reset();
        
    } catch (error) {
        console.error("Erro ao cadastrar produto:", error.response ? error.response.data : error.message);
        alert("Erro ao cadastrar produto.");
    }
});
