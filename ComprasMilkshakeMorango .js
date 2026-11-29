
// QUANTIDADE
let quantidade = 1;

const textoQuantidade = document.getElementById("quantidade");
const diminuir = document.getElementById("diminuir");
const aumentar = document.getElementById("aumentar");

// DIMINUIR QUANTIDADE
diminuir.addEventListener("click", function () {
    if (quantidade > 1) {
        quantidade--;
        textoQuantidade.textContent = quantidade;
    }
});

// AUMENTAR QUANTIDADE
aumentar.addEventListener("click", function () {
    if (quantidade < 3) {
        quantidade++;
        textoQuantidade.textContent = quantidade;
    }
});


// SELEÇÃO DOS INGREDIENTES
const botoesSabores = document.querySelectorAll(".botaoSabor");

botoesSabores.forEach(function (botao) {

    botao.addEventListener("click", function () {

        botao.classList.toggle("selecionado");

    });

});


// BOTÃO COMPRAR
const comprar = document.getElementById("comprar");

comprar.addEventListener("click", function () {

    alert("Você comprou seu pedido.");

});
