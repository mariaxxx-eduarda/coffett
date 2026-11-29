
/* =====================================
   CARROSSEL
===================================== */

const track = document.querySelector('.carousel-track');
const pages = document.querySelectorAll('.carousel-page');
const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');
const indicatorsContainer = document.querySelector('.carousel-indicators');

let currentPage = 0;

if (track && pages.length > 0 &&
    prevButton && nextButton && indicatorsContainer) {

    pages.forEach((page, index) => {

        const marker = document.createElement('button');

        marker.setAttribute('aria-label', `Página ${index + 1}`);

        marker.addEventListener('click', () => {
            goToPage(index);
        });

        indicatorsContainer.appendChild(marker);

    });

    const markers = indicatorsContainer.querySelectorAll('button');

    function updateCarousel() {

        track.style.transform =
            `translateX(-${currentPage * 100}%)`;

        markers.forEach((marker, index) => {

            marker.classList.toggle('active', index === currentPage);

        });

    }

    function goToPage(index) {

        if (index < 0 || index >= pages.length) return;

        currentPage = index;

        updateCarousel();

    }

    prevButton.addEventListener('click', () => {

        goToPage(
            currentPage === 0
                ? pages.length - 1
                : currentPage - 1
        );

    });

    nextButton.addEventListener('click', () => {

        goToPage(
            currentPage === pages.length - 1
                ? 0
                : currentPage + 1
        );

    });

    updateCarousel();

}


/* =====================================
   SELEÇÃO DE SABORES
===================================== */

const botoesSabores = document.querySelectorAll('.botaoSabor');
const precoElemento = document.querySelector('#preco');

const precoBase = 20.90;
const adicionalSabor = 0.50;

botoesSabores.forEach(botao => {

    botao.addEventListener('click', () => {

        botao.classList.toggle('selecionado');

        atualizarPreco();

    });

});


/* =====================================
   CONTADOR DE QUANTIDADE
===================================== */

const botaoAumentar = document.querySelector('#aumentar');
const botaoDiminuir = document.querySelector('#diminuir');
const quantidadeElemento = document.querySelector('#quantidade');

let quantidade = 1;

const quantidadeMinima = 1;
const quantidadeMaxima = 7;

// Atualizar número na tela
function atualizarQuantidade() {

    if (quantidadeElemento) {

        quantidadeElemento.textContent = quantidade;

    }

}

// Aumentar quantidade
if (botaoAumentar) {

    botaoAumentar.addEventListener('click', () => {

        if (quantidade < quantidadeMaxima) {

            quantidade++;

            atualizarQuantidade();

        }

    });

}

// Diminuir quantidade
if (botaoDiminuir) {

    botaoDiminuir.addEventListener('click', () => {

        if (quantidade > quantidadeMinima) {

            quantidade--;

            atualizarQuantidade();

        }

    });

}


/* =====================================
   CÁLCULO DO PREÇO
===================================== */

function calcularPreco() {

    const saboresSelecionados =
        document.querySelectorAll('.botaoSabor.selecionado');

    const precoUnitario =
        precoBase + (saboresSelecionados.length * adicionalSabor);

    return {

        precoUnitario: precoUnitario,

        precoFinal: precoUnitario * quantidade

    };

}


/* =====================================
   ATUALIZAR PREÇO
===================================== */

function atualizarPreco() {

    if (!precoElemento) return;

    const valores = calcularPreco();

    precoElemento.textContent =
        valores.precoUnitario.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

}


/* =====================================
   BOTÃO COMPRAR
===================================== */

const botaoComprar = document.querySelector('#comprar');

if (botaoComprar) {

    botaoComprar.addEventListener('click', () => {

        const saboresSelecionados = [
            ...document.querySelectorAll('.botaoSabor.selecionado')
        ];

        if (saboresSelecionados.length === 0) {

            alert('Por favor, escolha pelo menos um sabor! ❤️');

            return;

        }

        alert('Compra realizada com sucesso! ❤️ Obrigada pela preferência!');

    });

}


/* =====================================
   INICIALIZAÇÃO
===================================== */

atualizarQuantidade();
atualizarPreco();
