
document.addEventListener("DOMContentLoaded", function () {

    // MENU MOBILE
    const menuToggle = document.getElementById("menuToggle");
    const menuMobile = document.getElementById("menuMobile");

    if (menuToggle && menuMobile) {
        menuToggle.addEventListener("click", function () {
            menuMobile.classList.toggle("aberto");

            const icone = menuToggle.querySelector("i");

            if (menuMobile.classList.contains("aberto")) {
                icone.classList.remove("fa-bars");
                icone.classList.add("fa-times");
            } else {
                icone.classList.remove("fa-times");
                icone.classList.add("fa-bars");
            }
        });

        menuMobile.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menuMobile.classList.remove("aberto");

                const icone = menuToggle.querySelector("i");
                icone.classList.remove("fa-times");
                icone.classList.add("fa-bars");
            });
        });
    }

    // ANO AUTOMÁTICO
    const anoAtual = document.getElementById("anoAtual");

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }

    // ANIMAÇÕES AO DESCER A PÁGINA
    const elementosReveal = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elementosReveal.forEach(function (elemento) {
            observador.observe(elemento);
        });
    } else {
        elementosReveal.forEach(function (elemento) {
            elemento.classList.add("visivel");
        });
    }

    // PESQUISA E FILTROS
    const pesquisa = document.getElementById("pesquisaMembro");
    const botoesFiltro = document.querySelectorAll(".filtro-btn");
    const cartoes = document.querySelectorAll(".membro-card");
    const semResultados = document.getElementById("semResultados");

    let filtroAtual = "todos";

    function filtrarMembros() {
        const termo = pesquisa.value.toLowerCase().trim();
        let encontrados = 0;

        cartoes.forEach(function (cartao) {
            const nome = cartao.dataset.nome.toLowerCase();
            const funcao = cartao.dataset.funcao.toLowerCase();
            const categoria = cartao.dataset.categoria;

            const correspondeTexto =
                nome.includes(termo) || funcao.includes(termo);

            const correspondeFiltro =
                filtroAtual === "todos" || categoria === filtroAtual;

            const mostrar = correspondeTexto && correspondeFiltro;

            cartao.style.display = mostrar ? "" : "none";

            if (mostrar) {
                encontrados++;
            }
        });

        semResultados.style.display = encontrados === 0 ? "block" : "none";
    }

    if (pesquisa) {
        pesquisa.addEventListener("input", filtrarMembros);
    }

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            botoesFiltro.forEach(function (item) {
                item.classList.remove("ativo");
            });

            botao.classList.add("ativo");
            filtroAtual = botao.dataset.filtro;

            filtrarMembros();
        });
    });

    // MODAL DE PERFIL
    const modal = document.getElementById("modalPerfil");
    const fecharModal = document.getElementById("fecharModal");

    const modalFoto = document.getElementById("modalFoto");
    const modalFotoReserva = document.getElementById("modalFotoReserva");
    const modalNome = document.getElementById("modalNome");
    const modalFuncao = document.getElementById("modalFuncao");
    const modalDescricao = document.getElementById("modalDescricao");

    function abrirPerfil(cartao) {
        modalNome.textContent = cartao.dataset.nome;
        modalFuncao.textContent = cartao.dataset.funcao;
        modalDescricao.textContent = cartao.dataset.descricao;

        modalFoto.style.display = "none";
        modalFotoReserva.style.display = "flex";

        modalFoto.onload = function () {
            modalFoto.style.display = "block";
            modalFotoReserva.style.display = "none";
        };

        modalFoto.onerror = function () {
            modalFoto.style.display = "none";
            modalFotoReserva.style.display = "flex";
        };

        modalFoto.src = cartao.dataset.foto;

        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function fecharPerfil() {
        modal.classList.remove("aberto");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".btn-perfil").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const cartao = botao.closest(".membro-card");
            abrirPerfil(cartao);
        });
    });

    fecharModal.addEventListener("click", fecharPerfil);

    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
            fecharPerfil();
        }
    });

    // FECHAR MODAL COM ESC
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && modal.classList.contains("aberto")) {
            fecharPerfil();
        }
    });

    // BOTÃO VOLTAR AO TOPO
    const voltarTopo = document.getElementById("voltarTopo");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            voltarTopo.classList.add("visivel");
        } else {
            voltarTopo.classList.remove("visivel");
        }
    });

    voltarTopo.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
