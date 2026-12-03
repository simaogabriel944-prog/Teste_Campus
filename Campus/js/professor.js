function abrirFicha(nome, idade, disciplina, formacao, horario, email) {
    document.getElementById("fichaIdde").textContent=nome;
    document.getElementById("fichaDisciplina").textContent=disciplina;
    document.getElementById("fichaForca").textContent=formacao;
    document.getElementById("fichaHorario").textContent=horario;
    document.getElementById("fichaEmail").textContent=email;
    document.getElementById("modalFicha").style.display="flex";
}

function fecharFicha(){
    document.getElementById("modalFicha").style.display="none";
}

function fecharFora(event) {
    if (event.target.id=== "modalFicha"){
        fecharFicha();
    }
}