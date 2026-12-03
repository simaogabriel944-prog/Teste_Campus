const contasPadrao = [
    {
        nome: "Gabriel Simão",
        senha: "2026",
        tipo: "aluno",
        matricula: "IPNK2026001",
        dataNascimento: "",
        genero: "Masculino",
        email: "",
        telefone: "",
        classe: "12ª",
        curso: "Informática",
        turma: "",
        anoLectivo: "2026"
    },

    {
        nome: "José João",
        senha: "2026",
        tipo: "aluno",
        matricula: "IPNK2026002",
        dataNascimento: "",
        genero: "Masculino",
        email: "",
        telefone: "",
        classe: "12ª",
        curso: "Informática",
        turma: "",
        anoLectivo: "2026"
    },

    {
        nome: "Geraldo Baltazar",
        senha: "2026",
        tipo: "aluno",
        matricula: "IPNK2026003",
        dataNascimento: "",
        genero: "Masculino",
        email: "",
        telefone: "",
        classe: "12ª",
        curso: "Informática",
        turma: "",
        anoLectivo: "2026"
    },

    {
        nome: "Carla Susso",
        senha: "2026",
        tipo: "aluno",
        matricula: "IPNK2026004",
        dataNascimento: "",
        genero: "Femenina",
        email: "",
        telefone: "",
        classe: "12ª",
        curso: "Informática",
        turma: "",
        anoLectivo: "2026"
    },

    {
        nome: "Maria Povas",
        senha: "2026",
        tipo: "aluno",
        matricula: "IPNK2026005",
        dataNascimento: "",
        genero: "Femenina",
        email: "",
        telefone: "",
        classe: "12ª",
        curso: "Informática",
        turma: "",
        anoLectivo: "2026"
    },

    {
        nome: "Admin",
        senha: "2026",
        tipo: "admin"
    },

    {
        nome: "Secr",
        senha: "2026",
        tipo: "secretaria"
    },

    {
        nome: "Gildo Neves",
        senha: "2026",
        tipo: "professor"
    }
];


/* =========================================================
   ELEMENTOS
========================================================= */

const authContainer =
    document.getElementById("authContainer");

const loginForm =
    document.getElementById("loginForm");

const cadastroForm =
    document.getElementById("cadastroForm");

const abrirCadastro =
    document.getElementById("abrirCadastro");

const voltarLogin =
    document.getElementById("voltarLogin");

const togglePassword =
    document.getElementById("togglePassword");

const toggleCadastroPassword =
    document.getElementById("toggleCadastroPassword");

const esqueciSenha =
    document.getElementById("esqueciSenha");

const modalRecuperacao =
    document.getElementById("modalRecuperacao");

const fecharModal =
    document.getElementById("fecharModal");

const verificarConta =
    document.getElementById("verificarConta");

const alterarSenha =
    document.getElementById("alterarSenha");

const abrirCadastroNotificacao =
    document.getElementById("abrirCadastroNotificacao");

const fecharNotificacao =
    document.getElementById("fecharNotificacao");

const notificacaoTentativas =
    document.getElementById("notificacaoTentativas");


/* =========================================================
   VARIÁVEIS
========================================================= */

let tentativas = 0;

let contaRecuperacao = null;


/* =========================================================
   FUNÇÕES AUXILIARES
========================================================= */

function normalizarTexto(texto) {
    return String(texto || "")
        .trim()
        .toLowerCase();
}


function obterContasCadastradas() {

    const dados =
        localStorage.getItem("contasCampusIPNK");

    if (!dados) {
        return [];
    }

    try {

        const contas =
            JSON.parse(dados);

        return Array.isArray(contas)
            ? contas
            : [];

    } catch (erro) {

        console.error(
            "Erro ao ler contas:",
            erro
        );

        return [];
    }
}


function guardarContas(contas) {

    localStorage.setItem(
        "contasCampusIPNK",
        JSON.stringify(contas)
    );
}


function todasAsContas() {

    const contasLocais =
        obterContasCadastradas();

    return [
        ...contasPadrao,
        ...contasLocais
    ];
}


/* =========================================================
   MOSTRAR MENSAGENS
========================================================= */

