
let paginaAtual = 0;

const faixa = document.querySelector(".faixaBanners");
const paginas = document.querySelectorAll(".paginaBanner");

const btnAnterior = document.getElementById("btnAnterior");
const btnProximo = document.getElementById("btnProximo");

const indicadores = document.getElementById("indicadoresBanner");

const totalPaginas = paginas.length;


// CRIAR INDICADORES

for (let i = 0; i < totalPaginas; i++) {

    const indicador = document.createElement("span");

    indicador.addEventListener("click", () => {
        paginaAtual = i;
        atualizarCarrossel();
    });

    indicadores.appendChild(indicador);
}


// ATUALIZAR CARROSSEL

function atualizarCarrossel() {

    faixa.style.transform = `translateX(-${paginaAtual * 100}%)`;

    // ATUALIZAR SETAS

    btnAnterior.disabled = paginaAtual === 0;

    btnProximo.disabled = paginaAtual === totalPaginas - 1;

    // ATUALIZAR INDICADORES

    const todosIndicadores = indicadores.querySelectorAll("span");

    todosIndicadores.forEach((indicador, index) => {

        indicador.classList.toggle(
            "ativo",
            index === paginaAtual
        );

    });
}


// BOTÃO ANTERIOR

btnAnterior.addEventListener("click", () => {

    if (paginaAtual > 0) {

        paginaAtual--;

        atualizarCarrossel();

    }

});


// BOTÃO PRÓXIMO

btnProximo.addEventListener("click", () => {

    if (paginaAtual < totalPaginas - 1) {

        paginaAtual++;

        atualizarCarrossel();

    }

});


// INICIAR

atualizarCarrossel();