
const SALAS_INSTITUICAO = 16;

const LABORATORIOS_INSTITUICAO = 6;

const CURSOS_PADRAO = [
    "Frio e Climatização",
    "Informática",
    "Electromecânica",
    "Electricidade"
];

const PERIODOS_PADRAO = [
    "Manhã",
    "Tarde"
];

const CLASSES_PADRAO = [
    "10ª Classe",
    "11ª Classe",
    "12ª Classe",
    "13ª Classe"
];

const ANOS_LECTIVOS_PADRAO = [
    "2025/2026",
    "2026/2027",
    "2027/2028",
    "2028/2029",
    "2029/2030"
];



const CHAVES = {

    contas: "contasCampusIPNK",

    usuario: "usuarioCampusIPNK",

    disciplinas: "disciplinasCampusIPNK",

    turmas: "turmasCampusIPNK",

    cursos: "cursosCampusIPNK",

    pedidos: "pedidosCampusIPNK",

    horarios: "horariosCampusIPNK",

    adminNome: "adminNomeCampusIPNK"

};


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    inicializarDados();

    configurarFormularios();

    carregarAdministrador();

    atualizarDashboard();

    preencherSelects();

    renderizarTudo();

});


/* =========================================================
   DADOS
========================================================= */

function obterDados(chave, valorPadrao = []) {

    try {

        const dados = localStorage.getItem(chave);

        if (!dados) {
            return valorPadrao;
        }

        return JSON.parse(dados);

    } catch (erro) {

        console.error(
            "Erro ao ler:",
            chave,
            erro
        );

        return valorPadrao;
    }
}


function guardarDados(chave, dados) {

    localStorage.setItem(
        chave,
        JSON.stringify(dados)
    );
}


/* =========================================================
   INICIALIZAR
========================================================= */

function inicializarDados() {

    let contas =
        obterDados(CHAVES.contas, []);

    if (!Array.isArray(contas)) {
        contas = [];
    }

    guardarDados(
        CHAVES.contas,
        contas
    );


    let disciplinas =
        obterDados(CHAVES.disciplinas, []);

    if (!Array.isArray(disciplinas)) {
        disciplinas = [];
    }

    guardarDados(
        CHAVES.disciplinas,
        disciplinas
    );


    let turmas =
        obterDados(CHAVES.turmas, []);

    if (!Array.isArray(turmas)) {
        turmas = [];
    }

    guardarDados(
        CHAVES.turmas,
        turmas
    );


    let cursos =
        obterDados(CHAVES.cursos, []);

    if (!Array.isArray(cursos)) {
        cursos = [];
    }

    /*
       Os 4 cursos da instituição entram automaticamente
       caso ainda não existam.
    */

    CURSOS_PADRAO.forEach(function (nomeCurso) {

        const existe =
            cursos.some(function (curso) {

                return curso.nome === nomeCurso;

            });

        if (!existe) {

            cursos.push({
                id: gerarId(),
                nome: nomeCurso
            });

        }

    });

    guardarDados(
        CHAVES.cursos,
        cursos
    );


    if (!localStorage.getItem(CHAVES.pedidos)) {

        guardarDados(
            CHAVES.pedidos,
            []
        );

    }


    if (!localStorage.getItem(CHAVES.horarios)) {

        guardarDados(
            CHAVES.horarios,
            []
        );

    }


    if (!localStorage.getItem(CHAVES.adminNome)) {

        localStorage.setItem(
            CHAVES.adminNome,
            "Administrador"
        );

    }

}


function gerarId() {

    return Date.now() +
        Math.floor(
            Math.random() * 100000
        );

}


/* =========================================================
   MENU
========================================================= */