function mostrarMensagem(elemento, mensagem, tipo) {

    if (!elemento) {
        return;
    }

    elemento.textContent = mensagem;

    elemento.classList.remove(
        "error",
        "success"
    );

    elemento.classList.add(tipo);

    elemento.style.display = "block";
}


function limparMensagem(elemento) {

    if (!elemento) {
        return;
    }

    elemento.textContent = "";

    elemento.classList.remove(
        "error",
        "success"
    );

    elemento.style.display = "none";
}


/* =========================================================
   ENCONTRAR CONTA
========================================================= */

function procurarConta(nome, tipo, senha) {

    const nomeNormalizado =
        normalizarTexto(nome);

    const tipoNormalizado =
        normalizarTexto(tipo);

    const senhaInformada =
        String(senha || "").trim();


    const contas =
        todasAsContas();


    return contas.find(conta => {

        return (
            normalizarTexto(conta.nome)
            === nomeNormalizado

            &&

            normalizarTexto(conta.tipo)
            === tipoNormalizado

            &&

            String(conta.senha)
            === senhaInformada
        );

    });
}


/* =========================================================
   PROCURAR CONTA SEM SENHA
========================================================= */

function procurarContaSemSenha(nome, tipo) {

    const nomeNormalizado =
        normalizarTexto(nome);

    const tipoNormalizado =
        normalizarTexto(tipo);


    return todasAsContas().find(conta => {

        return (
            normalizarTexto(conta.nome)
            === nomeNormalizado

            &&

            normalizarTexto(conta.tipo)
            === tipoNormalizado
        );

    });
}


/* =========================================================
   ABRIR PAINEL
========================================================= */

function abrirPainel(conta) {

    /*
       Guardamos o utilizador que acabou de iniciar sessão.
       O aluno.html poderá buscar estes dados depois.
    */

    localStorage.setItem(
        "usuarioCampusIPNK",
        JSON.stringify(conta)
    );


    switch (normalizarTexto(conta.tipo)) {

        case "aluno":
            window.location.href = "../pages/alunos.html";
            break;


        case "professor":
            window.location.href = "../pages/professores.html";
            break;


        case "secretaria":
            window.location.href = "../pages/secret.html";
            break;


        case "admin":
            window.location.href = "../pages/admi.html";
            break;


        default:

            mostrarMensagem(
                document.getElementById(
                    "mensagemLogin"
                ),
                "❌ Tipo de conta não reconhecido.",
                "error"
            );

            break;
    }
}


/* =========================================================
   ABRIR CADASTRO
========================================================= */

function mostrarCadastro() {

    limparMensagem(
        document.getElementById(
            "mensagemLogin"
        )
    );

    limparMensagem(
        document.getElementById(
            "mensagemCadastro"
        )
    );

    authContainer.classList.add(
        "cadastro-mode"
    );
}


function mostrarLogin() {

    limparMensagem(
        document.getElementById(
            "mensagemLogin"
        )
    );

    limparMensagem(
        document.getElementById(
            "mensagemCadastro"
        )
    );

    authContainer.classList.remove(
        "cadastro-mode"
    );
}


if (abrirCadastro) {

    abrirCadastro.addEventListener(
        "click",
        mostrarCadastro
    );
}


if (voltarLogin) {

    voltarLogin.addEventListener(
        "click",
        mostrarLogin
    );
}


/* =========================================================
   MOSTRAR / OCULTAR SENHA - LOGIN
========================================================= */

if (togglePassword) {

    togglePassword.addEventListener(
        "click",
        function () {

            const campo =
                document.getElementById(
                    "password"
                );

            if (!campo) {
                return;
            }


            if (
                campo.type === "password"
            ) {

                campo.type = "text";

                this.textContent = "🙈";

            } else {

                campo.type = "password";

                this.textContent = "👁";
            }
        }
    );
}


/* =========================================================
   MOSTRAR / OCULTAR SENHA - CADASTRO
========================================================= */

if (toggleCadastroPassword) {

    toggleCadastroPassword.addEventListener(
        "click",
        function () {

            const campo =
                document.getElementById(
                    "senhaCadastro"
                );

            if (!campo) {
                return;
            }


            if (
                campo.type === "password"
            ) {

                campo.type = "text";

                this.textContent = "🙈";

            } else {

                campo.type = "password";

                this.textContent = "👁";
            }
        }
    );
}


