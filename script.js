/* =========================================
   CONFIGURAÇÃO DO WHATSAPP
========================================= */

const WHATSAPP = '5571996364297';

const mensagem = 'Olá! Gostaria de informações sobre as acomodações do Point do Rio Vermelho.';

const whatsappURL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;


/* Aplica em todos os botões de WhatsApp */

document.querySelectorAll('.btn-whatsapp').forEach(botao => {
    botao.href = whatsappURL;
    botao.target = '_blank';
    botao.rel = 'noopener noreferrer';
});


/* =========================================
   ANO AUTOMÁTICO NO RODAPÉ
========================================= */

const ano = document.getElementById('ano');

if (ano) {
    ano.textContent = new Date().getFullYear();
}


/* =========================================
   HEADER — SOMBRA AO ROLAR
========================================= */

const header = document.querySelector('.header');

function handleScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();


/* =========================================
   ANIMAÇÕES DE REVEAL
========================================= */

const revealElements = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && revealElements.length) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
} else {
    revealElements.forEach(el => el.classList.add('revealed'));
}


/* =========================================
   LIGHTBOX — AMPLIAÇÃO DAS IMAGENS
========================================= */

const lightbox        = document.getElementById('lightbox');
const imagemAmpliada  = document.getElementById('imagem-ampliada');
const fecharLightbox  = document.getElementById('fechar-lightbox');
const legendaLightbox = document.getElementById('legenda-lightbox');
const prevButton      = document.getElementById('prev-lightbox');
const nextButton      = document.getElementById('next-lightbox');
const botoesImagem    = Array.from(document.querySelectorAll('.photo-trigger'));

let indiceAtual = 0;
let ultimoBotao = null;


/* Abrir imagem */

function abrirLightbox(index) {
    const botao = botoesImagem[index];
    if (!botao) return;

    const imagem = botao.querySelector('img');
    if (!imagem) return;

    indiceAtual = index;
    ultimoBotao = botao;

    imagemAmpliada.src = imagem.currentSrc || imagem.src;
    imagemAmpliada.alt = imagem.alt;

    if (legendaLightbox) {
        legendaLightbox.textContent = imagem.alt;
    }

    if (!lightbox.open) {
        lightbox.showModal();
    }

    document.body.classList.add('lightbox-open');
    fecharLightbox.focus();
}


/* Navegar entre imagens */

function navegar(delta) {
    const novo = (indiceAtual + delta + botoesImagem.length) % botoesImagem.length;
    abrirLightbox(novo);
}


/* Vincular eventos */

botoesImagem.forEach((botao, index) => {
    botao.addEventListener('click', () => abrirLightbox(index));
});

fecharLightbox.addEventListener('click', () => lightbox.close());

lightbox.addEventListener('click', evento => {
    if (evento.target === lightbox) lightbox.close();
});

if (prevButton) prevButton.addEventListener('click', () => navegar(-1));
if (nextButton) nextButton.addEventListener('click', () => navegar(1));

document.addEventListener('keydown', evento => {
    if (!lightbox.open) return;
    if (evento.key === 'ArrowLeft')  navegar(-1);
    if (evento.key === 'ArrowRight') navegar(1);
});


/* Restaurar ao fechar */

lightbox.addEventListener('close', () => {
    document.body.classList.remove('lightbox-open');
    imagemAmpliada.removeAttribute('src');
    imagemAmpliada.alt = '';
    if (legendaLightbox) legendaLightbox.textContent = '';
    if (ultimoBotao) ultimoBotao.focus();
});
/* =========================================
   CONSULTA DE DISPONIBILIDADE DOS QUARTOS
========================================= */

document.querySelectorAll('.room-whatsapp').forEach(botao => {

    const quarto = botao.dataset.quarto;

    const mensagemQuarto =
        `Olá! Gostaria de consultar a disponibilidade e os valores do ${quarto} do Point do Rio Vermelho.`;

    botao.href =
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemQuarto)}`;

    botao.target = '_blank';

    botao.rel = 'noopener noreferrer';

});