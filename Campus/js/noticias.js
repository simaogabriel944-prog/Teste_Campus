
const noticiasIPNK = [
    {
        id: 1,

        titulo: "Bem-vindo ao Campus IPNK",

        imagem: "../assets/Img/img.ipnk/file_01.png",

        data: "03/12/2026",

        resumo:
            "Conheça o Campus IPNK e acompanhe todas as novidades da nossa instituição.",

        conteudo:
            "O Campus IPNK — Instituto Politecnico Sambizanga — disponibiliza este espaço para apresentar notícias, atividades, projetos e informações importantes da comunidade escolar.\n\nAqui os alunos, encarregados, professores e visitantes poderão acompanhar as novidades da instituição."
    },

    {
        id: 2,

        titulo: "Projetos e inovação no IPNK",

        imagem: "../assets/Img/img.ipnk/",

        data: "02/12/2026",

        resumo:
            "Os alunos do IPNK são incentivados a desenvolver projetos e soluções utilizando os conhecimentos adquiridos.",

        conteudo:
            "A formação técnica também passa pela prática. No Campus IPNK, os alunos podem desenvolver projetos relacionados às suas áreas de formação, colocando em prática os conhecimentos aprendidos durante as aulas."
    },

    {
        id: 3,

        titulo: "Atividades académicas",

        imagem: "../assets/Img/img.ipnk/",

        data: "01/12/2026",

        resumo:
            "Acompanhe as atividades realizadas pelos alunos e pela comunidade escolar.",

        conteudo:
            "As atividades académicas fazem parte da experiência dos estudantes no IPNK. Este espaço será utilizado para divulgar atividades, eventos, projetos e outros momentos importantes da comunidade escolar."
    }
];


const comunicadosIPNK = [
    {
        titulo: "Informações escolares",
        data: "03/12/2026",
        texto: "Acompanhe regularmente esta área para consultar novos comunicados e informações do IPNK."
    },

    {
        titulo: "Novidades do Campus IPNK",
        data: "02/12/2026",
        texto: "Em breve serão disponibilizadas novas informações sobre atividades, projetos e eventos."
    },

    {
        titulo: "Espaço de informações",
        data: "01/12/2026",
        texto: "Esta área será utilizada para divulgar comunicados importantes à comunidade escolar."
    }
];




const videosIPNK = [
    {
        titulo: "Alunos falando sobre o IPNK",

        descricao:
            "Depoimentos dos alunos sobre a experiência de estudar no Campus IPNK.",

        imagem:
            "../assets/Img/",

        link: "#"
    },

    {
        titulo: "Conhecendo o IPNK",

        descricao:
            "Vídeos apresentando os espaços e atividades da instituição.",

        imagem:
            "../assets/Img/img.ipnk/",

        link: "#"
    },

    {
        titulo: "Projetos dos alunos",

        descricao:
            "Conheça alguns dos projetos desenvolvidos pelos estudantes.",

        imagem:
            "../assets/Img/img.ipnk/",

        link: "#"
    }
];


/* =========================================================
   GALERIA
========================================================= */

const fotosIPNK = [
    "../assets/Img/img.ipnk/1794003263381.jpg",
    "../assets/Img/img.ipnk/1794003314525.jpg",
    "../assets/Img/img.ipnk/1794003555739.jpg",
    "../assets/Img/img.ipnk/file_.png",
    "../assets/Img/img.ipnk/file_0.png",
    "../assets/Img/img.ipnk/file_01.png",
    "../assets/Img/img.ipnk/",
    "../assets/Img/img.ipnk/"
];


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    carregarNoticiaDestaque();

    carregarNoticias();

    carregarComunicados();

    carregarVideos();

    carregarGaleria();

    atualizarAno();

});


/* =========================================================
   NOTÍCIA EM DESTAQUE
========================================================= */