/* =========================================================
   LOGIN
========================================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (evento) {

            evento.preventDefault();


            const tipo =
                document.getElementById(
                    "tipoConta"
                ).value;


            const nome =
                document.getElementById(
                    "nomeUtilizador"
                ).value;


            const senha =
                document.getElementById(
                    "password"
                ).value;


            const mensagem =
                document.getElementById(
                    "mensagemLogin"
                );


            limparMensagem(mensagem);


            /* -----------------------------
               VALIDAÇÃO DOS CAMPOS
            ----------------------------- */

            if (
                !tipo ||
                !nome.trim() ||
                !senha.trim()
            ) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ Preencha todos os campos.",
                    "error"
                );

                return;
            }


            /* -----------------------------
               PROCURAR CONTA
            ----------------------------- */

            const conta =
                procurarConta(
                    nome,
                    tipo,
                    senha
                );


            /* -----------------------------
               CONTA NÃO ENCONTRADA
            ----------------------------- */

            if (!conta) {

                tentativas++;


                mostrarMensagem(
                    mensagem,
                    "❌ Utilizador ou palavra-passe incorretos.",
                    "error"
                );


                if (tentativas >= 4) {

                    setTimeout(() => {

                        abrirNotificacaoTentativas();

                    }, 300);

                }

                return;
            }


            /* -----------------------------
               LOGIN CORRETO
            ----------------------------- */

            tentativas = 0;


            mostrarMensagem(
                mensagem,
                "✅ Login efetuado com sucesso.",
                "success"
            );


            /*
               Guardar o utilizador atual.
            */

            localStorage.setItem(
                "usuarioCampusIPNK",
                JSON.stringify(conta)
            );


            setTimeout(() => {

                abrirPainel(conta);

            }, 700);

        }
    );
}


/* =========================================================
   CADASTRO DO ALUNO
========================================================= */

