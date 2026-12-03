"use strict";
/* =========================================================
   1. CONFIGURAÇÕES
========================================================= */

const CHAVE_USUARIO = "usuarioCampusIPNK";
const CHAVE_CONTAS = "contasCampusIPNK";

const usuario = lerJSON(CHAVE_USUARIO, null);

/* Se não estiver logado */
if (!usuario) {
    window.location.href = "login.html";
}

/* Se não for aluno */
if (usuario && usuario.tipo !== "aluno") {
    window.location.href = "login.html";
}

/* Identificação do aluno */
const identificadorAluno =
    usuario?.matricula ||
    usuario?.id ||
    usuario?.nome ||
    usuario?.username ||
    "aluno";

/*
   Cada aluno possui os seus próprios dados.
*/
const CHAVE_DADOS_ALUNO =
    "dadosAlunoCampusIPNK_" + identificadorAluno;


/* =========================================================
   2. FUNÇÕES BÁSICAS
========================================================= */

function lerJSON(chave, valorPadrao) {

    try {

        const dados = localStorage.getItem(chave);

        if (!dados) {
            return valorPadrao;
        }

        return JSON.parse(dados);

    } catch (erro) {

        console.error(
            "Erro ao ler localStorage:",
            erro
        );

        return valorPadrao;
    }
}


function guardarJSON(chave, dados) {

    try {

        localStorage.setItem(
            chave,
            JSON.stringify(dados)
        );

    } catch (erro) {

        console.error(
            "Erro ao guardar localStorage:",
            erro
        );
    }
}


function textoSeguro(texto) {

    if (
        texto === null ||
        texto === undefined
    ) {
        return "";
    }

    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


/* =========================================================
   3. DADOS DO ALUNO
========================================================= */

let dadosAluno = lerJSON(
    CHAVE_DADOS_ALUNO,
    null
);


if (!dadosAluno) {

    dadosAluno = {

        nome:
            usuario?.nome ||
            usuario?.username ||
            "Aluno",

        email:
            usuario?.email || "",

        telefone:
            usuario?.telefone || "",

        nascimento:
            usuario?.nascimento || "",

        genero:
            usuario?.genero || "",

        matricula:
            usuario?.matricula ||
            identificadorAluno,

        classe:
            usuario?.classe ||
            "10ª Classe",

        turma:
            usuario?.turma ||
            "Informática",

        curso:
            usuario?.curso ||
            "Informática",

        ano:
            usuario?.ano ||
            "2026",

        foto: "",

        disciplinas: [
            "Matemática",
            "Física",
            "Redes de Comput",
            "TLP",
            "Inglês",
            "Empreendedorismo",
            "P.T",
            "O.G.I",
            "T.I.C"
        ],

        progresso: {},

        pedidos: [],

        reclamacoesNotas: [],

        horario: [
            {
                dia: "Segunda-feira",
                hora: "07:30 - 08:20",
                disciplina: "Matemática",
                sala: "Sala 1"
            },

            {
                dia: "Terça-feira",
                hora: "08:30 - 09:20",
                disciplina: "TLP",
                sala: "Sala 2"
            },

            {
                dia: "Quarta-feira",
                hora: "07:30 - 08:20",
                disciplina: "Física",
                sala: "Sala 1"
            },

            {
                dia: "Quinta-feira",
                hora: "09:30 - 10:20",
                disciplina: "Química",
                sala: "Laboratório"
            },

            {
                dia: "Sexta-feira",
                hora: "08:30 - 09:20",
                disciplina: "Eletrotecnia",
                sala: "Laboratório"
            }
        ]
    };

    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );
}


/*
   Segurança para instalações antigas.
*/
if (!Array.isArray(dadosAluno.disciplinas)) {
    dadosAluno.disciplinas = [];
}

if (!Array.isArray(dadosAluno.pedidos)) {
    dadosAluno.pedidos = [];
}

if (!Array.isArray(dadosAluno.reclamacoesNotas)) {
    dadosAluno.reclamacoesNotas = [];
}

if (!dadosAluno.progresso) {
    dadosAluno.progresso = {};
}

if (!Array.isArray(dadosAluno.horario)) {
    dadosAluno.horario = [];
}


/* =========================================================
   4. INICIAR
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        carregarIdentidade();

        carregarPerfil();

        carregarDisciplinas();

        carregarNotas();

        carregarFaltas();

        carregarHorario();

        carregarInformacoes();

        carregarPedidos();

        carregarResumo();

        configurarFoto();
    }
);


/* =========================================================
   5. IDENTIDADE
========================================================= */

function carregarIdentidade() {

    const nome =
        dadosAluno.nome ||
        usuario?.nome ||
        "Aluno";


    const elementos = [
        "nomeAluno",
        "nomeAlunoTopo"
    ];


    elementos.forEach(id => {

        const elemento =
            document.getElementById(id);

        if (elemento) {
            elemento.textContent = nome;
        }
    });


    const ano =
        document.getElementById(
            "anoAluno"
        );

    if (ano) {
        ano.textContent =
            dadosAluno.ano;
    }


    const foto =
        document.getElementById(
            "fotoAlunoTopo"
        );

    if (foto) {

        foto.src =
            dadosAluno.foto ||
            criarAvatar(nome);
    }
}


/* =========================================================
   6. AVATAR
========================================================= */

