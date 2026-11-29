
/* =====================================
   CARROSSEL
===================================== */

const track = document.querySelector('.carousel-track');

const pages = document.querySelectorAll('.carousel-page');

const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');

const indicatorsContainer = document.querySelector('.carousel-indicators');

let currentPage = 0;

// Verificar se existe carrossel na página
if (
    track &&
    pages.length > 0 &&
    prevButton &&
    nextButton &&
    indicatorsContainer
) {

    // Criar marcadores
    pages.forEach((page, index) => {

        const marker = document.createElement('button');

        marker.setAttribute('aria-label', `Página ${index + 1}`);

        marker.addEventListener('click', () => {
            goToPage(index);
        });

        indicatorsContainer.appendChild(marker);

    });

    const markers = indicatorsContainer.querySelectorAll('button');

    // Atualizar carrossel
    function updateCarousel() {

        track.style.transform =
            `translateX(-${currentPage * 100}%)`;

        markers.forEach((marker, index) => {

            marker.classList.toggle(
                'active',
                index === currentPage
            );

        });

    }

    // Mudar de página
    function goToPage(index) {

        if (index < 0 || index >= pages.length) {
            return;
        }

        currentPage = index;

        updateCarousel();

    }

    // Botão anterior
    prevButton.addEventListener('click', () => {

        const previousPage =
            currentPage === 0
                ? pages.length - 1
                : currentPage - 1;

        goToPage(previousPage);

    });

    // Botão próximo
    nextButton.addEventListener('click', () => {

        const nextPage =
            currentPage === pages.length - 1
                ? 0
                : currentPage + 1;

        goToPage(nextPage);

    });

    // Inicializar
    updateCarousel();

}


/* =====================================
   SELEÇÃO DE SABORES
===================================== */

const botoesSabores = document.querySelectorAll('.botaoSabor');

const precoElemento = document.querySelector('#preco');

// VALORES DO PRODUTO
const precoBase = 35.90;
const adicionalPorSabor = 5.00;

// Atualizar preço
function atualizarPreco() {

    const saboresSelecionados = document.querySelectorAll(
        '.botaoSabor.selecionado'
    );

    const quantidadeSabores = saboresSelecionados.length;

    // Primeiro sabor não tem adicional
    // Cada sabor extra acrescenta R$ 5,00
    const precoFinal = precoBase +
        (Math.max(0, quantidadeSabores - 1) * adicionalPorSabor);

    if (precoElemento) {

        precoElemento.textContent = precoFinal.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

    }

}

// Permitir selecionar e desmarcar vários sabores
botoesSabores.forEach(botao => {

    botao.addEventListener('click', () => {

        botao.classList.toggle('selecionado');

        atualizarPreco();

    });

});

// Atualizar preço inicial
atualizarPreco();


/* =====================================
   CONTADOR DE QUANTIDADE
===================================== */

const botaoAumentar = document.querySelector('#aumentar');

const botaoDiminuir = document.querySelector('#diminuir');

const quantidadeElemento = document.querySelector('#quantidade');

let quantidade = 7;

function atualizarQuantidade() {

    if (quantidadeElemento) {
        quantidadeElemento.textContent = quantidade;
    }

}

if (botaoAumentar) {

    botaoAumentar.addEventListener('click', () => {

        quantidade++;

        atualizarQuantidade();

    });

}

if (botaoDiminuir) {

    botaoDiminuir.addEventListener('click', () => {

        if (quantidade > 1) {

            quantidade--;

            atualizarQuantidade();

        }

    });

}
