/* =========================================
   CONFIGURAÇÃO DO WHATSAPP
========================================= */

const WHATSAPP = '5571999393559';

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
/* =========================================
   FORMULÁRIO DE CONSULTA DE HOSPEDAGEM
========================================= */

const formReserva = document.getElementById('form-reserva');

const checkin = document.getElementById('checkin');

const checkout = document.getElementById('checkout');

const hospedes = document.getElementById('hospedes');

const tipoQuarto = document.getElementById('tipo-quarto');


/* FORMATAÇÃO DE DATAS */

function dataLocalISO(data) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
}

function formatarData(data) {
    return data.split('-').reverse().join('/');
}


/* CONFIGURAÇÃO DO FORMULÁRIO */

if (formReserva) {

    // Impede a seleção de datas anteriores a hoje.

    checkin.min = dataLocalISO(new Date());

    function atualizarCheckout() {

        const dataEntrada = checkin.value || checkin.min;

        const dataMinima = new Date(`${dataEntrada}T12:00:00`);

        dataMinima.setDate(dataMinima.getDate() + 1);

        checkout.min = dataLocalISO(dataMinima);

        if (checkout.value && checkout.value < checkout.min) {
            checkout.value = '';
        }

    }

    checkin.addEventListener('change', atualizarCheckout);

    atualizarCheckout();


    /* VALIDAÇÃO DA CAPACIDADE DOS QUARTOS */

    function validarCapacidade() {

        if (
            tipoQuarto.value === 'Quarto de casal' &&
            Number(hospedes.value) > 2
        ) {

            tipoQuarto.setCustomValidity(
                'O quarto de casal comporta até 2 pessoas. Selecione outra acomodação.'
            );

        } else {

            tipoQuarto.setCustomValidity('');

        }

    }

    hospedes.addEventListener('change', validarCapacidade);

    tipoQuarto.addEventListener('change', validarCapacidade);


    /* ENVIAR CONSULTA PARA O WHATSAPP */

    formReserva.addEventListener('submit', evento => {

        evento.preventDefault();

        validarCapacidade();

        if (!formReserva.reportValidity()) {
            return;
        }

        const dados = new FormData(formReserva);

        const nome = dados.get('nome').trim();

        const entrada = dados.get('checkin');

        const saida = dados.get('checkout');

        const quantidade = dados.get('hospedes');

        const quarto = dados.get('quarto');

        const observacoes =
            dados.get('observacoes').trim() || 'Nenhuma';


        /* VALIDAR NOME */

        if (!nome) {

            alert('Por favor, informe seu nome completo.');

            document.getElementById('nome-reserva').focus();

            return;

        }


        /* VALIDAR DATAS */

        if (entrada < dataLocalISO(new Date())) {

            alert('A data de entrada não pode estar no passado.');

            return;

        }

        if (saida <= entrada) {

            alert('A data de saída deve ser posterior à data de entrada.');

            return;

        }


        /* CALCULAR QUANTIDADE DE DIÁRIAS */

        const dataInicial = new Date(`${entrada}T00:00:00Z`);

        const dataFinal = new Date(`${saida}T00:00:00Z`);

        const diarias = Math.round(
            (dataFinal - dataInicial) / 86400000
        );


        /* MONTAR MENSAGEM */

        const mensagemReserva = [
            'Olá! Gostaria de consultar uma hospedagem no Point do Rio Vermelho.',
            '',
            '*CONSULTA DE HOSPEDAGEM*',
            '',
            `*Nome:* ${nome}`,
            `*Check-in:* ${formatarData(entrada)}`,
            `*Check-out:* ${formatarData(saida)}`,
            `*Quantidade de diárias:* ${diarias}`,
            `*Hóspedes:* ${quantidade}`,
            `*Tipo de quarto:* ${quarto}`,
            `*Observações:* ${observacoes}`,
            '',
            'Gostaria de saber os valores e a disponibilidade. Obrigado!'
        ].join('\n');


        /* ABRIR WHATSAPP */

      
/* ABRIR WHATSAPP E REGISTRAR CONVERSÃO */

const urlReserva =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemReserva)}`;

let redirecionado = false;

function abrirWhatsApp() {
    if (redirecionado) return;
    redirecionado = true;
    window.location.href = urlReserva;
}

// Garante a abertura do WhatsApp mesmo se a tag falhar.
setTimeout(abrirWhatsApp, 1500);

// Evento para o Google Tag Manager.
window.dataLayer = window.dataLayer || [];

window.dataLayer.push({
    event: 'whatsapp_conversion',
    eventCallback: abrirWhatsApp,
    eventTimeout: 1000
});
   });

}