function criarAvatar(nome) {

    const inicial =
        (nome || "A")
            .trim()
            .charAt(0)
            .toUpperCase();


    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="150"
             height="150"
             viewBox="0 0 150 150">

            <rect
                width="150"
                height="150"
                fill="#0d47a1"/>

            <text
                x="75"
                y="85"
                text-anchor="middle"
                font-size="70"
                font-family="Arial"
                fill="#ffffff">

                ${inicial}

            </text>

        </svg>
    `;


    return (
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg)
    );
}


/* =========================================================
   7. PERFIL
========================================================= */

function carregarPerfil() {

    definirValor(
        "perfilNome",
        dadosAluno.nome
    );

    definirValor(
        "perfilEmail",
        dadosAluno.email
    );

    definirValor(
        "perfilTelefone",
        dadosAluno.telefone
    );

    definirValor(
        "perfilNascimento",
        dadosAluno.nascimento
    );

    definirValor(
        "perfilGenero",
        dadosAluno.genero
    );

    definirValor(
        "perfilMatricula",
        dadosAluno.matricula
    );

    definirValor(
        "perfilClasse",
        dadosAluno.classe
    );

    definirValor(
        "perfilTurma",
        dadosAluno.turma
    );

    definirValor(
        "perfilCurso",
        dadosAluno.curso
    );

    definirValor(
        "perfilAno",
        dadosAluno.ano
    );


    const foto =
        document.getElementById(
            "fotoPerfil"
        );

    if (foto) {

        foto.src =
            dadosAluno.foto ||
            criarAvatar(
                dadosAluno.nome
            );
    }
}


function definirValor(id, valor) {

    const elemento =
        document.getElementById(id);

    if (!elemento) {
        return;
    }


    if (
        elemento.tagName === "INPUT" ||
        elemento.tagName === "SELECT" ||
        elemento.tagName === "TEXTAREA"
    ) {

        elemento.value =
            valor || "";

    } else {

        elemento.textContent =
            valor || "";
    }
}


/* =========================================================
   8. GUARDAR PERFIL
========================================================= */

function guardarPerfil() {

    const email =
        document.getElementById(
            "perfilEmail"
        );

    const telefone =
        document.getElementById(
            "perfilTelefone"
        );


    if (email) {
        dadosAluno.email =
            email.value.trim();
    }


    if (telefone) {
        dadosAluno.telefone =
            telefone.value.trim();
    }


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    /*
       Atualiza também os dados
       da conta principal.
    */

    atualizarConta();


    mostrarMensagem(
        "mensagemPerfil",
        "Perfil atualizado com sucesso!",
        "sucesso"
    );
}


function atualizarConta() {

    let contas =
        lerJSON(
            CHAVE_CONTAS,
            []
        );


    if (!Array.isArray(contas)) {
        return;
    }


    contas = contas.map(conta => {

        const corresponde =
            conta.nome === dadosAluno.nome ||
            conta.username === dadosAluno.nome ||
            conta.matricula === dadosAluno.matricula;


        if (corresponde) {

            return {
                ...conta,
                email:
                    dadosAluno.email,
                telefone:
                    dadosAluno.telefone
            };
        }


        return conta;
    });


    guardarJSON(
        CHAVE_CONTAS,
        contas
    );


    const usuarioAtual =
        lerJSON(
            CHAVE_USUARIO,
            null
        );


    if (usuarioAtual) {

        usuarioAtual.email =
            dadosAluno.email;

        usuarioAtual.telefone =
            dadosAluno.telefone;


        guardarJSON(
            CHAVE_USUARIO,
            usuarioAtual
        );
    }
}


/* =========================================================
   9. FOTO
========================================================= */

function configurarFoto() {

    const input =
        document.getElementById(
            "inputFoto"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "change",
        function () {

            const arquivo =
                this.files[0];


            if (!arquivo) {
                return;
            }


            if (
                !arquivo.type.startsWith(
                    "image/"
                )
            ) {

                mostrarMensagem(
                    "mensagemPerfil",
                    "Selecione uma imagem válida.",
                    "erro"
                );

                return;
            }


            const leitor =
                new FileReader();


            leitor.onload =
                function (evento) {

                    dadosAluno.foto =
                        evento.target.result;


                    guardarJSON(
                        CHAVE_DADOS_ALUNO,
                        dadosAluno
                    );


                    const perfil =
                        document.getElementById(
                            "fotoPerfil"
                        );

                    const topo =
                        document.getElementById(
                            "fotoAlunoTopo"
                        );


                    if (perfil) {
                        perfil.src =
                            dadosAluno.foto;
                    }


                    if (topo) {
                        topo.src =
                            dadosAluno.foto;
                    }


                    mostrarMensagem(
                        "mensagemPerfil",
                        "Foto atualizada com sucesso!",
                        "sucesso"
                    );
                };


            leitor.readAsDataURL(
                arquivo
            );
        }
    );
}


/* =========================================================
   10. DISCIPLINAS
========================================================= */

function carregarDisciplinas() {

    const lista =
        document.getElementById(
            "listaDisciplinas"
        );


    if (!lista) {
        return;
    }


    lista.innerHTML = "";


    if (
        dadosAluno.disciplinas.length === 0
    ) {

        lista.innerHTML = `
            <div class="estado-vazio">
                <p>
                    Nenhuma disciplina adicionada.
                </p>
            </div>
        `;

        atualizarTotalDisciplinas();

        return;
    }


    dadosAluno.disciplinas.forEach(
        disciplina => {

            const progresso =
                dadosAluno.progresso[
                    disciplina
                ] || 0;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "disciplina-card";


            card.innerHTML = `

                <div class="disciplina-conteudo">

                    <h3>
                        ${textoSeguro(disciplina)}
                    </h3>

                    <p>
                        Progresso:
                        ${progresso}%
                    </p>

                    <div class="barra-progresso">

                        <span
                            style="width:${progresso}%">
                        </span>

                    </div>

                </div>


                <div class="disciplina-acoes">

                    <button
                        class="btn-tabela"
                        onclick="abrirDisciplina('${escaparJS(disciplina)}')">

                        Estudar

                    </button>


                    <button
                        class="btn-tabela"
                        onclick="removerDisciplina('${escaparJS(disciplina)}')">

                        Eliminar

                    </button>

                </div>
            `;


            lista.appendChild(
                card
            );
        }
    );


    atualizarTotalDisciplinas();
}


function escaparJS(texto) {

    return String(texto)
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'");
}


/* =========================================================
   11. ADICIONAR DISCIPLINA
========================================================= */

function abrirAdicionarDisciplina() {

    const modal =
        document.getElementById(
            "modalDisciplina"
        );

    if (modal) {

        modal.classList.add(
            "aberto"
        );
    }
}


function fecharModalDisciplina() {

    const modal =
        document.getElementById(
            "modalDisciplina"
        );

    if (modal) {

        modal.classList.remove(
            "aberto"
        );
    }
}


function adicionarDisciplina() {

    const select =
        document.getElementById(
            "novaDisciplina"
        );


    if (!select) {
        return;
    }


    const disciplina =
        select.value;


    if (!disciplina) {

        mostrarMensagem(
            "mensagemDisciplina",
            "Selecione uma disciplina.",
            "erro"
        );

        return;
    }


    if (
        dadosAluno.disciplinas.includes(
            disciplina
        )
    ) {

        mostrarMensagem(
            "mensagemDisciplina",
            "Essa disciplina já foi adicionada.",
            "erro"
        );

        return;
    }


    dadosAluno.disciplinas.push(
        disciplina
    );


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    carregarDisciplinas();


    fecharModalDisciplina();


    mostrarNotificacao(
        "Disciplina adicionada com sucesso!"
    );
}


function removerDisciplina(
    disciplina
) {

    const confirmar =
        confirm(
            `Deseja eliminar "${disciplina}" da sua lista pessoal?`
        );


    if (!confirmar) {
        return;
    }


    dadosAluno.disciplinas =
        dadosAluno.disciplinas.filter(
            item =>
                item !== disciplina
        );


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    carregarDisciplinas();

    carregarNotas();

    carregarFaltas();

    carregarResumo();


    mostrarNotificacao(
        "Disciplina eliminada da sua lista."
    );
}


/* =========================================================
   12. APRENDIZAGEM
========================================================= */

let disciplinaAtual = "";


function abrirDisciplina(
    disciplina
) {

    disciplinaAtual =
        disciplina;


    mostrarPagina(
        "aprendizagem"
    );


    const nome =
        document.getElementById(
            "nomeDisciplina"
        );


    const descricao =
        document.getElementById(
            "descricaoDisciplina"
        );


    if (nome) {

        nome.textContent =
            disciplina;
    }


    if (descricao) {

        descricao.textContent =
            `Área de aprendizagem de ${disciplina}. Estude os módulos e acompanhe o seu progresso.`;
    }


    atualizarProgresso();


    const area =
        document.getElementById(
            "areaAula"
        );


    if (area) {

        area.innerHTML = `

            <div class="aula-inicial">

                <h3>
                    Comece a estudar
                </h3>

                <p>
                    Escolha um módulo para
                    iniciar a aprendizagem.
                </p>

            </div>
        `;
    }
}


function iniciarAula(numero) {

    if (!disciplinaAtual) {
        return;
    }


    const area =
        document.getElementById(
            "areaAula"
        );


    if (!area) {
        return;
    }


    const aula =
        obterAula(
            disciplinaAtual,
            numero
        );


    area.innerHTML = `

        <div class="conteudo-aula">

            <h3>
                ${textoSeguro(aula.titulo)}
            </h3>


            <p>
                ${textoSeguro(aula.conteudo)}
            </p>


            <div class="exercicio">

                <h4>
                    Exercício
                </h4>

                <p>
                    ${textoSeguro(aula.exercicio)}
                </p>


                <button
                    class="botao-principal"
                    onclick="concluirAula(${numero})">

                    Marcar como concluída

                </button>

            </div>

        </div>
    `;
}


function obterAula(
    disciplina,
    numero
) {

    const aulas = {

        "Matemática": {
            1: {
                titulo: "Introdução à Matemática",
                conteudo:
                    "Revise os principais conceitos matemáticos necessários para acompanhar a disciplina.",
                exercicio:
                    "Resolva uma operação simples relacionada ao conteúdo estudado."
            },

            2: {
                titulo: "Conceitos principais",
                conteudo:
                    "Revise fórmulas, propriedades e métodos de resolução de problemas.",
                exercicio:
                    "Escolha uma fórmula estudada e explique para que ela serve."
            },

            3: {
                titulo: "Exercícios",
                conteudo:
                    "Pratique a resolução de exercícios progressivamente mais difíceis.",
                exercicio:
                    "Resolva um exercício do seu caderno sem consultar a resolução."
            },

            4: {
                titulo: "Preparação para prova",
                conteudo:
                    "Faça uma revisão dos conceitos e fórmulas mais importantes.",
                exercicio:
                    "Faça uma pequena revisão geral antes de avançar."
            }
        },


        "Física": {
            1: {
                titulo: "Introdução à Física",
                conteudo:
                    "A Física procura explicar os fenómenos naturais através de conceitos e leis.",
                exercicio:
                    "Dê dois exemplos de fenómenos físicos."
            },

            2: {
                titulo: "Conceitos principais",
                conteudo:
                    "Revise grandezas físicas, unidades e relações fundamentais.",
                exercicio:
                    "Identifique três grandezas físicas e suas unidades."
            },

            3: {
                titulo: "Exercícios",
                conteudo:
                    "Resolva problemas aplicando as fórmulas estudadas.",
                exercicio:
                    "Resolva um exercício de aplicação de fórmula."
            },

            4: {
                titulo: "Preparação para prova",
                conteudo:
                    "Faça uma revisão dos conceitos e exercícios mais importantes.",
                exercicio:
                    "Liste os assuntos que ainda precisa rever."
            }
        },


        "Química": {
            1: {
                titulo: "Introdução à Química",
                conteudo:
                    "A Química estuda a matéria, sua composição, propriedades e transformações.",
                exercicio:
                    "Dê exemplos de duas transformações químicas."
            },

            2: {
                titulo: "Conceitos principais",
                conteudo:
                    "Revise matéria, átomos, elementos e compostos.",
                exercicio:
                    "Explique a diferença entre elemento e composto."
            },

            3: {
                titulo: "Exercícios",
                conteudo:
                    "Pratique os conceitos através de exercícios.",
                exercicio:
                    "Resolva um exercício sobre o conteúdo da aula."
            },

            4: {
                titulo: "Preparação para prova",
                conteudo:
                    "Revise definições, fórmulas e exercícios.",
                exercicio:
                    "Faça uma revisão geral."
            }
        },


        "TLP": {
            1: {
                titulo: "Introdução à TLP",
                conteudo:
                    "Conheça os principais conceitos relacionados à disciplina.",
                exercicio:
                    "Escreva três conceitos estudados em TLP."
            },

            2: {
                titulo: "Conceitos principais",
                conteudo:
                    "Revise os fundamentos necessários para desenvolver bons trabalhos.",
                exercicio:
                    "Explique um conceito usando suas próprias palavras."
            },

            3: {
                titulo: "Exercícios",
                conteudo:
                    "Aplique os conhecimentos através de exercícios práticos.",
                exercicio:
                    "Faça um exercício relacionado à matéria."
            },

            4: {
                titulo: "Preparação para prova",
                conteudo:
                    "Faça uma revisão dos conteúdos mais importantes.",
                exercicio:
                    "Prepare cinco perguntas para testar os seus conhecimentos."
            }
        },


        "Inglês": {
            1: {
                titulo: "Introduction",
                conteudo:
                    "Revise vocabulário e estruturas básicas da língua inglesa.",
                exercicio:
                    "Escreva cinco palavras em inglês e seus significados."
            },

            2: {
                titulo: "Main concepts",
                conteudo:
                    "Pratique estruturas gramaticais e vocabulário.",
                exercicio:
                    "Escreva três frases simples em inglês."
            },

            3: {
                titulo: "Practice",
                conteudo:
                    "Pratique leitura, escrita e construção de frases.",
                exercicio:
                    "Construa cinco frases usando o conteúdo estudado."
            },

            4: {
                titulo: "Test preparation",
                conteudo:
                    "Revise vocabulário e gramática antes da avaliação.",
                exercicio:
                    "Faça uma revisão dos conteúdos mais difíceis."
            }
        },


        "Eletrotecnia": {
            1: {
                titulo: "Introdução à Eletrotecnia",
                conteudo:
                    "Conheça os fundamentos da eletricidade e dos circuitos elétricos.",
                exercicio:
                    "Identifique três componentes de um circuito elétrico."
            },

            2: {
                titulo: "Conceitos principais",
                conteudo:
                    "Revise tensão, corrente, resistência e outros conceitos fundamentais.",
                exercicio:
                    "Explique a diferença entre tensão e corrente."
            },

            3: {
                titulo: "Exercícios",
                conteudo:
                    "Aplique as fórmulas estudadas em exercícios práticos.",
                exercicio:
                    "Resolva um exercício utilizando a Lei de Ohm."
            },

            4: {
                titulo: "Preparação para prova",
                conteudo:
                    "Revise os conceitos e fórmulas fundamentais.",
                exercicio:
                    "Faça uma revisão geral da matéria."
            }
        }
    };


    if (
        aulas[disciplina] &&
        aulas[disciplina][numero]
    ) {

        return aulas[
            disciplina
        ][numero];
    }


    return {

        titulo:
            `Módulo de ${disciplina}`,

        conteudo:
            `Estude os principais conteúdos de ${disciplina}.`,

        exercicio:
            "Faça um exercício relacionado ao conteúdo."
    };
}


function concluirAula(numero) {

    if (!disciplinaAtual) {
        return;
    }


    const progressoAtual =
        Number(
            dadosAluno.progresso[
                disciplinaAtual
            ] || 0
        );


    const novoProgresso =
        Math.max(
            progressoAtual,
            numero * 25
        );


    dadosAluno.progresso[
        disciplinaAtual
    ] = Math.min(
        novoProgresso,
        100
    );


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    atualizarProgresso();

    carregarDisciplinas();

    carregarResumo();


    mostrarNotificacao(
        "Módulo concluído com sucesso!"
    );
}


function atualizarProgresso() {

    const progresso =
        dadosAluno.progresso[
            disciplinaAtual
        ] || 0;


    const texto =
        document.getElementById(
            "progressoTexto"
        );


    const barra =
        document.getElementById(
            "barraProgresso"
        );


    if (texto) {

        texto.textContent =
            `${progresso}% concluído`;
    }


    if (barra) {

        barra.style.width =
            `${progresso}%`;
    }
}


/* =========================================================
   13. NOTAS
========================================================= */

function obterNotas() {

    return {

        "Matemática":
            [14, 15, 16],

        "Física":
            [13, 14, 15],

        "Química":
            [12, 14, 13],

        "TLP":
            [16, 15, 17],

        "Inglês":
            [15, 16, 15],

        "Eletrotecnia":
            [14, 13, 16]
    };
}


function calcularMedia(notas) {

    const numeros =
        notas
            .filter(
                nota =>
                    nota !== "-" &&
                    nota !== "" &&
                    nota !== null &&
                    nota !== undefined
            )
            .map(Number);


    if (
        numeros.length === 0
    ) {
        return "-";
    }


    const soma =
        numeros.reduce(
            (total, numero) =>
                total + numero,
            0
        );


    return (
        soma / numeros.length
    ).toFixed(1);
}


function carregarNotas() {

    const tabela =
        document.getElementById(
            "tabelaNotas"
        );


    if (!tabela) {
        return;
    }


    tabela.innerHTML = "";


    const notas =
        obterNotas();


    let somaMedias = 0;
    let quantidade = 0;


    dadosAluno.disciplinas.forEach(
        disciplina => {

            const valores =
                notas[disciplina] ||
                ["-", "-", "-"];


            const media =
                calcularMedia(
                    valores
                );


            if (
                media !== "-"
            ) {

                somaMedias +=
                    Number(media);

                quantidade++;
            }


            const tr =
                document.createElement(
                    "tr"
                );


            tr.innerHTML = `

                <td>
                    ${textoSeguro(disciplina)}
                </td>

                <td>
                    ${valores[0]}
                </td>

                <td>
                    ${valores[1]}
                </td>

                <td>
                    ${valores[2]}
                </td>

                <td>
                    ${media}
                </td>

                <td>

                    <button
                        class="btn-tabela"
                        onclick="abrirReclamacaoNota('${escaparJS(disciplina)}')">

                        Contestar

                    </button>

                </td>
            `;


            tabela.appendChild(
                tr
            );
        }
    );


    const mediaGeral =
        quantidade > 0
            ? (
                somaMedias /
                quantidade
            ).toFixed(1)
            : "0.0";


    const elemento =
        document.getElementById(
            "mediaAluno"
        );


    if (elemento) {

        elemento.textContent =
            mediaGeral;
    }
}


/* =========================================================
   14. RECLAMAÇÃO DE NOTA
========================================================= */

function abrirReclamacaoNota(
    disciplina
) {

    const modal =
        document.getElementById(
            "modalNota"
        );


    const campo =
        document.getElementById(
            "disciplinaReclamacao"
        );


    const texto =
        document.getElementById(
            "textoReclamacao"
        );


    if (campo) {

        campo.value =
            disciplina;
    }


    if (texto) {

        texto.value = "";
    }


    limparMensagem(
        "mensagemReclamacao"
    );


    if (modal) {

        modal.classList.add(
            "aberto"
        );
    }
}


function fecharModalNota() {

    const modal =
        document.getElementById(
            "modalNota"
        );


    if (modal) {

        modal.classList.remove(
            "aberto"
        );
    }
}


function enviarReclamacaoNota() {

    const disciplina =
        document.getElementById(
            "disciplinaReclamacao"
        );


    const texto =
        document.getElementById(
            "textoReclamacao"
        );


    if (!disciplina || !texto) {
        return;
    }


    const mensagem =
        texto.value.trim();


    if (!mensagem) {

        mostrarMensagem(
            "mensagemReclamacao",
            "Escreva o motivo da contestação.",
            "erro"
        );

        return;
    }


    /*
       Cria a reclamação.
    */

    const reclamacao = {

        id:
            Date.now(),

        tipo:
            "Reclamação de nota",

        destino:
            "Professor",

        disciplina:
            disciplina.value,

        assunto:
            `Contestação da nota de ${disciplina.value}`,

        mensagem:
            mensagem,

        estado:
            "Pendente",

        data:
            new Date().toLocaleString(
                "pt-AO"
            )
    };


    /*
       Guarda na lista de reclamações.
    */

    dadosAluno.reclamacoesNotas.push(
        reclamacao
    );


    /*
       MUITO IMPORTANTE:
       também colocamos a reclamação
       na área de PEDIDOS.

       Assim ela aparece na aba
       "Pedidos e Reclamações".
    */

    dadosAluno.pedidos.push({

        id:
            reclamacao.id,

        tipo:
            "Reclamação de nota",

        destino:
            "Professor",

        assunto:
            reclamacao.assunto,

        mensagem:
            reclamacao.mensagem,

        estado:
            "Pendente",

        data:
            reclamacao.data
    });


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    /*
       Atualiza imediatamente
       a aba de pedidos.
    */

    carregarPedidos();


    /*
       Mensagem de sucesso
    */

    mostrarMensagem(
        "mensagemReclamacao",
        "Reclamação enviada com sucesso!",
        "sucesso"
    );


    /*
       Fecha o modal depois
       de mostrar a mensagem.
    */

    setTimeout(
        function () {

            fecharModalNota();

            mostrarNotificacao(
                "Reclamação enviada com sucesso!"
            );

        },
        1200
    );
}


/* =========================================================
   15. FALTAS
========================================================= */

function obterFaltas() {

    return {

        "Matemática": {
            total: 3,
            justificadas: 1,
            naoJustificadas: 2
        },

        "Física": {
            total: 2,
            justificadas: 1,
            naoJustificadas: 1
        },

        "Química": {
            total: 1,
            justificadas: 1,
            naoJustificadas: 0
        },

        "TLP": {
            total: 0,
            justificadas: 0,
            naoJustificadas: 0
        },

        "Inglês": {
            total: 2,
            justificadas: 0,
            naoJustificadas: 2
        },

        "Eletrotecnia": {
            total: 1,
            justificadas: 0,
            naoJustificadas: 1
        }
    };
}


function carregarFaltas() {

    const tabela =
        document.getElementById(
            "tabelaFaltas"
        );


    if (!tabela) {
        return;
    }


    tabela.innerHTML = "";


    const faltas =
        obterFaltas();


    let total = 0;
    let justificadas = 0;
    let naoJustificadas = 0;


    dadosAluno.disciplinas.forEach(
        disciplina => {

            const dados =
                faltas[disciplina] ||
                {
                    total: 0,
                    justificadas: 0,
                    naoJustificadas: 0
                };


            total +=
                dados.total;

            justificadas +=
                dados.justificadas;

            naoJustificadas +=
                dados.naoJustificadas;


            const tr =
                document.createElement(
                    "tr"
                );


            tr.innerHTML = `

                <td>
                    ${textoSeguro(disciplina)}
                </td>

                <td>
                    ${dados.total}
                </td>

                <td>
                    ${dados.justificadas}
                </td>

                <td>
                    ${dados.naoJustificadas}
                </td>

            `;


            tabela.appendChild(
                tr
            );
        }
    );


    definirTexto(
        "faltasTotal",
        total
    );

    definirTexto(
        "faltasJustificadas",
        justificadas
    );

    definirTexto(
        "faltasNaoJustificadas",
        naoJustificadas
    );
}


/* =========================================================
   16. HORÁRIO
========================================================= */

function carregarHorario() {

    const tabela =
        document.getElementById(
            "tabelaHorario"
        );


    if (!tabela) {
        return;
    }


    tabela.innerHTML = "";


    dadosAluno.horario.forEach(
        aula => {

            const tr =
                document.createElement(
                    "tr"
                );


            tr.innerHTML = `

                <td>
                    ${textoSeguro(aula.dia)}
                </td>

                <td>
                    ${textoSeguro(aula.hora)}
                </td>

                <td>
                    ${textoSeguro(aula.disciplina)}
                </td>

                <td>
                    ${textoSeguro(aula.sala)}
                </td>

            `;


            tabela.appendChild(
                tr
            );
        }
    );
}


function editarHorario() {

    const dia =
        prompt(
            "Dia da aula:"
        );


    if (!dia) {
        return;
    }


    const hora =
        prompt(
            "Horário:"
        );


    if (!hora) {
        return;
    }


    const disciplina =
        prompt(
            "Disciplina:"
        );


    if (!disciplina) {
        return;
    }


    const sala =
        prompt(
            "Sala:"
        );


    if (!sala) {
        return;
    }


    dadosAluno.horario.push({

        dia:
            dia.trim(),

        hora:
            hora.trim(),

        disciplina:
            disciplina.trim(),

        sala:
            sala.trim()
    });


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    carregarHorario();


    mostrarNotificacao(
        "Horário atualizado com sucesso!"
    );
}


/* =========================================================
   17. INFORMAÇÕES
========================================================= */

function carregarInformacoes() {

    const lista =
        document.getElementById(
            "listaInformacoes"
        );


    if (!lista) {
        return;
    }


    /*
       Por enquanto são informações
       de demonstração.

       NUNCA colocamos Diretor
       como origem.
    */

    const informacoes = [

        {
            origem:
                "Secretaria",

            titulo:
                "Atualização de matrícula",

            texto:
                "Verifique os seus dados pessoais no seu perfil e mantenha o telefone e o email atualizados.",

            data:
                "30/11/2026"
        },


        {
            origem:
                "Professor",

            titulo:
                "Preparação para avaliação",

            texto:
                "Revise os conteúdos trabalhados nas últimas aulas e utilize a área de aprendizagem para praticar.",

            data:
                "30/11/2026"
        },


        {
            origem:
                "Secretaria",

            titulo:
                "Informação aos alunos",

            texto:
                "Consulte regularmente esta área para receber novos avisos da escola.",

            data:
                "30/11/2026"
        }
    ];


    lista.innerHTML = "";


    informacoes.forEach(
        info => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "informacao-card";


            card.innerHTML = `

                <div>

                    <span class="origem">

                        ${textoSeguro(
                            info.origem
                        )}

                    </span>


                    <h3>

                        ${textoSeguro(
                            info.titulo
                        )}

                    </h3>


                    <p>

                        ${textoSeguro(
                            info.texto
                        )}

                    </p>


                    <small>

                        ${textoSeguro(
                            info.data
                        )}

                    </small>

                </div>

            `;


            lista.appendChild(
                card
            );
        }
    );
}


/* =========================================================
   18. PEDIDOS E RECLAMAÇÕES
========================================================= */

function carregarPedidos() {

    const lista =
        document.getElementById(
            "listaPedidos"
        );


    if (!lista) {
        return;
    }


    lista.innerHTML = "";


    /*
       Junta pedidos normais
       + reclamações de notas.

       Isso garante que a reclamação
       aparece na mesma área.
    */

    let todos =
        [];


    if (
        Array.isArray(
            dadosAluno.pedidos
        )
    ) {

        todos =
            todos.concat(
                dadosAluno.pedidos
            );
    }


    /*
       Evita duplicação caso
       uma reclamação antiga
       esteja apenas em
       reclamacoesNotas.
    */

    dadosAluno.reclamacoesNotas
        .forEach(reclamacao => {

            const existe =
                todos.some(
                    item =>
                        item.id ===
                        reclamacao.id
                );


            if (!existe) {

                todos.push(
                    reclamacao
                );
            }
        });


    /*
       Mais recente primeiro.
    */

    todos.sort(
        (a, b) =>
            Number(b.id || 0) -
            Number(a.id || 0)
    );


    if (todos.length === 0) {

        lista.innerHTML = `

            <div class="estado-vazio">

                <p>
                    Ainda não existem pedidos ou reclamações.
                </p>

            </div>

        `;

        return;
    }


    todos.forEach(
        pedido => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "pedido-card";


            const tipo =
                pedido.tipo ||
                "Pedido";


            card.innerHTML = `

                <div>

                    <span class="origem">

                        ${textoSeguro(
                            tipo
                        )}

                    </span>


                    <h3>

                        ${textoSeguro(
                            pedido.assunto
                        )}

                    </h3>


                    <p>

                        ${textoSeguro(
                            pedido.mensagem
                        )}

                    </p>


                    <small>

                        Destino:
                        ${textoSeguro(
                            pedido.destino ||
                            "Professor"
                        )}

                        <br>

                        Data:
                        ${textoSeguro(
                            pedido.data
                        )}

                    </small>

                </div>


                <strong>

                    ${textoSeguro(
                        pedido.estado ||
                        "Pendente"
                    )}

                </strong>

            `;


            lista.appendChild(
                card
            );
        }
    );
}


/* =========================================================
   19. NOVO PEDIDO
========================================================= */

function abrirNovoPedido() {

    const modal =
        document.getElementById(
            "modalPedido"
        );


    if (modal) {

        limparMensagem(
            "mensagemPedidoStatus"
        );


        modal.classList.add(
            "aberto"
        );
    }
}


function fecharModalPedido() {

    const modal =
        document.getElementById(
            "modalPedido"
        );


    if (modal) {

        modal.classList.remove(
            "aberto"
        );
    }
}


/* =========================================================
   20. ENVIAR PEDIDO
========================================================= */

function enviarPedido() {

    const destino =
        document.getElementById(
            "destinoPedido"
        );


    const assunto =
        document.getElementById(
            "assuntoPedido"
        );


    const mensagem =
        document.getElementById(
            "mensagemPedido"
        );


    if (
        !destino ||
        !assunto ||
        !mensagem
    ) {

        mostrarNotificacao(
            "Erro ao localizar o formulário."
        );

        return;
    }


    const assuntoTexto =
        assunto.value.trim();


    const mensagemTexto =
        mensagem.value.trim();


    if (
        !assuntoTexto ||
        !mensagemTexto
    ) {

        mostrarMensagem(
            "mensagemPedidoStatus",
            "Preencha o assunto e a mensagem.",
            "erro"
        );

        return;
    }


    const pedido = {

        id:
            Date.now(),

        tipo:
            "Pedido",

        destino:
            destino.value,

        assunto:
            assuntoTexto,

        mensagem:
            mensagemTexto,

        estado:
            "Pendente",

        data:
            new Date().toLocaleString(
                "pt-AO"
            )
    };


    /*
       Guarda o pedido.
    */

    dadosAluno.pedidos.push(
        pedido
    );


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    /*
       Atualiza a lista imediatamente.
    */

    carregarPedidos();


    /*
       Limpa os campos.
    */

    assunto.value = "";

    mensagem.value = "";


    /*
       Mensagem de sucesso
       dentro do formulário.
    */

    mostrarMensagem(
        "mensagemPedidoStatus",
        "Pedido enviado com sucesso!",
        "sucesso"
    );


    /*
       Também mostra uma notificação.
    */

    mostrarNotificacao(
        "Pedido enviado com sucesso!"
    );


    /*
       Fecha o modal depois
       de um pequeno intervalo.
    */

    setTimeout(
        function () {

            fecharModalPedido();

        },
        1200
    );
}


/* =========================================================
   21. RESUMO ACADÉMICO
========================================================= */

function carregarResumo() {

    atualizarTotalDisciplinas();

    carregarPrevisaoSemana();

    carregarMateriasEstudo();
}


function atualizarTotalDisciplinas() {

    definirTexto(
        "totalDisciplinas",
        dadosAluno.disciplinas.length
    );
}


function carregarPrevisaoSemana() {

    const container =
        document.getElementById(
            "previsaoSemana"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    const previsao = [

        {
            dia:
                "Segunda-feira",

            disciplina:
                "Matemática",

            hora:
                "07:30"
        },

        {
            dia:
                "Terça-feira",

            disciplina:
                "TLP",

            hora:
                "08:30"
        },

        {
            dia:
                "Quarta-feira",

            disciplina:
                "Física",

            hora:
                "07:30"
        },

        {
            dia:
                "Quinta-feira",

            disciplina:
                "Química",

            hora:
                "09:30"
        },

        {
            dia:
                "Sexta-feira",

            disciplina:
                "Eletrotecnia",

            hora:
                "08:30"
        }
    ];


    previsao.forEach(
        item => {

            if (
                !dadosAluno.disciplinas.includes(
                    item.disciplina
                )
            ) {
                return;
            }


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "previsao-card";


            card.innerHTML = `

                <span>

                    ${textoSeguro(
                        item.dia
                    )}

                </span>


                <h3>

                    ${textoSeguro(
                        item.disciplina
                    )}

                </h3>


                <p>

                    Próxima aula:
                    ${textoSeguro(
                        item.hora
                    )}

                </p>

            `;


            container.appendChild(
                card
            );
        }
    );
}


function carregarMateriasEstudo() {

    const container =
        document.getElementById(
            "materiasEstudo"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    dadosAluno.disciplinas.forEach(
        disciplina => {

            const progresso =
                dadosAluno.progresso[
                    disciplina
                ] || 0;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "estudo-card";


            card.innerHTML = `

                <h3>

                    ${textoSeguro(
                        disciplina
                    )}

                </h3>


                <p>

                    ${
                        progresso < 100
                        ? "Continue os estudos e pratique antes da próxima avaliação."
                        : "Conteúdo concluído. Faça uma revisão."
                    }

                </p>


                <span>

                    Progresso:
                    ${progresso}%

                </span>

            `;


            container.appendChild(
                card
            );
        }
    );
}


/* =========================================================
   22. NAVEGAÇÃO
========================================================= */

function mostrarPagina(
    idPagina,
    botao = null
) {

    const paginas =
        document.querySelectorAll(
            ".pagina"
        );


    paginas.forEach(
        pagina => {

            pagina.classList.remove(
                "ativa"
            );
        }
    );


    const pagina =
        document.getElementById(
            idPagina
        );


    if (pagina) {

        pagina.classList.add(
            "ativa"
        );
    }


    const botoes =
        document.querySelectorAll(
            ".menu-item"
        );


    botoes.forEach(
        item => {

            item.classList.remove(
                "active"
            );
        }
    );


    if (botao) {

        botao.classList.add(
            "active"
        );
    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   23. MENSAGENS
========================================================= */

function mostrarMensagem(
    id,
    mensagem,
    tipo
) {

    const elemento =
        document.getElementById(
            id
        );


    if (!elemento) {

        mostrarNotificacao(
            mensagem
        );

        return;
    }


    elemento.textContent =
        mensagem;


    elemento.className =
        tipo === "erro"
            ? "mensagem-erro"
            : "mensagem-sucesso";


    setTimeout(
        function () {

            elemento.textContent =
                "";

        },
        4000
    );
}


function limparMensagem(id) {

    const elemento =
        document.getElementById(
            id
        );


    if (elemento) {

        elemento.textContent =
            "";
    }
}


function definirTexto(
    id,
    valor
) {

    const elemento =
        document.getElementById(
            id
        );


    if (elemento) {

        elemento.textContent =
            valor;
    }
}


/* =========================================================
   24. NOTIFICAÇÃO
========================================================= */

function mostrarNotificacao(
    mensagem
) {

    const notificacao =
        document.createElement(
            "div"
        );


    notificacao.className =
        "notificacao";


    notificacao.textContent =
        mensagem;


    document.body.appendChild(
        notificacao
    );


    setTimeout(
        function () {

            notificacao.classList.add(
                "mostrar"
            );

        },
        20
    );


    setTimeout(
        function () {

            notificacao.classList.remove(
                "mostrar"
            );


            setTimeout(
                function () {

                    notificacao.remove();

                },
                300
            );

        },
        2800
    );
}


/* =========================================================
   25. SAIR
========================================================= */

function sair() {

    const confirmar =
        confirm(
            "Deseja realmente sair da sua conta?"
        );


    if (!confirmar) {
        return;
    }


    localStorage.removeItem(
        CHAVE_USUARIO
    );


    window.location.href =
        "../main/index.html";
}


/* =========================================================
   26. PROTEÇÃO
========================================================= */

window.addEventListener(
    "pageshow",
    function () {

        const usuarioAtual =
            lerJSON(
                CHAVE_USUARIO,
                null
            );


        if (
            !usuarioAtual ||
            usuarioAtual.tipo !== "aluno"
        ) {

            window.location.href =
                "../main/index.html";
        }
    }
);
/* =========================================================
   FECHAMENTO DAS JANELAS / MODAIS
   NÃO ALTERA NENHUM ID EXISTENTE
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* Fechar pelo botão X */
    document.addEventListener("click", function (evento) {

        const botao = evento.target.closest("button");

        if (!botao) {
            return;
        }

        const textoBotao =
            botao.textContent.trim().toLowerCase();

        /*
           Aceita os X que já existem no HTML,
           sem precisar mudar o ID ou o nome do botão.
        */
        if (
            textoBotao === "×" ||
            textoBotao === "x" ||
            textoBotao === "✕"
        ) {

            const modal =
                botao.closest(".modal");

            if (modal) {

                evento.preventDefault();
                evento.stopPropagation();

                modal.classList.remove("aberto");

            }

        }

    });


    /* Fechar ao clicar fora da caixa */
    document.addEventListener("click", function (evento) {

        if (
            evento.target.classList.contains("modal")
        ) {

            evento.target.classList.remove(
                "aberto"
            );

        }

    });


    /* Fechar com ESC */
    document.addEventListener(
        "keydown",
        function (evento) {

            if (evento.key === "Escape") {

                document
                    .querySelectorAll(".modal.aberto")
                    .forEach(function (modal) {

                        modal.classList.remove(
                            "aberto"
                        );

                    });

            }

        }
    );

});


/* =========================================================
   CANCELAR PEDIDO / RECLAMAÇÃO
========================================================= */

function cancelarPedido(id) {

    const confirmar =
        confirm(
            "Deseja realmente cancelar este pedido?"
        );

    if (!confirmar) {
        return;
    }


    /* Remove da lista de pedidos */
    dadosAluno.pedidos =
        dadosAluno.pedidos.filter(
            function (pedido) {

                return String(pedido.id)
                    !== String(id);

            }
        );


    /* Remove também da lista de reclamações */
    dadosAluno.reclamacoesNotas =
        dadosAluno.reclamacoesNotas.filter(
            function (reclamacao) {

                return String(reclamacao.id)
                    !== String(id);

            }
        );


    guardarJSON(
        CHAVE_DADOS_ALUNO,
        dadosAluno
    );


    carregarPedidos();


    mostrarNotificacao(
        "Pedido cancelado com sucesso!"
    );
}