function mostrarPagina(nomePagina, botao = null) {

    const paginas =
        document.querySelectorAll(".pagina");

    paginas.forEach(function (pagina) {

        pagina.classList.remove("ativa");

    });


    const pagina =
        document.getElementById(nomePagina);

    if (!pagina) {

        console.error(
            "Página não encontrada:",
            nomePagina
        );

        return;
    }


    pagina.classList.add("ativa");


    const botoes =
        document.querySelectorAll(".menu-item");

    botoes.forEach(function (item) {

        item.classList.remove("active");

    });


    if (botao) {

        botao.classList.add("active");

    } else {

        botoes.forEach(function (item) {

            const texto =
                item.textContent
                    .trim()
                    .toLowerCase();

            if (
                texto.includes(nomePagina.toLowerCase())
            ) {

                item.classList.add("active");

            }

        });

    }


    alterarTitulo(nomePagina);


    if (window.innerWidth <= 850) {

        const sidebar =
            document.getElementById("5yp6kt");

        if (sidebar) {

            sidebar.classList.remove(
                "menu-aberto"
            );

        }

    }


    renderizarTudo();

}


function alterarTitulo(nomePagina) {

    const titulos = {

        inicio: "Painel do Administrador",

        alunos: "Gestão de Alunos",

        professores: "Gestão de Professores",

        secretaria: "Gestão da Secretaria",

        disciplinas: "Disciplinas",

        turmas: "Turmas",

        cursos: "Cursos",

        horarios: "Horários",

        pedidos: "Pedidos",

        configuracoes: "Configurações"

    };


    const elemento =
        document.getElementById(
            "tituloPagina"
        );

    if (elemento) {

        elemento.textContent =
            titulos[nomePagina] ||
            "Painel do Administrador";

    }

}


function abrirMenuAdmin() {

    const sidebar =
        document.getElementById("5yp6kt");

    if (!sidebar) {
        return;
    }

    sidebar.classList.toggle(
        "menu-aberto"
    );

}


/* =========================================================
   ADMINISTRADOR
========================================================= */

function carregarAdministrador() {

    const nome =
        localStorage.getItem(
            CHAVES.adminNome
        ) ||
        "Administrador";


    const nomeElemento =
        document.getElementById(
            "nomeAdministrador"
        );

    if (nomeElemento) {

        nomeElemento.textContent =
            nome;

    }


    const avatar =
        document.getElementById(
            "admin-avatar"
        );

    if (avatar) {

        avatar.textContent =
            nome
                .charAt(0)
                .toUpperCase();

    }


    const config =
        document.getElementById(
            "adminNomeConfig"
        );

    if (config) {

        config.value = nome;

    }

}


function guardarNomeAdministrador() {

    const input =
        document.getElementById(
            "adminNomeConfig"
        );

    if (!input) {
        return;
    }


    const nome =
        input.value.trim();


    if (!nome) {

        mostrarNotificacao(
            "Digite o nome do administrador."
        );

        return;

    }


    localStorage.setItem(
        CHAVES.adminNome,
        nome
    );


    carregarAdministrador();

    mostrarNotificacao(
        "Nome do administrador atualizado."
    );

}


/* =========================================================
   DASHBOARD
========================================================= */

function atualizarDashboard() {

    const contas =
        obterDados(
            CHAVES.contas,
            []
        );

    const disciplinas =
        obterDados(
            CHAVES.disciplinas,
            []
        );

    const turmas =
        obterDados(
            CHAVES.turmas,
            []
        );

    const cursos =
        obterDados(
            CHAVES.cursos,
            []
        );


    const alunos =
        contas.filter(function (conta) {

            return conta.tipo === "aluno";

        });


    const professores =
        contas.filter(function (conta) {

            return conta.tipo === "professor";

        });


    const secretaria =
        contas.filter(function (conta) {

            return conta.tipo === "secretaria";

        });


    const classes =
        [...new Set(
            turmas
                .map(function (turma) {
                    return turma.classe;
                })
                .filter(Boolean)
        )];


    const periodos =
        [...new Set(
            turmas
                .map(function (turma) {
                    return turma.periodo;
                })
                .filter(Boolean)
        )];


    definirTexto(
        "totalAlunos",
        alunos.length
    );

    definirTexto(
        "totalProfessores",
        professores.length
    );

    definirTexto(
        "totalSecretaria",
        secretaria.length
    );

    definirTexto(
        "totalDisciplinas",
        disciplinas.length
    );

    definirTexto(
        "totalTurmas",
        turmas.length
    );

    definirTexto(
        "totalClasses",
        classes.length
    );

    definirTexto(
        "totalPeriodos",
        periodos.length
    );

    definirTexto(
        "totalSalas",
        SALAS_INSTITUICAO
    );

    definirTexto(
        "totalLaboratorios",
        LABORATORIOS_INSTITUICAO
    );

    definirTexto(
        "totalCursos",
        cursos.length
    );

}