function carregarNoticiaDestaque() {

    const elemento =
        document.getElementById("noticiaDestaque");

    if (!elemento) {
        return;
    }

    const noticia =
        noticiasIPNK[0];

    elemento.innerHTML = `
        <img
            class="destaque-imagem"
            src="${noticia.imagem}"
            alt="${noticia.titulo}"
        >

        <div class="destaque-info">

            <span class="categoria">
                Notícia em destaque
            </span>

            <h3>
                ${noticia.titulo}
            </h3>

            <div class="data">
                ${noticia.data}
            </div>

            <p class="resumo">
                ${noticia.resumo}
            </p>

            <button
                class="btn"
                onclick="abrirNoticia(${noticia.id})">

                Ler notícia

            </button>

        </div>
    `;
}


/* =========================================================
   LISTA DE NOTÍCIAS
========================================================= */

function carregarNoticias(lista = noticiasIPNK) {

    const elemento =
        document.getElementById("listaNoticias");

    if (!elemento) {
        return;
    }

    elemento.innerHTML = "";

    if (lista.length === 0) {

        elemento.innerHTML = `
            <div class="sem-resultados">
                Nenhuma notícia encontrada.
            </div>
        `;

        return;
    }


    lista.forEach(function (noticia) {

        const card =
            document.createElement("article");

        card.className = "noticia-card";

        card.innerHTML = `
            <img
                src="${noticia.imagem}"
                alt="${noticia.titulo}"
            >

            <div class="noticia-info">

                <div class="data">
                    ${noticia.data}
                </div>

                <h3>
                    ${noticia.titulo}
                </h3>

                <p>
                    ${noticia.resumo}
                </p>

                <button
                    class="btn"
                    onclick="abrirNoticia(${noticia.id})">

                    Ler mais

                </button>

            </div>
        `;

        elemento.appendChild(card);

    });
}


/* =========================================================
   PESQUISA
========================================================= */

function pesquisarNoticias() {

    const campo =
        document.getElementById("campoPesquisa");

    if (!campo) {
        return;
    }

    const termo =
        campo.value.trim().toLowerCase();

    if (termo === "") {

        carregarNoticias();

        return;
    }


    const resultados =
        noticiasIPNK.filter(function (noticia) {

            return (
                noticia.titulo.toLowerCase().includes(termo) ||
                noticia.resumo.toLowerCase().includes(termo) ||
                noticia.conteudo.toLowerCase().includes(termo)
            );

        });


    carregarNoticias(resultados);
}


/* =========================================================
   ABRIR NOTÍCIA
========================================================= */

function abrirNoticia(id) {

    const noticia =
        noticiasIPNK.find(function (item) {

            return item.id === id;

        });


    if (!noticia) {
        return;
    }


    document.getElementById("modalImagem").src =
        noticia.imagem;

    document.getElementById("modalImagem").alt =
        noticia.titulo;

    document.getElementById("modalData").textContent =
        noticia.data;

    document.getElementById("modalTitulo").textContent =
        noticia.titulo;

    document.getElementById("modalTexto").textContent =
        noticia.conteudo;


    document
        .getElementById("modalNoticia")
        .classList.add("ativo");


    document.body.style.overflow = "hidden";
}


/* =========================================================
   FECHAR NOTÍCIA
========================================================= */

function fecharNoticia() {

    document
        .getElementById("modalNoticia")
        .classList.remove("ativo");

    document.body.style.overflow = "";
}


/* =========================================================
   COMUNICADOS
========================================================= */

function carregarComunicados() {

    const elemento =
        document.getElementById("listaComunicados");

    if (!elemento) {
        return;
    }

    elemento.innerHTML = "";

    comunicadosIPNK.forEach(function (comunicado) {

        const div =
            document.createElement("div");

        div.className = "comunicado";

        div.innerHTML = `
            <div class="comunicado-icone">
                📢
            </div>

            <div>

                <div class="data">
                    ${comunicado.data}
                </div>

                <h3>
                    ${comunicado.titulo}
                </h3>

                <p>
                    ${comunicado.texto}
                </p>

            </div>
        `;

        elemento.appendChild(div);

    });
}


