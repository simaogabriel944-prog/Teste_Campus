

function abrirMenu() {

    const nav = document.getElementById("navMenu");

    if (!nav) return;

    nav.classList.toggle("aberto");

}


/* Fecha o menu quando clicar num link */

document.querySelectorAll(".nav-menu a").forEach(function (link) {

    link.addEventListener("click", function () {

        const nav = document.getElementById("navMenu");

        if (nav) {
            nav.classList.remove("aberto");
        }

    });

});


/* =========================================================
   DADOS DOS CURSOS
========================================================= */

const cursos = {

    informatica: {

        nome: "Informática",

        tag: "Tecnologia",

        icone: "fa-laptop-code",

        descricao:
            "Área de formação direcionada para o universo da tecnologia e da informática, procurando desenvolver conhecimentos para utilização, criação e manutenção de soluções digitais.",

        objetivo:
            "Desenvolver conhecimentos técnicos relacionados com informática, tecnologia e utilização de ferramentas digitais.",

        competencias:
            "Resolução de problemas, utilização de ferramentas informáticas, pensamento lógico, desenvolvimento de soluções digitais e adaptação às novas tecnologias.",

        atuacao:
            "Tecnologia, suporte informático, desenvolvimento de sistemas, manutenção de computadores, serviços digitais e outras áreas relacionadas."
    },


    electromecanica: {

        nome: "Electromecânica",

        tag: "Mecânica + Electricidade",

        icone: "fa-gears",

        descricao:
            "Área de formação que combina conhecimentos ligados à mecânica e à electricidade, preparando o estudante para compreender e trabalhar com diferentes sistemas técnicos.",

        objetivo:
            "Desenvolver conhecimentos técnicos para compreender, instalar, acompanhar e realizar manutenção de sistemas electromecânicos.",

        competencias:
            "Leitura e interpretação técnica, identificação de problemas, manutenção de equipamentos e aplicação de conhecimentos de mecânica e electricidade.",

        atuacao:
            "Manutenção industrial, equipamentos electromecânicos, instalações técnicas, oficinas e áreas relacionadas com sistemas mecânicos e eléctricos."
    },


    electricidade: {

        nome: "Electricidade",

        tag: "Energia e Sistemas Eléctricos",

        icone: "fa-bolt",

        descricao:
            "Área de formação dedicada aos conhecimentos relacionados com electricidade, instalações e sistemas eléctricos, valorizando a segurança e o trabalho técnico.",

        objetivo:
            "Desenvolver conhecimentos para compreender e trabalhar com instalações e sistemas eléctricos de forma técnica e segura.",

        competencias:
            "Interpretação de instalações, identificação de problemas eléctricos, manutenção, utilização adequada de ferramentas e aplicação de procedimentos de segurança.",

        atuacao:
            "Instalações eléctricas, manutenção, assistência técnica, sistemas eléctricos e diferentes serviços relacionados com electricidade."
    },


    frio: {

        nome: "Frio e Climatização",

        tag: "Refrigeração e Climatização",

        icone: "fa-snowflake",

        descricao:
            "Área de formação relacionada com equipamentos e sistemas de refrigeração e climatização, incluindo conhecimentos necessários para instalação e manutenção.",

        objetivo:
            "Desenvolver conhecimentos técnicos relacionados com equipamentos de frio, refrigeração e climatização.",

        competencias:
            "Identificação de equipamentos, manutenção, diagnóstico de problemas, utilização de ferramentas e aplicação de procedimentos técnicos e de segurança.",

        atuacao:
            "Refrigeração, climatização, manutenção de equipamentos, assistência técnica e serviços relacionados com sistemas de frio."
    }

};


/* =========================================================
   ABRIR CURSO
========================================================= */

function abrirCurso(tipo) {

    const curso = cursos[tipo];

    if (!curso) {
        return;
    }


    const modal = document.getElementById("modalCurso");

    const titulo = document.getElementById("modalTitulo");
    const tag = document.getElementById("modalTag");
    const descricao = document.getElementById("modalDescricao");
    const objetivo = document.getElementById("modalObjetivo");
    const competencias = document.getElementById("modalCompetencias");
    const atuacao = document.getElementById("modalAtuacao");
    const icone = document.getElementById("modalIcone");


    titulo.textContent = curso.nome;

    tag.textContent = curso.tag;

    descricao.textContent = curso.descricao;

    objetivo.textContent = curso.objetivo;

    competencias.textContent = curso.competencias;

    atuacao.textContent = curso.atuacao;


    icone.innerHTML = `
        <i class="fa-solid ${curso.icone}"></i>
    `;


    modal.classList.add("ativo");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


/* =========================================================
   FECHAR CURSO
========================================================= */

function fecharCurso() {

    const modal = document.getElementById("modalCurso");

    if (!modal) return;

    modal.classList.remove("ativo");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* =========================================================
   FECHAR COM ESC
========================================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        fecharCurso();
    }

});


/* =========================================================
   PESQUISA DE CURSOS
========================================================= */

const campoPesquisa = document.getElementById("pesquisaCurso");

if (campoPesquisa) {

    campoPesquisa.addEventListener("input", function () {

        const termo = this.value
            .toLowerCase()
            .trim();

        const cards =
            document.querySelectorAll(".curso-card");

        const contador =
            document.getElementById("contadorCursos");

        const semResultados =
            document.getElementById("semResultados");

        let encontrados = 0;


        cards.forEach(function (card) {

            const nome =
                card.dataset.nome.toLowerCase();

            const tipo =
                card.dataset.curso.toLowerCase();


            if (
                nome.includes(termo) ||
                tipo.includes(termo)
            ) {

                card.style.display = "";

                encontrados++;

            } else {

                card.style.display = "none";

            }

        });


        if (contador) {

            if (encontrados === 1) {

                contador.textContent =
                    "1 curso encontrado";

            } else {

                contador.textContent =
                    `${encontrados} cursos encontrados`;

            }

        }


        if (semResultados) {

            if (encontrados === 0) {

                semResultados.classList.add("mostrar");

            } else {

                semResultados.classList.remove("mostrar");

            }

        }

    });

}


/* =========================================================
   ANIMAÇÃO AO ENTRAR NA TELA
========================================================= */

const elementosReveal =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visivel");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    elementosReveal.forEach(function (elemento) {

        observer.observe(elemento);

    });

} else {

    elementosReveal.forEach(function (elemento) {

        elemento.classList.add("visivel");

    });

}


/* =========================================================
   BOTÃO VOLTAR AO TOPO
========================================================= */

const btnTopo =
    document.getElementById("btnTopo");


window.addEventListener("scroll", function () {

    if (!btnTopo) return;

    if (window.scrollY > 450) {

        btnTopo.classList.add("mostrar");

    } else {

        btnTopo.classList.remove("mostrar");

    }

});


function voltarTopo() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   ANO AUTOMÁTICO
========================================================= */

const anoAtual =
    document.getElementById("anoAtual");


if (anoAtual) {

    anoAtual.textContent =
        new Date().getFullYear();

}


const modal =
    document.getElementById("modalCurso");


if (modal) {

    modal.addEventListener("click", function (event) {

        if (
            event.target === modal
        ) {

            fecharCurso();

        }

    });

}