function definirTexto(id, valor) {

    const elemento =
        document.getElementById(id);

    if (elemento) {

        elemento.textContent =
            valor;

    }

}


function preencherSelects() {

    preencherSelectClasses(
        "alunoClasse"
    );

    preencherSelectClasses(
        "turmaClasse"
    );


    preencherSelectCursos(
        "alunoCurso"
    );

    preencherSelectCursos(
        "turmaCurso"
    );


    preencherSelectDisciplinas(
        "professorDisciplina"
    );


    preencherSelectSalas(
        "turmaSala"
    );


    preencherSelectPeriodos(
        "turmaPeriodo"
    );


    preencherSelectAnos(
        "alunoAnoLectivo"
    );

    preencherSelectAnos(
        "turmaAnoLectivo"
    );

}


function preencherSelectClasses(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione a classe</option>';


    CLASSES_PADRAO.forEach(function (classe) {

        const option =
            document.createElement("option");

        option.value = classe;

        option.textContent = classe;

        select.appendChild(option);

    });

}


function obterCursos() {

    return obterDados(
        CHAVES.cursos,
        []
    );

}


function preencherSelectCursos(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione o curso</option>';


    obterCursos().forEach(function (curso) {

        const option =
            document.createElement("option");

        option.value =
            curso.nome;

        option.textContent =
            curso.nome;

        select.appendChild(option);

    });

}


function preencherSelectDisciplinas(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione a disciplina</option>';


    const disciplinas =
        obterDados(
            CHAVES.disciplinas,
            []
        );


    disciplinas.forEach(function (disciplina) {

        const option =
            document.createElement("option");

        option.value =
            disciplina.nome;

        option.textContent =
            disciplina.nome;

        select.appendChild(option);

    });

}


function preencherSelectSalas(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione a sala</option>';


    for (
        let i = 1;
        i <= SALAS_INSTITUICAO;
        i++
    ) {

        const option =
            document.createElement("option");

        option.value =
            "Sala " + i;

        option.textContent =
            "Sala " + i;

        select.appendChild(option);

    }

}


function preencherSelectPeriodos(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione o período</option>';


    PERIODOS_PADRAO.forEach(function (periodo) {

        const option =
            document.createElement("option");

        option.value =
            periodo;

        option.textContent =
            periodo;

        select.appendChild(option);

    });

}


function preencherSelectAnos(id) {

    const select =
        document.getElementById(id);

    if (!select) {
        return;
    }


    select.innerHTML =
        '<option value="">Selecione o ano lectivo</option>';


    ANOS_LECTIVOS_PADRAO.forEach(function (ano) {

        const option =
            document.createElement("option");

        option.value =
            ano;

        option.textContent =
            ano;

        select.appendChild(option);

    });

}


/* =========================================================
   MODAL ALUNO
========================================================= */

function abrirCadastroAluno() {

    preencherSelects();

    abrirModal("modalAluno");

}


function fecharModalAluno() {

    fecharModal("modalAluno");

}


function abrirModal(id) {

    const modal =
        document.getElementById(id);

    if (modal) {

        modal.classList.add(
            "aberto"
        );

    }

}


function fecharModal(id) {

    const modal =
        document.getElementById(id);

    if (modal) {

        modal.classList.remove(
            "aberto"
        );

    }

}


