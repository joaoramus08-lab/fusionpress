let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function addCarrinho(nome, preco){
    carrinho.push({nome, preco});
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Adicionado ao carrinho");
}

function carregarCarrinho(){
    let lista = document.getElementById("lista");
    let total = 0;

    carrinho.forEach(p => {
        lista.innerHTML += `<p>${p.nome} - R$ ${p.preco}</p>`;
        total += p.preco;
    });

    document.getElementById("total").innerText = "Total: R$ " + total;

    let msg = "Olá, quero comprar:%0A";
    carrinho.forEach(p => {
        msg += `- ${p.nome}%0A`;
    });

    document.getElementById("finalizar").href =
        "https://wa.me/SEUNUMERO?text=" + msg;
}

if(document.getElementById("lista")){
    carregarCarrinho();
}