if (cadastroForm) {

    cadastroForm.addEventListener(
        "submit",
        function (evento) {

            evento.preventDefault();


            const mensagem =
                document.getElementById(
                    "mensagemCadastro"
                );


            limparMensagem(mensagem);


            /* =============================
               OBTER DADOS
            ============================== */

            const nome =
                document.getElementById(
                    "nomeCadastro"
                ).value.trim();


            const dataNascimento =
                document.getElementById(
                    "dataNascimento"
                ).value;


            const genero =
                document.getElementById(
                    "generoCadastro"
                ).value;


            const matricula =
                document.getElementById(
                    "matriculaCadastro"
                ).value.trim();


            const anoLectivo =
                document.getElementById(
                    "anoLectivo"
                ).value;


            const classe =
                document.getElementById(
                    "classeCadastro"
                ).value;


            const curso =
                document.getElementById(
                    "cursoCadastro"
                ).value;


            const turma =
                document.getElementById(
                    "turmaCadastro"
                ).value.trim();


            const email =
                document.getElementById(
                    "emailCadastro"
                ).value.trim();


            const telefone =
                document.getElementById(
                    "telefoneCadastro"
                ).value.trim();


            const senha =
                document.getElementById(
                    "senhaCadastro"
                ).value;


            const confirmarSenha =
                document.getElementById(
                    "confirmarSenha"
                ).value;


            /* =============================
               VALIDAÇÃO
            ============================== */

            if (
                !nome ||
                !dataNascimento ||
                !genero ||
                !matricula ||
                !anoLectivo ||
                !classe ||
                !curso ||
                !turma ||
                !email ||
                !telefone ||
                !senha ||
                !confirmarSenha
            ) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ Preencha todos os campos.",
                    "error"
                );

                return;
            }


            /* EMAIL */

            const emailValido =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailValido.test(email)
            ) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ Digite um e-mail válido.",
                    "error"
                );

                return;
            }


            /* SENHA */

            if (senha.length < 4) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ A palavra-passe deve ter pelo menos 4 caracteres.",
                    "error"
                );

                return;
            }


            /* CONFIRMAÇÃO */

            if (
                senha !== confirmarSenha
            ) {

                mostrarMensagem(
                    mensagem,
                    "❌ As palavras-passe não coincidem.",
                    "error"
                );

                return;
            }


            /* =============================
               CONTAS EXISTENTES
            ============================== */

            const contas =
                obterContasCadastradas();


            const contaExistente =
                todasAsContas().some(conta => {

                    return (
                        normalizarTexto(
                            conta.nome
                        )
                        ===
                        normalizarTexto(
                            nome
                        )
                    );
                });


            if (contaExistente) {

                mostrarMensagem(
                    mensagem,
                    "❌ Já existe uma conta com este nome.",
                    "error"
                );

                return;
            }


            /* MATRÍCULA */

            const matriculaExiste =
                todasAsContas().some(conta => {

                    return (
                        conta.matricula &&
                        normalizarTexto(
                            conta.matricula
                        )
                        ===
                        normalizarTexto(
                            matricula
                        )
                    );
                });


            if (matriculaExiste) {

                mostrarMensagem(
                    mensagem,
                    "❌ Este número de matrícula já está registado.",
                    "error"
                );

                return;
            }


            /* EMAIL */

            const emailExiste =
                todasAsContas().some(conta => {

                    return (
                        conta.email &&
                        normalizarTexto(
                            conta.email
                        )
                        ===
                        normalizarTexto(
                            email
                        )
                    );
                });


            if (emailExiste) {

                mostrarMensagem(
                    mensagem,
                    "❌ Este e-mail já está registado.",
                    "error"
                );

                return;
            }


            /* =============================
               CRIAR CONTA
            ============================== */

            const novaConta = {

                nome: nome,

                senha: senha,

                tipo: "aluno",

                matricula:
                    matricula,

                dataNascimento:
                    dataNascimento,

                genero:
                    genero,

                email:
                    email,

                telefone:
                    telefone,

                classe:
                    classe,

                curso:
                    curso,

                turma:
                    turma,

                anoLectivo:
                    anoLectivo
            };


            contas.push(
                novaConta
            );


            guardarContas(
                contas
            );


            /* =============================
               GUARDAR UTILIZADOR ATUAL
            ============================== */

            localStorage.setItem(
                "usuarioCampusIPNK",
                JSON.stringify(
                    novaConta
                )
            );


            /* =============================
               SUCESSO
            ============================== */

            mostrarMensagem(
                mensagem,
                "✅ Conta criada com sucesso!",
                "success"
            );


            const botao =
                cadastroForm.querySelector(
                    ".main-button"
                );


            if (botao) {
                botao.disabled = true;
            }


            /*
               Como este cadastro é exclusivamente
               de aluno, vai diretamente para
               aluno.html.
            */

            setTimeout(() => {

                window.location.href =
                    "aluno.html";

            }, 1000);

        }
    );
}


/* =========================================================
   RECUPERAÇÃO DE SENHA
========================================================= */

if (esqueciSenha) {

    esqueciSenha.addEventListener(
        "click",
        function () {

            if (!modalRecuperacao) {
                return;
            }


            modalRecuperacao.classList.add(
                "show"
            );


            limparMensagem(
                document.getElementById(
                    "mensagemRecuperacao"
                )
            );


            document.getElementById(
                "areaNovaSenha"
            ).classList.add(
                "hidden"
            );


            document.getElementById(
                "tipoRecuperacao"
            ).value = "";


            document.getElementById(
                "nomeRecuperacao"
            ).value = "";


            document.getElementById(
                "novaSenha"
            ).value = "";


            contaRecuperacao = null;
        }
    );
}


/* =========================================================
   FECHAR MODAL
========================================================= */

if (fecharModal) {

    fecharModal.addEventListener(
        "click",
        function () {

            modalRecuperacao.classList.remove(
                "show"
            );

        }
    );
}


/* FECHAR CLICANDO FORA */

if (modalRecuperacao) {

    modalRecuperacao.addEventListener(
        "click",
        function (evento) {

            if (
                evento.target ===
                modalRecuperacao
            ) {

                modalRecuperacao.classList.remove(
                    "show"
                );
            }
        }
    );
}