function configurarFormularios() {

    const formAluno =
        document.getElementById(
            "formAluno"
        );

    if (formAluno) {

        formAluno.addEventListener(
            "submit",
            cadastrarAluno
        );

    }


    const formProfessor =
        document.getElementById(
            "formProfessor"
        );

    if (formProfessor) {

        formProfessor.addEventListener(
            "submit",
            cadastrarProfessor
        );

    }


    const formSecretaria =
        document.getElementById(
            "formSecretaria"
        );

    if (formSecretaria) {

        formSecretaria.addEventListener(
            "submit",
            cadastrarSecretaria
        );

    }


    document.querySelectorAll(".modal")
        .forEach(function (modal) {

            modal.addEventListener(
                "click",
                function (evento) {

                    if (
                        evento.target === modal
                    ) {

                        modal.classList.remove(
                            "aberto"
                        );

                    }

                }
            );

        });

}


function cadastrarAluno(evento) {

    evento.preventDefault();


    const nome =
        valor("alunoNome");

    const email =
        valor("alunoEmail");

    const telefone =
        valor("alunoTelefone");

    const classe =
        valor("alunoClasse");

    const curso =
        valor("alunoCurso");

    const turmaId =
        valor("alunoTurma");

    const anoLectivo =
        valor("alunoAnoLectivo");


    if (
        !nome ||
        !email ||
        !telefone ||
        !classe ||
        !curso ||
        !turmaId ||
        !anoLectivo
    ) {

        mostrarMensagem(
            "mensagemAluno",
            "Preencha todos os campos.",
            "erro"
        );

        return;

    }


    const turmas =
        obterDados(
            CHAVES.turmas,
            []
        );


    const turma =
        turmas.find(function (item) {

            return String(item.id) ===
                String(turmaId);

        });


    if (!turma) {

        mostrarMensagem(
            "mensagemAluno",
            "A turma selecionada não existe.",
            "erro"
        );

        return;

    }


    if (
        turma.classe !== classe ||
        turma.curso !== curso ||
        turma.anoLectivo !== anoLectivo
    ) {

        mostrarMensagem(
            "mensagemAluno",
            "A turma não corresponde à classe, curso e ano lectivo selecionados.",
            "erro"
        );

        return;

    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const emailExiste =
        contas.some(function (conta) {

            return (
                conta.email &&
                conta.email.toLowerCase() ===
                email.toLowerCase()
            );

        });


    if (emailExiste) {

        mostrarMensagem(
            "mensagemAluno",
            "Já existe uma conta com este email.",
            "erro"
        );

        return;

    }


    const novoAluno = {

        id: gerarId(),

        nome: nome,

        email: email,

        telefone: telefone,

        classe: classe,

        curso: curso,

        turma: turma.nome,

        turmaId: turma.id,

        sala: turma.sala,

        periodo: turma.periodo,

        anoLectivo: anoLectivo,

        tipo: "aluno",

        senha: "2026"

    };


    contas.push(novoAluno);


    guardarDados(
        CHAVES.contas,
        contas
    );


    mostrarMensagem(
        "mensagemAluno",
        "Aluno cadastrado com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Aluno cadastrado com sucesso."
    );


    atualizarDashboard();

    renderizarAlunos();

    evento.target.reset();

}


/* =========================================================
   MODAL PROFESSOR
========================================================= */

function abrirCadastroProfessor() {

    preencherSelectDisciplinas(
        "professorDisciplina"
    );

    abrirModal(
        "modalProfessor"
    );

}


function fecharModalProfessor() {

    fecharModal(
        "modalProfessor"
    );

}


function cadastrarProfessor(evento) {

    evento.preventDefault();


    const nome =
        valor("professorNome");

    const email =
        valor("professorEmail");

    const telefone =
        valor("professorTelefone");

    const disciplina =
        valor("professorDisciplina");


    if (
        !nome ||
        !email ||
        !telefone ||
        !disciplina
    ) {

        mostrarMensagem(
            "mensagemProfessor",
            "Preencha todos os campos.",
            "erro"
        );

        return;

    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const emailExiste =
        contas.some(function (conta) {

            return (
                conta.email &&
                conta.email.toLowerCase() ===
                email.toLowerCase()
            );

        });


    if (emailExiste) {

        mostrarMensagem(
            "mensagemProfessor",
            "Já existe uma conta com este email.",
            "erro"
        );

        return;

    }


    contas.push({

        id: gerarId(),

        nome: nome,

        email: email,

        telefone: telefone,

        disciplina: disciplina,

        tipo: "professor",

        senha: "2026"

    });


    guardarDados(
        CHAVES.contas,
        contas
    );


    mostrarMensagem(
        "mensagemProfessor",
        "Professor cadastrado com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Professor cadastrado."
    );


    atualizarDashboard();

    renderizarProfessores();

    evento.target.reset();

}


function abrirCadastroSecretaria() {

    abrirModal(
        "modalSecretaria"
    );

}


function fecharModalSecretaria() {

    fecharModal(
        "modalSecretaria"
    );

}


function cadastrarSecretaria(evento) {

    evento.preventDefault();


    const nome =
        valor("secretariaNome");

    const email =
        valor("secretariaEmail");

    const telefone =
        valor("secretariaTelefone");


    if (
        !nome ||
        !email ||
        !telefone
    ) {

        mostrarMensagem(
            "mensagemSecretaria",
            "Preencha todos os campos.",
            "erro"
        );

        return;

    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const emailExiste =
        contas.some(function (conta) {

            return (
                conta.email &&
                conta.email.toLowerCase() ===
                email.toLowerCase()
            );

        });


    if (emailExiste) {

        mostrarMensagem(
            "mensagemSecretaria",
            "Já existe uma conta com este email.",
            "erro"
        );

        return;

    }


    contas.push({

        id: gerarId(),

        nome: nome,

        email: email,

        telefone: telefone,

        tipo: "secretaria",

        senha: "2026"

    });


    guardarDados(
        CHAVES.contas,
        contas
    );


    mostrarMensagem(
        "mensagemSecretaria",
        "Secretária cadastrada com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Secretária cadastrada."
    );


    atualizarDashboard();

    renderizarSecretaria();

    evento.target.reset();

}


/* =========================================================
   DISCIPLINAS
========================================================= */

function abrirModalDisciplina() {

    limparMensagem(
        "mensagemDisciplina"
    );

    abrirModal(
        "modalDisciplina"
    );

}


function fecharModalDisciplina() {

    fecharModal(
        "modalDisciplina"
    );

}


function adicionarDisciplina() {

    const input =
        document.getElementById(
            "disciplinaNome"
        );


    if (!input) {
        return;
    }


    const nome =
        input.value.trim();


    if (!nome) {

        mostrarMensagem(
            "mensagemDisciplina",
            "Digite o nome da disciplina.",
            "erro"
        );

        return;

    }


    const disciplinas =
        obterDados(
            CHAVES.disciplinas,
            []
        );


    const existe =
        disciplinas.some(function (disciplina) {

            return (
                disciplina.nome.toLowerCase() ===
                nome.toLowerCase()
            );

        });


    if (existe) {

        mostrarMensagem(
            "mensagemDisciplina",
            "Esta disciplina já existe.",
            "erro"
        );

        return;

    }


    disciplinas.push({

        id: gerarId(),

        nome: nome

    });


    guardarDados(
        CHAVES.disciplinas,
        disciplinas
    );


    input.value = "";


    mostrarMensagem(
        "mensagemDisciplina",
        "Disciplina adicionada com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Disciplina adicionada."
    );


    preencherSelectDisciplinas(
        "professorDisciplina"
    );

    atualizarDashboard();

    renderizarDisciplinas();

}


/* =========================================================
   TURMAS
========================================================= */

function abrirModalTurma() {

    preencherSelects();

    limparMensagem(
        "mensagemTurma"
    );

    abrirModal(
        "modalTurma"
    );

}


function fecharModalTurma() {

    fecharModal(
        "modalTurma"
    );

}


function adicionarTurma() {

    const nome =
        valor("turmaNome");

    const sala =
        valor("turmaSala");

    const curso =
        valor("turmaCurso");

    const classe =
        valor("turmaClasse");

    const periodo =
        valor("turmaPeriodo");

    const anoLectivo =
        valor("turmaAnoLectivo");


    if (
        !nome ||
        !sala ||
        !curso ||
        !classe ||
        !periodo ||
        !anoLectivo
    ) {

        mostrarMensagem(
            "mensagemTurma",
            "Preencha todos os critérios da turma.",
            "erro"
        );

        return;

    }


    const turmas =
        obterDados(
            CHAVES.turmas,
            []
        );


    const nomeExiste =
        turmas.some(function (turma) {

            return (
                turma.nome.toLowerCase() ===
                nome.toLowerCase() &&
                turma.anoLectivo ===
                anoLectivo
            );

        });


    if (nomeExiste) {

        mostrarMensagem(
            "mensagemTurma",
            "Já existe uma turma com este nome neste ano lectivo.",
            "erro"
        );

        return;

    }


    const salaOcupada =
        turmas.some(function (turma) {

            return (
                turma.sala === sala &&
                turma.periodo === periodo &&
                turma.anoLectivo === anoLectivo
            );

        });


    if (salaOcupada) {

        mostrarMensagem(
            "mensagemTurma",
            "Esta sala já está atribuída a outra turma neste período e ano lectivo.",
            "erro"
        );

        return;

    }


    turmas.push({

        id: gerarId(),

        nome: nome,

        sala: sala,

        curso: curso,

        classe: classe,

        periodo: periodo,

        anoLectivo: anoLectivo

    });


    guardarDados(
        CHAVES.turmas,
        turmas
    );


    mostrarMensagem(
        "mensagemTurma",
        "Turma criada com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Turma criada com sucesso."
    );


    atualizarDashboard();

    preencherSelects();

    renderizarTurmas();

    renderizarHorarios();


    document.getElementById(
        "turmaNome"
    ).value = "";

}


/* =========================================================
   CURSOS
========================================================= */

function abrirModalCurso() {

    limparMensagem(
        "mensagemCurso"
    );

    abrirModal(
        "modalCurso"
    );

}


function fecharModalCurso() {

    fecharModal(
        "modalCurso"
    );

}


function adicionarCurso() {

    const input =
        document.getElementById(
            "cursoNome"
        );


    if (!input) {
        return;
    }


    const nome =
        input.value.trim();


    if (!nome) {

        mostrarMensagem(
            "mensagemCurso",
            "Digite o nome do curso.",
            "erro"
        );

        return;

    }


    const cursos =
        obterCursos();


    const existe =
        cursos.some(function (curso) {

            return (
                curso.nome.toLowerCase() ===
                nome.toLowerCase()
            );

        });


    if (existe) {

        mostrarMensagem(
            "mensagemCurso",
            "Este curso já existe.",
            "erro"
        );

        return;

    }


    cursos.push({

        id: gerarId(),

        nome: nome

    });


    guardarDados(
        CHAVES.cursos,
        cursos
    );


    input.value = "";


    mostrarMensagem(
        "mensagemCurso",
        "Curso adicionado com sucesso.",
        "sucesso"
    );


    mostrarNotificacao(
        "Curso adicionado."
    );


    preencherSelectCursos(
        "alunoCurso"
    );

    preencherSelectCursos(
        "turmaCurso"
    );

    atualizarDashboard();

    renderizarCursos();

}


/* =========================================================
   RENDERIZAR ALUNOS
========================================================= */

function renderizarAlunos() {

    const container =
        document.getElementById(
            "listaAlunos"
        );

    if (!container) {
        return;
    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const alunos =
        contas.filter(function (conta) {

            return conta.tipo === "aluno";

        });


    if (alunos.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhum aluno cadastrado."
            );

        return;

    }


    container.innerHTML = "";


    alunos.forEach(function (aluno) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    ${inicial(aluno.nome)}
                </div>

                <div>

                    <h3>
                        ${esc(aluno.nome)}
                    </h3>

                    <p>
                        ${esc(aluno.email)}
                        <br>

                        ${esc(aluno.telefone)}
                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    ${esc(aluno.classe || "N/D")}
                </span>

                <span class="tag">
                    ${esc(aluno.curso || "N/D")}
                </span>

                <span class="tag">
                    ${esc(aluno.turma || "N/D")}
                </span>

                <span class="tag">
                    ${esc(aluno.anoLectivo || "N/D")}
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR PROFESSORES
========================================================= */

function renderizarProfessores() {

    const container =
        document.getElementById(
            "listaProfessores"
        );

    if (!container) {
        return;
    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const professores =
        contas.filter(function (conta) {

            return conta.tipo === "professor";

        });


    if (professores.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhum professor cadastrado."
            );

        return;

    }


    container.innerHTML = "";


    professores.forEach(function (professor) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    ${inicial(professor.nome)}
                </div>

                <div>

                    <h3>
                        ${esc(professor.nome)}
                    </h3>

                    <p>
                        ${esc(professor.email)}
                        <br>

                        ${esc(professor.telefone)}
                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    ${esc(professor.disciplina || "Sem disciplina")}
                </span>

                <span class="tag">
                    Professor
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR SECRETARIA
========================================================= */

function renderizarSecretaria() {

    const container =
        document.getElementById(
            "listaSecretaria"
        );

    if (!container) {
        return;
    }


    const contas =
        obterDados(
            CHAVES.contas,
            []
        );


    const funcionarios =
        contas.filter(function (conta) {

            return conta.tipo === "secretaria";

        });


    if (funcionarios.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhuma secretária cadastrada."
            );

        return;

    }


    container.innerHTML = "";


    funcionarios.forEach(function (funcionario) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    ${inicial(funcionario.nome)}
                </div>

                <div>

                    <h3>
                        ${esc(funcionario.nome)}
                    </h3>

                    <p>
                        ${esc(funcionario.email)}
                        <br>

                        ${esc(funcionario.telefone)}
                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    Secretaria
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR DISCIPLINAS
========================================================= */

function renderizarDisciplinas() {

    const container =
        document.getElementById(
            "listaDisciplinas"
        );

    if (!container) {
        return;
    }


    const disciplinas =
        obterDados(
            CHAVES.disciplinas,
            []
        );


    if (disciplinas.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhuma disciplina cadastrada."
            );

        return;

    }


    container.innerHTML = "";


    disciplinas.forEach(function (disciplina) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    📚
                </div>

                <div>

                    <h3>
                        ${esc(disciplina.nome)}
                    </h3>

                    <p>
                        Disciplina académica
                    </p>

                </div>

            </div>

            <div class="item-detalhes">

                <span class="tag">
                    Ativa
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR TURMAS
========================================================= */

function renderizarTurmas() {

    const container =
        document.getElementById(
            "listaTurmas"
        );

    if (!container) {
        return;
    }


    const turmas =
        obterDados(
            CHAVES.turmas,
            []
        );


    if (turmas.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhuma turma cadastrada."
            );

        return;

    }


    container.innerHTML = "";


    turmas.forEach(function (turma) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    👥
                </div>

                <div>

                    <h3>
                        ${esc(turma.nome)}
                    </h3>

                    <p>

                        ${esc(turma.classe || "N/D")}
                        ·
                        ${esc(turma.curso || "N/D")}

                        <br>

                        ${esc(turma.sala || "N/D")}
                        ·
                        ${esc(turma.periodo || "N/D")}

                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    ${esc(turma.anoLectivo || "N/D")}
                </span>

                <span class="tag">
                    ${esc(turma.curso || "N/D")}
                </span>

                <span class="tag">
                    ${esc(turma.classe || "N/D")}
                </span>

                <span class="tag">
                    ${esc(turma.sala || "N/D")}
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR CURSOS
========================================================= */

function renderizarCursos() {

    const container =
        document.getElementById(
            "listaCursos"
        );

    if (!container) {
        return;
    }


    const cursos =
        obterCursos();


    if (cursos.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhum curso cadastrado."
            );

        return;

    }


    container.innerHTML = "";


    cursos.forEach(function (curso) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    🎓
                </div>

                <div>

                    <h3>
                        ${esc(curso.nome)}
                    </h3>

                    <p>
                        Curso do Campus IPNK
                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    Curso
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   HORÁRIOS
========================================================= */

function renderizarHorarios() {

    const container =
        document.getElementById(
            "listaHorarios"
        );

    if (!container) {
        return;
    }


    const turmas =
        obterDados(
            CHAVES.turmas,
            []
        );


    if (turmas.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Ainda não existem turmas para organizar os horários."
            );

        return;

    }


    container.innerHTML = "";


    turmas.forEach(function (turma) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    🕐
                </div>

                <div>

                    <h3>
                        ${esc(turma.nome)}
                    </h3>

                    <p>

                        ${esc(turma.curso || "N/D")}
                        ·
                        ${esc(turma.classe || "N/D")}

                        <br>

                        ${esc(turma.sala || "N/D")}
                        ·
                        ${esc(turma.periodo || "N/D")}

                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    ${esc(turma.anoLectivo || "N/D")}
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


function renderizarPedidos() {

    const container =
        document.getElementById(
            "listaPedidos"
        );

    if (!container) {
        return;
    }


    const pedidos =
        obterDados(
            CHAVES.pedidos,
            []
        );


    if (pedidos.length === 0) {

        container.innerHTML =
            criarSemDados(
                "Nenhum pedido registado."
            );

        return;

    }


    container.innerHTML = "";


    pedidos.forEach(function (pedido) {

        const item =
            document.createElement("div");

        item.className =
            "item-lista";


        item.innerHTML = `

            <div class="item-principal">

                <div class="item-icone">
                    📩
                </div>

                <div>

                    <h3>
                        ${esc(
                            pedido.titulo ||
                            pedido.assunto ||
                            "Pedido"
                        )}
                    </h3>

                    <p>
                        ${esc(
                            pedido.mensagem ||
                            pedido.descricao ||
                            "Sem descrição."
                        )}
                    </p>

                </div>

            </div>


            <div class="item-detalhes">

                <span class="tag">
                    ${esc(
                        pedido.estado ||
                        pedido.status ||
                        "Pendente"
                    )}
                </span>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   RENDERIZAR TUDO
========================================================= */

function renderizarTudo() {

    renderizarAlunos();

    renderizarProfessores();

    renderizarSecretaria();

    renderizarDisciplinas();

    renderizarTurmas();

    renderizarCursos();

    renderizarHorarios();

    renderizarPedidos();

    atualizarDashboard();

}


function mostrarMensagem(
    id,
    texto,
    tipo
) {

    const elemento =
        document.getElementById(id);

    if (!elemento) {
        return;
    }


    elemento.textContent =
        texto;

    elemento.className =
        "mensagem " +
        tipo;

}


function limparMensagem(id) {

    const elemento =
        document.getElementById(id);

    if (!elemento) {
        return;
    }


    elemento.textContent = "";

    elemento.className =
        "mensagem";

}


function mostrarNotificacao(texto) {

    const elemento =
        document.getElementById(
            "notificacaoAdmin"
        );

    if (!elemento) {
        return;
    }


    elemento.textContent =
        texto;

    elemento.classList.add(
        "mostrar"
    );


    setTimeout(function () {

        elemento.classList.remove(
            "mostrar"
        );

    }, 3000);

}


/* =========================================================
   FUNÇÕES AUXILIARES
========================================================= */

function valor(id) {

    const elemento =
        document.getElementById(id);

    if (!elemento) {
        return "";
    }

    return elemento.value.trim();

}


function inicial(nome) {

    if (!nome) {
        return "A";
    }

    return nome
        .trim()
        .charAt(0)
        .toUpperCase();

}


function esc(texto) {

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


function criarSemDados(texto) {

    return `
        <div class="sem-dados">
            ${esc(texto)}
        </div>
    `;

}


function sair() {

    localStorage.removeItem(
        CHAVES.usuario
    );

    window.location.href =
        "../main/login.html";

}