/* =========================================================
   VÍDEOS
========================================================= */

function carregarVideos() {

    const elemento =
        document.getElementById("listaVideos");

    if (!elemento) {
        return;
    }

    elemento.innerHTML = "";

    videosIPNK.forEach(function (video) {

        const card =
            document.createElement("div");

        card.className = "video-card";

        card.innerHTML = `
            <div class="video-capa">

                <img
                    src="${video.imagem}"
                    alt="${video.titulo}"
                >

                <button
                    class="play"
                    onclick="abrirVideo('${video.link}')">

                    ▶

                </button>

            </div>

            <div class="video-info">

                <h3>
                    ${video.titulo}
                </h3>

                <p>
                    ${video.descricao}
                </p>

            </div>
        `;

        elemento.appendChild(card);

    });
}


/* =========================================================
   ABRIR VÍDEO
========================================================= */

function abrirVideo(link) {

    if (!link || link === "#") {

        alert(
            "Este vídeo ainda será disponibilizado."
        );

        return;
    }

    window.open(link, "_blank");
}


/* =========================================================
   GALERIA
========================================================= */

let fotoAtual = 0;


function carregarGaleria() {

    const elemento =
        document.getElementById("galeriaFotos");

    if (!elemento) {
        return;
    }

    elemento.innerHTML = "";

    fotosIPNK.forEach(function (foto, index) {

        const div =
            document.createElement("div");

        div.className = "foto";

        div.innerHTML = `
            <img
                src="${foto}"
                alt="Foto do IPNK"
            >
        `;

        div.addEventListener("click", function () {

            abrirFoto(index);

        });

        elemento.appendChild(div);

    });
}


/* =========================================================
   ABRIR FOTO
========================================================= */

function abrirFoto(index) {

    fotoAtual = index;

    document.getElementById("fotoGrande").src =
        fotosIPNK[fotoAtual];

    document
        .getElementById("modalFoto")
        .classList.add("ativo");

    document.body.style.overflow = "hidden";
}


/* =========================================================
   FOTO ANTERIOR
========================================================= */

function fotoAnterior() {

    fotoAtual--;

    if (fotoAtual < 0) {

        fotoAtual =
            fotosIPNK.length - 1;

    }

    document.getElementById("fotoGrande").src =
        fotosIPNK[fotoAtual];
}


/* =========================================================
   PRÓXIMA FOTO
========================================================= */

function fotoProxima() {

    fotoAtual++;

    if (fotoAtual >= fotosIPNK.length) {

        fotoAtual = 0;

    }

    document.getElementById("fotoGrande").src =
        fotosIPNK[fotoAtual];
}


/* =========================================================
   FECHAR FOTO
========================================================= */

function fecharFoto() {

    document
        .getElementById("modalFoto")
        .classList.remove("ativo");

    document.body.style.overflow = "";
}


/* =========================================================
   MENU MOBILE
========================================================= */

function abrirMenu() {

    const menu =
        document.getElementById("menuMobile");

    if (!menu) {
        return;
    }

    menu.classList.toggle("aberto");
}


/* =========================================================
   FECHAR MODAIS AO CLICAR FORA
========================================================= */

window.addEventListener("click", function (event) {

    const modalNoticia =
        document.getElementById("modalNoticia");

    const modalFoto =
        document.getElementById("modalFoto");


    if (event.target === modalNoticia) {

        fecharNoticia();

    }


    if (event.target === modalFoto) {

        fecharFoto();

    }

});


/* =========================================================
   TECLADO
========================================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        fecharNoticia();

        fecharFoto();

    }


    if (
        document
            .getElementById("modalFoto")
            .classList.contains("ativo")
    ) {

        if (event.key === "ArrowLeft") {

            fotoAnterior();

        }

        if (event.key === "ArrowRight") {

            fotoProxima();

        }

    }

});


function atualizarAno() {

    const elemento =
        document.getElementById("anoAtual");

    if (elemento) {

        elemento.textContent =
            new Date().getFullYear();

    }
}