/* =========================================================
   VERIFICAR CONTA PARA RECUPERAÇÃO
========================================================= */

if (verificarConta) {

    verificarConta.addEventListener(
        "click",
        function () {

            const tipo =
                document.getElementById(
                    "tipoRecuperacao"
                ).value;


            const nome =
                document.getElementById(
                    "nomeRecuperacao"
                ).value.trim();


            const mensagem =
                document.getElementById(
                    "mensagemRecuperacao"
                );


            limparMensagem(mensagem);


            if (
                !tipo ||
                !nome
            ) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ Preencha os dados da conta.",
                    "error"
                );

                return;
            }


            const conta =
                procurarContaSemSenha(
                    nome,
                    tipo
                );


            if (!conta) {

                mostrarMensagem(
                    mensagem,
                    "❌ Conta não encontrada.",
                    "error"
                );

                return;
            }


            contaRecuperacao =
                conta;


            mostrarMensagem(
                mensagem,
                "✅ Conta encontrada. Defina uma nova palavra-passe.",
                "success"
            );


            document.getElementById(
                "areaNovaSenha"
            ).classList.remove(
                "hidden"
            );
        }
    );
}


/* =========================================================
   ALTERAR SENHA
========================================================= */

if (alterarSenha) {

    alterarSenha.addEventListener(
        "click",
        function () {

            const novaSenha =
                document.getElementById(
                    "novaSenha"
                ).value;


            const mensagem =
                document.getElementById(
                    "mensagemRecuperacao"
                );


            if (!contaRecuperacao) {

                mostrarMensagem(
                    mensagem,
                    "❌ Primeiro verifique a conta.",
                    "error"
                );

                return;
            }


            if (
                novaSenha.length < 4
            ) {

                mostrarMensagem(
                    mensagem,
                    "⚠️ A nova palavra-passe deve ter pelo menos 4 caracteres.",
                    "error"
                );

                return;
            }


            /*
               Se for uma conta criada pelo aluno,
               atualizamos o localStorage.

               As contas padrão ficam no código,
               portanto não podemos alterar
               permanentemente o objeto original.
            */

            const contasLocais =
                obterContasCadastradas();


            const indice =
                contasLocais.findIndex(
                    conta => {

                        return (
                            normalizarTexto(
                                conta.nome
                            )
                            ===
                            normalizarTexto(
                                contaRecuperacao.nome
                            )

                            &&

                            normalizarTexto(
                                conta.tipo
                            )
                            ===
                            normalizarTexto(
                                contaRecuperacao.tipo
                            )
                        );
                    }
                );


            if (indice !== -1) {

                contasLocais[indice].senha =
                    novaSenha;

                guardarContas(
                    contasLocais
                );

            } else {

                /*
                   Conta padrão:
                   criamos uma cópia local
                   com a nova senha.
                */

                const novaConta =
                    {
                        ...contaRecuperacao,
                        senha: novaSenha
                    };


                contasLocais.push(
                    novaConta
                );


                guardarContas(
                    contasLocais
                );
            }


            mostrarMensagem(
                mensagem,
                "✅ Palavra-passe alterada com sucesso.",
                "success"
            );


            setTimeout(() => {

                modalRecuperacao.classList.remove(
                    "show"
                );

            }, 1200);
        }
    );
}


/* =========================================================
   NOTIFICAÇÃO APÓS 4 TENTATIVAS
========================================================= */

function abrirNotificacaoTentativas() {

    if (!notificacaoTentativas) {
        return;
    }

    notificacaoTentativas.classList.add(
        "show"
    );
}


function fecharNotificacaoTentativas() {

    if (!notificacaoTentativas) {
        return;
    }

    notificacaoTentativas.classList.remove(
        "show"
    );
}


if (fecharNotificacao) {

    fecharNotificacao.addEventListener(
        "click",
        fecharNotificacaoTentativas
    );
}


/* =========================================================
   CRIAR CONTA A PARTIR DA NOTIFICAÇÃO
========================================================= */

if (abrirCadastroNotificacao) {

    abrirCadastroNotificacao.addEventListener(
        "click",
        function () {

            fecharNotificacaoTentativas();

            tentativas = 0;

            mostrarCadastro();
        }
    );
}